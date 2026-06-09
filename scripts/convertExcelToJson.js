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
const restaurantInfoSheet = workbook.Sheets["식당정보"];
const confirmationSheet = workbook.Sheets["확인 필요 메뉴"];

if (!mainSheet) {
  throw new Error('Missing required sheet: "메뉴별 알레르기 재료"');
}

const mainRows = XLSX.utils.sheet_to_json(mainSheet, { defval: "" });
const restaurantInfoRows = restaurantInfoSheet ? XLSX.utils.sheet_to_json(restaurantInfoSheet, { defval: "" }) : [];
const confirmationRows = confirmationSheet ? XLSX.utils.sheet_to_json(confirmationSheet, { defval: "" }) : [];

function clean(value) {
  return String(value ?? "").trim();
}

function normalizeRestaurantId(id) {
  const value = String(id ?? "").trim();
  if (value.endsWith(".0")) {
    return value.replace(".0", "");
  }
  return value;
}

function parseCoordinate(value) {
  const normalized = clean(value).replace(",", ".");
  const coordinate = Number(normalized);

  if (!Number.isFinite(coordinate) || coordinate === 0) {
    return undefined;
  }

  return coordinate;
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

function restaurantInfoKey(restaurantId, restaurantName) {
  return `${normalizeRestaurantId(restaurantId)}::${clean(restaurantName)}`;
}

function splitAllergens(value) {
  const cell = clean(value);

  if (!cell) {
    return [];
  }

  const allergens = cell
    .split(",")
    .map((item) => normalizeAllergen(item))
    .filter(Boolean);

  return [...new Set(allergens)];
}

function getCell(row, ...candidates) {
  for (const candidate of candidates) {
    if (Object.prototype.hasOwnProperty.call(row, candidate)) {
      return row[candidate];
    }
  }

  const keys = Object.keys(row);

  for (const key of keys) {
    if (candidates.some((candidate) => key.includes(candidate))) {
      return row[key];
    }
  }

  return "";
}

function normalizeCuisineType(value) {
  const cleaned = clean(value);
  const allowed = new Set(["한식", "중식", "일식", "양식", "기타"]);

  return allowed.has(cleaned) ? cleaned : "기타";
}

function normalizeStapleFood(value) {
  const cleaned = clean(value);
  const allowed = new Set(["밥", "빵", "면", "기타"]);

  return allowed.has(cleaned) ? cleaned : "기타";
}

function normalizeTemperature(value) {
  const cleaned = clean(value);

  if (cleaned === "뜨거운 음식") {
    return "따뜻한 음식";
  }

  const allowed = new Set(["따뜻한 음식", "차가운 음식", "기타"]);

  return allowed.has(cleaned) ? cleaned : "기타";
}

function normalizeSpiciness(value) {
  const cleaned = clean(value).replace(/\s+/g, "");

  if (cleaned === "안매움" || cleaned === "안매운음식") {
    return "안매움";
  }

  if (cleaned === "매움" || cleaned === "매운음식") {
    return "매움";
  }

  return "안매움";
}

function normalizeCustomerType(value) {
  const allowed = new Set(["커플", "혼밥", "가족", "특별한메뉴"]);
  const tokens = clean(value)
    .split(/[,\n/]/)
    .map((item) => clean(item))
    .filter(Boolean);

  const normalized = [...new Set(tokens.filter((token) => allowed.has(token)))];

  return normalized.length > 0 ? normalized.join(",") : undefined;
}

function normalizeAllergen(allergen) {
  const cleaned = clean(allergen);

  if (
    cleaned === "?활어초밥(어종확인)" ||
    cleaned.includes("활어초밥") ||
    cleaned.includes("어종확인")
  ) {
    return "활어";
  }

  return cleaned;
}

function serialize(value) {
  return JSON.stringify(value, null, 2);
}

const confirmationMap = new Map();
const restaurantInfoMap = new Map();

for (const row of restaurantInfoRows) {
  const restaurantId = normalizeRestaurantId(getCell(row, "식당ID"));
  const restaurantName = clean(getCell(row, "식당명", "식당"));
  const latitude = parseCoordinate(getCell(row, "위도", "위도(°)"));
  const longitude = parseCoordinate(getCell(row, "경도", "경도(°)"));
  const customerType = normalizeCustomerType(
    getCell(row, "손님유형", "손님유형\r\n (커플/혼밥/가족/특별한메뉴)")
  );

  if (!restaurantName && !restaurantId) {
    continue;
  }

  restaurantInfoMap.set(restaurantInfoKey(restaurantId, restaurantName), {
    latitude,
    longitude,
    customerType
  });
}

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
  const restaurantId = normalizeRestaurantId(row["식당ID"]);
  const menuName = clean(row["메뉴"]);

  if (!restaurantName || !menuName) {
    return;
  }

  const groupKey = `${restaurantId || restaurantName}::${restaurantName}`;
  const restaurantSlug = slugify(restaurantId || restaurantName, `restaurant-${restaurantsByKey.size + 1}`);

  if (!restaurantsByKey.has(groupKey)) {
    const restaurantInfo = restaurantInfoMap.get(restaurantInfoKey(restaurantId, restaurantName));
    const latitude = parseCoordinate(row["위도"]) ?? restaurantInfo?.latitude;
    const longitude = parseCoordinate(row["경도"]) ?? restaurantInfo?.longitude;
    const customerType = restaurantInfo?.customerType;

    restaurantsByKey.set(groupKey, {
      id: restaurantSlug,
      name: restaurantName,
      photo: `/restaurants/${restaurantId}.png`,
      ...(latitude !== undefined ? { latitude } : {}),
      ...(longitude !== undefined ? { longitude } : {}),
      ...(customerType ? { customerType } : {}),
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
    cuisineType: normalizeCuisineType(row["음식 종류"]),
    stapleFood: normalizeStapleFood(row["주식"]),
    temperature: normalizeTemperature(row["온도"]),
    spiciness: normalizeSpiciness(row["맵기"]),
    ...(restaurant.customerType ? { customerType: restaurant.customerType } : {}),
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
  cuisineType: "한식" | "중식" | "일식" | "양식" | "기타";
  stapleFood: "밥" | "빵" | "면" | "기타";
  temperature: "따뜻한 음식" | "차가운 음식" | "기타";
  spiciness: "매움" | "안매움";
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
};

export const restaurants: Restaurant[] = ${serialize(restaurants)};
`;

fs.writeFileSync(outputPath, fileContents);

console.log(`Converted ${mainRows.length} menu rows into ${restaurants.length} restaurants.`);
console.log(`Wrote ${path.relative(rootDir, outputPath)} from ${path.basename(workbookPath)}.`);
