# Wrong Turn at Roaring Pines

A single-file browser game. Warden took a wrong turn, ended up at a forest crossroads market, and is explicitly not camping. Over three days you trade, haggle, combine odd satchel items, level three stats, and repair a three stage Waypost to escape.

## Run it

Open `index.html` in any modern browser. The title screen introduces the cast; press Begin Detour (or Enter) to start. There is no server, no build step, and no external file or library. Everything (HTML, CSS, JavaScript, canvas art, procedural audio) lives in that one file.

## How to play

- **Market phase (50s):** buy low and sell high. Pour a coffee at the kettle first for a +2 haggle bonus all day. Haggle rolls a D20 plus Charm plus the coffee bonus against a target DC. A natural 20 gives 30 percent off and refills the kettle. A natural 1 lets Barnaby confiscate a plank.
- **Ditche's tells:** the selected item row shows your haggle odds against the posted target. A small thought bubble over Ditche shows his hidden mood: musical notes mean generous (the real target is 2 lower), dots mean unreadable, and a red scribble means stingy (2 higher). His mood changes every 9 to 15 seconds, so wait for the notes. The roll window always shows the true target.
- **Requests from the cast:** during the market, Ditche, Sarual, or Barnaby may ask for a few items (twice a day at most). Press Y or Accept, bring the goods before the timer ends, then Hand In for gold, XP, and a favor. Moss Waiver widens the next bolt zone, Runway Pass adds +3 to the next haggle, and Tree Law Shield blocks the next theft. N declines or abandons. Failing only earns snark.
- **Random events:** a Windfall Crate, a Lucky Squirrel, a ghost margin note that reveals the next price shock, a Lantern Gust, or a tipped kettle can drop in during the market. Choice events (the Peddler's Cart, a Toll Audit, a Stray Hiker) wait 20 seconds for an answer, then take their default. Dusk can bring a Stampede, a Moonlit Calm, or a Fog Bank.
- **Dusk rush (25s):** the stalls close. Press Repair, then hit Space (or click the post) when the marker crosses the gold zone. Each sweet hit saves a Brass Rivet. Click thieves to shoo them. Keep the lantern fueled by burning planks.
- **WAYFINDER FLARE:** trades, haggles and bolts fill the Limit Break gauge. At 100 percent, press F. The clock freezes for 8 seconds, pests scatter, and the next price spike is revealed.
- **Win:** repair all three Waypost stages by the end of Day 3 dusk. **Lose:** the lantern hits 0 percent, or Day 3 ends first. Retry Day restores the morning snapshot.
- The strip in the top bar always tells you the next useful thing to do.

### Controls

| Key | Action |
| --- | --- |
| Space | Hold to pour, strike the rivet bar, advance cutscenes |
| F | WAYFINDER FLARE |
| 1 to 4 | Select an item |
| B / S | Buy / sell the selected item |
| Y / N | Accept or hand in, decline or abandon (requests and event choices) |
| P | Pause (also pauses when the tab loses focus) |
| M | Music on or off |
| C | CRT shader on or off |
| Backquote (`~`) | Debug console |

Settings (sound, music, display mode, seed lock) and your best rating are remembered in local storage when the browser allows it.

## Display

The world is drawn on a locked 320x180 offscreen canvas with a 16 color palette, then presented at an integer scale. Two presentation paths share that canvas:

- **CRT shader (default):** a single-pass WebGL fragment shader with gentle curvature, scanlines, soft phosphor bloom around amber and gold pixels, and a corner vignette. The world texture uses NEAREST filtering, so sprite edges stay crisp.
- **Raw:** plain integer-scaled 2D with image smoothing off. This is also the automatic fallback if WebGL is missing or the context is lost.

Toggle with the CRT button, the `C` key, or the `crt` console command. Particles (steam, spark bursts, flare rings, coffee splashes) are integer-snapped, palette-only, and fade with a Bayer dither instead of alpha.

## Debug console

Press the backquote key. Commands: `help`, `status`, `coffee`, `states`, `seed` (`seed lock`, `seed unlock`, `seed 12345`), `flare`, `dedication`, `crt`.

## Customize

Near the top of the script, `CHRISTMAS_BANNER`, `DEDICATION` and `DEDICATION_FROM` control the ending text. Day length, stage costs and the stage rebate (`STAGE_REBATE`) sit in the content tables further down.

## Accessibility notes

Menus work with the keyboard (Tab, Space, Enter, Escape). Screen shake is skipped when the operating system asks for reduced motion. The game never uses pure black or pure white. The HUD, market, dialogue and menus are real DOM text, so only the small in-scene labels use the pixel font.

## Credits and license notice

The display pass and the pixel particle helpers are adapted from MIT licensed projects. Their copyright lines and the full MIT permission text are kept in a comment at the top of the script in `index.html`:

- webgl-crt-shader, Copyright (c) 2025 Matt Sephton
- pixel-vfx-codex, Copyright (c) 2026 Pixel VFX Codex contributors, with notices for pixel-plays (Amir Mushich) and 00GameDevs
