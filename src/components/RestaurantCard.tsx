"use client";

import { DirectionsButton } from "@/components/DirectionsButton";
import type { RecommendedRestaurant } from "@/types/restaurant";

type RestaurantCardProps = {
  restaurant: RecommendedRestaurant;
  selectedAllergens: string[];
};

const placeholderPhoto = "/restaurants/placeholder.png";

function normalizeMenuText(value?: string) {
  return value?.replace(/\s+/g, " ").trim() ?? "";
}

function getDisplayDescription(description?: string, confirmationQuestion?: string) {
  const normalizedDescription = normalizeMenuText(description);
  const normalizedQuestion = normalizeMenuText(confirmationQuestion);

  if (!normalizedDescription) {
    return "";
  }

  if (normalizedQuestion && normalizedDescription.includes(normalizedQuestion)) {
    return "";
  }

  return description ?? "";
}

export function RestaurantCard({ restaurant, selectedAllergens }: RestaurantCardProps) {
  const availableMenuCount = restaurant.availableMenuCount ?? restaurant.menus.length;
  
  // Check if any of the restaurant's menus (even filtered ones if possible, but we only have safe ones)
  // contain allergens. Since we only have safe menus here, we can show what allergens are present in them.
  const hasAnyAllergens = restaurant.menus.some(menu => menu.allergens.length > 0);

  return (
    <article className="group relative grid h-full overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-start">
      <div className="relative flex h-72 w-full items-center justify-center overflow-hidden rounded-t-lg bg-white p-2 sm:h-80 md:h-[420px] md:rounded-l-lg md:rounded-r-none lg:h-[520px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={restaurant.photo || placeholderPhoto}
          alt={restaurant.name}
          className="block h-auto w-auto max-h-full max-w-full rounded-xl object-contain"
          onError={(event) => {
            if (!event.currentTarget.src.endsWith(placeholderPhoto)) {
              event.currentTarget.src = placeholderPhoto;
            }
          }}
        />
        <div className="absolute left-4 top-4 z-10">
          <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-leaf-700 shadow-md ring-1 ring-green-100 backdrop-blur-sm">
            낮은 위험도 추천
          </span>
        </div>
      </div>

      <div className="flex min-h-0 flex-col gap-5 p-5 sm:p-7 md:h-[420px] lg:h-[520px]">
        <div>
          <h3 className="mt-1 text-2xl font-bold text-slate-950">{restaurant.name}</h3>
          <p className="mt-2 text-sm font-semibold text-leaf-700">
            추천 가능 메뉴 {availableMenuCount}개
          </p>
        </div>

        <div className="min-h-0 md:flex md:flex-1 md:flex-col">
          <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">추천 메뉴</h4>
          <div className="mt-3 space-y-3 md:min-h-0 md:flex-1 md:overflow-y-auto md:pr-2">
            {restaurant.menus.map((item) => {
              const displayDescription = getDisplayDescription(item.description, item.confirmationQuestion);

              return (
                <div key={item.id} className="rounded-lg border border-slate-100 bg-slate-50 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-slate-950">{item.name}</p>
                    <span className="rounded-full bg-leaf-50 px-2.5 py-1 text-xs font-black text-leaf-700 ring-1 ring-leaf-100">
                      {item.matchRate !== null ? `${item.matchRate}%` : "0%"}
                    </span>
                  </div>
                  {displayDescription ? (
                    <p className="mt-2 text-sm leading-6 text-slate-600">{displayDescription}</p>
                  ) : null}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.allergens.length > 0 ? (
                      item.allergens.map((allergen) => (
                        <span 
                          key={allergen} 
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${
                            selectedAllergens.includes(allergen) 
                              ? "bg-red-100 text-red-700 ring-1 ring-red-200" 
                              : "bg-white text-slate-600"
                          }`}
                        >
                          {allergen}
                        </span>
                      ))
                    ) : (
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600">
                        표시된 알레르기 없음
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Hover overlay for directions */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none md:pointer-events-auto">
        <div className="pointer-events-auto w-full max-w-[250px]">
          <DirectionsButton
            restaurantName={restaurant.name}
            destinationLat={restaurant.latitude}
            destinationLng={restaurant.longitude}
            size="large"
          />
        </div>
      </div>
    </article>
  );
}
