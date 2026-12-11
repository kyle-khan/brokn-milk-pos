/* Online sync for the register (thread #6, Dec 11 2026).
   Cloudflare Pages Function + D1 database bound as DB. Each shop's data is kept apart by shop id
   (env.SHOP, default "brokn-milk"), so other shops' sites can share the same database later.
   Sign-in is email + password (PBKDF2, salted); a signed-in device keeps a random token, stored here only as a hash.
   Never takes payments or talks to any card machine or CPOS system. */

const ITER = 100000; // PBKDF2 rounds (Workers' maximum)
const MAX_ROWS = 500; // rows per push

const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS users (email TEXT PRIMARY KEY, salt TEXT NOT NULL, pwh TEXT NOT NULL, shops TEXT NOT NULL, created INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS sessions (th TEXT PRIMARY KEY, email TEXT NOT NULL, created INTEGER NOT NULL, seen INTEGER NOT NULL, device TEXT)",
  "CREATE TABLE IF NOT EXISTS shopver (shop TEXT PRIMARY KEY, ver INTEGER NOT NULL)",
  "CREATE TABLE IF NOT EXISTS rows (shop TEXT NOT NULL, k TEXT NOT NULL, ver INTEGER NOT NULL, data TEXT, deleted INTEGER NOT NULL DEFAULT 0, ts INTEGER NOT NULL, by TEXT, PRIMARY KEY (shop, k))",
  "CREATE INDEX IF NOT EXISTS rows_ver ON rows (shop, ver)",
  "CREATE TABLE IF NOT EXISTS fails (email TEXT PRIMARY KEY, n INTEGER NOT NULL, until INTEGER NOT NULL)"
];
let ready = false;
async function init(db) {
  if (ready) return;
  await db.batch(SCHEMA.map((s) => db.prepare(s)));
  ready = true;
}

function json(o, status = 200) {
  return new Response(JSON.stringify(o), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" }
  });
}
const err = (msg, status = 400) => json({ error: msg }, status);

const enc = new TextEncoder();
function hex(buf) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function rand(n) {
  return hex(crypto.getRandomValues(new Uint8Array(n)));
}
async function sha(s) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
}
async function pbkdf2(pw, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITER }, key, 256);
  return hex(bits);
}
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const normEmail = (e) => String(e || "").trim().toLowerCase();
const okEmail = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) && e.length <= 200;
const okPw = (p) => typeof p === "string" && p.length >= 8 && p.length <= 200;
const canShop = (u, shop) => u.shops.includes("*") || u.shops.includes(shop);
const isBoss = (u) => u.shops.includes("*");

async function newSession(db, email, device) {
  const token = rand(32);
  const now = Date.now();
  await db.prepare("INSERT INTO sessions (th, email, created, seen, device) VALUES (?, ?, ?, ?, ?)")
    .bind(await sha(token), email, now, now, String(device || "").slice(0, 80)).run();
  return token;
}

async function auth(req, db) {
  const h = req.headers.get("authorization") || "";
  const m = /^Bearer ([0-9a-f]{64})$/.exec(h);
  if (!m) return null;
  const th = await sha(m[1]);
  const s = await db.prepare("SELECT s.email, s.seen, u.shops FROM sessions s JOIN users u ON u.email = s.email WHERE s.th = ?").bind(th).first();
  if (!s) return null;
  const now = Date.now();
  if (now - s.seen > 3600e3) await db.prepare("UPDATE sessions SET seen = ? WHERE th = ?").bind(now, th).run();
  return { email: s.email, shops: JSON.parse(s.shops), th };
}

async function body(req) {
  try {
    return await req.json();
  } catch (e) {
    return {};
  }
}

async function login(db, b) {
  const email = normEmail(b.email);
  const now = Date.now();
  const f = await db.prepare("SELECT n, until FROM fails WHERE email = ?").bind(email).first();
  if (f && f.until > now) return err("Too many tries. Wait 15 minutes and try again.", 429);
  const u = await db.prepare("SELECT * FROM users WHERE email = ?").bind(email).first();
  const pwh = await pbkdf2(String(b.password || ""), u ? u.salt : "no-such-user");
  if (!u || !same(pwh, u.pwh)) {
    const n = (f ? f.n : 0) + 1;
    await db.prepare("INSERT INTO fails (email, n, until) VALUES (?, ?, ?) ON CONFLICT(email) DO UPDATE SET n = excluded.n, until = excluded.until")
      .bind(email, n >= 8 ? 0 : n, n >= 8 ? now + 15 * 60e3 : 0).run();
    return err("Wrong email or password.", 401);
  }
  if (f) await db.prepare("DELETE FROM fails WHERE email = ?").bind(email).run();
  const token = await newSession(db, email, b.device);
  return json({ token, email, shops: JSON.parse(u.shops) });
}

async function makeUser(db, email, password, shops) {
  const salt = rand(16);
  await db.prepare("INSERT INTO users (email, salt, pwh, shops, created) VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET salt = excluded.salt, pwh = excluded.pwh, shops = excluded.shops")
    .bind(email, salt, await pbkdf2(password, salt), JSON.stringify(shops), Date.now()).run();
}

