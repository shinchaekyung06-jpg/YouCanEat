import { getMenuPreferenceMatch } from "@/lib/rankMenus";
import type { Preferences, RecommendedRestaurant, Restaurant } from "@/types/restaurant";

export function filterRestaurantsByAllergens(
  restaurants: Restaurant[],
  selectedAllergens: string[],
  preferences: Preferences,
  searchQuery = ""
): RecommendedRestaurant[] {
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

  return restaurants
    .map((restaurant, originalIndex) => {
      const safeMenus = restaurant.menus.filter((menu) => {
        return !menu.allergens.some((allergen) => selectedAllergens.includes(allergen));
      });
      const restaurantMatchesSearch = normalizedQuery
        ? restaurant.name.toLocaleLowerCase().includes(normalizedQuery)
        : true;
      const matchingMenus = normalizedQuery && !restaurantMatchesSearch
        ? safeMenus.filter((menu) => menu.name.toLocaleLowerCase().includes(normalizedQuery))
        : safeMenus;
      const sortedMenus = matchingMenus
        .map((menu) => ({
          ...menu,
          ...getMenuPreferenceMatch(menu, preferences)
        }))
        .sort((a, b) => {
          const matchRateDifference = (b.matchRate ?? 0) - (a.matchRate ?? 0);

          if (matchRateDifference !== 0) {
            return matchRateDifference;
          }

          return a.name.localeCompare(b.name, "ko");
        });
      const bestMatchRate = sortedMenus.reduce((best, menu) => Math.max(best, menu.matchRate ?? 0), 0);
      const highMatchMenuCount = sortedMenus.filter((menu) => (menu.matchRate ?? 0) >= 50).length;

      return {
        ...restaurant,
        menus: sortedMenus,
        availableMenuCount: safeMenus.length,
        bestMatchRate,
        highMatchMenuCount,
        originalIndex
      };
    })
    .filter((restaurant) => restaurant.menus.length > 0)
    .sort((a, b) => {
      if (b.bestMatchRate !== a.bestMatchRate) {
        return b.bestMatchRate - a.bestMatchRate;
      }

      if (b.highMatchMenuCount !== a.highMatchMenuCount) {
        return b.highMatchMenuCount - a.highMatchMenuCount;
      }

      return a.originalIndex - b.originalIndex;
    });
}
