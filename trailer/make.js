/* Renders trailer.mp4 (30 s, silent, 1080p60) from the real game, one frame at a time.
   Run: node trailer/make.js [clip ids...]   Needs Playwright with Chromium, and ffmpeg.
   With clip ids it only writes a contact sheet of those clips to $OUT, for checking. */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const path = require("path");
const OUT = process.env.OUT || __dirname, only = process.argv.slice(2);

/* everything in here runs inside the page, next to the game's own functions */
const DIRECTOR = `
const TR = { now: 0, cv: mkCanvas(320, 180), pick: 0, script: null, clip: null, date: null };
frame.last = 0;
Display.present = src => TR.cv[1].drawImage(src, 0, 0);
drawDemo = drawSentence = drawToast = drawPointer = () => {};
openBars = g => { rect(g, 0, 0, 320, 15, "O"); rect(g, 0, 15, 320, 1, "G"); };
LAMP.now = () => TR.date ? new Date(TR.date) : new Date(2026, 5, 1);
OPT.shake = true;
/* the panel has no result to print in the half second between the die landing and the verdict */
const dieArt = drawDie; drawDie = g => { const D = G.die, wait = D && D.phase === "rest" && !D.result; if (wait) D.result = "NATURAL 20"; dieArt(g); if (wait) D.result = null; };
const box = (o, scene) => { TR.date = null; NOOK = null; CREDITS = null; WIPE = null; UI.scene = null; UI.fishHold = false; NY.on = false; NY.party = 0; NY.count = 0; NY.shells = []; NY.bits = [];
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
  road:  { d: 2.5, start: () => opening(0, 1.6), cap: "ONE WRONG TURN.", fadeIn: 0.7 },
  sign:  { d: 2.6, start: () => opening(1, 0), cap: "HE IS NOT CAMPING." },
  market:{ d: 2.0, pre: 1, start: () => box({ dayTime: 12 }), cap: "THREE DAYS TO ESCAPE." },
  dice:  { d: 1.9, pre: 0.5, start: () => { box({ dayTime: 14 }); G.selected = "planks"; startHaggle(); if (G.die) G.die.nat = 20; }, cap: "HAGGLE.", y: 46 },
  fish:  { d: 1.8, pre: 0, start: () => { box({ dayTime: 26 }); fishAction(); let n = 0; while (G.fish.state !== "reel" && n++ < 900) { if (G.fish.state === "bite") fishPress(); TR.step(); } for (n = 0; n < 40; n++) { CLIPS.fish.tick(); TR.step(); } },
           tick: () => { const F = G.fish; if (F.state === "reel") UI.fishHold = F.f - (F.z + 0.18 * F.vz) > 0; }, cap: "FISH." },
  court: { d: 2.2, start: () => { box({ dayTime: 30 }); TR.step(); startHearing(); let n = 0; while (G.battle.phase !== "menu" && n++ < 2000) TR.step(); G.battle.stance = "bluster"; const roll = RNG.int; RNG.int = (a, b) => b; courtChoose("argue"); RNG.int = roll; }, cap: "SUE A BEAVER.", y: 0 },
  derby: { d: 2.1, start: () => { box({ dayTime: 30 }); startDerby(true); Dlg.clear(); derbyBet(3); let n = 0; while (!(NOOK.phase === "race" && NOOK.run[0].pos > 34) && n++ < 2000) { CLIPS.derby.tick(); TR.step(); } },
           tick: () => { if (NOOK && NOOK.phase === "race" && NOOK.breath > 0.8) derbyCheer(); }, cap: "BET ON A SQUIRREL.", y: 0 },
  gate:  { d: 2.0, pre: 3.4, start: () => { box({ day: 3, stages: 2, dayTime: 64, fuel: 90 }); G.stock.planks = 9; G.stock.rivets = 9; startRepair(); }, tick: () => autoStrike(2), cap: "FIGHT A GATE." },
  flare: { d: 1.5, start: () => { box({ day: 3, stages: 2, dayTime: 66, limit: 100 }); triggerFlare(true); } },
  /* the game's own midnight clock does the counting, the barrage and the banner */
  eve:   { d: 4.0, pre: 0.5, start: () => { box({ state: "cut", stages: 3, day: 3, dayTime: 74 }, "trailer"); },
           tick: t => { TR.date = +new Date(2026, 11, 31, 23, 59, t < 1 ? 40 : 56) + t * 1000; }, cap: "NEW YEAR'S EVE.", capEnd: 0.98, fadeIn: 0.3, y: 14 },
  boom:  { d: 4.6, carry: true, tick: t => { TR.date = +new Date(2027, 0, 1) + t * 1000; } },
  title: { d: 2.8, carry: true, start: () => { NY.party = 0; NY.on = true; UI.scene = "newyear"; NY.line = 99; NY.wait = 0; G.state = "title"; nyShell("ring", 40, 74); nyShell("ring", 280, 74); },
           tick: () => { NY.on = true; NY.wait = Math.min(NY.wait, 0.3); }, draw: (g, t) => { if (t < 0.35) return; drawWin(g, 56, 82, 208, 31); signTextC(g, "PLAY FREE IN YOUR BROWSER", 160, 88, "L", 1, ""); url(g, "dreamdreams77.github.io/Forest", 160, 100, "K"); }, fadeOut: 0.3 }
};
TR.step = () => { TR.now += 1000 / 60; META.toast = null; TR.cb(TR.now); };
TR.start = id => { const c = TR.clip = CLIPS[id]; TR.f = 0; if (c.start) c.start(); for (let i = 0; i < (c.pre || 0) * 60; i++) { if (c.tick) c.tick(0); TR.step(); } return Math.round(c.d * 60); };
TR.shoot = () => { const c = TR.clip, t = TR.f++ / 60, g = TR.cv[1]; if (c.tick) c.tick(t); TR.step();
  if (c.cap && !(t > c.capEnd)) caption(g, c.cap, t, c.y);
  if (c.draw) c.draw(g, t);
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
