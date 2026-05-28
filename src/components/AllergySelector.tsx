"use client";

import type { Allergen } from "@/types/restaurant";

type AllergySelectorProps = {
  allergenOptions: Allergen[];
  selectedAllergens: Allergen[];
  onChange: (allergens: Allergen[]) => void;
};

export function AllergySelector({ allergenOptions, selectedAllergens, onChange }: AllergySelectorProps) {
  const selectedSet = new Set(selectedAllergens);

  function toggleAllergen(allergen: Allergen) {
    if (selectedSet.has(allergen)) {
      onChange(selectedAllergens.filter((item) => item !== allergen));
      return;
    }

    onChange([...selectedAllergens, allergen]);
  }

  return (
    <section id="allergy-input" className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
      <div className="mb-7 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-700">Allergy Input</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">Select your allergens</h2>
        <p className="mt-3 text-base leading-7 text-slate-700">
          Choose the ingredients you want to avoid. Recommendations will hide menu items that include any selected
          allergen in the estimated data.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-lg border border-white/80 bg-white/82 p-4 shadow-soft backdrop-blur sm:grid-cols-3 lg:grid-cols-4">
        {allergenOptions.map((allergen) => {
          const checked = selectedSet.has(allergen);

          return (
            <label
              key={allergen}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                checked
                  ? "border-leaf-500 bg-leaf-50 text-leaf-700"
                  : "border-slate-200 bg-white text-slate-700 hover:border-leaf-500"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleAllergen(allergen)}
                className="h-4 w-4 rounded border-slate-300 text-leaf-600 focus:ring-leaf-500"
              />
              <span>{allergen}</span>
            </label>
          );
        })}
      </div>
    </section>
  );
}
