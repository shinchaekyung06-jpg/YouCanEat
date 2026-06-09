type TransitMapUrlInput = {
  startLat: number;
  startLng: number;
  destinationLat: number;
  destinationLng: number;
  restaurantName: string;
};

function encodeSearchQuery(restaurantName: string) {
  return encodeURIComponent(`${restaurantName} 빛가람동`);
}

export function createTransitFallbackMapUrl(restaurantName: string) {
  return `https://map.kakao.com/link/search/${encodeSearchQuery(restaurantName)}`;
}

export function createTransitMapUrl({
  startLat,
  startLng,
  destinationLat,
  destinationLng,
  restaurantName
}: TransitMapUrlInput) {
  const hasValidCoordinates = [startLat, startLng, destinationLat, destinationLng].every(Number.isFinite);

  if (!hasValidCoordinates) {
    return createTransitFallbackMapUrl(restaurantName);
  }

  const params = new URLSearchParams({
    sp: `${startLat},${startLng}`,
    ep: `${destinationLat},${destinationLng}`,
    by: "publictransit"
  });

  return `https://m.map.kakao.com/scheme/route?${params.toString()}`;
}
