"use client";

import { Navigation, Pagination, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { RestaurantCard } from "@/components/RestaurantCard";
import type { Allergen, RecommendedRestaurant } from "@/types/restaurant";

type RecommendationSliderProps = {
  selectedAllergens: Allergen[];
  restaurants: RecommendedRestaurant[];
  searchQuery: string;
};

export function RecommendationSlider({ selectedAllergens, restaurants, searchQuery }: RecommendationSliderProps) {
  const hasSelections = selectedAllergens.length > 0;
  const hasSearchQuery = searchQuery.trim().length > 0;
  const recommendedMenuCount = restaurants.reduce((total, restaurant) => total + restaurant.menus.length, 0);

  return (
    <section id="recommendations" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-6 sm:px-8">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-700">추천 식당</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">추천 식당</h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            선택한 알레르기 유발 재료가 포함되지 않은 메뉴가 있는 식당을 확인해 보세요.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow">
            {restaurants.length}개 식당
          </div>
          <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow">
            선택한 알레르기 기준 추천 가능 메뉴 {recommendedMenuCount}개
          </div>
        </div>
      </div>

      {!hasSelections && !hasSearchQuery ? (
        <div className="rounded-lg border border-dashed border-leaf-500 bg-white/84 p-8 text-center shadow-soft">
          <h3 className="text-xl font-bold text-slate-950">
            알레르기 유발 재료나 음식 선호를 선택하면 추천 결과를 볼 수 있습니다.
          </h3>
        </div>
      ) : null}

      {hasSelections && restaurants.length === 0 ? (
        <div className="rounded-lg border border-dashed border-peach-300 bg-white/84 p-8 text-center shadow-soft">
          <p className="text-xl font-bold text-slate-950">
            {hasSearchQuery
              ? "검색 결과가 없습니다. 다른 키워드를 입력해 주세요."
              : "조건에 맞는 식당을 찾을 수 없습니다. 알레르기 선택을 줄이거나 식당에 직접 확인해 주세요."}
          </p>
        </div>
      ) : null}

      {!hasSelections && hasSearchQuery && restaurants.length === 0 ? (
        <div className="rounded-lg border border-dashed border-peach-300 bg-white/84 p-8 text-center shadow-soft">
          <p className="text-xl font-bold text-slate-950">검색 결과가 없습니다. 다른 키워드를 입력해 주세요.</p>
        </div>
      ) : null}

      {restaurants.length > 0 ? (
        <div className="relative mx-auto mt-7 w-full max-w-5xl">
          <Swiper
            modules={[Navigation, Pagination, A11y]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            className="recommendation-swiper w-full pb-12"
          >
            {restaurants.map((restaurant) => (
              <SwiperSlide key={restaurant.id} className="h-auto">
                <RestaurantCard restaurant={restaurant} selectedAllergens={selectedAllergens} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : null}
    </section>
  );
}
