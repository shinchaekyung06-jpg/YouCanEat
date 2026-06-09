"use client";

import { useEffect, useMemo, useRef } from "react";
import L from "leaflet";
import { MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap } from "react-leaflet";

type RouteData = {
  distance: number;
  duration: number;
  path: [number, number][];
};

type DirectionsMapProps = {
  startLat: number;
  startLng: number;
  destinationLat: number;
  destinationLng: number;
  startLabel: string;
  route: RouteData | null;
  statusMessage: string;
};

function createMarkerIcon(color: string) {
  return L.divIcon({
    className: "",
    html: `<span style="display:block;width:16px;height:16px;border-radius:9999px;background:${color};border:3px solid white;box-shadow:0 2px 10px rgba(15,23,42,0.3);"></span>`,
    iconSize: [16, 16],
    iconAnchor: [8, 8]
  });
}

function FitBounds({ points }: { points: [number, number][] }) {
  const map = useMap();
  const fittedPoints = useRef<[number, number][] | null>(null);

  useEffect(() => {
    if (points.length < 2 || fittedPoints.current === points) {
      return;
    }

    map.fitBounds(points, {
      padding: [28, 28]
    });
    fittedPoints.current = points;
  }, [map, points]);

  return null;
}

function ResizeMapOnOpen() {
  const map = useMap();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 150);

    return () => window.clearTimeout(timer);
  }, [map]);

  return null;
}

export function DirectionsMap({
  startLat,
  startLng,
  destinationLat,
  destinationLng,
  startLabel,
  route,
  statusMessage
}: DirectionsMapProps) {
  const startPoint = useMemo(() => [startLat, startLng] as [number, number], [startLat, startLng]);
  const destinationPoint = useMemo(
    () => [destinationLat, destinationLng] as [number, number],
    [destinationLat, destinationLng]
  );
  const userIcon = useMemo(() => createMarkerIcon("#2f855a"), []);
  const restaurantIcon = useMemo(() => createMarkerIcon("#f47c45"), []);
  const boundsPoints = useMemo(
    () => (route?.path.length ? route.path : [startPoint, destinationPoint]),
    [destinationPoint, route, startPoint]
  );
  const routeKey = route ? `${route.distance}-${route.duration}-${route.path.length}` : "no-route";

  return (
    <div className="space-y-3">
      <div className="directions-map swiper-no-swiping h-80 w-full touch-none overflow-hidden rounded-lg bg-white pointer-events-auto sm:h-[420px]">
        <MapContainer
          center={startPoint}
          zoom={15}
          dragging
          scrollWheelZoom
          touchZoom
          doubleClickZoom
          boxZoom
          keyboard
          zoomControl
          className="h-full w-full pointer-events-auto"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={startPoint} icon={userIcon}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              {startLabel}
            </Tooltip>
          </Marker>
          <Marker position={destinationPoint} icon={restaurantIcon}>
            <Tooltip direction="top" offset={[0, -8]} permanent>
              도착지
            </Tooltip>
          </Marker>
          {route ? (
            <Polyline key={routeKey} positions={route.path} pathOptions={{ color: "#2f855a", weight: 5 }} />
          ) : null}
          <FitBounds points={boundsPoints} />
          <ResizeMapOnOpen />
        </MapContainer>
      </div>

      {!route && statusMessage ? <p className="text-sm font-bold text-slate-700">{statusMessage}</p> : null}
    </div>
  );
}
