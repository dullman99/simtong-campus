// 심통 힐링캠퍼스 방 서버 (Cloudflare Worker + Durable Object)
// - 한 방 = Durable Object 하나, 정원 100명. 차면 다음 방으로.
// - 위치·방향·자세만 주고받음. 이름·글·IP는 저장하지 않음.
// - 자리(방석·매트·관람석 등)는 먼저 앉은 사람만 승인.
import { DurableObject } from "cloudflare:workers";

const ROOM_CAP = 100;      // 한 방 정원
const MAX_ROOMS = 20;      // 방 번호 1~20
const MAX_MSG = 512;       // 메시지 최대 길이(바이트)
const MAX_RATE = 12;       // 1초에 받는 최대 메시지 수 (넘으면 버림)
const WORLD = 90;          // 좌표 허용 범위 (-90 ~ 90 m)
const POSES = new Set(["w", "s", "l", "i"]); // 걷기, 앉기, 눕기, 방 안
const SEAT_RE = /^[a-z0-9_-]{1,32}$/;

function rid() {
  const a = new Uint8Array(6);
  crypto.getRandomValues(a);
  return Array.from(a, b => (b % 36).toString(36)).join("");
}
const num = (v, lim) => (typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= lim ? Math.round(v * 100) / 100 : null);

export class Room extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.rate = new Map(); // ws -> {t, n}  (메모리만, 잠들면 초기화돼도 무방)
  }

  // 지금 방에 있는 인원 (방 배정용)
  async count() {
    return this.ctx.getWebSockets().length;
  }

  seats() {
    const m = new Map();
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a && a.seat) m.set(a.seat, a.id);
    }
    return m;
  }

  others(ws, data) {
    for (const w of this.ctx.getWebSockets()) {
      if (w !== ws) { try { w.send(data); } catch (e) {} }
    }
  }

  async fetch(request) {
    if (request.headers.get("Upgrade") !== "websocket") return new Response("expected websocket", { status: 426 });
    const url = new URL(request.url);
    const room = url.searchParams.get("room") || "1";
    if (this.ctx.getWebSockets().length >= ROOM_CAP) return new Response("full", { status: 409 });

    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    const me = { id: rid(), room, s: null, seat: null };
    server.serializeAttachment(me);

    const peers = [];
    for (const w of this.ctx.getWebSockets()) {
      if (w === server) continue;
      const a = w.deserializeAttachment();
      if (a && a.s) peers.push({ i: a.id, ...a.s, k: a.seat || undefined });
      else if (a) peers.push({ i: a.id, k: a.seat || undefined });
    }
    server.send(JSON.stringify({ t: "hi", id: me.id, room, cap: ROOM_CAP, peers }));
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    if (typeof message !== "string" || message.length > MAX_MSG || new TextEncoder().encode(message).byteLength > MAX_MSG) return; // 12/28: 바이트로 검사
    // 너무 자주 보내면 버림
    const now = Date.now();
    let r = this.rate.get(ws);
    if (!r || now - r.t > 1000) { r = { t: now, n: 0 }; this.rate.set(ws, r); }
    if (++r.n > MAX_RATE) return;

    let m;
    try { m = JSON.parse(message); } catch (e) { return; }
    if (!m || typeof m !== "object") return;
    const a = ws.deserializeAttachment();
    if (!a) return;

    if (m.t === "s") { // 위치·방향·자세
      const x = num(m.x, WORLD), z = num(m.z, WORLD), y = num(m.y, 10), h = num(m.h ?? 0, 20);
      const p = POSES.has(m.p) ? m.p : "w";
      if (x === null || z === null || y === null || h === null) return;
      a.s = { x, z, y, h, p };
      ws.serializeAttachment(a);
      this.others(ws, JSON.stringify({ t: "s", i: a.id, x, z, y, h, p }));
    } else if (m.t === "seat") { // 자리 요청
      const k = m.k;
      if (typeof k !== "string" || !SEAT_RE.test(k)) return;
      const taken = this.seats();
      const owner = taken.get(k);
      if (owner && owner !== a.id) { ws.send(JSON.stringify({ t: "seatNo", k })); return; }
      if (a.seat && a.seat !== k) this.others(ws, JSON.stringify({ t: "seatFree", k: a.seat }));
      a.seat = k;
      ws.serializeAttachment(a);
      ws.send(JSON.stringify({ t: "seatOk", k }));
      this.others(ws, JSON.stringify({ t: "seatTaken", k, i: a.id }));
    } else if (m.t === "unseat") { // 자리에서 일어남
      if (!a.seat) return;
      const k = a.seat;
      a.seat = null;
      ws.serializeAttachment(a);
      this.others(ws, JSON.stringify({ t: "seatFree", k }));
    }
  }

  leave(ws) {
    const a = ws.deserializeAttachment();
    this.rate.delete(ws);
    if (!a) return;
    if (a.seat) this.others(ws, JSON.stringify({ t: "seatFree", k: a.seat }));
    this.others(ws, JSON.stringify({ t: "bye", i: a.id }));
    ws.serializeAttachment(null);
  }

  async webSocketClose(ws, code, reason) {
    this.leave(ws);
    try {
      if (code >= 1000 && code < 5000 && ![1004, 1005, 1006, 1015].includes(code)) ws.close(code, reason);
      else ws.close();
    } catch (e) {}
  }

  async webSocketError(ws) {
    this.leave(ws);
  }
}

