import type { CustomerType, MenuItem, PreferenceChoice, Preferences, Restaurant } from "@/types/restaurant";

export const PREFERENCE_WEIGHTS = {
  cuisineType: 4,
  stapleFood: 2,
  temperature: 1,
  spiciness: 1,
  customerType: 2
};

export type RankedMenu = {
  rank: number;
  score: number;
  maxPossibleScore: number;
  matchRate: number | null;
  matchedPreferenceCount: number;
  selectedPreferenceCount: number;
  restaurantId: string;
  restaurantName: string;
  restaurantPhoto: string;
  restaurantLatitude?: number;
  restaurantLongitude?: number;
  menu: MenuItem;
  matchedPreferences: string[];
};

function getPreferenceScore(menu: MenuItem, preferences: Preferences) {
  const activeCuisineTypes = getActiveSelections(preferences.cuisineType);
  const activeStapleFoods = getActiveSelections(preferences.stapleFood);
  const activeTemperatures = getActiveSelections(preferences.temperature);
  const activeSpiciness = getActiveSelections(preferences.spiciness);
  const activeCustomerTypes = getActiveSelections(preferences.customerType);

  return (
    (activeCuisineTypes.includes(menu.cuisineType) ? PREFERENCE_WEIGHTS.cuisineType : 0) +
    (activeStapleFoods.includes(menu.stapleFood) ? PREFERENCE_WEIGHTS.stapleFood : 0) +
    (activeTemperatures.includes(menu.temperature) ? PREFERENCE_WEIGHTS.temperature : 0) +
    (activeSpiciness.includes(menu.spiciness) ? PREFERENCE_WEIGHTS.spiciness : 0) +
    (getCustomerTypeMatch(menu.customerType, activeCustomerTypes) ? PREFERENCE_WEIGHTS.customerType : 0)
  );
}

function getMaxPossibleScore(preferences: Preferences) {
  const hasCuisineType = hasMeaningfulSelection(preferences.cuisineType);
  const hasStapleFood = hasMeaningfulSelection(preferences.stapleFood);
  const hasTemperature = hasMeaningfulSelection(preferences.temperature);
  const hasSpiciness = hasMeaningfulSelection(preferences.spiciness);
  const hasCustomerType = hasMeaningfulSelection(preferences.customerType);

  return (
    (hasCuisineType ? PREFERENCE_WEIGHTS.cuisineType : 0) +
    (hasStapleFood ? PREFERENCE_WEIGHTS.stapleFood : 0) +
    (hasTemperature ? PREFERENCE_WEIGHTS.temperature : 0) +
    (hasSpiciness ? PREFERENCE_WEIGHTS.spiciness : 0) +
    (hasCustomerType ? PREFERENCE_WEIGHTS.customerType : 0)
  );
}

function getSelectedPreferenceCount(preferences: Preferences) {
  return [
    hasMeaningfulSelection(preferences.cuisineType),
    hasMeaningfulSelection(preferences.stapleFood),
    hasMeaningfulSelection(preferences.temperature),
    hasMeaningfulSelection(preferences.spiciness),
    hasMeaningfulSelection(preferences.customerType)
  ].filter(Boolean).length;
}

function getMatchedPreferences(menu: MenuItem, preferences: Preferences) {
  const matches: string[] = [];
  const activeCuisineTypes = getActiveSelections(preferences.cuisineType);
  const activeStapleFoods = getActiveSelections(preferences.stapleFood);
  const activeTemperatures = getActiveSelections(preferences.temperature);
  const activeSpiciness = getActiveSelections(preferences.spiciness);
  const activeCustomerTypes = getActiveSelections(preferences.customerType);

  if (activeCuisineTypes.includes(menu.cuisineType)) {
    matches.push(menu.cuisineType);
  }

  if (activeStapleFoods.includes(menu.stapleFood)) {
    matches.push(menu.stapleFood);
  }

  if (activeTemperatures.includes(menu.temperature)) {
    matches.push(menu.temperature);
  }

  if (activeSpiciness.includes(menu.spiciness)) {
    matches.push(menu.spiciness);
  }

  const customerTypeMatch = getCustomerTypeMatch(menu.customerType, activeCustomerTypes);

  if (customerTypeMatch) {
    matches.push(customerTypeMatch);
  }

  return matches;
}

