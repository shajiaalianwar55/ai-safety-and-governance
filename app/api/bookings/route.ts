import { env } from "cloudflare:workers";
import { desc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { requests, settings } from "@/db/schema";
import { campusToday, defaults, priceChoices, statuses, venues } from "@/lib/booking";
import { getChatGPTUser } from "@/app/chatgpt-auth";

async function admin() {
  const email = (await getChatGPTUser())?.email.toLowerCase();
  return Boolean(email && env.ADMIN_EMAILS?.split(",").some((entry) => entry.trim().toLowerCase() === email));
}
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const fail = (error: string, status = 400) => json({ error }, status);

async function config() {
  const [row] = await getDb().select().from(settings).where(eq(settings.id, 1));
  return row ? { price: row.price, open: row.open, games: JSON.parse(row.games) as string[] } : defaults;
}

export async function GET(request: Request) {
  const isAdmin = await admin();
  const current = await config();
  if (new URL(request.url).searchParams.has("team")) {
    if (!isAdmin) return fail("Team access requires an authorized ChatGPT account.", 403);
    const rows = await getDb().select().from(requests).orderBy(desc(requests.createdAt));
    return json({ settings: current, rows: rows.map((row) => ({ ...row, details: JSON.parse(row.details) })) });
  }
  return json({ settings: current, isAdmin });
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value < campusToday()) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return fail("Invalid request origin.", 403);
  const raw = await request.text();
  if (raw.length > 12000) return fail("Request is too large.", 413);
  let body;
  try { body = JSON.parse(raw); } catch { return fail("Invalid submission."); }
  if (!body || typeof body !== "object") return fail("Invalid submission.");
  const db = getDb();
  if (body.action === "settings" || body.action === "status") {
    if (!(await admin())) return fail("Team access is required.", 403);
    if (body.action === "settings") {
      const { price, open, games } = body;
      if (!Number.isInteger(price) || price < 1 || price > 100000 || typeof open !== "boolean" ||
          !Array.isArray(games) || !games.length || games.length > 15 ||
          games.some((game) => typeof game !== "string" || !game.trim() || game.length > 50)) return fail("Enter a valid price and 1–15 game names.");
      const values = { price, open, games: JSON.stringify([...new Set(games.map((game: string) => game.trim()))]) };
      await db.insert(settings).values({ id: 1, ...values }).onConflictDoUpdate({ target: settings.id, set: values });
      return json({ ok: true });
    }
    if (typeof body.id !== "string" || !statuses.includes(body.status)) return fail("Invalid status.");
    try {
      const rows = await db.update(requests).set({ status: body.status }).where(eq(requests.id, body.id)).returning({ id: requests.id });
      return rows.length ? json({ ok: true }) : fail("Request not found.", 404);
    } catch (error) {
      if (String(error).includes("UNIQUE") || String((error as Error).cause).includes("UNIQUE")) return fail("A request is already confirmed for that night.", 409);
      throw error;
    }
  }
  const current = await config();
  if (!current.open) return fail("Advance requests are paused.", 409);
  if (body.price !== current.price) return fail("The pilot price changed. Reload the page and review the new price.", 409);
  const fields = ["name", "contact", "date", "alternate", "time", "group", "venue", "place", "intent", "notes"] as const;
  const values = Object.fromEntries(fields.map((key) => [key, typeof body[key] === "string" ? body[key].trim() : ""]));
  if (fields.some((key) => values[key].length > (key === "notes" ? 500 : 120))) return fail("Please shorten the details you entered.");
  if (!values.name || !/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d ()-]{8,25})$/.test(values.contact) ||
      !validDate(values.date) || (values.alternate && (!validDate(values.alternate) || values.alternate === values.date)) ||
      (values.time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(values.time)) ||
      !/^\d{1,2}$/.test(values.group) || Number(values.group) < 1 ||
      !venues.includes(values.venue) || (values.venue === "Arranged" && !values.place) ||
      !priceChoices.includes(values.intent) || body.consent !== true) return fail("Check the contact, dates, venue and acknowledgement, then try again.");
  const games = Array.isArray(body.games) ? current.games.filter((game) => body.games.includes(game)) : [];
  const id = `CK-${crypto.randomUUID().toUpperCase()}`;
  await db.insert(requests).values({ id, createdAt: new Date().toISOString(), date: values.date, price: current.price, details: JSON.stringify({ ...values, games }) });
  return json({ id }, 201);
}
