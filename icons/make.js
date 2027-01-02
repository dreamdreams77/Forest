/* Draws the home screen icons from the game's own art: node icons/make.js (needs Playwright).
   The picture is 32 by 32 game pixels. Warden stays inside the middle, so a round mask never cuts the face. */
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto("file://" + path.join(__dirname, "..", "index.html"));
  const out = await p.evaluate(() => {
    const [art, g] = mkCanvas(32, 32);
    /* dusk, a lantern glow behind the hat, and two rows of pines */
    for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) {
      const d = Math.hypot(x - 15.5, y - 13) / 17 + (bayerAt(x, y) - 0.5) * 0.22;
      dot(g, x, y, d < 0.62 ? "L" : d < 0.86 ? "A" : d < 1.02 ? "B" : "S");
    }
    const pine = (cx, top, c, edge) => { for (let y = top; y < 32; y++) { const w = 1 + Math.floor((y - top) % 6 / 2) + Math.floor((y - top) / 5); rect(g, cx - w, y, w * 2 + 1, 1, c); dot(g, cx - w, y, edge); } };
    pine(3, 5, "T", "P"); pine(28, 7, "T", "P"); pine(-1, 13, "P", "O"); pine(32, 15, "P", "O");
    /* Warden, lifted to the middle, with his coat carried down to the bottom edge */
    const x = 7, y = 6, h = WARDEN_FACE.height;
    for (let k = y + h; k < 32; k++) g.drawImage(WARDEN_FACE, 0, h - 1, 18, 1, x, k, 18, 1);
    g.drawImage(WARDEN_FACE, x, y);
    /* 180 is 30 pixels at 6 times, so the iPhone icon trims one pixel off each side and stays crisp */
    return [[192, 0], [512, 0], [180, 1]].map(([n, cut]) => {
      const [c, q] = mkCanvas(n, n);
      q.drawImage(art, cut, cut, 32 - cut * 2, 32 - cut * 2, 0, 0, n, n);
      return [n, c.toDataURL("image/png").split(",")[1]];
    });
  });
  for (const [n, d] of out) fs.writeFileSync(path.join(__dirname, "icon-" + n + ".png"), Buffer.from(d, "base64"));
  await b.close();
})();
