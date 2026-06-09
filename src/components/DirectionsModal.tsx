"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { createPortal } from "react-dom";
import { createTransitFallbackMapUrl, createTransitMapUrl } from "@/lib/mapLinks";

const DirectionsMap = dynamic(() => import("@/components/DirectionsMap").then((mod) => mod.DirectionsMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-80 items-center justify-center rounded-lg bg-leaf-50 text-sm font-bold text-leaf-700">
      지도를 불러오는 중...
    </div>
  )
});

type DirectionsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  restaurantName: string;
  destinationLat?: number;
  destinationLng?: number;
};

type LocationState = {
  lat: number;
  lng: number;
  label: string;
} | null;

type RouteMode = "walking" | "driving";

type RouteData = {
  distance: number;
  duration: number;
  path: [number, number][];
  isEstimatedDuration?: boolean;
};

type RouteErrors = {
  walking?: string;
  driving?: string;
};

const WALKING_SPEED_M_PER_SEC = (4.5 * 1000) / 3600;

function buildOsrmRouteUrl(
  baseUrl: string,
  profile: "foot" | "driving",
  startLat: number,
  startLng: number,
  destinationLat: number,
  destinationLng: number
) {
  return `${baseUrl}/route/v1/${profile}/${startLng},${startLat};${destinationLng},${destinationLat}?overview=full&geometries=geojson`;
}

async function fetchRouteFromUrl(url: string, label: string): Promise<RouteData> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`${label} request failed`);
  }

  const data = await response.json();
  const route = data.routes?.[0];

  if (!route) {
    throw new Error(`${label} route missing`);
  }

  return {
    distance: route.distance,
    duration: route.duration,
    path: route.geometry.coordinates.map(([lng, lat]: [number, number]) => [lat, lng] as [number, number])
  };
}

async function fetchOsrmRoute(
  profile: "foot" | "driving",
  startLat: number,
  startLng: number,
  destinationLat: number,
  destinationLng: number
) {
  return fetchRouteFromUrl(
    buildOsrmRouteUrl("https://router.project-osrm.org", profile, startLat, startLng, destinationLat, destinationLng),
    `OSRM ${profile}`
  );
}

async function fetchDedicatedWalkingRoute(
  startLat: number,
  startLng: number,
  destinationLat: number,
  destinationLng: number
) {
  return fetchRouteFromUrl(
    buildOsrmRouteUrl(
      "https://routing.openstreetmap.de/routed-foot",
      "driving",
      startLat,
      startLng,
      destinationLat,
      destinationLng
    ),
    "OSRM routed-foot"
  );
}

function estimateWalkingRoute(route: RouteData): RouteData {
  return {
    ...route,
    duration: route.distance / WALKING_SPEED_M_PER_SEC,
    isEstimatedDuration: true
  };
}

function areRoutesEffectivelySame(a: RouteData, b: RouteData) {
  if (Math.abs(a.distance - b.distance) > 1 || Math.abs(a.duration - b.duration) > 1) {
    return false;
  }

  if (a.path.length !== b.path.length) {
    return false;
  }

  const firstA = a.path[0];
  const firstB = b.path[0];
  const lastA = a.path[a.path.length - 1];
  const lastB = b.path[b.path.length - 1];

  return (
    firstA !== undefined &&
    firstB !== undefined &&
    lastA !== undefined &&
    lastB !== undefined &&
    Math.abs(firstA[0] - firstB[0]) < 0.000001 &&
    Math.abs(firstA[1] - firstB[1]) < 0.000001 &&
    Math.abs(lastA[0] - lastB[0]) < 0.000001 &&
    Math.abs(lastA[1] - lastB[1]) < 0.000001
  );
}

function formatDistance(distance: number) {
  if (distance < 1000) {
    return `${Math.round(distance)}m`;
  }

  return `${(distance / 1000).toFixed(1)}km`;
}

function formatDuration(duration: number) {
  return `${Math.max(1, Math.round(duration / 60))}분`;
}

