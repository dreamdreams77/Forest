# Wrong Turn at Roaring Pines

**[Play it now in your browser](https://dreamdreams77.github.io/Forest/)**, on a computer or a phone. Free. Nothing to install, though you can if you like.

[![Title card: Warden, Ditche, Sarual and Barnaby at a forest market under a hanging lantern](social.png)](https://dreamdreams77.github.io/Forest/)

A single-file browser game. Warden took a wrong turn, ended up at a forest crossroads market, and is explicitly not camping. Over three days you trade, haggle, combine odd satchel items, level three stats, and repair a three stage Waypost to escape.

## Run it

Use the link above, or open `index.html` in any modern browser. The title screen introduces the cast; press Begin Detour (or Enter) to start. There is no server, no build step, and no outside library. The whole game (HTML, CSS, JavaScript, canvas art, procedural audio) lives in that one file. `social.png` is only the picture shown when the link is shared, and the game never loads it.

## Install it on a phone

Open the link above, then:

- **iPhone or iPad (Safari):** Share, then Add to Home Screen.
- **Android (Chrome):** the three dot menu, then Install app or Add to Home screen.

It gets its own icon, opens without the browser's bars, and plays with no signal after the first visit. On an iPhone the installed game keeps its own saves, separate from Safari's.

- `manifest.json` holds the name, colors and icons. It sets no orientation, because the game has a layout for both ways up and the phone's own rotation lock should win.
- `sw.js` keeps the copy for offline play. It answers from the copy at once and checks for a new version in the background, so an update shows the next time the game is opened.
- `icons/make.js` redraws the icons from the game's own art. It is only needed if the art changes.

## How to play

- **Market phase (50s):** buy low and sell high. Pour a coffee at the kettle first for a +2 haggle bonus all day. Haggle rolls a D20 plus Charm plus the coffee bonus against a target DC. A natural 20 gives 30 percent off and refills the kettle. A natural 1 lets Barnaby confiscate a plank.
- **Ditche's tells:** the selected item row shows your haggle odds against the posted target. A small thought bubble over Ditche shows his hidden mood: musical notes mean generous (the real target is 2 lower), dots mean unreadable, and a red scribble means stingy (2 higher). His mood changes every 9 to 15 seconds, so wait for the notes. The roll window always shows the true target.
- **Requests from the cast:** during the market, Ditche, Sarual, or Barnaby may ask for a few items (twice a day at most). Press Y or Accept, bring the goods before the timer ends, then Hand In for gold, XP, and a favor. Moss Waiver widens the next bolt zone, Runway Pass adds +3 to the next haggle, and Tree Law Shield blocks the next theft. N declines or abandons. Failing only earns snark.
- **Random events:** a Windfall Crate, a Lucky Squirrel, a ghost margin note that reveals the next price shock, a Lantern Gust, or a tipped kettle can drop in during the market. Choice events (the Peddler's Cart, a Toll Audit, a Stray Hiker) wait 20 seconds for an answer, then take their default. Dusk can bring a Stampede, a Moonlit Calm, or a Fog Bank.
- **Dusk rush (25s):** the stalls close. Press Repair, then hit Space (or click the post) when the marker crosses the gold zone. Each sweet hit saves a Brass Rivet. Click thieves to shoo them. Keep the lantern fueled by burning planks.
- **WAYFINDER FLARE:** trades, haggles and bolts fill the Limit Break gauge. At 100 percent, press F. The clock freezes for 8 seconds, pests scatter, and the next price spike is revealed.
- **The Ridge Gate (Stage 3):** the last repair is a boss fight. Pressing Repair at Stage 3 brings in a boss card, a health bar and a gate with a face. The rivet bar is the same, but now every sweet hit takes 20 off the gate's 100 HP and even a miss chips 7. At half health it enters phase two: a faster marker, a narrower zone, and thieves arrive every 2.3 seconds instead of 3.3. If the dusk bell rings while it still stands, the gate is enraged, the lantern burns 50 percent faster, and thieves come faster still. Rivet refunds still stop after the first three hits. Click the gate or the post, or press Space, to strike.
- **Win:** beat the Ridge Gate by the end of Day 3 dusk (a fight already under way finishes even after the bell). **Lose:** the lantern hits 0 percent, or Day 3 ends first. Retry Day restores the morning snapshot.
- The strip in the top bar always tells you the next useful thing to do.

### Save and Continue

- The game autosaves at every dawn, when a day begins (a small AUTOSAVED toast confirms it from Day 2 on). Close the tab any time and press **Continue** on the title screen to pick up from that dawn. Progress made after the dawn save in the same day is not kept, which is the point: a Continue always starts a clean day.
- There is one slot. Starting a new detour while a save exists asks first (Keep My Save or Start New), and the old save is only replaced when the new Day 1 begins.
- Losing keeps the save with a retry mark, so Continue gives the same 75 percent lantern as Retry Day. Winning clears it. A damaged or foreign save is refused and cleared instead of crashing the game. Detour Plus and Daily Detour runs save their mode and seed.
- Saves live in local storage next to your settings. Continuing the same save always replays the same day.

### Journal, perks and gear

- **Journal (J or the Journal button):** a field notebook with seven tabs: People, Critters, Goods, Recipes, Events, Quests and Secrets (57 entries in all, including the Ridge Gate, three questlines, four creek catches, the hearing and the weather). Entries fill in the first time you meet someone, trade a good, craft a recipe, shoo a critter, or live through a random event. Unmet entries show as silhouettes. It is saved in local storage, so it survives new runs and page reloads.
- **Perks:** each stat unlocks a perk at 3 and another at 5. Charm gives Silver Tongue (a natural 19 also wins) and Runway Regular (Ditche never looks stingy). Logistics gives Foreman's Eye (a slower bolt marker) and Spare Parts (every finished repair refunds a rivet). Grit gives Lantern Heart (less dusk drain) and Beaver Whisperer (Barnaby stops raiding). Earned perks show as badges on the character sheet.
- **Gear slots:** the three crafted items (True-ish North Pointer, High-Altitude Roast, Shortcut Permit) sit in equipment slots on the sheet and show what they do once you build them.
- **WAYFINDER FLARE** now plays a short battle style summon: letterbox bars, dithered light rays, and a sliding title card.

### The Perfect Cup (Ditche's questline)

Once you have poured a coffee at the kettle, Ditche has a job for you. A small gold "!" appears beside his thought bubble when he wants to talk, and a "?" when a step is ready to hand in. The side panel and the top strip both name the current step. The quest has four steps and every reward is gold and XP:

1. **First Sip:** pour a coffee for the +2 haggle bonus, then bring Ditche one Dark Roast.
2. **The Right Mug:** craft the High-Altitude Roast and show it to him.
3. **The Real Pour:** a special pour with a very thin perfect band. A perfect pour finishes the step and adds +3 haggle bonus instead of the usual +2.
4. **The Reserve:** from Day 2, hand over one coffee and one trout. His private tin makes every later pour easier (a wider perfect band and a +3 perfect bonus), adds 25 to your score, and changes his line in the epilogue.

The questline is saved with the dawn autosave, restored by Retry Day, and listed in the journal's Quests tab.

### Sarual's Paper Trail and Barnaby's Creek Charter

The Perfect Cup has two companions that work the same way. Talk To Sarual or Barnaby when a gold "!" floats over their heads; a "?" means a job is ready to hand in. Each has four jobs, and the last one pays a lasting reward.

- **The Paper Trail (Sarual):** A Level Desk (1 plank), The Coffee Break (1 Dark Roast), The Countersign (craft and show the Official Shortcut Permit), and from Day 2 The Final Audit (hold one of every good at once). The reward is the **Priority Stamp**: every Waypost repair costs one fewer Timber Plank.
- **The Creek Charter (Barnaby):** The Filing Fee (2 planks), A Lawful Angler (land any fish), The Golden Clause (land the Golden Trout), and from Day 2 The Charter (1 Dark Roast and 1 Smoked Trout). The reward is a **fourth cast** every day and a Tree Law Shield waiting at each dusk.
- **Trust and the Fellowship:** the side panel shows three trust rows, one pip for each job done. Finishing all three questlines in one run is **The Fellowship**, which adds a cast scene, an epilogue line and a score bonus. The Priority Stamp and the Charter add 25 to your score each, and the Fellowship adds 40.
- Progress is saved with the dawn autosave, restored by Retry Day, shown on the map pins, and listed in the journal's Quests tab.

### Fishing

Press **Cast Line**, **G**, click the creek (with Talk To selected), or click the left stick on a controller. The Warden walks to the broken bridge and casts.

1. **Wait** for the bobber to dip. Pulling early spooks the fish and spends the cast.
2. **Hook it** with Space or a click inside a short window.
3. **Reel:** hold Space or the mouse to push a gold window to the right, release to let it drift left. Keep it over the fish to fill the catch meter. Grit widens the window, and Logistics shortens the wait.

The catch table is **Creek Trout** (+1 Smoked Trout), **Old Boot** (4 gold, Barnaby's salvage), **Moss Pike** (20 gold) and a shy **Golden Trout** (35 gold). Golden odds climb with every cast that misses it, and climb a lot while Barnaby wants one. You get three casts per market day (four with the Charter). The clock keeps running, the creek is closed at dusk, and a line in the water blocks haggling, pouring and repairs. Catches use their own seeded stream, so fishing never disturbs the market or the events.

Rain makes fish bite sooner, mist and storms embolden the Golden Trout, and storms bring out the pike. A Golden Trout that gets away tires a little, so your window is wider the next time it bites.

### Weather

Each day has a morning, an afternoon and a dusk sky: clear, rain, mist or storm. The day card and the map post the forecast, so you can plan around it. The sky comes from the seed, so a locked seed keeps its weather. Day 1 always opens clear and never storms.

| Sky | What it does |
| --- | --- |
| Rain | Planks and coffee climb, the lantern burns 10 percent faster, fish bite sooner |
| Mist | Rivets climb, thieves move slower, the Golden Trout grows bold |
| Storm | Fallen pines make planks cheap, coffee and trout climb, the lantern burns 25 percent faster, thieves come less often |

### Tree Law Hearing

Once a day in the market, press **Tree Law Hearing** (or **H**, or the left trigger) for an optional turn based battle with Barnaby, held on a stump with a ghost presiding and three squirrels on the jury. The day clock stops while court is in session.

- **Read the stance.** Bluster folds to **Argue** (D20 plus Logistics), fine print bends to a **Haggle** (D20 plus Charm, and it halves his next hit), and a sob story wants an **Item**. The wrong answer barely lands.
- **Items:** coffee restores your composure, a trout makes him skip a turn, planks and rivets are evidence, and the Shortcut Permit is a strong exhibit that you keep.
- **Tail gavel:** in the second half of the case he winds up a double hit. Calm him or feed him first.
- **Flee** adjourns with no penalty, if it works.
- A win pays gold, 25 XP and a Tree Law Shield, and the next case is harder and pays more. A loss costs at most 8 gold. It can never end a run.

### The Last Ask (five endings)

At dawn on Day 3 the cast asks who you walk out with. If you reach the Ridge Gate sooner, they ask there instead. The answer changes your last day, the gate fight, the ending scene and the epilogue.

| Answer | What helps | What it costs | Ending |
| --- | --- | --- | --- |
| **Ditche** | 1 plank and 2 rivets at dawn on Day 3, and he throws rivets at the gate (6 damage each, never the last blow) | Sarual charges a 10 gold toll on every repair | The Open Road |
| **Sarual** | Repairs need 2 fewer rivets, dusk runs 10 seconds longer, the lantern burns 25 percent slower at dusk, and the gate is never enraged | Ditche will not haggle | The Corner Desk |
| **Barnaby** | Repairs need 2 fewer planks, half as many thieves, and the gate starts at 80 HP | Everything costs 10 percent more to buy | Down the Creek |
| **Nobody** | Every number stays as it was, plus 20 points | No help at the gate | Not Camping |
| **All three** | Thrown rivets, no enrage, and the gate starts at 80 HP | You must finish all three questlines first | The Whole Crossroads |

- A repair always needs at least 1 plank and 1 rivet.
- The parts from Ditche arrive at dawn, so asking him at the gate on an earlier day only brings the parts if you are still here on Day 3.
- If you finish the third questline after answering, the big offer comes up at the gate. You can take it or keep your word.
- Lose on Day 3 and the loss card adds **Retry With Someone Else**: the same morning, with a different answer.
- Press Space, click, or tap Next to skip ahead to the score card. The title screen keeps count of the endings you have found, and the scene theater replays them.

### Overheard at the crossroads

Leave the clearing quiet for a while and the cast start bickering among themselves, by day and by dusk. They hush the moment you are busy. Inspecting the same thing twice gets you a second, less helpful opinion. None of it touches the seed, so challenge links and the daily run still play out the same.

### Shooting stars

On clear nights a shooting star crosses the sky now and then, over the title screen and through the dusk shift. **Watch The Stars** on the title screen takes the crew up the hill for the full shower, where they join up a couple of constellations and make some wishes. The scene theater has it too. Nothing about it changes the run. With shake and flashes off, or reduced motion on, fewer stars fall.

### The Squirrel Derby

Once a day in the market, press **Squirrel Derby** (or **D**, or **DERBY** on the phone bar after your hearing) to put 10 gold on one of four runners. The board shows what each one pays and whether it is fresh, steady or sulking. In the race, cheer while the marker is in the gold: a good cheer is a burst of speed, and a bad one makes him look round to see who is shouting. The day clock stops. The longest shot also pays a Brass Rivet. The race card comes from the run seed and the day, so a shared seed gives everybody the same field. The scene theater runs practice races for free.

### The Night Desk

On November 1 and 2 the crossroads puts up paper flags, marigolds and candles, and the Margin Ghost opens a travel desk for departures only. Ask him about four terrible holidays, or leave a light on the shelf. The title gains a **Visit The Night Desk** button, the market gains **Travel Desk** (or **T**), and the scene theater opens the desk on any night. Adding `?marigold` to the address turns it all on early. Nothing about it changes the run.

### Merit badges

Thirty seven small honors, kept in local storage between runs: trades, natural 20s, perfect pours, steady hands, flares, shooing, crafts, stats, requests, the three questlines, fishing, the map, the secret code, and a run of escape badges (Not Camping, Express Detour, Decaf Detour, Flawless Gate, Second Wind, Detour Plus, Daily Driver, Small Fortune, Plus One, All Roads Out). A few are secret until you earn them. A toast announces each one. Open the case with **Merit Badges** on the title screen, the Badges button in the journal, or from the victory card, which also lists the badges you earned that run. Filling the whole journal earns the **Gold Edition** journal cover, and earning every badge earns the title of **Chief Warden** and one more epilogue line. Badges never change the numbers of a run.

### Map screen

Press **W**, click the MAP button in the top bar, or click the right stick on a controller. The hand-drawn map of Roaring Pines has nine places: the forest road, the lantern post, the market, the Waypost, the toll corridor, Barnaby's creek bank, the bridge, the Ridge Gate and Ditche's cup. Arrow keys or clicks move between pins, and the card underneath shows current prices by region, wire news, the Waypost stage, the boss and your quest step. The roads are dashed until the first stage is repaired. The map links to the journal and back.

### Opening and credits

- **Opening sequence:** the first time you start a detour there is a short four scene prologue (the wrong turn, the sign, the light, the crossroads) with letterbox bars. Escape, Start on a controller, or a click skips it. It plays once; **Watch Intro** on the title screen replays it any time, and it is skipped in automated browsers.
- **Credits:** a dithered roll with the cast, the thank you line and your run summary when it follows a win. Open it from the title screen (**Credits**) or the victory card (**Credits**). Escape, Space, Enter or a click ends it.

### Day and night

The sky follows the day clock through seven keyframes (dawn, morning, noon, afternoon, golden hour, sunset, night), cross faded with the same Bayer dither and drawn only with palette colors. A sun arcs overhead and sets, the moon and stars come up at dusk, clouds drift faster on later days, leaves blow past, birds cross the sky by day, and chirps give way to crickets at night. The lantern glow, fireflies and a warm golden-hour tint all follow the same clock. Reduced motion turns the birds off.

### After you win

- **Extras:** your first escape opens a menu on the title screen with a sound test (every track, jingle and cast theme), a scene theater that replays the opening, the stage scenes, the questline finales, every ending you have found and the credits, and a cast gallery.
- **Epilogue and hall of fame:** the ending shows a short cast epilogue that depends on your rating. If your score makes the top ten, enter three arcade initials (arrow keys or type letters, Enter to save). The Hall of Fame is on the title screen.
- **Detour Plus:** unlocked by your first win. It is the same trip, harder: you start with 50 gold, every stage needs one more rivet, pests come faster, the lantern drains faster, and Ditche is less generous. Wins score a bonus.
- **Daily Detour:** one shared seed per calendar day, so everyone gets the same market and the same shocks. Your best score of the day is kept.
- **Challenge a friend:** after an escape, **Challenge a Friend** on the victory card makes a link such as `?vs=93ci-79-s-kai-lw`. It holds your seed, your score, the difficulty and, if you like, your initials. Whoever opens it gets the same seed, the same opening prices and the same weather, plays on the difficulty you used, and sees your score as the target. The victory card then says who won, and they can send their own score back. Saves, Retry Day and New Run all keep the challenge. There is no server, so nothing is uploaded, and the score in a link is a boast and not a proof.
- There is one secret code from the golden age of console games. Try it on the title screen.
- There are other secrets. This file is not going to list them, and neither is Sarual. The Secrets tab of the journal is a fair place to start wondering.
- Day changes and the title menu use a short dithered screen wipe. It is skipped when the operating system asks for reduced motion.

### Attract mode

Leave the title screen alone for 30 seconds and the game plays itself: a pour, a haggle, a cast, a hearing, a repair and the Ridge Gate, then the hall of fame. Any key, click, tap or button returns to the title. The demo runs on a throwaway game, so it never touches your save, badges, scores or locked seed. It is skipped when the operating system asks for reduced motion.

### Options

Press **O** or the Options button (title, top bar and pause menu).

- **Difficulty:** Standard is the game as designed. Cozy has a longer day, a lantern that burns 40 percent slower, fewer thieves, wider gold zones and 15 extra gold. Stern has a hungrier lantern, busier thieves and narrower zones, and adds 30 to the score. You can change it during a run, and the easiest setting used is the one that counts. The Daily Detour is always Standard, and a challenge keeps the difficulty it was sent with.
- **Text speed** (slow, normal, fast, instant) and **text size** (normal, large, huge).
- **Music:** off, soft, normal or loud. You hear the change right away, even when you opened Options from the pause menu.
- **Start Fresh:** erases everything the game remembers in this browser, after asking. Good for giving the next player a clean start.
- **Shake and flashes, sound effects, and the CRT screen.**
- **Test Controls:** lights up each button on a connected controller and reports keys, clicks and taps, so you can check your own hardware.

### On a phone

No keyboard needed. The scene stays pinned while the controls scroll under it, in portrait and landscape, and a **thumb bar** along the bottom edge holds the actions that fit the moment:

- **By day:** Pour, Haggle (the selected good), Cast, Court and Flare. **At dusk:** Repair, Refuel and Flare. **In a hearing:** Argue, Haggle, Item and Flee.
- Anything held or timed (pouring, hooking, reeling, bolting) turns the bar into one big button, so your thumb never covers the scene. Pressing the scene itself works too.
- Requests and events add Accept and Decline (or their own answers) in a row above, and cutscenes get Next, plus Skip or Leave where that applies.
- Tapping near a thief counts as a hit. Prompts say "tap" to a finger and name keys to a keyboard, and switch when you switch.
- The secret code can be swiped: four directions, then two taps where the letters would be.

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
| J | Journal |
| W | Map of Roaring Pines |
| G | Cast a line at the creek (again to reel in before a bite) |
| H | Call a Tree Law Hearing (arrows, Enter and Escape, or 1 to 4, inside it) |
| D | Squirrel Derby (arrows and Enter to pick, Space to cheer) |
| O | Options |
| Backquote (`~`) | Debug console |

Settings (options, sound, music, display mode, seed lock), your best rating, journal, wins, hall of fame and daily bests are remembered in local storage when the browser allows it.

## Music and sound

All audio is synthesized at runtime with the Web Audio API. There are no audio files.

- **The music follows the game:** a calm title and between-days theme, the market loop, a faster minor-key dusk track, a bright flare track, a pompous march for the hearing, a driving boss track, and a warm victory pad under the carol. Tracks crossfade when the situation changes.
- **Intensity layers:** the dusk track adds bell arpeggios when the lantern gets low and busier drums when it is critical. The boss track adds bell arpeggios in phase two, then speeds up with busier drums when the dusk bell enrages the gate.
- **Fanfares and jingles:** stage clear, the victory fanfare ahead of the carol, a boss intro, hit, phase and defeat set, the dusk bell, and a short game over jingle.
- **Cast themes:** Ditche, Sarual and Barnaby each have a short signature phrase that plays when they make a request and again over their epilogue lines.
- **Text blips:** each speaker types in their own voice, so you can tell who is talking before you read the line.
- The SFX and Music buttons (and the `M` key) mute each side separately, so blips follow SFX and themes follow Music. Music has a button on the top bar (phones included), the title and the pause menu, and a volume level in Options. Pausing suspends the audio, and so does hiding the tab on any screen.
- Browsers keep a page silent until the first tap, click or key. Until then the title button says **Play Music**, and pressing it starts the music.

## Display

The world is drawn on a locked 320x180 offscreen canvas with a 16 color palette, then presented at an integer scale. Two presentation paths share that canvas:

- **CRT shader (default):** a single-pass WebGL fragment shader with gentle curvature (flat on small screens, where bending would break up the lettering), scanlines, soft phosphor bloom around amber and gold pixels, and a corner vignette. The world texture uses NEAREST filtering, so sprite edges stay crisp.
- **Raw:** plain integer-scaled 2D with image smoothing off. This is also the automatic fallback if WebGL is missing or the context is lost.

Toggle with the CRT button, the `C` key, or the `crt` console command. If the effect holds a device under 25 frames a second for about six seconds, the game switches it off once and says so. A mode you pick yourself is never overruled. Particles (steam, spark bursts, flare rings, coffee splashes) are integer-snapped, palette-only, and fade with a Bayer dither instead of alpha.

### Controller

Any standard gamepad works. The first button press connects it (a small toast confirms), and rumble is used for flares, natural 20s, rivet hits and thefts where the pad supports it. On-screen prompts name the controller's buttons while you use it, and unplugging it pauses the game.

| Button | Action |
| --- | --- |
| A | The main action: pour coffee, strike the rivet bar, shoo the nearest pest, start the repair, or start a haggle |
| B | Decline, back, or close. Also cancels a pour or a cast that has not started |
| X | Accept or hand in |
| Y | Haggle the selected item by day, refuel the lantern at dusk |
| LB / RB | Sell / buy the selected item |
| RT | WAYFINDER FLARE |
| LT | Tree Law Hearing, then the Squirrel Derby once court is done (inside it, the D-pad picks, A confirms and B goes back) |
| D-pad or left stick | Up and down pick an item, left and right talk to the cast (in menus they move focus, and A clicks) |
| Left stick click | Cast a line, or reel in |
| Right stick click | Map |
| Start | Pause. The pause menu also has Refuel Lantern, Level Up, Combine and Look Around |
| Right stick | Scroll long menus |
| Back | Journal |

## Self test

Open `index.html?selftest` (add `?selftest` to the address). The game runs about 200 checks on itself in the page and shows a PASS or FAIL list: canvas size, palette rules, sprite grids, pure black and white pixels in rendered frames, seeded RNG, starting prices and elasticity, repair costs, recipes and their exact lines, haggle math, mood shifts, perks, request and event caps over many simulated days, journal and hall of fame rules, Detour Plus, Daily Detour, challenge links, the secret code, the screen wipe, the Ridge Gate boss rules, music data and state mapping, save and load, a fake gamepad, the sky at six times of day, the three questlines end to end, fishing from cast to catch, the map, the opening, the credits and every merit badge. It runs in memory, never touches your saved data, and puts the title screen back when it finishes. The result is also in the tab title and in `window.__selftest`.

## How it is built

This is deliberately one file with no toolchain. Notes for anyone reading the source:

- **Locked pixel canvas:** all art is drawn at 320x180 on an offscreen canvas, with every coordinate rounded to an integer, then scaled up at an integer factor with smoothing off.
- **16 color palette:** every sprite pixel and effect comes from `SPRITE_PALETTE`. Pure black and pure white never appear, and there are no canvas gradients or blur. Sky, fog, light rays and fades use a 4x4 Bayer matrix for ordered dithering.
- **Sprites:** the four cast sprites (16x24) and five small props (12x12) are plain string grids decoded once into cached canvases.
- **Seeded randomness:** the game uses a mulberry32 generator. A run is fully determined by its seed, which is why Daily Detour and the seed lock work. Cosmetic effects use a separate generator so they never disturb the run.
- **Economy:** four goods with mean reverting prices, per item elasticity, scheduled regional shocks, and sparklines of recent history.
- **Sky and story:** `skyFor` blends keyframed five color ramps with the Bayer matrix, so the day cycle stays inside the palette. The opening and credits are drawn on the same pixel canvas from baked backdrops, and the quest rides on the normal dialogue cutscene queue.
- **Side activities:** the questlines are plain data tables (a step has its lines, a gate, a ready test, what it takes and what it pays), fishing is a small state machine with its own seeded stream so it never disturbs the market, and badges are a table of tests over the run counters that is scanned twice a second.
- **Weather and hearings:** the sky is a table of multipliers that the economy, lantern, thieves and creek read, planned from its own seeded stream. A hearing is a queue of messages, each with one effect, and the encounter swirl is a per pixel polar lookup of the frozen screen.
- **Demo and scenes:** the attract script is a generator that calls the same functions the buttons call, on a game flagged as a sandbox that no save, badge or score code will write from.
- **State machine:** title, intro, play, battle, modal, cutscene, summary, loss and victory, with a small dialogue queue and a pause that suspends the clock.
- **Time:** the frame loop catches a slow frame up in steps of at most 50 ms, so a day lasts the same on a slow phone as on a fast computer. A stall of over half a second, such as a hidden tab, is skipped.
- **Display:** the 2D canvas is the source of truth. A single pass WebGL shader (NEAREST filtered texture) draws the CRT look on top, and the game falls back to plain 2D when WebGL is missing or lost.
- **Audio:** every sound is synthesized with the Web Audio API at runtime. Music is data: each track is a tempo, a chord and bass per bar, an arpeggio, a lead melody and drum patterns, played by one lookahead scheduler with crossfades between tracks.
- **Persistence:** a thin `localStorage` wrapper with an in memory mode, which the self test uses. The save slot is the morning snapshot plus run counters (questlines and the catch log included), validated field by field on load, and older saves without the newer fields still load.
- **Two pixel fonts:** a 3x5 font for labels and speech, and a 5x7 one for the title and every painted sign, because N, W and M need the extra room. Signs are drawn after the night shading, the lantern light and the mist, so they read the same at any hour.
- **Writing rule:** the project uses no em dashes or en dashes in code, comments, strings or docs, and the self test checks the page source for them.

## Debug console

Press the backquote key. Commands: `help`, `status`, `coffee`, `states`, `seed` (`seed lock`, `seed unlock`, `seed 12345`), `flare`, `dedication`, `crt`.

## Customize

Near the top of the script, `CHRISTMAS_BANNER`, `DEDICATION` and `DEDICATION_FROM` control the ending text. Day length, stage costs and the stage rebate (`STAGE_REBATE`) sit in the content tables further down.

## Accessibility notes

Menus work with the keyboard (Tab, Space, Enter, Escape). Options has three text sizes, four text speeds and a switch for shake and flashes. Screen shake is skipped when the operating system asks for reduced motion. The game never uses pure black or pure white. The HUD, market, dialogue and menus are real DOM text, so only the small in-scene labels use the pixel font.

## Credits and license notice

The display pass and the pixel particle helpers are adapted from MIT licensed projects. Their copyright lines and the full MIT permission text are kept in a comment at the top of the script in `index.html`:

- webgl-crt-shader, Copyright (c) 2025 Matt Sephton
- pixel-vfx-codex, Copyright (c) 2026 Pixel VFX Codex contributors, with notices for pixel-plays (Amir Mushich) and 00GameDevs