function hasMeaningfulSelection<T extends string>(values: PreferenceChoice<T>[]) {
  return values.some((value) => value !== "상관없음");
}

function getActiveSelections<T extends string>(values: PreferenceChoice<T>[]) {
  return values.filter((value): value is T => value !== "상관없음");
}

function getCustomerTypeTokens(customerType?: string) {
  return (customerType ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter((value): value is CustomerType => value === "커플" || value === "혼밥" || value === "가족" || value === "특별한메뉴");
}

function getCustomerTypeMatch(customerType: string | undefined, activeSelections: CustomerType[]) {
  const menuCustomerTypes = getCustomerTypeTokens(customerType);

  for (const selectedCustomerType of activeSelections) {
    if (menuCustomerTypes.includes(selectedCustomerType)) {
      return selectedCustomerType;
    }
  }

  return undefined;
}

export function getMenuPreferenceMatch(menu: MenuItem, preferences: Preferences) {
  const score = getPreferenceScore(menu, preferences);
  const maxPossibleScore = getMaxPossibleScore(preferences);
  const matchedPreferences = getMatchedPreferences(menu, preferences);

  return {
    score,
    maxPossibleScore,
    matchRate: maxPossibleScore > 0 ? Math.round((score / maxPossibleScore) * 100) : null,
    matchedPreferenceCount: matchedPreferences.length,
    selectedPreferenceCount: getSelectedPreferenceCount(preferences),
    matchedPreferences
  };
}

function matchesSearch(restaurant: Restaurant, menu: MenuItem, searchQuery: string) {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

  if (!normalizedQuery) {
    return true;
  }

  return (
    restaurant.name.toLocaleLowerCase().includes(normalizedQuery) ||
    menu.name.toLocaleLowerCase().includes(normalizedQuery)
  );
}

export function rankSafeMenusByPreferences(
  restaurants: Restaurant[],
  selectedAllergens: string[],
  preferences: Preferences,
  searchQuery = ""
): RankedMenu[] {
  return restaurants
    .flatMap((restaurant, restaurantIndex) =>
      restaurant.menus.map((menu, menuIndex) => ({
        restaurant,
        menu,
        originalOrder: restaurantIndex * 10000 + menuIndex
      }))
    )
    .filter(({ menu }) => !menu.allergens.some((allergen) => selectedAllergens.includes(allergen)))
    .filter(({ restaurant, menu }) => matchesSearch(restaurant, menu, searchQuery))
    .map(({ restaurant, menu, originalOrder }) => {
      const preferenceMatch = getMenuPreferenceMatch(menu, preferences);

      return {
        ...preferenceMatch,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        restaurantPhoto: restaurant.photo,
        restaurantLatitude: restaurant.latitude,
        restaurantLongitude: restaurant.longitude,
        menu,
        originalOrder
      };
    })
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      return a.originalOrder - b.originalOrder;
    })
    .map((item, index) => ({
      score: item.score,
      maxPossibleScore: item.maxPossibleScore,
      matchRate: item.matchRate,
      matchedPreferenceCount: item.matchedPreferenceCount,
      selectedPreferenceCount: item.selectedPreferenceCount,
      restaurantId: item.restaurantId,
      restaurantName: item.restaurantName,
      restaurantPhoto: item.restaurantPhoto,
      restaurantLatitude: item.restaurantLatitude,
      restaurantLongitude: item.restaurantLongitude,
      menu: item.menu,
      matchedPreferences: item.matchedPreferences,
      rank: index + 1
    }));
}