async function geocodeStartLocation(input: string) {
  const normalizedInput = input.trim();
  const hasNajuOrBitgaram = /나주|빛가람동/.test(normalizedInput);
  const searchQueries = hasNajuOrBitgaram
    ? [normalizedInput]
    : [`${normalizedInput} 나주 빛가람동`, `${normalizedInput} 나주`, normalizedInput];

  for (const query of searchQueries) {
    const params = new URLSearchParams({
      format: "json",
      q: query,
      limit: "1"
    });
    const response = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);

    if (!response.ok) {
      throw new Error("Nominatim request failed");
    }

    const results = await response.json();
    const firstResult = results?.[0];
    const lat = Number(firstResult?.lat);
    const lng = Number(firstResult?.lon);

    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      return { lat, lng };
    }
  }

  return null;
}

export function DirectionsModal({
  isOpen,
  onClose,
  restaurantName,
  destinationLat,
  destinationLng
}: DirectionsModalProps) {
  const [startLocation, setStartLocation] = useState<LocationState>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [isCheckingLocation, setIsCheckingLocation] = useState(false);
  const [selectedMode, setSelectedMode] = useState<RouteMode>("walking");
  const [walkingRoute, setWalkingRoute] = useState<RouteData | null>(null);
  const [drivingRoute, setDrivingRoute] = useState<RouteData | null>(null);
  const [routeErrors, setRouteErrors] = useState<RouteErrors>({});
  const [isLoadingRoutes, setIsLoadingRoutes] = useState(false);
  const [manualStartInput, setManualStartInput] = useState("");
  const [isSearchingStart, setIsSearchingStart] = useState(false);
  const hasDestination = destinationLat !== undefined && destinationLng !== undefined;
  const selectedRoute = selectedMode === "walking" ? walkingRoute : drivingRoute;
  const selectedRouteError = selectedMode === "walking" ? routeErrors.walking : routeErrors.driving;
  const selectedModeLabel = selectedMode === "walking" ? "도보" : "자동차";

  if (!isOpen) {
    return null;
  }

  async function loadRoutes(startLat: number, startLng: number, destLat: number, destLng: number) {
    setIsLoadingRoutes(true);
    setStatusMessage("경로를 불러오는 중...");
    setWalkingRoute(null);
    setDrivingRoute(null);
    setRouteErrors({});

    const [demoWalkingResult, drivingResult] = await Promise.allSettled([
      fetchOsrmRoute("foot", startLat, startLng, destLat, destLng),
      fetchOsrmRoute("driving", startLat, startLng, destLat, destLng)
    ]);

    const nextErrors: RouteErrors = {};
    let nextWalkingRoute: RouteData | null = null;
    let nextDrivingRoute: RouteData | null = null;

    if (drivingResult.status === "fulfilled") {
      nextDrivingRoute = drivingResult.value;
    } else {
      nextErrors.driving = "자동차 경로를 불러올 수 없습니다.";
    }

    if (demoWalkingResult.status === "fulfilled") {
      nextWalkingRoute = demoWalkingResult.value;

      if (nextDrivingRoute && areRoutesEffectivelySame(nextWalkingRoute, nextDrivingRoute)) {
        try {
          nextWalkingRoute = await fetchDedicatedWalkingRoute(startLat, startLng, destLat, destLng);
        } catch {
          nextWalkingRoute = estimateWalkingRoute(nextWalkingRoute);
        }
      }
    } else {
      try {
        nextWalkingRoute = await fetchDedicatedWalkingRoute(startLat, startLng, destLat, destLng);
      } catch {
        if (nextDrivingRoute) {
          nextWalkingRoute = estimateWalkingRoute(nextDrivingRoute);
        } else {
          nextErrors.walking = "도보 경로를 불러올 수 없습니다.";
        }
      }
    }

    setWalkingRoute(nextWalkingRoute);
    setDrivingRoute(nextDrivingRoute);
    setRouteErrors(nextErrors);
    setStatusMessage("");
    setIsLoadingRoutes(false);
  }

  function useCurrentLocation() {
    if (!hasDestination) {
      setStatusMessage("이 식당의 위치 정보가 아직 등록되지 않았습니다.");
      return;
    }

    if (!navigator.geolocation) {
      setStatusMessage("현재 위치를 가져올 수 없습니다. 출발지를 직접 입력해 주세요.");
      return;
    }

    setIsCheckingLocation(true);
    setStatusMessage("현재 위치를 확인하는 중...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const nextStartLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          label: "현위치"
        };

        setStartLocation(nextStartLocation);
        setSelectedMode("walking");
        setIsCheckingLocation(false);
        loadRoutes(nextStartLocation.lat, nextStartLocation.lng, destinationLat!, destinationLng!);
      },
      () => {
        setStatusMessage("현재 위치를 가져올 수 없습니다. 출발지를 직접 입력해 주세요.");
        setIsCheckingLocation(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 60000
      }
    );
  }

  async function searchManualStartLocation() {
    if (!hasDestination) {
      setStatusMessage("이 식당의 위치 정보가 아직 등록되지 않았습니다.");
      return;
    }

    const trimmedInput = manualStartInput.trim();

    if (!trimmedInput) {
      setStatusMessage("출발지를 입력해 주세요.");
      return;
    }

    setIsSearchingStart(true);
    setStatusMessage("출발지를 검색하는 중...");

    try {
      const geocodedLocation = await geocodeStartLocation(trimmedInput);

      if (!geocodedLocation) {
        setStatusMessage("입력한 출발지를 찾을 수 없습니다. 건물 별명이나 줄임말 대신 공식 장소명 또는 주소를 입력해 주세요.");
        setIsSearchingStart(false);
        return;
      }

      const nextStartLocation = {
        lat: geocodedLocation.lat,
        lng: geocodedLocation.lng,
        label: "출발지"
      };

      setStartLocation(nextStartLocation);
      setSelectedMode("walking");
      setIsSearchingStart(false);
      loadRoutes(nextStartLocation.lat, nextStartLocation.lng, destinationLat!, destinationLng!);
    } catch {
      setStatusMessage("출발지 검색 중 오류가 발생했습니다.");
      setIsSearchingStart(false);
    }
  }

  function openTransitDirections() {
    if (!hasDestination) {
      setStatusMessage("이 식당의 위치 정보가 아직 등록되지 않았습니다.");
      return;
    }

    if (!startLocation) {
      setStatusMessage("현재 위치를 먼저 불러와 주세요.");
      return;
    }

    const fallbackUrl = createTransitFallbackMapUrl(restaurantName);
    const transitUrl = createTransitMapUrl({
      startLat: startLocation.lat,
      startLng: startLocation.lng,
      destinationLat,
      destinationLng,
      restaurantName
    });

    try {
      window.open(transitUrl || fallbackUrl, "_blank", "noopener,noreferrer");
    } catch {
      window.open(fallbackUrl, "_blank", "noopener,noreferrer");
    }
  }

  return createPortal(
    <div className="swiper-no-swiping fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 py-6">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg bg-white p-5 shadow-soft pointer-events-auto sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-700">길찾기</p>
            <h2 className="mt-2 text-2xl font-black text-slate-950">{restaurantName}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-leaf-100"
          >
            닫기
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={useCurrentLocation}
            disabled={isCheckingLocation || isLoadingRoutes || !hasDestination}
            className="inline-flex items-center justify-center rounded-full bg-leaf-600 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            현재 위치 사용
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedMode("walking")}
              aria-pressed={selectedMode === "walking"}
              className={`inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-leaf-100 ${
                selectedMode === "walking"
                  ? "border-leaf-600 bg-leaf-600 text-white shadow-soft"
                  : "border-leaf-200 bg-white text-leaf-700 hover:bg-leaf-50"
              }`}
            >
              🚶 도보
            </button>
            <button
              type="button"
              onClick={() => setSelectedMode("driving")}
              aria-pressed={selectedMode === "driving"}
              className={`inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-leaf-100 ${
                selectedMode === "driving"
                  ? "border-leaf-600 bg-leaf-600 text-white shadow-soft"
                  : "border-leaf-200 bg-white text-leaf-700 hover:bg-leaf-50"
              }`}
            >
              🚗 자동차
            </button>
            <button
              type="button"
              onClick={openTransitDirections}
              className="inline-flex items-center justify-center rounded-full border border-leaf-200 bg-white px-4 py-2 text-sm font-black text-leaf-700 transition hover:bg-leaf-50 focus:outline-none focus:ring-4 focus:ring-leaf-100"
            >
              🚌 대중교통 길찾기
            </button>
          </div>
          {!hasDestination ? (
            <p className="text-sm font-bold text-slate-600">이 식당의 위치 정보가 아직 등록되지 않았습니다.</p>
          ) : null}
        </div>

        <p className="mt-3 text-xs font-semibold leading-5 text-slate-500">
          대중교통 경로는 외부 지도 앱에서 확인해 주세요. 지도 앱 환경에 따라 출발지가 자동 반영되지 않을 수 있습니다.
        </p>

        <div className="mt-5 rounded-lg border border-leaf-100 bg-leaf-50 p-4">
          <p className="text-sm font-bold text-leaf-800">출발지 직접 입력</p>
          <p className="mt-2 text-xs font-semibold leading-5 text-slate-600">
            현재 위치는 기기나 브라우저 환경에 따라 실제 위치와 다를 수 있습니다. 위치가 부정확하면 출발지를 직접 입력해 주세요.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <label className="sr-only" htmlFor="manual-start-location">
              출발지를 입력하세요
            </label>
            <input
              id="manual-start-location"
              type="text"
              value={manualStartInput}
              onChange={(event) => setManualStartInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  searchManualStartLocation();
                }
              }}
              placeholder="출발지를 입력하세요 예: 한국에너지공과대학교, 나주역"
              className="h-11 rounded-full border border-leaf-100 bg-white px-4 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-leaf-500 focus:ring-4 focus:ring-leaf-100"
            />
            <button
              type="button"
              onClick={searchManualStartLocation}
              disabled={isSearchingStart || isLoadingRoutes || !hasDestination}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-leaf-600 px-5 py-2 text-sm font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
              입력한 출발지로 길찾기
            </button>
          </div>
          <p className="mt-2 text-xs font-semibold leading-5 text-slate-500">
            공식 장소명이나 주소를 입력해 주세요. 줄임말이나 건물 별명은 검색되지 않을 수 있습니다.
          </p>
        </div>

        {statusMessage ? <p className="mt-4 text-sm font-bold text-slate-700">{statusMessage}</p> : null}

        {startLocation ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-leaf-50 px-4 py-2 text-sm font-bold text-leaf-800">
              이동 수단: {selectedModeLabel}
            </span>
            {walkingRoute ? (
              <>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf-700 shadow-sm">
                  도보 예상 시간: {formatDuration(walkingRoute.duration)}
                </span>
                {walkingRoute.isEstimatedDuration ? (
                  <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm">
                    도보 시간은 거리 기반 추정값입니다.
                  </span>
                ) : null}
              </>
            ) : routeErrors.walking ? (
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm">
                {routeErrors.walking}
              </span>
            ) : null}
            {drivingRoute ? (
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf-700 shadow-sm">
                자동차 예상 시간: {formatDuration(drivingRoute.duration)}
              </span>
            ) : routeErrors.driving ? (
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm">
                {routeErrors.driving}
              </span>
            ) : null}
            {selectedRoute ? (
              <>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf-700 shadow-sm">
                  거리: {formatDistance(selectedRoute.distance)}
                </span>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-leaf-700 shadow-sm">
                  예상 시간: {formatDuration(selectedRoute.duration)}
                </span>
              </>
            ) : selectedRouteError ? (
              <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-600 shadow-sm">
                {selectedRouteError}
              </span>
            ) : null}
          </div>
        ) : null}

        <div className="mt-5 overflow-hidden rounded-lg border border-leaf-100 bg-leaf-50 p-2 pointer-events-auto">
          {startLocation && hasDestination ? (
            <DirectionsMap
              startLat={startLocation.lat}
              startLng={startLocation.lng}
              destinationLat={destinationLat}
              destinationLng={destinationLng}
              startLabel={startLocation.label}
              route={selectedRoute}
              statusMessage={isLoadingRoutes ? "경로를 불러오는 중..." : selectedRouteError ?? ""}
            />
          ) : (
            <div className="flex h-80 items-center justify-center rounded-lg bg-white text-center text-sm font-bold leading-6 text-slate-600">
              {hasDestination ? "현재 위치 사용을 눌러 경로를 확인해 주세요." : "이 식당의 위치 정보가 아직 등록되지 않았습니다."}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
