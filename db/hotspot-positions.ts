import { env } from "cloudflare:workers";

const HOTSPOT_KEY = "hotspot-positions";

async function ensureSettingsTable() {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )
  `).run();
}

export async function getSavedHotspotPositions(): Promise<unknown | null> {
  await ensureSettingsTable();
  const row = await env.DB.prepare(
    "SELECT value FROM app_settings WHERE key = ?",
  ).bind(HOTSPOT_KEY).first<{ value: string }>();

  return row ? JSON.parse(row.value) : null;
}

export async function saveHotspotPositions(positions: unknown) {
  await ensureSettingsTable();
  await env.DB.prepare(`
    INSERT INTO app_settings (key, value, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET
      value = excluded.value,
      updated_at = excluded.updated_at
  `)
    .bind(HOTSPOT_KEY, JSON.stringify(positions), new Date().toISOString())
    .run();
}
