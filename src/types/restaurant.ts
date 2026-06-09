export type Allergen = string;

export type CuisineType = "한식" | "중식" | "일식" | "양식";
export type StapleFood = "밥" | "빵" | "면" | "기타";
export type MenuTemperature = "따뜻한 음식" | "차가운 음식" | "뜨거운 음식";
export type MenuSpiciness = "매움" | "안매움";
export type CustomerType = "커플" | "혼밥" | "가족" | "친목";

export type PreferenceChoice<T extends string> = T | "상관없음";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  allergens: string[];
  cuisineType: CuisineType;
  stapleFood: StapleFood;
  temperature: MenuTemperature;
  spiciness: MenuSpiciness;
  customerType?: string;
  note?: string;
  needsConfirmation: boolean;
  confirmationQuestion?: string;
};

export type Restaurant = {
  id: string;
  name: string;
  photo: string;
  latitude?: number;
  longitude?: number;
  customerType?: string;
  menus: MenuItem[];
  availableMenuCount?: number;
};

export type RestaurantMenuWithMatch = MenuItem & {
  score: number;
  maxPossibleScore: number;
  matchRate: number | null;
  matchedPreferenceCount: number;
  selectedPreferenceCount: number;
  matchedPreferences: string[];
};

export type RecommendedRestaurant = Omit<Restaurant, "menus"> & {
  menus: RestaurantMenuWithMatch[];
  bestMatchRate: number;
  highMatchMenuCount: number;
  originalIndex: number;
};

export type Preferences = {
  cuisineType: PreferenceChoice<CuisineType>[];
  stapleFood: PreferenceChoice<StapleFood>[];
  temperature: PreferenceChoice<MenuTemperature>[];
  spiciness: PreferenceChoice<MenuSpiciness>[];
  customerType: PreferenceChoice<CustomerType>[];
};
