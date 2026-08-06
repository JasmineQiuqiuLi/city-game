import {
  getSavedHotspotPositions,
  saveHotspotPositions,
} from "../../../db/hotspot-positions";

const itemIds = {
  kaiyuan: ["lion", "lotus", "swallow"],
  tianhou: ["compass", "mazu", "silk"],
  luoyang: ["pier", "lion", "oyster"],
} as const;

type Position = { x: number; y: number };

function validatePositions(value: unknown) {
  if (!value || typeof value !== "object") return null;
  const source = value as Record<string, unknown>;
  const result: Record<string, Record<string, Position>> = {};

  for (const [spotId, ids] of Object.entries(itemIds)) {
    const spot = source[spotId];
    if (!spot || typeof spot !== "object") return null;
    result[spotId] = {};
    for (const itemId of ids) {
      const position = (spot as Record<string, unknown>)[itemId];
      if (!position || typeof position !== "object") return null;
      const { x, y } = position as Record<string, unknown>;
      if (
        typeof x !== "number" ||
        typeof y !== "number" ||
        !Number.isFinite(x) ||
        !Number.isFinite(y) ||
        x < 0 ||
        x > 100 ||
        y < 0 ||
        y > 100
      ) {
        return null;
      }
      result[spotId][itemId] = { x, y };
    }
  }

  return result;
}

export async function GET() {
  try {
    return Response.json({ positions: await getSavedHotspotPositions() });
  } catch {
    return Response.json({ positions: null });
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { positions?: unknown };
    const positions = validatePositions(body.positions);
    if (!positions) {
      return Response.json({ error: "Invalid hotspot coordinates" }, { status: 400 });
    }
    await saveHotspotPositions(positions);
    return Response.json({ positions });
  } catch {
    return Response.json({ error: "Unable to save hotspot coordinates" }, { status: 500 });
  }
}