export async function onRequest(ctx) {
  const { request: req, env } = ctx;
  const db = env.DB;
  if (!db) return err("The database isn't connected yet (D1 binding DB).", 503);
  await init(db);
  const shop = String(env.SHOP || "brokn-milk");
  const url = new URL(req.url);
  const path = url.pathname.replace(/^\/api\/?/, "").replace(/\/$/, "");
  const M = req.method;

  if (path === "status" && M === "GET") {
    const n = await db.prepare("SELECT COUNT(*) AS n FROM users").first();
    return json({ shop, needsSetup: !n.n });
  }

  // First account only: needs the SETUP_CODE secret set in Cloudflare. That account can see every shop.
  if (path === "setup" && M === "POST") {
    const b = await body(req);
    const n = await db.prepare("SELECT COUNT(*) AS n FROM users").first();
    if (n.n) return err("Setup is already done. Sign in instead.", 403);
    if (!env.SETUP_CODE || !same(String(b.code || ""), String(env.SETUP_CODE))) return err("That setup code isn't right.", 403);
    const email = normEmail(b.email);
    if (!okEmail(email)) return err("Type a real email address.");
    if (!okPw(b.password)) return err("Use a password of at least 8 characters.");
    await makeUser(db, email, b.password, ["*"]);
    const token = await newSession(db, email, b.device);
    return json({ token, email, shops: ["*"] });
  }

  if (path === "login" && M === "POST") return login(db, await body(req));

  const u = await auth(req, db);
  if (!u) return err("Signed out. Sign in again.", 401);

  if (path === "logout" && M === "POST") {
    await db.prepare("DELETE FROM sessions WHERE th = ?").bind(u.th).run();
    return json({ ok: true });
  }
  if (path === "me" && M === "GET") return json({ email: u.email, shops: u.shops, shop, boss: isBoss(u) });

  if (path === "password" && M === "POST") {
    const b = await body(req);
    const row = await db.prepare("SELECT salt, pwh FROM users WHERE email = ?").bind(u.email).first();
    if (!same(await pbkdf2(String(b.old || ""), row.salt), row.pwh)) return err("Your current password isn't right.", 403);
    if (!okPw(b.password)) return err("Use a password of at least 8 characters.");
    const salt = rand(16);
    await db.batch([
      db.prepare("UPDATE users SET salt = ?, pwh = ? WHERE email = ?").bind(salt, await pbkdf2(b.password, salt), u.email),
      db.prepare("DELETE FROM sessions WHERE email = ? AND th != ?").bind(u.email, u.th)
    ]);
    return json({ ok: true });
  }

  // Logins: only an all-shops account (Kyle) can list, add or remove them.
  if (path === "users") {
    if (!isBoss(u)) return err("Only the main account can manage logins.", 403);
    if (M === "GET") {
      const r = await db.prepare("SELECT email, shops, created FROM users ORDER BY created").all();
      return json({ users: r.results.map((x) => ({ email: x.email, shops: JSON.parse(x.shops), created: x.created })) });
    }
    if (M === "POST") {
      const b = await body(req);
      const email = normEmail(b.email);
      if (!okEmail(email)) return err("Type a real email address.");
      if (!okPw(b.password)) return err("Use a password of at least 8 characters.");
      const shops = Array.isArray(b.shops) && b.shops.length ? b.shops.map(String).slice(0, 50) : [shop];
      if (email === u.email && !shops.includes("*")) return err("You can't take away your own access.");
      await makeUser(db, email, b.password, shops);
      await db.prepare("DELETE FROM sessions WHERE email = ?").bind(email).run();
      return json({ ok: true });
    }
    if (M === "DELETE") {
      const email = normEmail(url.searchParams.get("email"));
      if (email === u.email) return err("You can't remove your own login.");
      await db.batch([
        db.prepare("DELETE FROM sessions WHERE email = ?").bind(email),
        db.prepare("DELETE FROM users WHERE email = ?").bind(email)
      ]);
      return json({ ok: true });
    }
  }

  if (!canShop(u, shop)) return err("This login can't open this shop.", 403);

  // Pull: every row changed after version `since`.
  if (path === "sync" && M === "GET") {
    const since = Math.max(0, parseInt(url.searchParams.get("since") || "0", 10) || 0);
    const v = await db.prepare("SELECT ver FROM shopver WHERE shop = ?").bind(shop).first();
    const r = await db.prepare("SELECT k, ver, data, deleted FROM rows WHERE shop = ? AND ver > ? ORDER BY ver").bind(shop, since).all();
    return json({ ver: v ? v.ver : 0, rows: r.results.map((x) => ({ k: x.k, ver: x.ver, d: x.deleted ? null : x.data })) });
  }

  // Push: the device's changed rows. The last push wins (the device that changed something keeps its change).
  if (path === "sync" && M === "POST") {
    const b = await body(req);
    const rows = Array.isArray(b.rows) ? b.rows : [];
    if (!rows.length) return json({ ver: null });
    if (rows.length > MAX_ROWS) return err("Too many changes in one go.", 413);
    const now = Date.now();
    const st = [db.prepare("INSERT INTO shopver (shop, ver) VALUES (?, 1) ON CONFLICT(shop) DO UPDATE SET ver = ver + 1").bind(shop)];
    for (const r of rows) {
      const k = String(r.k || "");
      if (!/^[a-z]:[A-Za-z0-9_.\-]{1,80}$/.test(k)) return err("Bad row name.");
      const del = r.d === null || r.d === undefined;
      if (!del && (typeof r.d !== "string" || r.d.length > 1e6)) return err("Row too big.", 413);
      st.push(db.prepare("INSERT INTO rows (shop, k, ver, data, deleted, ts, by) VALUES (?1, ?2, (SELECT ver FROM shopver WHERE shop = ?1), ?3, ?4, ?5, ?6) ON CONFLICT(shop, k) DO UPDATE SET ver = excluded.ver, data = excluded.data, deleted = excluded.deleted, ts = excluded.ts, by = excluded.by")
        .bind(shop, k, del ? null : r.d, del ? 1 : 0, now, u.email));
    }
    st.push(db.prepare("SELECT ver FROM shopver WHERE shop = ?").bind(shop));
    const out = await db.batch(st);
    return json({ ver: out[out.length - 1].results[0].ver });
  }

  return err("Not found.", 404);
}