const TEST_PAGE = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>방 서버 확인</title>\n<style>body{font:16px/1.6 system-ui,sans-serif;margin:20px;background:#f6f4ef;color:#223}h1{font-size:20px}li{margin:4px 0}.p{color:#1a7f37}.f{color:#c62828;font-weight:700}#sum{font-size:18px;font-weight:700;margin-top:14px}</style></head>\n<body><h1>심통 방 서버 확인</h1><p>자동으로 시험합니다. 10초 정도 기다려 주세요.</p><ul id=\"out\"></ul><div id=\"sum\"></div>\n<script>\n(async () => {\n  const out = document.getElementById(\"out\"); let bad = 0;\n  const ok = (c, m) => { const li = document.createElement(\"li\"); li.className = c ? \"p\" : \"f\"; li.textContent = (c ? \"통과  \" : \"실패  \") + m; out.appendChild(li); if (!c) bad++; };\n  const U = (location.protocol === \"https:\" ? \"wss://\" : \"ws://\") + location.host + \"/ws\";\n  const sleep = ms => new Promise(r => setTimeout(r, ms));\n  const open = () => new Promise((res, rej) => { const t0 = performance.now(); const ws = new WebSocket(U); const c = { ws, got: [] };\n    ws.onmessage = e => { const m = JSON.parse(e.data); c.got.push(m); if (m.t === \"hi\") { c.id = m.id; c.room = m.room; c.ms = Math.round(performance.now() - t0); res(c); } };\n    ws.onerror = () => rej(new Error(\"연결 실패\")); setTimeout(() => rej(new Error(\"시간 초과\")), 8000); });\n  try {\n    const A = await open(); ok(true, \"접속 1 연결 (\" + A.ms + \"ms, \" + A.room + \"번 방)\");\n    const B = await open(); ok(true, \"접속 2 연결 (\" + B.ms + \"ms)\");\n    const t1 = performance.now();\n    A.ws.send(JSON.stringify({ t: \"s\", x: 3.21, z: -10, y: 0.5, p: \"w\" }));\n    let s = null; for (let i = 0; i < 40 && !s; i++) { await sleep(50); s = B.got.find(m => m.t === \"s\" && m.i === A.id); }\n    ok(!!s && s.x === 3.21, \"위치 전달\" + (s ? \" (\" + Math.round(performance.now() - t1) + \"ms)\" : \"\"));\n    A.ws.send(JSON.stringify({ t: \"seat\", k: \"test-seat\" })); await sleep(400);\n    B.ws.send(JSON.stringify({ t: \"seat\", k: \"test-seat\" })); await sleep(600);\n    ok(A.got.some(m => m.t === \"seatOk\"), \"먼저 앉은 사람 자리 얻음\");\n    ok(B.got.some(m => m.t === \"seatNo\"), \"같은 자리는 두 번째 사람 거절\");\n    A.ws.close(); await sleep(700);\n    ok(B.got.some(m => m.t === \"seatFree\" && m.k === \"test-seat\"), \"나가면 자리 비워짐\");\n    ok(B.got.some(m => m.t === \"bye\" && m.i === A.id), \"나간 사람 알림\");\n    B.ws.close();\n  } catch (e) { ok(false, String(e.message || e)); }\n  document.getElementById(\"sum\").textContent = bad ? \"실패한 항목이 있습니다. 화면을 캡처해 보내 주세요.\" : \"모두 통과했습니다.\";\n})();\n</script></body></html>";

// 화면 파일: GitHub 저장소(dullman99/simtong-campus)의 파일을 이 주소에서 그대로 보여 줌
const RAW = "https://raw.githubusercontent.com/dullman99/simtong-campus/main";
const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", json: "application/json",
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", svg: "image/svg+xml", mp3: "audio/mpeg", mp4: "video/mp4", ico: "image/x-icon" };
async function serveStatic(request, ctx) {
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("method not allowed", { status: 405 });
  const url = new URL(request.url);
  let path;
  try { path = decodeURIComponent(url.pathname); } catch (e) { return new Response("bad path", { status: 400 }); }
  if (path.endsWith("/")) path += "index.html";
  if (path.includes("..") || path.startsWith("/server/") || path.includes("/.")) return new Response("not found", { status: 404 });
  const ext = (path.split(".").pop() || "").toLowerCase();
  const type = TYPES[ext];
  if (!type) return new Response("not found", { status: 404 });
  const range = request.headers.get("Range");
  const cache = caches.default, key = new Request(url.origin + path);
  if (!range) { const hit = await cache.match(key); if (hit) return hit; }
  const rh = { "User-Agent": "simtong-campus-worker" }; if (range) rh.Range = range;
  const ttl = ext === "html" ? 60 : 3600; // 잘 받은 파일만 기억하고, '없음'이나 오류는 기억하지 않음
  const staleKey = new Request(url.origin + "/__stale" + path); // 12/28: 잘 받은 파일을 7일 보관 (GitHub이 거절할 때 대신 보냄)
  let r = null;
  for (let i = 0; i < 3; i++) { // 12/28: 여러 파일을 한꺼번에 받을 때 GitHub이 가끔 거절함 → 조금 기다렸다 다시
    if (i) await new Promise((ok) => setTimeout(ok, i * 400));
    r = await fetch(RAW + encodeURI(path) + (i ? "?r=" + Date.now() : ""), { headers: rh, cf: i ? { cacheTtl: 0 } : { cacheEverything: true, cacheTtlByStatus: { "200-299": ttl, "300-599": 0 } } });
    if (r.status === 200 || r.status === 206) break;
  }
  if (r.status !== 200 && r.status !== 206) {
    if (!range) { const old = await cache.match(staleKey); if (old) return new Response(old.body, { status: 200, headers: old.headers }); }
    return new Response("not found (" + r.status + ")", { status: 404, headers: { "cache-control": "no-store" } });
  }
  const h = new Headers({ "content-type": type, "accept-ranges": "bytes", "x-content-type-options": "nosniff", "referrer-policy": "no-referrer", "permissions-policy": "camera=(), microphone=(), geolocation=()",
    "cache-control": ext === "html" ? "public, max-age=60" : "public, max-age=3600" });
  for (const k of ["content-length", "content-range"]) { const v = r.headers.get(k); if (v) h.set(k, v); }
  const res = new Response(request.method === "HEAD" ? null : r.body, { status: r.status, headers: h });
  if (!range && r.status === 200 && request.method === "GET") {
    const keep = res.clone(), sh = new Headers(h); sh.set("cache-control", "public, max-age=604800");
    ctx.waitUntil(Promise.all([cache.put(key, res.clone()), keep.arrayBuffer().then((b) => cache.put(staleKey, new Response(b, { headers: sh })))]));
  }
  return res;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/ws") {
      if (request.headers.get("Upgrade") !== "websocket" || request.method !== "GET") {
        return new Response("expected websocket", { status: 426 });
      }
      // 방 배정: 1번 방부터 자리가 있는 첫 방으로
      for (let n = 1; n <= MAX_ROOMS; n++) {
        const stub = env.ROOMS.getByName("room-" + n);
        const c = await stub.count();
        if (c < ROOM_CAP) {
          const u = new URL(request.url);
          u.searchParams.set("room", String(n));
          const res = await stub.fetch(new Request(u.toString(), request));
          if (res.status !== 409) return res;
        }
      }
      return new Response("all rooms full", { status: 503 });
    }
    if (url.pathname === "/health") return new Response("ok");
    if (url.pathname === "/test") return new Response(TEST_PAGE, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    return serveStatic(request, ctx);
  },
};
