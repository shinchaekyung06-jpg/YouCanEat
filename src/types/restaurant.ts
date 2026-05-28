export type Allergen = string;

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  allergens: string[];
  note?: string;
  needsConfirmation: boolean;
  confirmationQuestion?: string;
};

export type Restaurant = {
  id: string;
  name: string;
  photo: string;
  menus: MenuItem[];
};
