"use client";

import { useMemo, useState } from "react";
import { AllergySelector } from "@/components/AllergySelector";
import { RecommendationSlider } from "@/components/RecommendationSlider";
import { restaurants } from "@/data/restaurants";
import { filterRestaurantsByAllergens } from "@/lib/filterRestaurants";
import type { Allergen } from "@/types/restaurant";

export default function Home() {
  const [selectedAllergens, setSelectedAllergens] = useState<Allergen[]>([]);

  const allergenOptions = useMemo(
    () =>
      Array.from(new Set(restaurants.flatMap((restaurant) => restaurant.menus.flatMap((menu) => menu.allergens)))).sort(
        (a, b) => a.localeCompare(b, "ko")
      ),
    []
  );

  const filteredRestaurants = useMemo(
    () => filterRestaurantsByAllergens(restaurants, selectedAllergens),
    [selectedAllergens]
  );

  return (
    <main>
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#" className="text-lg font-black text-leaf-700">
          You Can Eat!
        </a>
        <a
          href="#allergy-input"
          className="rounded-full bg-leaf-700 px-4 py-2 text-sm font-bold text-white transition hover:bg-leaf-500"
        >
          Find Restaurants
        </a>
      </nav>

      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-12 pt-8 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pt-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-peach-500">Food allergy support</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
            You Can Eat!
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold leading-8 text-slate-700">
            Find Bitgaram-dong restaurants based on your allergy information.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
            Select your allergens and browse restaurant menu items estimated to have lower allergy risk from the
            Bitgaram allergy Excel database.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#allergy-input"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-leaf-700 px-6 py-3 text-base font-bold text-white shadow-lg shadow-green-900/15 transition hover:bg-leaf-500"
            >
              Find Restaurants
            </a>
            <a
              href="#recommendations"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-leaf-700 bg-white px-6 py-3 text-base font-bold text-leaf-700 transition hover:bg-leaf-50"
            >
              View Recommendations
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-white/80 bg-white/88 p-5 shadow-soft backdrop-blur">
          <div className="rounded-lg bg-leaf-50 p-6">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-leaf-700">Safety Disclaimer</p>
            <p className="mt-4 text-base leading-7 text-slate-800">
              This service uses AI-inferred ingredient and allergen information. The recommendations are for reference
              only and may not be fully accurate. Please confirm with restaurant staff before ordering, especially if you
              have severe allergies.
            </p>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-white p-4">
              <p className="text-2xl font-black text-leaf-700">{restaurants.length}</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">restaurants</p>
            </div>
            <div className="rounded-lg bg-white p-4">
              <p className="text-2xl font-black text-leaf-700">
                {restaurants.reduce((total, restaurant) => total + restaurant.menus.length, 0)}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">menus</p>
            </div>
            <div className="rounded-lg bg-white p-4">
              <p className="text-2xl font-black text-leaf-700">{allergenOptions.length}</p>
              <p className="mt-1 text-xs font-semibold text-slate-600">allergen filters</p>
            </div>
          </div>
        </div>
      </section>

      <AllergySelector
        allergenOptions={allergenOptions}
        selectedAllergens={selectedAllergens}
        onChange={setSelectedAllergens}
      />
      <RecommendationSlider selectedAllergens={selectedAllergens} restaurants={filteredRestaurants} />
    </main>
  );
}
