"use client";

import { useMemo, useState } from "react";
import { AllergySelector } from "@/components/AllergySelector";
import { PreferenceSelector } from "@/components/PreferenceSelector";
import { RecommendationSlider } from "@/components/RecommendationSlider";
import { SearchBox } from "@/components/SearchBox";
import { TopRecommendationsSlider } from "@/components/TopRecommendationsSlider";
import { restaurants } from "@/data/restaurants";
import { filterRestaurantsByAllergens } from "@/lib/filterRestaurants";
import { rankSafeMenusByPreferences } from "@/lib/rankMenus";
import type { Allergen, Preferences } from "@/types/restaurant";

type CurrentStep = "home" | "allergy" | "preferences" | "topRecommendations" | "restaurants";

export default function Home() {
  const [currentStep, setCurrentStep] = useState<CurrentStep>("home");
  const [selectedAllergens, setSelectedAllergens] = useState<Allergen[]>([]);
  const [preferences, setPreferences] = useState<Preferences>({
    cuisineType: [],
    stapleFood: [],
    temperature: [],
    spiciness: [],
    customerType: []
  });
  const [searchQuery, setSearchQuery] = useState("");

  const allergenOptions = useMemo(
    () =>
      Array.from(new Set(restaurants.flatMap((restaurant) => restaurant.menus.flatMap((menu) => menu.allergens)))).sort(
        (a, b) => a.localeCompare(b, "ko")
      ),
    []
  );

  const filteredRestaurants = useMemo(
    () => filterRestaurantsByAllergens(restaurants, selectedAllergens, preferences, searchQuery),
    [selectedAllergens, preferences, searchQuery]
  );

  const rankedMenus = useMemo(
    () => rankSafeMenusByPreferences(restaurants, selectedAllergens, preferences, searchQuery),
    [selectedAllergens, preferences, searchQuery]
  );

  function goToPreviousStep() {
    if (currentStep === "allergy") {
      setCurrentStep("home");
      return;
    }

    if (currentStep === "preferences") {
      setCurrentStep("allergy");
      return;
    }

    if (currentStep === "topRecommendations") {
      setCurrentStep("preferences");
      return;
    }

    if (currentStep === "restaurants") {
      setCurrentStep("topRecommendations");
    }
  }

  return (
    <main className="min-h-screen">
      {currentStep === "home" ? (
        <>
          <nav className="mx-auto flex w-full max-w-6xl items-center px-5 py-5 sm:px-8">
            <a href="#" className="text-lg font-black text-leaf-700">
              You Can Eat!
            </a>
          </nav>

          <section className="mx-auto flex min-h-[calc(100vh-72px)] w-full max-w-6xl flex-col px-5 pb-10 pt-8 sm:px-8 lg:pt-16">
            <div className="grid flex-1 gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-peach-500">
                  음식 알레르기 맞춤 추천
                </p>
                <h1 className="mt-4 max-w-3xl text-5xl font-black leading-tight text-slate-950 sm:text-6xl">
                  You Can Eat!
                </h1>
                <p className="mt-5 max-w-2xl text-xl font-semibold leading-8 text-slate-700">
                  알레르기 정보를 바탕으로 빛가람동 식당을 추천해드려요.
                </p>
                <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
                  알레르기 유발 재료와 음식 선호를 선택하면, 빛가람동 식당 메뉴 중 알레르기 위험이 낮을 것으로
                  예상되는 메뉴를 추천해드려요.
                </p>
              </div>

              <div className="rounded-lg border border-white/80 bg-white/88 p-5 shadow-soft backdrop-blur">
                <div className="rounded-lg bg-leaf-50 p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-leaf-700">안전 안내</p>
                  <p className="mt-4 text-base leading-7 text-slate-800">
                    이 서비스는 AI가 추론한 재료 및 알레르기 정보를 사용합니다. 추천 결과는 참고용이며 완전히
                    정확하지 않을 수 있습니다. 특히 심한 알레르기가 있는 경우, 주문 전 반드시 식당 직원에게 확인해
                    주세요.
                  </p>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-lg bg-white p-4">
                    <p className="text-2xl font-black text-leaf-700">{restaurants.length}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-600">식당</p>
                  </div>
                  <div className="rounded-lg bg-white p-4">
                    <p className="text-2xl font-black text-leaf-700">
                      {restaurants.reduce((total, restaurant) => total + restaurant.menus.length, 0)}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-600">메뉴</p>
                  </div>
                  <div className="rounded-lg bg-white p-4">
                    <p className="text-2xl font-black text-leaf-700">{allergenOptions.length}</p>
                    <p className="mt-1 text-xs font-semibold text-slate-600">알레르기</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setCurrentStep("allergy")}
                className="inline-flex items-center justify-center rounded-full bg-leaf-600 px-8 py-4 text-base font-black text-white opacity-100 shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100"
              >
                식당 추천받기
              </button>
            </div>
          </section>
        </>
      ) : null}

      {currentStep !== "home" ? (
        <div className="mx-auto w-full max-w-6xl px-5 pt-5 sm:px-8">
          <button
            type="button"
            onClick={goToPreviousStep}
            className="rounded-full bg-leaf-600 px-4 py-2 text-sm font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100"
          >
            뒤로 가기
          </button>
        </div>
      ) : null}

      {currentStep === "allergy" ? (
        <section className="flex min-h-[calc(100vh-68px)] flex-col pb-10">
          <AllergySelector
            allergenOptions={allergenOptions}
            selectedAllergens={selectedAllergens}
            onChange={setSelectedAllergens}
          />
          <div className="mt-auto flex justify-center px-5 pt-8 sm:px-8">
            <button
              type="button"
              onClick={() => setCurrentStep("preferences")}
              className="rounded-full bg-leaf-600 px-8 py-4 text-base font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100"
            >
              다음
            </button>
          </div>
        </section>
      ) : null}

      {currentStep === "preferences" ? (
        <section className="flex min-h-[calc(100vh-68px)] flex-col pb-10">
          <PreferenceSelector preferences={preferences} onChange={setPreferences} />
          <div className="mt-auto flex justify-center px-5 pt-8 sm:px-8">
            <button
              type="button"
              onClick={() => setCurrentStep("topRecommendations")}
              className="rounded-full bg-leaf-600 px-8 py-4 text-base font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100"
            >
              완료
            </button>
          </div>
        </section>
      ) : null}

      {currentStep === "topRecommendations" ? (
        <section className="flex min-h-[calc(100vh-68px)] flex-col pb-10">
          <SearchBox value={searchQuery} onChange={setSearchQuery} />
          <TopRecommendationsSlider 
            rankedMenus={rankedMenus} 
            searchQuery={searchQuery} 
            selectedAllergens={selectedAllergens}
          />
          <div className="mt-auto flex justify-center px-5 pt-8 sm:px-8">
            <button
              type="button"
              onClick={() => setCurrentStep("restaurants")}
              className="rounded-full bg-leaf-600 px-8 py-4 text-base font-black text-white shadow-soft transition hover:bg-leaf-700 focus:outline-none focus:ring-4 focus:ring-leaf-100"
            >
              추천 식당 보기
            </button>
          </div>
        </section>
      ) : null}

      {currentStep === "restaurants" ? (
        <section className="min-h-[calc(100vh-68px)] pb-10">
          <SearchBox value={searchQuery} onChange={setSearchQuery} />
          <RecommendationSlider
            selectedAllergens={selectedAllergens}
            restaurants={filteredRestaurants}
            searchQuery={searchQuery}
          />
        </section>
      ) : null}
    </main>
  );
}
