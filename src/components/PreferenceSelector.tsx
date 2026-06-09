"use client";

import type {
  CuisineType,
  CustomerType,
  MenuSpiciness,
  MenuTemperature,
  PreferenceChoice,
  Preferences,
  StapleFood
} from "@/types/restaurant";

type PreferenceSelectorProps = {
  preferences: Preferences;
  onChange: (preferences: Preferences) => void;
};

type PreferenceOption<T extends string> = {
  label: string;
  value: T;
};

const cuisineOptions: PreferenceOption<PreferenceChoice<CuisineType>>[] = [
  { label: "한식", value: "한식" },
  { label: "중식", value: "중식" },
  { label: "양식", value: "양식" },
  { label: "기타", value: "기타" },
  { label: "상관없음", value: "상관없음" }
];

const stapleOptions: PreferenceOption<PreferenceChoice<StapleFood>>[] = [
  { label: "밥", value: "밥" },
  { label: "빵", value: "빵" },
  { label: "면", value: "면" },
  { label: "기타", value: "기타" },
  { label: "상관없음", value: "상관없음" }
];

const temperatureOptions: PreferenceOption<PreferenceChoice<MenuTemperature>>[] = [
  { label: "차가운 음식", value: "차가운 음식" },
  { label: "따뜻한 음식", value: "따뜻한 음식" },
  { label: "기타", value: "기타" },
  { label: "상관없음", value: "상관없음" }
];

const spicinessOptions: PreferenceOption<PreferenceChoice<MenuSpiciness>>[] = [
  { label: "매운 음식", value: "매움" },
  { label: "안 매운 음식", value: "안매움" },
  { label: "상관없음", value: "상관없음" }
];

const customerTypeOptions: PreferenceOption<PreferenceChoice<CustomerType>>[] = [
  { label: "커플", value: "커플" },
  { label: "혼밥", value: "혼밥" },
  { label: "가족", value: "가족" },
  { label: "특별한메뉴", value: "특별한메뉴" },
  { label: "상관없음", value: "상관없음" }
];

function PreferenceGroup<T extends string>({
  title,
  step,
  options,
  selectedValues,
  onSelect
}: {
  title: string;
  step: number;
  options: PreferenceOption<T>[];
  selectedValues: T[];
  onSelect: (value: T) => void;
}) {
  return (
    <div className="rounded-lg border border-white/80 bg-white/82 p-4 shadow-soft backdrop-blur">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-sm font-black text-leaf-700">
          {step}
        </span>
        <h3 className="text-lg font-bold text-slate-950">{title}</h3>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const selected = selectedValues.includes(option.value);

          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onSelect(option.value)}
              aria-pressed={selected}
              className={`min-h-11 rounded-lg border px-3 py-2 text-sm font-bold transition ${
                selected
                  ? "border-leaf-500 bg-leaf-50 text-leaf-700"
                  : "border-slate-200 bg-white text-slate-700 hover:border-leaf-500"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PreferenceSelector({ preferences, onChange }: PreferenceSelectorProps) {
  function togglePreference<T extends string>(values: PreferenceChoice<T>[], value: PreferenceChoice<T>): PreferenceChoice<T>[] {
    if (value === "상관없음") {
      return values.includes("상관없음") ? [] : ["상관없음"];
    }

    const withoutNoPreference = values.filter((item): item is T => item !== "상관없음");
    return withoutNoPreference.includes(value)
      ? withoutNoPreference.filter((item) => item !== value)
      : [...withoutNoPreference, value];
  }

  return (
    <section id="preference-input" className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8">
      <div className="mb-7 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-leaf-700">음식 선호 입력</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">음식 선호 선택</h2>
        <p className="mt-3 text-base leading-7 text-slate-700">선호하는 음식 조건을 선택해 주세요.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <PreferenceGroup
          title="음식 종류"
          step={1}
          options={cuisineOptions}
          selectedValues={preferences.cuisineType}
          onSelect={(cuisineType) =>
            onChange({
              ...preferences,
              cuisineType: togglePreference(preferences.cuisineType, cuisineType)
            })
          }
        />
        <PreferenceGroup
          title="주식"
          step={2}
          options={stapleOptions}
          selectedValues={preferences.stapleFood}
          onSelect={(stapleFood) =>
            onChange({
              ...preferences,
              stapleFood: togglePreference(preferences.stapleFood, stapleFood)
            })
          }
        />
        <PreferenceGroup
          title="온도"
          step={3}
          options={temperatureOptions}
          selectedValues={preferences.temperature}
          onSelect={(temperature) =>
            onChange({
              ...preferences,
              temperature: togglePreference(preferences.temperature, temperature)
            })
          }
        />
        <PreferenceGroup
          title="맵기"
          step={4}
          options={spicinessOptions}
          selectedValues={preferences.spiciness}
          onSelect={(spiciness) =>
            onChange({
              ...preferences,
              spiciness: togglePreference(preferences.spiciness, spiciness)
            })
          }
        />
        <PreferenceGroup
          title="손님유형"
          step={5}
          options={customerTypeOptions}
          selectedValues={preferences.customerType}
          onSelect={(customerType) =>
            onChange({
              ...preferences,
              customerType: togglePreference(preferences.customerType, customerType)
            })
          }
        />
      </div>
    </section>
  );
}
