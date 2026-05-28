"use client";

import { Navigation, Pagination, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { RestaurantCard } from "@/components/RestaurantCard";
import type { Allergen, Restaurant } from "@/types/restaurant";

type RecommendationSliderProps = {
  selectedAllergens: Allergen[];
  restaurants: Restaurant[];
};

export function RecommendationSlider({ selectedAllergens, restaurants }: RecommendationSliderProps) {
  const hasSelections = selectedAllergens.length > 0;
  const recommendedMenuCount = restaurants.reduce((total, restaurant) => total + restaurant.menus.length, 0);

  return (
    <section id="recommendations" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-6 sm:px-8">
      <div className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-700">Recommendations</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">Bitgaram-dong restaurant matches</h2>
          <p className="mt-3 text-base leading-7 text-slate-700">
            Swipe through restaurants with menu items that do not include your selected allergens in the converted
            Excel database.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow">
            {restaurants.length} restaurants found
          </div>
          <div className="rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow">
            {recommendedMenuCount} menu items available based on your selected allergens
          </div>
        </div>
      </div>

      {!hasSelections ? (
        <div className="rounded-lg border border-dashed border-leaf-500 bg-white/84 p-8 text-center shadow-soft">
          <h3 className="text-xl font-bold text-slate-950">Select allergens to personalize results</h3>
          <p className="mt-2 text-slate-700">
            You can browse all restaurants now, or choose allergens above to filter menu items.
          </p>
        </div>
      ) : null}

      {hasSelections && restaurants.length === 0 ? (
        <div className="rounded-lg border border-dashed border-peach-300 bg-white/84 p-8 text-center shadow-soft">
          <p className="text-xl font-bold text-slate-950">
            No matching restaurants were found. Please try selecting fewer allergens or confirm directly with
            restaurants.
          </p>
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
                <RestaurantCard restaurant={restaurant} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : null}
    </section>
  );
}
