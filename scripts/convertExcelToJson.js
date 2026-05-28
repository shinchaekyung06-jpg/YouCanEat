/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

const rootDir = path.resolve(__dirname, "..");
const workbookCandidates = [
  path.join(rootDir, "bitgaram_allergy_db.xlsx"),
  path.join(rootDir, "bitgaram_allergy_db.xlsx.xlsx")
];
const workbookPath = workbookCandidates.find((candidate) => fs.existsSync(candidate));
const outputPath = path.join(rootDir, "src", "data", "restaurants.ts");

if (!workbookPath) {
  throw new Error("Could not find bitgaram_allergy_db.xlsx in the project root.");
}

const workbook = XLSX.readFile(workbookPath);
const mainSheet = workbook.Sheets["메뉴별 알레르기 재료"];
const confirmationSheet = workbook.Sheets["확인 필요 메뉴"];

if (!mainSheet) {
  throw new Error('Missing required sheet: "메뉴별 알레르기 재료"');
}

const mainRows = XLSX.utils.sheet_to_json(mainSheet, { defval: "" });
const confirmationRows = confirmationSheet ? XLSX.utils.sheet_to_json(confirmationSheet, { defval: "" }) : [];

function clean(value) {
  return String(value ?? "").trim();
}

function slugify(value, fallback) {
  const slug = clean(value)
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || fallback;
}

function confirmationKey(restaurantName, menuName) {
  return `${clean(restaurantName)}::${clean(menuName)}`;
}

function splitAllergens(value) {
  const cell = clean(value);

  if (!cell) {
    return [];
  }

  return cell
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function serialize(value) {
  return JSON.stringify(value, null, 2);
}

const confirmationMap = new Map();

for (const row of confirmationRows) {
  const restaurantName = clean(row["식당"]);
  const menuName = clean(row["메뉴"]);

  if (!restaurantName || !menuName) {
    continue;
  }

  confirmationMap.set(confirmationKey(restaurantName, menuName), {
    question: clean(row["확인 요청 사항"])
  });
}

const restaurantsByKey = new Map();

mainRows.forEach((row, index) => {
  const restaurantName = clean(row["식당"]);
  const restaurantId = clean(row["식당ID"]);
  const menuName = clean(row["메뉴"]);

  if (!restaurantName || !menuName) {
    return;
  }

  const groupKey = `${restaurantId || restaurantName}::${restaurantName}`;
  const restaurantSlug = slugify(restaurantId || restaurantName, `restaurant-${restaurantsByKey.size + 1}`);

  if (!restaurantsByKey.has(groupKey)) {
    restaurantsByKey.set(groupKey, {
      id: restaurantSlug,
      name: restaurantName,
      photo: "/restaurants/placeholder.jpg",
      menus: []
    });
  }

  const restaurant = restaurantsByKey.get(groupKey);
  const confirmation = confirmationMap.get(confirmationKey(restaurantName, menuName));
  const description = clean(row["메뉴 설명"]);
  const note = clean(row["비고"]);

  restaurant.menus.push({
    id: `${restaurant.id}-${slugify(menuName, "menu")}-${index + 1}`,
    name: menuName,
    ...(description ? { description } : {}),
    allergens: splitAllergens(row["알레르기 유발 핵심 재료"]),
    ...(note ? { note } : {}),
    needsConfirmation: Boolean(confirmation),
    ...(confirmation?.question ? { confirmationQuestion: confirmation.question } : {})
  });
});

const restaurants = Array.from(restaurantsByKey.values());

const fileContents = `export type MenuItem = {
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

export const restaurants: Restaurant[] = ${serialize(restaurants)};
`;

fs.writeFileSync(outputPath, fileContents);

console.log(`Converted ${mainRows.length} menu rows into ${restaurants.length} restaurants.`);
console.log(`Wrote ${path.relative(rootDir, outputPath)} from ${path.basename(workbookPath)}.`);
