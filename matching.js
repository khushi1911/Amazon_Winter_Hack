// SMART KINDNESS MATCHING
// Score (0 to 100) = category fit + distance + urgency/availability + reliability.

const WEIGHTS = { category: 40, distance: 30, availability: 20, reliability: 10 };

export function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// provider = { id, name, kind: "donor"|"volunteer"|"restaurant"|"worker",
//              offers: ["Blankets"], lat, lng, availableNow: bool, capacity: number, rating: 0..5 }
// mission  = { type, needs, quantity }
export function scoreProvider(mission, provider, requestLocation, urgency) {
  const reasons = [];

  // 1) Category: does the provider offer what the mission needs?
  const needs = (mission.needs || "").toLowerCase();
  const offersMatch = provider.offers.some(
    (o) => o.toLowerCase().includes(needs) || needs.includes(o.toLowerCase())
  );
  const typeMatch =
    (mission.type === "volunteer" && provider.kind === "volunteer") ||
    (mission.type === "paid_task" && provider.kind === "worker") ||
    (mission.type === "food_rescue" && provider.kind === "restaurant") ||
    (mission.type === "donation" && provider.kind === "donor");
  const categoryScore = offersMatch || typeMatch ? 1 : 0;
  if (categoryScore) reasons.push(offersMatch ? `Offers ${mission.needs}` : `Right kind of helper (${provider.kind})`);
  if (!categoryScore) return { score: 0, reasons: ["Not relevant"], distanceKm: null };

  // 2) Distance: closer is better (smooth decay, ~half score at 5 km)
  let distanceScore = 0.5;
  let distanceKm = null;
  if (requestLocation?.lat != null && provider.lat != null) {
    distanceKm = haversineKm(requestLocation, provider);
    distanceScore = 1 / (1 + distanceKm / 5);
    reasons.push(`${distanceKm.toFixed(1)} km away`);
  }

  // 3) Availability and urgency
  let availabilityScore = provider.availableNow ? 1 : 0.4;
  if (urgency === "high" && !provider.availableNow) availabilityScore = 0.1;
  if (provider.availableNow) reasons.push("Available now");

  // 4) Capacity and reliability
  const capacityOk = provider.capacity == null || provider.capacity >= (mission.quantity || 1);
  const rating = (provider.rating ?? 3) / 5;
  const reliabilityScore = capacityOk ? rating : rating * 0.5;
  if (!capacityOk) reasons.push("May only cover part of the quantity");

  const score =
    categoryScore * WEIGHTS.category +
    distanceScore * WEIGHTS.distance +
    availabilityScore * WEIGHTS.availability +
    reliabilityScore * WEIGHTS.reliability;

  return { score: Math.round(score), reasons, distanceKm };
}

// Returns the top N matches for each mission = the "Kindness Chain" plan.
export function matchMissions(parsedRequest, providers, topN = 3) {
  return parsedRequest.missions.map((mission) => {
    const ranked = providers
      .map((p) => ({ provider: p, ...scoreProvider(mission, p, parsedRequest.location, parsedRequest.urgency) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, topN)
      .map((r) => ({
        providerId: r.provider.id,
        name: r.provider.name,
        score: r.score,
        distanceKm: r.distanceKm,
        reasons: r.reasons,
      }));
    return { mission, matches: ranked };
  });
}
