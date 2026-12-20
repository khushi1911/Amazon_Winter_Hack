// MOCK AI: rule-based "Need-to-Mission" so the whole app works without AWS.
// Output shape = the same shape Bedrock must return (see bedrockAI.js).

const ITEM_KEYWORDS = {
  blanket:  { category: "warmth", label: "Blankets" },
  blankets: { category: "warmth", label: "Blankets" },
  sweater:  { category: "warmth", label: "Warm clothes" },
  jacket:   { category: "warmth", label: "Warm clothes" },
  clothes:  { category: "warmth", label: "Clothes" },
  shoes:    { category: "warmth", label: "Shoes" },
  food:     { category: "food",   label: "Food" },
  meals:    { category: "food",   label: "Meals" },
  rice:     { category: "food",   label: "Rice" },
  toys:     { category: "essentials", label: "Toys" },
  books:    { category: "essentials", label: "Books" },
};

const HIGH_URGENCY = ["urgent", "asap", "tonight", "today", "immediately", "emergency"];
const MED_URGENCY = ["tomorrow", "this week", "soon"];

function detectUrgency(text) {
  if (HIGH_URGENCY.some((w) => text.includes(w))) return "high";
  if (MED_URGENCY.some((w) => text.includes(w))) return "medium";
  return "low";
}

function detectLocation(text) {
  // Looks for "in Indiranagar", "at Koramangala" etc.
  const m = text.match(/\b(?:in|at|near)\s+([a-z][a-z\s]{2,30}?)(?:[,.]|\s+(?:need|needs|for|we|by)|$)/i);
  return m ? m[1].trim() : null;
}

function detectItems(text) {
  const items = [];
  const seen = new Set();
  const words = text.split(/\s+/);
  words.forEach((w, i) => {
    const key = w.replace(/[^a-z]/g, "");
    const info = ITEM_KEYWORDS[key];
    if (!info || seen.has(info.label)) return;
    seen.add(info.label);
    // Look up to 2 words BEFORE the item for a number ("50 blankets", "50 warm blankets")
    let qty = 1;
    for (let j = Math.max(0, i - 2); j < i; j++) {
      const n = parseInt(words[j], 10);
      if (!isNaN(n)) qty = n;
    }
    items.push({ name: info.label, category: info.category, quantity: qty });
  });
  return items;
}

export async function parseRequest({ text, location }) {
  const lower = (text || "").toLowerCase();
  const items = detectItems(lower);
  const urgency = detectUrgency(lower);
  const place = detectLocation(text || "") || location?.name || "Unknown";

  const missions = [];
  for (const item of items) {
    if (item.category === "food") {
      missions.push({
        type: "food_rescue", module: "Leftover Legends",
        title: `Arrange ${item.quantity} ${item.name}`, needs: item.name, quantity: item.quantity,
      });
    } else {
      missions.push({
        type: "donation", module: "Warmth Exchange",
        title: `Donate ${item.quantity} ${item.name}`, needs: item.name, quantity: item.quantity,
      });
    }
  }
  if (missions.length > 0) {
    missions.push({ type: "volunteer", module: "Volunteers", title: "Collect and distribute items", needs: "volunteer", quantity: 1 });
    const totalQty = items.reduce((s, i) => s + i.quantity, 0);
    if (totalQty >= 20) {
      missions.push({ type: "paid_task", module: "FestiveHands", title: "Transport items to the community", needs: "transport", quantity: 1, paid: true });
    }
  }

  return {
    summary: items.length
      ? `Request for ${items.map((i) => `${i.quantity} ${i.name}`).join(", ")} in ${place}`
      : "Could not understand the request. Please add more details.",
    urgency,
    location: { name: place, lat: location?.lat ?? null, lng: location?.lng ?? null },
    items,
    missions,
    source: "mock",
  };
}
