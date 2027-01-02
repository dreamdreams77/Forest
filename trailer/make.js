/* Renders trailer.mp4 (30 s, silent, 1080p60) from the real game, one frame at a time.
   Run: node trailer/make.js [clip ids...]   Needs Playwright with Chromium, and ffmpeg.
   With clip ids it only writes a contact sheet of those clips to $OUT, for checking. */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const path = require("path");
const OUT = process.env.OUT || __dirname, only = process.argv.slice(2);

/* everything in here runs inside the page, next to the game's own functions */
const DIRECTOR = `
const TR = { now: 0, cv: mkCanvas(320, 180), pick: 0, script: null, clip: null };
frame.last = 0;
Display.present = src => TR.cv[1].drawImage(src, 0, 0);
drawDemo = drawSentence = drawToast = drawPointer = () => {};
openBars = g => { rect(g, 0, 0, 320, 15, "O"); rect(g, 0, 15, 320, 1, "G"); };
LAMP.now = () => new Date(2026, 5, 1);
OPT.shake = true;
const box = (o, scene) => { NOOK = null; CREDITS = null; WIPE = null; UI.scene = null; UI.fishHold = false; Object.assign(SS, { list: [], wait: 99, shower: 0, line: -1, art: null });
  RNG.init(20261231); sandboxGame(Object.assign({ state: "play", nextEvT: 999, nextReqT: 999, gold: 90 }, o)); Eco.init(); G.weather.plan = ["clear", "clear", "clear"]; G.weather.lv = 0; UI.scene = scene || null; hideOverlay(); };
const opening = (scene, st) => { box({ state: "title" }); G.opening = { t: 5, scene, st, preview: true }; updateStory = dt => { if (G.opening) { G.opening.t += dt; G.opening.st += dt; } }; };
const autoStrike = pad => { const R = G.repair; if (R.active && R.lock <= 0 && R.finish <= 0 && R.x > R.zoneX + pad && R.x < R.zoneX + R.zoneW - pad) strike(); };
/* lower case letters for the address, because the path is case sensitive and the game font is all capitals */
const LOW = { d: "....#|....#|.####|#...#|#...#|#...#|.####", r: ".....|.....|#.##.|##..#|#....|#....|#....", e: ".....|.....|.###.|#...#|#####|#....|.###.", a: ".....|.....|.###.|....#|.####|#...#|.####",
  m: ".....|.....|##.#.|#.#.#|#.#.#|#.#.#|#.#.#", s: ".....|.....|.####|#....|.###.|....#|####.", g: ".....|.....|.####|#...#|.####|....#|.###.", i: "#|.|#|#|#|#|#", t: ".#..|.#..|####|.#..|.#..|.#..|..##", h: "#....|#....|#.##.|##..#|#...#|#...#|#...#",
  u: ".....|.....|#...#|#...#|#...#|#..##|.##.#", b: "#....|#....|####.|#...#|#...#|#...#|####.", o: ".....|.....|.###.|#...#|#...#|#...#|.###.", "/": "....#|....#|...#.|..#..|.#...|#....|#....", ".": ".|.|.|.|.|.|#", "7": SIGN_FONT["7"], F: SIGN_FONT.F };
const url = (g, s, cx, y, col) => { const w = [...s].reduce((n, c) => n + LOW[c].indexOf("|") + 1, -1); let x = Math.round(cx - w / 2);
  for (const c of s) { const rows = LOW[c].split("|"); rows.forEach((r, j) => [...r].forEach((p, i) => { if (p === "#") dot(g, x + i, y + j, col); })); x += rows[0].length + 1; } };
/* a caption: an ink band with gold edges that opens, holds and stays until the cut */
const caption = (g, s, t, y) => { if (t < 0.12) return; const k = ease((t - 0.12) / 0.2), h = Math.round(22 * k), y0 = (y == null ? 158 : y) + 11 - (h >> 1); if (h < 2) return;
  rect(g, 0, y0, 320, h, "O"); rect(g, 0, y0, 320, 1, "L"); rect(g, 0, y0 + h - 1, 320, 1, "L"); if (k >= 1) signTextC(g, s, 160, y0 + 4, "K", 2, ""); };

/* pre: seconds simulated before the camera rolls. tick runs before each frame, t counts from the cut. */
const CLIPS = {
  road:  { d: 2.2, start: () => opening(0, 1.6), cap: "ONE WRONG TURN.", y: 0, fadeIn: 0.7 },
  sign:  { d: 2.4, start: () => opening(1, 0), cap: "HE IS NOT CAMPING.", y: 0 },
  light: { d: 1.8, start: () => opening(2, 1), cap: "FOLLOW THE LIGHT.", y: 0 },
  /* the four portraits, dealt one at a time over the dark clearing */
  faces: { d: 2.4, carry: true, cap: "MEET THE LOCALS.", draw: (g, t) => { ditherFill(g, 0.8, "O");
    ["warden", "ditche", "sarual", "barnaby"].forEach((w, i) => { const k = ease((t - 0.15 - i * 0.2) / 0.2); if (k <= 0) return; const x = 21 + i * 74, y = 42 + Math.round((1 - k) * 20);
      portraitTo(w); rect(g, x - 3, y - 3, 60, 76, "O"); rect(g, x - 2, y - 2, 58, 74, "L"); rect(g, x - 1, y - 1, 56, 72, "O"); g.imageSmoothingEnabled = false; g.drawImage($("portrait"), x, y, 54, 54);
      const n = w.toUpperCase(); T(g, n, x + 27 - (textW(n) >> 1), y + 59, "L", false); }); } },
  market:{ d: 1.7, pre: 1, start: () => box({ dayTime: 12 }), cap: "THREE DAYS TO ESCAPE." },
  dice:  { d: 1.6, pre: 0.5, start: () => { box({ dayTime: 14 }); G.selected = "planks"; startHaggle(); if (G.die) G.die.nat = 20; }, cap: "HAGGLE.", y: 46 },
  fish:  { d: 1.6, pre: 0, start: () => { box({ dayTime: 26 }); fishAction(); let n = 0; while (G.fish.state !== "reel" && n++ < 900) { if (G.fish.state === "bite") fishPress(); TR.step(); } for (n = 0; n < 40; n++) { CLIPS.fish.tick(); TR.step(); } },
           tick: () => { const F = G.fish; if (F.state === "reel") UI.fishHold = F.f - (F.z + 0.18 * F.vz) > 0; }, cap: "FISH." },
  court: { d: 1.8, start: () => { box({ dayTime: 30 }); TR.step(); startHearing(); let n = 0; while (G.battle.phase !== "menu" && n++ < 2000) TR.step(); G.battle.stance = "bluster"; const roll = RNG.int; RNG.int = (a, b) => b; courtChoose("argue"); RNG.int = roll; }, cap: "SUE A BEAVER.", y: 0 },
  derby: { d: 1.8, start: () => { box({ dayTime: 30 }); startDerby(true); Dlg.clear(); derbyBet(3); let n = 0; while (!(NOOK.phase === "race" && NOOK.run[0].pos > 34) && n++ < 2000) { CLIPS.derby.tick(); TR.step(); } },
           tick: () => { if (NOOK && NOOK.phase === "race" && NOOK.breath > 0.8) derbyCheer(); }, cap: "BET ON A SQUIRREL.", y: 0 },
  gate:  { d: 1.8, pre: 3.4, start: () => { box({ day: 3, stages: 2, dayTime: 64, fuel: 90 }); G.stock.planks = 9; G.stock.rivets = 9; startRepair(); }, tick: () => autoStrike(2), cap: "FIGHT A GATE." },
  flare: { d: 1.3, start: () => { box({ day: 3, stages: 2, dayTime: 66, limit: 100 }); triggerFlare(true); } },
  /* the crew on the hill: a mug in the stars, the full shower, then the slow one */
  stars: { d: 3.0, pre: 0.3, start: () => { box({ state: "cut", stages: 3, day: 3, dayTime: 74 }, "stars"); },
           tick: t => { SS.line = 9; if (t > 0.5 && !SS.art) ssCue("mug"); }, cap: "LOOK UP.", capEnd: 2.9, fadeIn: 0.3 },
  shower:{ d: 3.8, carry: true, tick: t => { if (t < 0.03) { ssCue("shower"); } if (t > 2.4 && !CLIPS.shower.big) { CLIPS.shower.big = true; ssBig(); } SS.shower = 9; SS.wait = Math.min(SS.wait, 0.16); } },
  title: { d: 2.8, carry: true,
           tick: () => { SS.shower = 9; SS.wait = Math.min(SS.wait, 0.2); }, draw: (g, t) => { drawWin(g, 48, 3, 224, 48); signTextC(g, "WRONG TURN", 160, 7, "L", 3, "shadow"); signTextC(g, "AT ROARING PINES", 160, 32, "K", 2, "shadow"); if (t < 0.35) return; drawWin(g, 56, 82, 208, 31); signTextC(g, "PLAY FREE IN YOUR BROWSER", 160, 88, "L", 1, ""); url(g, "dreamdreams77.github.io/Forest", 160, 100, "K"); }, fadeOut: 0.3 }
};
TR.step = () => { TR.now += 1000 / 60; META.toast = null; TR.cb(TR.now); };
TR.start = id => { const c = TR.clip = CLIPS[id]; TR.f = 0; if (c.start) c.start(); for (let i = 0; i < (c.pre || 0) * 60; i++) { if (c.tick) c.tick(0); TR.step(); } return Math.round(c.d * 60); };
TR.shoot = () => { const c = TR.clip, t = TR.f++ / 60, g = TR.cv[1]; if (c.tick) c.tick(t); TR.step();
  if (c.draw) c.draw(g, t);
  if (c.cap && !(t > c.capEnd)) caption(g, c.cap, t, c.y);
  const f = Math.max(c.fadeIn ? 1 - t / c.fadeIn : 0, c.fadeOut ? 1 - (c.d - 1 / 60 - t) / c.fadeOut : 0); if (f > 0) ditherFill(g, f, "O");
  return TR.cv[0].toDataURL("image/png").slice(22); };
window.__ids = Object.keys(CLIPS);
window.__start = TR.start; window.__shoot = n => { const a = []; while (n--) a.push(TR.shoot()); return a; };
TR.cb = frame;
`;

