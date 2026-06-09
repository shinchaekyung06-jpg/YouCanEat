"use client";

import { Navigation, Pagination, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { DirectionsButton } from "@/components/DirectionsButton";
import type { RankedMenu } from "@/lib/rankMenus";

type TopRecommendationsSliderProps = {
  rankedMenus: RankedMenu[];
  searchQuery: string;
  selectedAllergens: string[];
};

const placeholderPhoto = "/restaurants/placeholder.png";

function getPreferenceBadgeLabel(value: string) {
  if (value === "매움") {
    return "매운 음식";
  }

  if (value === "안매움") {
    return "안 매운 음식";
  }

  return value;
}

function getMatchQualityLabel(matchRate: number | null) {
  if (matchRate === null) {
    return "선호 조건을 선택해 주세요";
  }

  if (matchRate >= 80) {
    return "매우 잘 맞는 메뉴";
  }

  if (matchRate >= 50) {
    return "적당히 맞는 메뉴";
  }

  return "참고할 만한 메뉴";
}

function scrollActivePaginationBullet(swiper: SwiperInstance) {
  const paginationEl = swiper.pagination?.el;

  if (!(paginationEl instanceof HTMLElement)) {
    return;
  }

  const activeBullet = paginationEl.querySelector(".swiper-pagination-bullet-active");

  if (activeBullet instanceof HTMLElement) {
    activeBullet.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  }
}

function TopRecommendationCard({ item, selectedAllergens }: { item: RankedMenu; selectedAllergens: string[] }) {
  const hasAllergens = item.menu.allergens.length > 0;

  return (
    <article className="group relative flex h-full min-h-[560px] flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-t-lg bg-white p-2 sm:h-52">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.restaurantPhoto || placeholderPhoto}
          alt={item.restaurantName}
          className="block h-auto w-auto max-h-full max-w-full rounded-xl object-contain"
          onError={(event) => {
            if (!event.currentTarget.src.endsWith(placeholderPhoto)) {
              event.currentTarget.src = placeholderPhoto;
            }
          }}
        />
        <div className="absolute left-4 top-4 z-10">
          <span className="w-fit rounded-full bg-leaf-700 px-4 py-2 text-sm font-black text-white shadow-md">
            #{item.rank}
          </span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-xl font-black leading-7 text-slate-950">{item.menu.name}</h3>
              <p className="mt-2 text-sm font-bold text-leaf-700">{item.restaurantName}</p>
            </div>
            <span className="shrink-0 rounded-full bg-leaf-100 px-3 py-1 text-xs font-black text-leaf-700">
              {item.matchRate !== null ? `${item.matchRate}%` : "0%"}
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-leaf-100 bg-leaf-50 p-3">
          <p className="text-base font-black text-leaf-800">{getMatchQualityLabel(item.matchRate)}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">일치한 선호 조건</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {item.matchedPreferences.length > 0 ? (
              item.matchedPreferences.map((preference, index) => (
                <span
                  key={`${item.restaurantId}-${item.menu.id}-${preference}-${index}`}
                  className="rounded-full bg-leaf-50 px-2.5 py-1 text-xs font-bold text-leaf-700 ring-1 ring-leaf-100"
                >
                  {getPreferenceBadgeLabel(preference)}
                </span>
              ))
            ) : (
              <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-100">
                없음
              </span>
            )}
          </div>
        </div>

        <div className="min-h-0">
          <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">알레르기 정보</h4>
          {item.menu.allergens.length > 0 ? (
            <div className="mt-3 flex max-h-20 flex-wrap gap-2 overflow-y-auto pr-1">
              {item.menu.allergens.map((allergen, index) => (
                <span
                  key={`${item.restaurantId}-${item.menu.id}-${allergen}-${index}`}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${
                    selectedAllergens.includes(allergen) 
                      ? "bg-red-100 text-red-700 ring-1 ring-red-200" 
                      : "bg-slate-50 text-slate-600"
                  }`}
                >
                  {allergen}
                </span>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm font-semibold text-slate-600">없음</p>
          )}
        </div>
      </div>

      {/* Hover overlay for directions */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-[250px]">
          <DirectionsButton
            restaurantName={item.restaurantName}
            destinationLat={item.restaurantLatitude}
            destinationLng={item.restaurantLongitude}
            size="large"
          />
        </div>
      </div>
    </article>
  );
}

export function TopRecommendationsSlider({ rankedMenus, searchQuery, selectedAllergens }: TopRecommendationsSliderProps) {
  const hasSearchQuery = searchQuery.trim().length > 0;

  if (rankedMenus.length === 0) {
    return (
      <section id="top-recommendations" className="mx-auto w-full max-w-6xl px-5 pb-8 pt-6 sm:px-8">
        <div className="rounded-lg border border-dashed border-peach-300 bg-white/84 p-8 text-center shadow-soft">
          <p className="text-xl font-bold text-slate-950">
            {hasSearchQuery ? "검색 결과가 없습니다. 다른 키워드를 입력해 주세요." : "추천 가능한 메뉴를 찾을 수 없습니다."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="top-recommendations" className="mx-auto w-full max-w-6xl px-5 pb-8 pt-6 sm:px-8">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-700">추천 메뉴</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">맞춤 추천 메뉴</h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            알레르기와 음식 선호를 바탕으로 한 추천 메뉴입니다.
          </p>
        </div>
        <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow">
          추천 메뉴 {rankedMenus.length}개
        </div>
      </div>

      <div className="top-recommendations-swiper-wrapper relative mx-auto w-full max-w-6xl overflow-visible">
        <Swiper
          modules={[Navigation, Pagination, A11y]}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={20}
          slidesPerView={1}
          onSwiper={scrollActivePaginationBullet}
          onSlideChange={scrollActivePaginationBullet}
          breakpoints={{
            768: {
              slidesPerView: 2
            },
            1024: {
              slidesPerView: 3
            }
          }}
          className="top-recommendations-swiper w-full"
        >
          {rankedMenus.map((item, index) => (
            <SwiperSlide key={`${item.restaurantId}-${item.menu.id}-${index}`} className="h-auto">
              <TopRecommendationCard item={item} selectedAllergens={selectedAllergens} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
