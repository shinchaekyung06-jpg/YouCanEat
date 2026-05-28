import type { Restaurant } from "@/types/restaurant";

export function filterRestaurantsByAllergens(
  restaurants: Restaurant[],
  selectedAllergens: string[]
): Restaurant[] {
  if (selectedAllergens.length === 0) {
    return restaurants;
  }

  return restaurants
    .map((restaurant) => {
      const safeMenus = restaurant.menus.filter((menu) => {
        return !menu.allergens.some((allergen) => selectedAllergens.includes(allergen));
      });

      return {
        ...restaurant,
        menus: safeMenus
      };
    })
    .filter((restaurant) => restaurant.menus.length > 0);
}