(async () => {
  const b = await chromium.launch(), page = await b.newPage();
  page.on("pageerror", e => { console.error("page:", e.message); process.exitCode = 1; });
  await page.addInitScript(() => {
    window.requestAnimationFrame = () => 0; window.__FORCEWIPE = true;
    Date.now = () => 1798700000000;                           /* fixed cosmetic seed, so every render matches */
    localStorage.setItem("introSeen", "true");
  });
  await page.goto("file://" + path.join(__dirname, "..", "index.html"));
  await page.addScriptTag({ content: DIRECTOR });
  const ids = await page.evaluate("window.__ids");
  const out = only.length ? ["-vf", "fps=4,scale=640:-1:flags=neighbor,tile=4x6", "-frames:v", "1", path.join(OUT, "sheet.png")]
    : ["-vf", "scale=1920:1080:flags=neighbor,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-movflags", "+faststart", "-an", path.join(OUT, "trailer.mp4")];
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", "60", "-c:v", "png", "-i", "-", ...out], { stdio: ["pipe", "inherit", "inherit"] });
  ff.stdin.on("error", () => {});
  const done = new Promise(r => ff.on("close", r));
  let total = 0;
  for (const id of ids) {
    const n = await page.evaluate(i => window.__start(i), id);
    const keep = !only.length || only.includes(id);
    for (let i = 0; i < n; i += 30) for (const f of await page.evaluate(k => window.__shoot(k), Math.min(30, n - i))) if (keep) { ff.stdin.write(Buffer.from(f, "base64")); total++; }
  }
  ff.stdin.end(); if (await done) process.exitCode = 1; await b.close();
  console.log(total + " frames, " + (total / 60).toFixed(2) + " s");
})();
