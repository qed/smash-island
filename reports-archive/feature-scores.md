# Feature scorecard (started 2026-11-10, updated 2026-11-29, honest re-score of every area on the live build g-update6 9f079a07; the owner: "dont inflate!")

Owner's rule: every feature area gets a score; once an area's score is PERFECT (10/10), no more new features in that area until more people play. Bug fixes, balance and polish stay allowed in a frozen area. The lead updates scores after each merged job; the owner can overrule any score.

Scale: 10 = complete and polished, nothing important missing; 7-9 = solid, gaps listed; 4-6 = playable but clearly unfinished; 1-3 = early.

## What changed on 2026-11-29 (against the latest scores: the 11-21 jury, and the 11-27 Animation row)

- **Up: Fighters and movesets 8 -> 9.** Measured today from the running game (a read-only dump of all 102 public fighters' Moves lists): every up special, smash, up smash, down smash, aerial, down tilt, special, finisher and Final Smash now has its own name (0 shared on those slots; on 11-21, 41 shared up/down smashes and 40 plain-hop up specials). Up specials: 98 of 102 have one of the new recovery types (1 plain hop, 2 warps, 1 with no shape row left). Also shipped: 386 aerials and 83 down-airs remade, 449 throws with their own motion and drawing, multi-hit attacks hold you to the launch, finisher armour, committed smash charges, Box's new finisher.
- **Up: OCs 7 -> 8.** The owner's OC moves v3 is in (4 per slot by type, new up specials, the beam at roster length, projectile looks); the 6 "UI fails" were the check's own mistake, re-run clean; the editor has real buttons.
- **Up: World Cup and tournaments 8 -> 9.** The one gap listed by four juries, a scripted click-through to the trophy (16/32/48 teams and the Flag Cup), was run on 11-21 and found and fixed 9 bugs; re-run clean on 11-25.
- **Up: Animation 3 -> 4.** 30 of the 117 playable fighters now have their own pose timeline for every move (was 10 on 11-27), and Bow is drawn fresh every frame. 87 fighters still use the shared poses.
- **New row: Sparring Figures 6** (shipped in Update 13).
- **Unchanged:** everything else. Final Smashes stays 9: the 11-21 sweep found no errors, but the owner then found Bow's Final Smash KO'd at 0% (fixed 11-28), so a KO-% check of every Final Smash is now a gap. Balance stays 7: the last panel (11-21) and tune (11-24) came before the aerials, down-airs, throws, multi-hit hold, heal cap and committed smashes.

**No area is at 10.** Closest: Fighters and movesets, Final Smashes, World Cup (9 each). Spongy's contest alone is 10 by the owner's own play; the Event contests area is not.

## Scores (2026-11-29)

| Area | Score | Why | What it needs for 10 |
|---|---|---|---|
| Fighters and movesets | 9 | (measured 11-29, 102 public fighters) own names on every up special, smash, up/down smash, aerial, down tilt, special, finisher and Final Smash; 98 own recovery types; 386 aerials + 83 down-airs remade; 449 throws own motion and drawing; multi-hit hold, finisher armour, committed smashes, no jump back after a hit offstage; Box's Return to Sender (KOs ~110%) | 94 of 102 jabs are still called "Attack"; 23 pummels share a name; the owner still finds weak or odd moves in play every few days (Box's finisher 11-29, Gelatin's jab 11-28): a person needs to play the new aerials, down-airs and throws, none of which anyone has seen by eye |
| Final Smashes | 9 | 117/117 frame rows; Moon Caves chair fixed; a sweep of 117 fighters x 24 stages, 0 errors; no blur; Bow's 0% KO (found by the owner 11-28) now KOs from ~50% | a KO-% check of every Final Smash (the 11-21 sweep checked errors, not KO %); the owner's answers to the 4 open questions (screen-wide exemptions, Bow boxed in by rock, presses high in the air, Eraser on big FFA maps); the Final Smash sweep has never covered OCs |
| Balance | 7 | panel 11-21 (580 games, 117 fighters), tune 11-24, roster re-measure 11-24 (1624 games), weak kits rounds 1-2, Needle and Gelatin nerfs, heal cap 5%, the Limit | not re-measured since the 386 aerials, 83 down-airs, 449 throws, multi-hit hold (KO % moved a lot: Lifering 240 -> 124), heal cap and committed smashes; on 11-24 five fighters went 8/8 against mid-table foes; CPU-only, one stage; [P] people's results |
| CPU players | 8 | charge recoveries 545 -> 574/576; CPUs use offensive up specials; Black Hole's contest CPUs climb with every recovery type; CTF CPUs no longer turtle on Mines | TLC lift waits; Needle 4v4 after the lever shift never measured; whether CPUs use the new aerials, down-airs and throws well (not measured); a CPU sometimes flies straight up in its own finisher (Blocky, Rocky; found 11-24, no fix found in the LEDGER) |
| Normal stages | 8 | bigger blast zones and walk-off lines (owner's ask), measured | the wider camera never looked at; [P] |
| Big Teams maps | 8 | no change since 11-21 | Needle shift looked at; Eye Loft 4-team fairness (owner); Frozen Pond (owner) |
| Moon Caves | 8 (hidden) | no change | V10 entry; the owner opens it |
| Capture the Flag | 8 | Mines turtle cause found and fixed, Forest hide freeze reproduced and fixed, flags never left in a spring's area; the owner plays 8-player CTF | Mines seed 9 still times out; a carrier looping on Mines' far side (found, not fixed); only Mines and Forest, 10 seeds |
| Teams mode | 8 | follows the big maps | the big-map and CPU leftovers above |
| Live Boss Rush | 8 | dodge pass from good spots (the owner's rule: wall spots are not a reason to change); SCREECHY!!! p3 gap aims at you (9/32 -> 21/32 at 15 frames late); the owner OK'd DODGEBALL! p3 | SEEKERS! p1 from the platform not dodged at 15-18 frames late; the owner replays Springy and the new DODGEBALL! |
| Algebralien Rush | 8 | on since 22 Nov (date-gated); SUN HUNT given room; the owner played it 11-23 and the Zero polish from those notes is merged | the owner replays the polished last part; the last boss's one start with no dodge found (11-21 jury) |
| Event contests | 8 | 8-Ball's CPUs pick assists by type, assists can't force-teleport; the owner: 8-Ball's 63% assist KOs "fine", Spongy 10/10, Sticker "very fair" | the contests the owner has not played since their rework (Black Hole, Clock, Pie, Stapy, Foldy, Bottle, Hot Dog, Jammy, Needy); Back to the Top's pull halves float/charge climbs late (owner's call) |
| OCs | 8 | the owner's OC moves v3 (4 per slot by type, new up specials, beam at roster length, projectile looks), throws and down-air steps, aerials not customisable (owner), editor with real buttons; the 6 UI fails were the check's mistake; OC recovery 91% | an early-KO sweep, the Final Smash sweep and the editor key walk on v3 (written, not run); online with OCs; [P] |
| Online play | 7 | the owner and the lead played 3 real online matches on 11-23; guest lag 2 (the host's snapshot gate) pushed 11-27; rejoin; 8-Ball online | the owner said "the guests have lag. lots of lag" (11-25) and has not yet said the fix worked; a 144 Hz guest sees its own fighter step at 60 Hz (old, not fixed); rejoin over a real network; [P] more people |
| World Cup and tournaments | 9 | the click-through to the trophy, 16/32/48 teams and the Flag Cup, run 11-21 with 9 bugs fixed, re-run 11-25 clean; the owner plays and logs World Cups | the owner's 2v2/3v3 knockout clock question (11-21, open); real-browser layout (jsdom can't measure text overflow) |
| Economy (tokens, quests, shop) | 8 | Christmas (December), Easter-week and birthday-week costumes for every fighter in the Store; 8 canon looks | prices and quest pay from real players (pick data now collected) |
| Menus, UI and accessibility | 8 | frame data on every move row, counted from the press; OC editor and event pages rebuilt (event page 198-287 -> 67-81 words); one What's new line a week (Update 13: one line, 199 words) | no screen has been measured for layout (jsdom only); How to Play and the Learn menu not re-measured since 11-18; [P] |
| Animation | 4 | 30 of 117 playable fighters (27 of 102 public + 3 of 15 event, counted from the game's AR_SRC table on 11-29) have their own pose timeline for every move, most wearing show pictures; Bow is drawn fresh every frame (717 new drawings in 768 frames; owner-corrected 3 times on the sheet); no blurs, flat hit rings, varied KOs, a drawn cause for most effects, own drawing for every throw | the other 87 fighters (batch 6 starting now); only 1 of 117 is drawn every frame (the owner wants every frame); idle/shield/launched poses for the rest; builders scored their own batches 6-7 and Bow about 7; the 29 timeline fighters seen only on picture sheets, never moving in a browser |
| Art | 8 | 8 canon holiday looks from the wiki; costumes drawn for every fighter; 63+ show pictures worn in the animations | most new drawings seen only on sheets; the 5 props with no clean picture |
| Website and search pages | 8 | pages regenerated at each push | a look at a few pages and hitbox strips; event fighter pages (owner) |
| Sparring Figures (Training) | 6 | new in Update 13: a trainable fighter (Lv 1-50) that learns your habits, figure vs figure, quiet Training, a "Your weaknesses" card | the core promise is unproven: counters alone did not measurably help (22/50 vs 21/50) and stronger punishes +12.5 points, not significant; up smash punish rarely fits; [P] the owner training one |

Not checked for this re-score: no browser, no human play, no online test. My own check was one read-only headless dump (moves and roster counts); everything else is from the LEDGER rows, reports and the owner's log, taken as written.

## Earlier re-scores (kept as written; the 2026-11-18 table is in git history)

## Jury re-score 2026-11-19 ~10:30 (independent, read-only; supersedes the numbers above until re-measured)

| Area | Jury | Top tasks to 9 |
|---|---|---|
| Fighters and movesets | 7 | ~80 fighters still share archetype up/down smashes (Rising Lunge x15, Skyburst x10, Rolling Uppercut x9...); plain attack generic on 94; input audit (shield-grab, hold+special, ledge) |
| Final Smashes | 8 | Book/Money rain in roofed caves; Bow 2 CTF spots, Money 1 CTF case; owner: screen-wide exemptions |
| Balance | 6 | top five still win 8-11/12 vs mid; Starfruit 1/12, Dough 3/12; Toothpaste damage bypasses statDmg; [P] humans |
| CPU players | 7 | Needle: 3/40 heal/lever trips arrive; Needle 4v4 seeds unmeasured; TLC lever at other sizes |
| Normal stages | 8 | lead looks in the pane; [P] |
| Big Teams maps | 7 | Needle 4-team Eye Loft base 2-3x quicker (owner call); lever guest belt prediction; lever setup time |
| Moon Caves | 8 (hidden) | V10 entry; owner opens |
| Capture the Flag | 8 | 8p mines time-out; Forest hide freeze |
| Teams mode | 7 | follows big maps |
| Live Boss Rush | 6 | TLC p3 floor ends; no-dodge: SEEKERS!, MAYBE YOU'D LIKE THIS! p3, SCREECHY!!! p3, WIND LOTTERY! p2-3, TENDRILS! p3, ONE OF EACH! p3, LOVE HEARTS! p3 |
| Algebralien Rush | 7 (hidden) | Four/Zero work; [P] owner playtest |
| Event contests | 7 | 8-Ball: assists 61-83% of KOs, triples 3/16, swaps 0-2; Spongy/Sticker feature count vs ~5 |
| OCs | 7 | Grappler default 41%; utility-only 4-21%; [P] |
| Online play | 6 | events refuse in rooms (say so in lobby); no reconnect; Needle guest belts; [P] |
| World Cup | 8 | click-through to trophy |
| Economy | 8 | [P] |
| Menus/UI | 7 | frame data only 37% of rows (jab/tilts/aerials/most up-down specials/FS blank); What's new 6-12 muddled + missing today's items; FS "..." cut; select screen 592 words |
| Art | 7 | lead reviews decorated maps in the pane; 5 stale make-event-*-art.py would overwrite wiki skins; more show pictures |
| Website | 8 | owner: event fighter pages?; refresh after What's new |

## Jury re-score 2026-11-19 evening (independent, read-only; build g-update6 9acda4e6 incl. g-smash6; morning score in brackets)

Own checks: bootcheck errors none, guards ok; allcontests 1800 ERRORS 0 (15/15); a read-only dump of every public fighter's Moves list from the running game. Everything else is from today's LEDGER rows and the code. No browser, no human play, no online check.

| Area | Now (morning) | Why, and what changed | Top tasks to 9 ([P] = needs real players) |
|---|---|---|---|
| Fighters and movesets | 8 (7) | input audit fixed pummel, held C repeat, V-then-Up, door jumps; grabs 3 frames; batch 6 gave 8 fighters own up/down smashes; Dough copy and Cherries self-trip fixed. Still 58 of 102 public fighters share up/down smashes (groups of 9, 9, 8, 7, 6, 5...) and 94 of 102 jabs are named "Attack" | own up/down smashes for the next groups (Rolling Uppercut/Low Roll 9, Sky Line/Floor Line 9, Skyburst/Floor Ring 8); own jab names/looks; owner's call on V then Up at 10 frames (Controls page promises it) |
| Final Smashes | 9 (8) | the morning's leftovers checked: no rain in roofed caves, the Bow/Money CTF cases were the measuring script's map mix-up (0 of 112 pinned); Bow now catches a foe beside her; Needle's magnet is the show picture; no "..." lines | owner: screen-wide exemptions; one Moon Caves spot puts Bow's chair in rock (2 of 80, not looked into); Bow's Final Smash has no frame row |
| Balance | 7 (6) | two panel passes on all 102: Bot, Grassy, David, Dough into the band on fresh seeds; but Toothpaste 9/11 (over), Starfruit 2/12, Lifering 5/24, MeTag 7/24 (under); Bomb/Candle at the edge; CPU-only, 5 games per fighter in the screen | Starfruit, Lifering, MeTag into 4-8 of 12; re-check Toothpaste on fresh seeds; [P] human results |
| CPU players | 7 (7) | TLC lever now pulled, lift forecast, seam stalls gone, Needle ledge and pipe freezes fixed, Sticker/Dig Games/8-Ball CPUs reworked. Left: 4 TLC lift-wait stand-stills, heal trips arrive 25-35%, Shell armour 0 of 2, Quarry spring 4 of 28, Needle 4v4 never measured after the lever shift rewrote the map | Needle 4v4 (seeds 7, 11) after the shift, clean; TLC lift waits under 240 frames; Sticker Normal beatable by a walker (now 0 of 3) |
| Normal stages | 8 (8) | no change today | lead looks at the newest stages in the pane; [P] |
| Big Teams maps | 8 (7) | Needle lever shifts the needle (owner's design, 32 layouts route-checked), guest belt prediction fixed (~20 px -> under 3), Needle build ~2x faster | look at the shift in the pane; compact Needle has only one arrangement; Eye Loft base fairness at 4 teams (owner call); Frozen Pond (owner) |
| Moon Caves | 8, hidden (8) | no change | V10 entry; owner opens |
| Capture the Flag | 8 (8) | one-way pockets from CPU-built pieces now removed; Forest hide freeze not reproduced; still 3 of 6 Mines 8p matches and Forest 8p s1/4p s2 time out at 10 min | the side-wide move ban (gban) shared by BOTH sides and never decaying (found, not fixed); the key/door goal flip; the remaining 8p time-outs |
| Teams mode | 8 (7) | follows the big maps; online belts fixed | the big-map and CPU leftovers above |
| Live Boss Rush | 6 (6) | SEEKERS! phase 1 turns gentler, WIND LOTTERY! things wait 20 frames; the 7 unexamined moves examined: paths found for 3, none for SEEKERS! p2-3 right floor, TENDRILS! p3, LOVE HEARTS! p3 platform, WIND LOTTERY! p3 left; TLC floor-end fix tried and taken back (cause known) | TLC by the floor ends (the cause is written up: rings toward a pinned end); a dodge for the 4 moves with none; [P] owner play |
| Algebralien Rush | 7, hidden (7) | no change today; opens 22 Nov | Four/Zero work; [P] owner playtest |
| Event contests | 7 (7) | 8-Ball Pokemon-style (owner), triples 17 of 40 fighters, real show assists; Dig Games districts and weapons (owner), CPUs now build; Sticker CPUs look for balls. But assists still 80% of 8-Ball KOs, Dig Games' centre not emptier (40%), trident weakest, Sticker Normal still beats a walker, Spongy now has more systems (not fewer) | owner's call on 8-Ball assist share (80% vs 35-50% target); Sticker Normal winnable without shortcuts; [P] owner play of the new 8-Ball, Dig Games, Sticker |
| OCs | 7 (7) | released; Grappler trim and utility buffs merged but NOT proven (control moved 9 points, seed 202 half never run); the UI run had 6 "not 4 OCs" fails not re-run on the old build | finish the 96-game held-out check; settle the 6 UI fails; [P] |
| Online play | 7 (6) | room now says the event is offline; Needle short belts predicted for guests; rejoin investigated (not built: owner's call) | rejoin after a drop (owner's call, ~200 lines); [P] new maps and OCs with real players |
| World Cup and tournaments | 8 (8) | no change | click-through to the trophy |
| Economy | 8 (8) | event skins are now show looks (same rules) | [P] prices and quest pay |
| Menus, UI and accessibility | 8 (7) | Moves list: measured frame data on 2051 rows, every hitting move (blanks are no-hit moves); What's new 6-11 restored, one Update 12; no "..." lines. But Update 12 is 24 items (owner asked short) and does NOT mention the batch 6 up/down smashes merged after it | add batch 6 to Update 12 and trim it; select-screen words (592 in the morning, not re-measured) |
| Art | 8 (7) | 15 event skins are wiki looks, 20 real assists + Toilet/MePad pictures, 4 WIND LOTTERY! props, Needle's magnet; stale recolour scripts now stop. None of it seen in a browser; Dig Games weapons/parts drawn and never seen | lead looks at the new assists, skins, Dig Games weapons and decorated maps in the pane; the 5 props with no clean picture |
| Website and search pages | 8 (8) | every move in full with frame data and frame-by-frame hitbox pictures (1630). STALE: the pages were built before g-smash6, so Apple, Bracelety, Firey Jr., MeTag, Pickle, Poppy, Profily and Silver Spoon still show Rising Lunge / Low Lunge | re-run gen-seo-pages before shipping; look at a few hitbox strips in the pane |

Nothing new reaches 9 except Final Smashes. Broken or wrong found: (1) website stale for the 8 batch-6 fighters; (2) Update 12 notes miss the batch 6 smashes; (3) CTF gban bans shared by both sides, never decaying (from g-ctf10's row, not fixed); (4) OCs' 6 UI fails unexplained.

## Jury 2026-11-20 late (full write-up: smash-bal/reports/jury-2026-11-20-late.md)
Up: CPU players 7 -> 8, Live Boss Rush 6 -> 8, Event contests 7 -> 8. Final Smashes 9. Everything else unchanged (Balance 7, Algebralien Rush 7 hidden, OCs 7, Online 7, the rest 8).
Open: Mines 8-player CTF regression (one match now times out), rejoin check fails on Windy Heights moving platforms, Algebralien Rush unhides 22 Nov with no release check, Update 12 entry long (27 items).
Next jobs: up specials (owner picks on g-recov), Algebralien Rush release check, fresh balance panel; owner replay of Springy, DODGEBALL!, new 8-Ball.

## Jury 2026-11-21 (full write-up: smash-bal/reports/jury-2026-11-21.md)
Up: Algebralien Rush 7 -> 8. Everything else unchanged (Final Smashes 9; Balance, OCs, Online 7; the rest 8). No 10s yet (Spongy's event is 10/10 by the owner).
Closest to 10: Final Smashes (Bow frame row, Moon Caves chair spot, owner answer on screen-wide exemptions, then owner play); Algebralien Rush (SUN HUNT room, ROOT THEM OUT start, owner plays 22-23 Nov); Event contests; Live Boss Rush (owner replay); World Cup (trophy click-through).
