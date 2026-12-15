# Sprite assets — sourcing, licensing, and provenance

Battle for Smash Island is an **unaffiliated fan work**. Battle for Dream Island, its characters,
and its designs are the intellectual property of **jacknjellify** (Michael & Cary Huang).
This project is not affiliated with, endorsed by, or sponsored by jacknjellify.

## Inventory

Twelve character renders, one per batch-1 fighter. All were taken from the character infobox
originals on `battlefordreamisland.fandom.com` via the MediaWiki API, downscaled to 200px tall,
RGBA with verified alpha.

**Provenance for every file below:** jacknjellify's character artwork, via
battlefordreamisland.fandom.com; no formal license — used under fan-work norms in a disclaimed,
non-commercial fan game.

| Fighter | File | Source |
|---|---|---|
| Firey | `firey.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e2/Fireytpot21.png |
| Leafy | `leafy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ca/TPOTLeafyColorCorrected.png |
| Bubble | `bubble.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Bubble_18_Stance_5.png |
| Blocky | `blocky.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b3/Blockling.png |
| Pen | `pen.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Tpot_renders0040.png |
| Pencil | `pencil-angry.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Angry_Pencil_TPOT_11.png |
| Match | `match.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e7/Tpot_renders0050.png |
| Ice Cube | `ice-cube.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1a/Tpot_renders0025.png |
| Puffball | `puffball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ad/Tpot_renders0042.png |
| Teardrop | `teardrop.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/08/Tpot_renders0043.png |
| Bomby | `bomby.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2e/Tpot_renders0015.png |
| Rocky | `rocky.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ee/Tpot_renders0027.png |

### Processing

- Downscaled to 200px tall, preserving aspect ratio.
- Transparency verified per image: all four corners fully transparent (alpha 0).
- `firey.png` had 985 near-zero-alpha artifact pixels, zeroed during processing.
- No background removal was otherwise required — the wiki infobox originals ship with alpha.
- Total on disk: ~249 KB.

### Notes on individual renders

- **`blocky.png`** — the wiki file is titled *Blockling*, which reads like a different character.
  The image was checked directly: it is Blocky (red beveled cube, slanted mischievous eyes,
  open smirk, round-tipped limbs). Correct, despite the filename.
- **`match.png`** — a turned/near-profile pose; her face is barely readable at gameplay scale.
  Functional, but a front-facing render would be a better swap if one is available.
- **`leafy.png`** — TPOT-era scowling expression rather than her usual neutral smile. On-model,
  just angrier than the rest of the cast. Deliberately kept — see the rejected candidates below.
- **`pencil-angry.png`** — replaced the original `pencil.png` (`PencilTPOT13+`, a wide friendly
  grin) after the owner read that render as too friendly for a fighting game. The TPOT-11 render
  is the same character in the same official style, scowling: angled brows, gritted teeth, one
  arm thrown out. 94x200 rather than 70x200, so it is still height-bound by `imgH:3.1` and no
  registry geometry changed. Re-measured on the facing audit as FRONT (see below); no `flip`.
- **`rocky.png`** — noticeably wider than tall. The registry contain-fits by `imgW` for him so he
  is not blown up to match the taller fighters.

### Replacement candidates that were evaluated and REJECTED

Fetched, pixel-inspected, and then deleted rather than shipped. Recorded because "we already
looked at that one" is worth more than the two minutes it costs to write down.

| Candidate | Intended for | Source | Why it was rejected |
|---|---|---|---|
| `LeafyNewPose.png` | Leafy | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/LeafyNewPose.png | A *regression* on the brief. It is a relaxed running pose — dot eyes, one raised brow, a mild smirk. The `leafy.png` already in the repo is a full scowl: angled brows and a wide open snarl (1351 interior ink px vs the candidate's 102). The owner asked for less friendly; this is more. Current render kept. |
| `Puffball_Body_(TPOT_Intro).png` | Puffball | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Puffball_Body_%28TPOT_Intro%29.png | It is the *body layer* from the intro, not a character render: **zero** dark interior pixels, i.e. no eyes, no brows, no mouth at all. A render suppresses the shared BFDI face, so she would have shipped as a faceless pink blob. It also carries a white background matte on **99.6%** of its rim, which the transparency rule below forbids outright. Current render kept. |

On the Puffball note in the facing audit: the render in the repo was re-measured on the live
canvas and reads **front-facing** — both eyes, both brows and a centred open smile, offset −0.009
of body width. She is symmetric, not turned; there is nothing for a `flip` to fix and no swap was
warranted.

## How the renders are used

Each entry in `SPRITES` (in `artifacts/V1/index.html`) carries `src` plus an `imgH`/`imgW` box.
The render is **contain-fitted** using its own aspect ratio, so nothing is ever stretched, and its
feet are placed on the same floor line the generic fighters stand on.

Because these are whole-character renders (limbs and face included), the shared stub limbs and the
shared BFDI face are **suppressed** while a render is live — otherwise every fighter would grow a
second set of arms and a second pair of eyes.

**The hand-authored vector art is still present for all twelve and is the automatic fallback.** If
a PNG is missing, 404s, or fails to decode, the fighter renders as vector art instead — no blank
fighter, no crash. Sprites are render-only; nothing here is serialized, so a missing asset can
never desync a match.

Note the limit of that fallback: it triggers on **load failure**, not on visual quality. A render
that loads successfully but carries a background matte would display the matte. Alpha therefore has
to be verified per image at download time, as it was above.

## Why the official asset packs were not used

The official-assets path was investigated first and rejected on two independent grounds. This
section is kept because it documents what *isn't* available, not just what is.

**Sources checked**

| Source | Genuinely official? | Verdict |
|---|---|---|
| `http://bfdi.tv/assets` | **Yes** — jacknjellify's own domain; the location is confirmed by jacknjellify's official X/Twitter post <https://x.com/jacknjellify/status/1298438798364119040> ("Download the .FLA files"). | Rejected — see below. |
| `https://archive.org/details/bfdi-assets-svg-pack` | **No** — uploaded by third-party user `PatoFlamejanteTV` (2023-11-27). The stated "Attribution-ShareAlike 4.0 International" is a licence the *uploader* applied, not a grant from the rights holder. | Rejected: unknown-provenance re-upload. |
| `https://archive.org/details/BFDI_Assets`, `.../bfdipack`, `.../assetsfla` | Uncertain — account names resemble the creators' but Internet Archive account names are not identity-verified. | Rejected: cannot confidently verify as jacknjellify-published. |

**Why `bfdi.tv/assets` was still not used**

1. **No terms are stated.** The page publishes files (`assets.zip`, `grass.fla`, `chase.zip`,
   `oldies.fla`, `candybar.zip`, `CandyBarAdventure.swf`, plus a Drive link to episode FLAs) with
   **no licence, no usage grant, and no redistribution permission of any kind**. Publishing source
   files is not the same as licensing them for redistribution inside another product.
2. **Wrong format.** The files are Adobe Animate/Flash sources (`.fla` / `.swf`), not sprite
   sheets. Turning them into per-character transparent PNGs requires Adobe Animate and a manual
   export pass.

**No formal license exists for any of the artwork in this directory, official or otherwise.** The
renders above are used under fan-work norms, non-commercially, in a disclaimed fan game. Nothing
here should be read as a claim of permission from the rights holder.

## Rules for anything added here later

- **Transparent background is required.** No matte, no checkerboard, no solid fill. If the source
  has one it must be cut out before commit, and the processing recorded above.
- **Record the source URL and the provenance line** in the inventory table.
- The loader (`spriteImage()`) constructs the `Image` on the **first draw**, never at script-eval
  time — the headless jsdom tests forbid top-level media constructors. Keep it that way.
- `test/credential-strip.test.js` pins what may appear in this directory: sprite images and this
  file, nothing else. Everything here is publicly served.

## Attribution

Characters, names, and designs © jacknjellify. Fan work, non-commercial, not affiliated with or
endorsed by the rights holder.


## Additional renders

<!-- RENDER-INVENTORY-START -->

**53 additional character renders**, fetched from the character infobox on
`battlefordreamisland.fandom.com` via the MediaWiki API, scaled server-side to 200px tall, PNG
with verified alpha and the invisible halo erased. Same provenance as the twelve above:
jacknjellify's character artwork, no formal license, used under fan-work norms in a disclaimed,
non-commercial fan game.

| Fighter | File | Size | Facing | Source |
|---|---|---|---|---|
| Balloony | `balloony.png` | 90×200 | -0.08 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/1/12/Balloony_updated.png/revision/latest?cb=20260604131116 |
| Barf Bag | `barf-bag.png` | 208×200 | 0.032 | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Tpot_renders0012.png/revision/latest?cb=20250715154408 |
| Basketball | `basketball.png` | 181×200 | 0.058 | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Tpot_renders0029.png/revision/latest?cb=20251117003502 |
| Bell | `bell.png` | 186×200 | -0.007 | https://static.wikia.nocookie.net/battlefordreamisland/images/6/69/Tpot_renders0035.png/revision/latest?cb=20210113224327 |
| Book | `book.png` | 206×200 | 0.094 | https://static.wikia.nocookie.net/battlefordreamisland/images/a/aa/Tpot_renders0020.png/revision/latest?cb=20210113223840 |
| Bracelety | `bracelety.png` | 358×200 | -0.005 | https://static.wikia.nocookie.net/battlefordreamisland/images/5/56/Tpot_renders0045.png/revision/latest?cb=20240622132009 |
| Cake | `cake.png` | 147×200 | 0.101 | https://static.wikia.nocookie.net/battlefordreamisland/images/1/14/Tpot_renders0018.png/revision/latest?cb=20250202025229 |
| Coiny | `coiny.png` | 209×200 | 0.019 | https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/Tpot_renders0009.png/revision/latest?cb=20260225071053 |
| David | `david.png` | 103×200 | -0.052 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/HD_David.png/revision/latest?cb=20241210131638 |
| Donut | `donut.png` | 212×200 | -0.057 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Tpot_renders0011.png/revision/latest?cb=20251212031403 |
| Dora | `dora.png` | 150×200 | 0.068 | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Dora2.png/revision/latest?cb=20231226113012 |
| Evil Leafy | `evil-leafy.png` | 110×200 | -0.001 | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4c/Evil_Leafy_Bfdia_6.png/revision/latest?cb=20240514042356 |
| Fanny | `fanny.png` | 158×200 | -0.129 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e7/Tpot_renders0004.png/revision/latest?cb=20210113223402 |
| Fern | `fern.png` | 151×200 | 0 | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ea/FernIntroRecreation.png/revision/latest?cb=20260102040323 |
| Firey Jr. | `firey-jr.png` | 241×200 | 0.008 | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Tpot_renders0048.png/revision/latest?cb=20260410150529 |
| Firey Speaker Box | `firey-speaker-box.png` | 141×200 | 0.025 | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/BFDIA-7FlyingFireySpeaker.png/revision/latest?cb=20240124231428 |
| Flower | `flower.png` | 161×200 | 0.013 | https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/BFDI-TPOT_7_Flower.png/revision/latest?cb=20260131062732 |
| Four | `four.png` | 190×200 | -0.055 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/TPOT_Four_Pose.png/revision/latest?cb=20260226000911 |
| Fries | `fries.png` | 142×200 | 0.146 | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e9/Tpot_renders0041.png/revision/latest?cb=20240619061744 |
| Gaty | `gaty.png` | 278×200 | -0.022 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/21/Tpot_renders0013.png/revision/latest?cb=20210113223705 |
| Gelatin | `gelatin.png` | 193×200 | 0.004 | https://static.wikia.nocookie.net/battlefordreamisland/images/4/43/Gelatin_sad.png/revision/latest?cb=20260725082718 |
| Golf Ball | `golf-ball.png` | 173×200 | 0.043 | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a9/Tpot_renders0038.png/revision/latest?cb=20251212031805 |
| Grassy | `grassy.png` | 139×200 | 0.126 | https://static.wikia.nocookie.net/battlefordreamisland/images/8/83/Tpot_renders0031.png/revision/latest?cb=20251020024751 |
| Lightning | `lightning.png` | 185×200 | -0.031 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/48/Tpot_renders0007.png/revision/latest?cb=20210113223529 |
| Liy | `liy.png` | 177×200 | 0.041 | https://static.wikia.nocookie.net/battlefordreamisland/images/7/74/Tpot_renders0054.png/revision/latest?cb=20251025194741 |
| Lollipop | `lollipop.png` | 96×200 | -0.061 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/LollipopTPOT18.png/revision/latest?cb=20260223232846 |
| Loser | `loser.png` | 167×200 | -0.034 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7a/Moments_before_disaster_2.png/revision/latest?cb=20260201133147 |
| Marker | `marker.png` | 83×200 | -0.059 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Placeholdermarker.png/revision/latest?cb=20260401163852 |
| Money | `money.png` | 188×200 | -0.055 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3c/MoneyIntroRecreation.png/revision/latest?cb=20260103223422 |
| Naily | `naily.png` | 340×200 | 0.024 | https://static.wikia.nocookie.net/battlefordreamisland/images/6/68/Tpot_renders0017.png/revision/latest?cb=20210113223805 |
| Needle | `needle.png` | 42×200 | -0.005 | https://static.wikia.nocookie.net/battlefordreamisland/images/4/41/Tpot_renders0008.png/revision/latest?cb=20251117000950 |
| Nickel | `nickel.png` | 186×200 | -0.011 | https://static.wikia.nocookie.net/battlefordreamisland/images/5/58/Tpot_renders0021.png/revision/latest?cb=20210113223911 |
| Pillow | `pillow.png` | 151×200 | -0.062 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Tpot_renders0019.png/revision/latest?cb=20231104233931 |
| Pin | `pin.png` | 120×200 | 0.059 | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/Tpot_renders0010.png/revision/latest?cb=20250802161226 |
| Profily | `profily.png` | 206×200 | -0.01 | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/Profiley_sitting.png/revision/latest?cb=20250622231638 |
| Puffball Speaker Box | `puffball-speaker-box.png` | 165×200 | -0.025 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d8/Newpsb.png/revision/latest?cb=20260519112421 |
| Purple Face | `purple-face.png` | 195×200 | -0.049 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/91/PurpleFaceNewPose.png/revision/latest?cb=20230408121013 |
| Remote | `remote.png` | 202×200 | 0.029 | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/Tpot_renders0006.png/revision/latest?cb=20210113223517 |
| Roboty | `roboty.png` | 84×200 | 0 | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Roboty_book.png/revision/latest?cb=20190908174044 |
| Rose | `rose.png` | 144×200 | 0.004 | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/RoseBFDIE.png/revision/latest?cb=20260102044136 |
| Ruby | `ruby.png` | 237×200 | 0.001 | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8a/Ruby_jumping.png/revision/latest?cb=20260617122628 |
| Nine | `nine.png` | 205×200 | 0.047 | https://battlefordreamisland.fandom.com/wiki/File:NineCoolPose.png |
| Nine Chill | `nine-chill.png` | 180×200 | -0.014 | https://battlefordreamisland.fandom.com/wiki/File:Nine_chill.png |
| Nine Skate | `nine-skate.png` | 217×200 | -0.007 | https://battlefordreamisland.fandom.com/wiki/File:Nine_Skate.png |
| Nine Tubular | `nine-tubular.png` | 154×200 | -0.024 | https://battlefordreamisland.fandom.com/wiki/File:NineTubular.png |
| Nine Booyah | `nine-booyah.png` | 293×200 | 0.006 | https://battlefordreamisland.fandom.com/wiki/File:Booyah!.png |
| Nine Annoyed | `nine-annoyed.png` | 177×200 | 0.013 | https://battlefordreamisland.fandom.com/wiki/File:Nine_Annoyed.png |
| Nine Scared | `nine-scared.png` | 203×200 | 0.012 | https://battlefordreamisland.fandom.com/wiki/File:NineScared.png |
| Nine Cry | `nine-cry.png` | 183×200 | 0.004 | https://battlefordreamisland.fandom.com/wiki/File:NoStylehaha.png |
| Nine Board | `nine-board.png` | 188×60 | 0.0 | https://battlefordreamisland.fandom.com/wiki/File:Nine's_Skateboard.png |
| Nine Crew Board | `nine-crew.png` | 107×60 | -0.075 | https://battlefordreamisland.fandom.com/wiki/File:Skateboarding_Alien.png |
| Nine Glasses | `nine-glasses.png` | 168×40 | -0.009 | https://battlefordreamisland.fandom.com/wiki/File:Nine's_sunglasses.png |
| Ruler | `ruler.png` | 104×200 | 0 | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a2/RulerBFDIE.png/revision/latest?cb=20260101212420 |
| Saw | `saw.png` | 103×200 | -0.035 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/7/74/Tpot_renders0014.png/revision/latest?cb=20210113223714 |
| Sidewalky | `sidewalky.png` | 202×200 | 0.164 | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4f/Sidewalky.png/revision/latest?cb=20260102200752 |
| Six | `six.png` | 192×200 | 0.006 | https://battlefordreamisland.fandom.com/wiki/File:SixTPOT20PromoArt.png |
| Six Mad | `six-mad.png` | 267×200 | 0.003 | https://battlefordreamisland.fandom.com/wiki/File:Malicious_Six.png |
| Six Powerless | `six-powerless.png` | 183×200 | 0.006 | https://battlefordreamisland.fandom.com/wiki/File:Six_Powerless.png |
| Zero | `zero.png` | 169×200 | -0.018 | https://battlefordreamisland.fandom.com/wiki/File:Tpot_zero.png |
| Zero Red | `zero-red.png` | 325×200 | -0.014 | https://battlefordreamisland.fandom.com/wiki/File:RedAngryZero.png |
| Zero Giant | `zero-giant.png` | 399×440 | -0.009 | https://battlefordreamisland.fandom.com/wiki/File:Giant_zero.png |
| Snowball | `snowball.png` | 201×200 | 0.064 | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6b/Tpot_renders0032.png/revision/latest?cb=20250111195131 |
| Taco | `taco.png` | 220×200 | 0.037 | https://static.wikia.nocookie.net/battlefordreamisland/images/1/19/Taco-but-EHHHHHHHH.png/revision/latest?cb=20260228201027 |
| Tennis Ball | `tennis-ball.png` | 183×200 | 0.074 | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e2/Tpot_renders0039.png/revision/latest?cb=20250620002606 |
| Toothpaste | `toothpaste.png` | 110×200 | 0.034 | https://static.wikia.nocookie.net/battlefordreamisland/images/2/26/Toothpaste_BFDIE.png/revision/latest?cb=20260101214409 |
| Tree | `tree.png` | 170×200 | -0.053 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/81/Tree_the_Purple.png/revision/latest?cb=20250714210826 |
| TV | `tv.png` | 219×200 | 0.002 | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/Tpot_renders0036.png/revision/latest?cb=20210113224339 |
| Two | `two.png` | 255×200 | -0.006 | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2e/TwoTPOT20PromoArt.png/revision/latest?cb=20260131061643 |
| Woody | `woody.png` | 167×200 | 0.02 | https://static.wikia.nocookie.net/battlefordreamisland/images/6/64/Woody_in_TPOT_%28fair_enough%29.png/revision/latest?cb=20260701141213 |
| Three | `three.png` | 163×200 | 0.021 | https://battlefordreamisland.fandom.com/wiki/File:Angy_corrupted_three.png |
| Three Cracked | `three-crack.png` | 187×200 | 0.007 | https://battlefordreamisland.fandom.com/wiki/File:Cracked_three.png |
| Three Power | `three-pow.png` | 149×200 | -0.05 | https://battlefordreamisland.fandom.com/wiki/File:Three_with_1%2B2%2B4%27s_power.png |
| X | `x.png` | 243×200 | 0.001 | https://battlefordreamisland.fandom.com/wiki/File:X_talk0001.png |
| X Oh | `x-oh.png` | 274×200 | -0.01 | https://battlefordreamisland.fandom.com/wiki/File:XPoseBFB13.png |
| X Burning | `x-burn.png` | 381×200 | -0.02 | https://battlefordreamisland.fandom.com/wiki/File:Burning_X.png |
| Yellow Face | `yellow-face.png` | 194×200 | -0.059 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Yellowface.png/revision/latest?cb=20190908174021 |
<!-- RENDER-INVENTORY-END -->

## Puffball: her spit and Meteor Puff (2026-10-06)

"puffball should have 3-5 frames while firing the projectile to spit it, and meteor puff should have the sprite from bfdia 6" (the owner).
Both are poses `FIGHTER_ANIM.Puffball` swaps in for her plain render while the move lasts (`poses`), and nothing else about the moves changes.

- **Her spit, four frames** (`puffball-spit-1.png`, `puffball-spit-2.png`, `puffball-spit-3.png`, `puffball-spit-4.png`; 262×200 each: puff, spit, recoil, settle). Nothing is borrowed for them: each is
  Puffball's own render (`puffball.png`, https://static.wikia.nocookie.net/battlefordreamisland/images/a/ad/Tpot_renders0042.png, in the table at the top)
  with her cheeks pushed out and her eyes and mouth changed (warped, or painted over with her own fur colour and drawn again in her own black), cut by
  `scripts/make-puffball-spit.mjs`. The rainbow in the spit frame's mouth is the six colours of the rainbow barf she fires (`attacks/rainbow.png`, File:Barf rainbow long.png,
  credited under Attack art). The canvas is wider than the render because the puffed cheeks are; the frames are drawn at the render's own size.
- **Meteor Puff's dive, the sprite from BFDIA 6** (`puffball-meteor.png`, 195×200, facing -0.088, flipped): BFDIA 6 is "Well Rested". At its Cake at Stake Puffball, furious that Firey
  won the prize, dives out of space at him ("Puffball is furious and tries to attack Firey to prevent him from spinning the prize wheel"; the wheel then lands on the Meteor Shield),
  and the gallery's Cake at Stake frames show the dive twice: in space, angry, with the streaks of the fall (`File:Bfdia6 prize (22).png`), and an instant later burning, screaming, her
  whole body on fire (`File:Bfdia6 prize (23).png`) -- the second is the one used, the meteor Meteor Puff is named for, and she wears it for the whole of her dive. Source:
  https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/Bfdia6_prize_%2823%29.png/revision/latest?cb=20230905005030 (1920×1080). It exists only inside that episode
  frame, so it is cut out of it BY HAND (the owner asked for hand-cleaning, not a background remover, for Cammy's flash too): `scripts/clean-puffball-meteor.mjs` carries a polygon traced by eye round her outline in the
  frame's own pixels, pulls it in 3 px so the cut lands on her outline and not on the fire's glow, softens the edge by 1.5 px, then crops to her and shrinks to 200 px tall like every render.
  The glow, the streaks, the trail of fire and the stars are outside the line and are gone; every pixel that stays is one the show drew. Its manifest row is `Puffball (meteor)` in `scripts/sprite-manifest.json`.

## Animation batch 1: pose sets for nine fighters (2026-10-19)

"animations should be like pb's animations" (the owner, 2026-10-19), for "First batch, full sets": Donut, Sidewalky, Lollipop, Box, Tissues, Goo, Bell,
Paintbrush and Teddy Bear. Each fighter's set is swapped in for their plain render the way Puffball's spit is (`POSE_SETS` and `poseBody` in
`index.html`), timed on the move's swing, on a hit, a launch, a held smash, a brace or a meter, and shown on the result screen.
Every picture was made by `scripts/make-anim-batch1.mjs` (with `scripts/anim-pose-lib.mjs`) from the files below, downloaded once from their
wiki file pages (the owner approved the Core and Alt rows of `smash-bal/reports/moves/anim-batch1-download-list.md`), and held to
`fetch-sprites.mjs`'s own checks (transparent, a face unless marked faceless, the sub-visible halo erased). All are at most 200px tall; each
is drawn at its fighter's own pixel size. Each has a manifest row of its own (`scripts/sprite-manifest.json` for the BFDI four,
`scripts/sprite-manifest-inanimateinsanity.json` for the II five; key `<Fighter> (<pose>)`, `pose` set) with every source it was made from.

How a source became a picture (the `method` of its row):

- **cut-out (wiki pose):** a wiki "Poses" render, already transparent: sized to the fighter and trimmed.
- **episode frame:** the background keyed out (a flat colour, a sky graded row by row, or grass) and other characters cropped away.
- **official body + the fighter's own face and limbs:** the shows' own production bodies come without a face (Bell's turn and zapped bodies,
  Sidewalky's red body, his Breaking, falling and frozen slabs, Lollipop's screech heads and open mouth, Goo's forms, Donut's mouth shapes); the face
  is lifted off one of the fighter's own pictures (or, for Goo, his official mouths), and the painted limbs are the render's own.
- **face swap:** a frame cut off by its edge or half hidden (Teddy's "No!!", Tissues' OUT and his happy close-up, Lollipop's laugh,
  Paintbrush shocked) could not be cut out whole, so its face goes on the fighter's own render instead.
- **drawn:** Lollipop's Candy Twirl has no show file at all (the list's "no show file" row): her own render turned round, her face sliding round her head.

### Donut (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `donut-smile.png` (212x200) | the settle of an up tilt | File:Donut C Smile0001.png; `donut.png` (his limbs and his ^ ^); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/6/63/Donut_C_Smile0001.png/revision/latest?cb=20180521131613 |
| `donut-n.png` (212x200) | the settle of Glaze Puddle and his down air | File:Donut C N0001.png; `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/Donut_C_N0001.png/revision/latest?cb=20180521124734 |
| `donut-open.png` (212x200) | the hit of an up tilt and of Glaze Puddle | File:Donut C Open0001.png; `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Donut_C_Open0001.png/revision/latest?cb=20261016210331 |
| `donut-o.png` (212x200) | the wind-up of his attack and up tilt; launched | File:Donut C O0001.png; `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dd/Donut_C_O0001.png/revision/latest?cb=20180521130019 |
| `donut-frown.png` (212x200) | the wind-up of Glaze Puddle and his down air | File:Donut C Frown0001.png; File:Donut Angry.png (his angry eyes); `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9a/Donut_C_Frown0001.png/revision/latest?cb=20180521131014 https://static.wikia.nocookie.net/battlefordreamisland/images/8/87/Donut_Angry.png/revision/latest?cb=20171121215102 |
| `donut-smile-side.png` (212x200) | the settle of his attack, finisher, kicks, forward air and smash | File:Donut L Smile0001.png; `donut.png` (his limbs and his ^ ^); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Donut_L_Smile0001.png/revision/latest?cb=20121227212105 |
| `donut-n-side.png` (212x200) | the wind-up of his kicks | File:Donut L N0001.png; `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d7/Donut_L_N0001.png/revision/latest?cb=20180521134236 |
| `donut-open-side.png` (212x200) | the hit of his attack, finisher, forward air and smash | File:Donut L Open0001.png; `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Donut_L_Open0001.png/revision/latest?cb=20180521193523 |
| `donut-o-side.png` (212x200) | the wind-up of his forward air | File:Donut L O0001.png; `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d1/Donut_L_O0001.png/revision/latest?cb=20180521195311 |
| `donut-frown-side.png` (212x200) | the wind-up of his finisher | File:Donut L Frown0001.png; File:Donut Angry.png (his angry eyes); `donut.png` (his limbs); official face + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/5/57/Donut_L_Frown0001.png/revision/latest?cb=20180523195627 https://static.wikia.nocookie.net/battlefordreamisland/images/8/87/Donut_Angry.png/revision/latest?cb=20171121215102 |
| `donut-up.png` (216x200) | Sprinkle Spin; the result screen | File:DonutUp happy.png; `donut.png` (his limbs and his ^ ^); official body + his own limbs and eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/DonutUp_happy.png/revision/latest?cb=20250727232219 |
| `donut-screeched.png` (216x195) | hit | File:Screeched Donut BFB 1.png; `donut.png` (his limbs); cut-out (wiki pose) + his own limbs, eyes drawn | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b0/Screeched_Donut_BFB_1.png/revision/latest?cb=20180330013842 |
| `donut-angry.png` (177x200) | charging his smash, and its wind-up | File:Donut Angry.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/87/Donut_Angry.png/revision/latest?cb=20171121215102 |
| `donut-roll.png` (176x176) | Sprinkle Roll and his neutral air | File:Donut rolling to a bush with limbs.png; episode frame, cut out along his outline | https://static.wikia.nocookie.net/battlefordreamisland/images/8/87/Donut_rolling_to_a_bush_with_limbs.png/revision/latest?cb=20251214004358 |
| `donut-kick.png` (200x198) | the kick of his back air (Rear Roll); drawn the other way round (key `kick-fwd`, the leg ahead of him), of his low sweep and up air | File:Donut kicks Four.png; episode frame, cut out along his outline | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Donut_kicks_Four.png/revision/latest?cb=20250116162803 |

### Sidewalky (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `sidewalky-crush.png` (205x200) | his finisher's and his smash's wind-up; charging his smash | File:Sidewalky preparing to CRUSH.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-brace.png` (232x200) | Heavy Brace, while its armour lasts | File:Sidewalky Ready To Strike.PNG; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9b/Sidewalky_Ready_To_Strike.PNG/revision/latest?cb=20260209161532 |
| `sidewalky-cracked.png` (222x200) | the rest of a hit | File:Sidewalky cracked.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/31/Sidewalky_cracked.png/revision/latest?cb=20260228093735 |
| `sidewalky-laughing.png` (218x200) | the result screen | File:Sidewalkylaughing.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Sidewalkylaughing.png/revision/latest?cb=20260112151058 |
| `sidewalky-enraged.png` (199x200) | Pavement Slam (all of it: it hits on the press); the slam of his finisher and smash | File:Sw angery 2.png; File:Sidewalky Ready To Strike.PNG (his face); `sidewalky.png` (his limbs); official body + his own face and limbs | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/Sw_angery_2.png/revision/latest?cb=20260131021927 https://static.wikia.nocookie.net/battlefordreamisland/images/9/9b/Sidewalky_Ready_To_Strike.PNG/revision/latest?cb=20260209161532 |
| `sidewalky-breaking.png` (199x200) | the first moment of a hit | File:Breaking1.png; File:Sidewalky preparing to CRUSH.png (his face); `sidewalky.png` (his limbs); official body + his own face and limbs | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e2/Breaking1.png/revision/latest?cb=20260226191107 https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-frozen.png` (199x200) | frozen | File:FrozenSidewalkyAsset.png; `sidewalky.png` (his face and limbs); official body + his own face and limbs | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/FrozenSidewalkyAsset.png/revision/latest?cb=20260220004508 |
| `sidewalky-fall-1.png` (202x183) | launched (the fall, looped there and back) | File:SidewalkSkew1.webp; File:Sidewalky preparing to CRUSH.png (his face); official fall, frame 1 of 5, + his own face | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/SidewalkSkew1.webp/revision/latest?cb=20260116173023 https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-fall-2.png` (202x181) | launched | File:SidewalkSkew2.webp; File:Sidewalky preparing to CRUSH.png (his face); official fall, frame 2 of 5, + his own face | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a1/SidewalkSkew2.webp/revision/latest?cb=20260116173115 https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-fall-3.png` (202x182) | launched | File:Sidewalky falling 3.png; File:Sidewalky preparing to CRUSH.png (his face); official fall, frame 3 of 5, + his own face | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Sidewalky_falling_3.png/revision/latest?cb=20260220031835 https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-fall-4.png` (202x182) | launched | File:Sidewalky falling 4.png; File:Sidewalky preparing to CRUSH.png (his face); official fall, frame 4 of 5, + his own face | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c4/Sidewalky_falling_4.png/revision/latest?cb=20260220031835 https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-fall-5.png` (166x149) | launched | File:Falling5.png; File:Sidewalky preparing to CRUSH.png (his face); official fall, frame 5 of 5, + his own face | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ed/Falling5.png/revision/latest?cb=20260220031835 https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Sidewalky_preparing_to_CRUSH.png/revision/latest?cb=20260313151917 |
| `sidewalky-jump.png` (230x200) | Fresh Pavement | File:SidewalkyJumpsAcross.png; episode frame, sky keyed out | https://static.wikia.nocookie.net/battlefordreamisland/images/0/04/SidewalkyJumpsAcross.png/revision/latest?cb=20260320164128 |

### Lollipop (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `lollipop-screech-01.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0001.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 1 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9f/Lollipop_Screech0001.png/revision/latest?cb=20190518205215 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-02.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0002.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 2 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3a/Lollipop_Screech0002.png/revision/latest?cb=20190518205322 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-03.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0003.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 3 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/6/69/Lollipop_Screech0003.png/revision/latest?cb=20190518205405 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-04.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0004.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 4 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/9/99/Lollipop_Screech0004.png/revision/latest?cb=20190518205423 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-05.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0005.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 5 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/Lollipop_Screech0005.png/revision/latest?cb=20190518205443 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-06.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0006.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 6 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Lollipop_Screech0006.png/revision/latest?cb=20190518205508 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-07.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0007.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 7 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/0/00/Lollipop_Screech0007.png/revision/latest?cb=20190518205532 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-08.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0008.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 8 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/Lollipop_Screech0008.png/revision/latest?cb=20190518205554 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-09.png` (98x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0009.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 9 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/5/59/Lollipop_Screech0009.png/revision/latest?cb=20190518205617 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-10.png` (98x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0010.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 10 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Lollipop_Screech0010.png/revision/latest?cb=20190518205637 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-11.png` (99x200) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0011.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 11 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/3/35/Lollipop_Screech0011.png/revision/latest?cb=20190518205800 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-12.png` (101x198) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0012.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 12 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/Lollipop_Screech0012.png/revision/latest?cb=20190518205823 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-13.png` (101x198) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0013.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 13 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/9/95/Lollipop_Screech0013.png/revision/latest?cb=20190518205844 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-14.png` (101x198) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0014.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 14 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Lollipop_Screech0014.png/revision/latest?cb=20190518205859 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-screech-15.png` (101x197) | charging her smash and the smash (the screech, looped) | File:Lollipop Screech0015.png; File:Lollipop - Flung and Kicked0001.png (her screaming face); `lollipop.png` (her stick and limbs); official screech, frame 15 of 15, on her own stick, with her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/7/73/Lollipop_Screech0015.png/revision/latest?cb=20190518205917 https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-sucker.png` (101x200) | Sticky Sucker and her forward air | File:LipOpened.png; `lollipop.png` (her stick, limbs and eyes); official head on her own stick, with her own eyes | https://static.wikia.nocookie.net/battlefordreamisland/images/4/40/LipOpened.png/revision/latest?cb=20180623000809 |
| `lollipop-twirl-1.png` (97x200) | Candy Twirl and her neutral air | `lollipop.png` (the picture itself); drawn: her own render turned (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/LollipopTPOT18.png/revision/latest?cb=20260223232846 |
| `lollipop-twirl-2.png` (97x200) | Candy Twirl and her neutral air | `lollipop.png` (the picture itself); drawn: her own render turned (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/LollipopTPOT18.png/revision/latest?cb=20260223232846 |
| `lollipop-twirl-3.png` (97x200) | Candy Twirl and her neutral air (the back of her head: the turn at 120, 180 and 240 degrees) | `lollipop.png` (the picture itself); drawn: her own render turned (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/LollipopTPOT18.png/revision/latest?cb=20260223232846 |
| `lollipop-twirl-6.png` (97x200) | Candy Twirl and her neutral air | `lollipop.png` (the picture itself); drawn: her own render turned (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/LollipopTPOT18.png/revision/latest?cb=20260223232846 |
| `lollipop-flung-1.png` (107x196) | the first moment of a hit | File:Lollipop - Flung and Kicked0001.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Lollipop_-_Flung_and_Kicked0001.png/revision/latest?cb=20210515163942 |
| `lollipop-flung-2.png` (112x200) | the rest of a hit | File:Lollipop - Flung and Kicked0002.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/22/Lollipop_-_Flung_and_Kicked0002.png/revision/latest?cb=20210515163951 |
| `lollipop-pieces.png` (179x145) | launched | File:Lollipopieces.png; official (her broken pieces) | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Lollipopieces.png/revision/latest?cb=20191207195757 |
| `lollipop-laughing.png` (97x200) | the result screen | File:Laughing Lollipop.jpg; `lollipop.png` (the picture itself); face swap: her laughing face (episode frame) on her own render | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Laughing_Lollipop.jpg/revision/latest?cb=20180310122823 |

### Bell (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `bell-before-ring.png` (172x185) | RING's wind-up | File:Bell before ring.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6c/Bell_before_ring.png/revision/latest?cb=20210402081428 |
| `bell-ding.png` (186x200) | the RING itself, and her smash | File:Bell ding ding ding.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/6/69/Bell_ding_ding_ding.png/revision/latest?cb=20210401210112 |
| `bell-avoid.png` (170x183) | Brace, while its armour lasts | File:Bell avoid.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5b/Bell_avoid.png/revision/latest?cb=20210402103749 |
| `bell-angry.png` (173x186) | charging her smash, and its wind-up | File:Bell angry idle.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4a/Bell_angry_idle.png/revision/latest?cb=20210402081405 |
| `bell-happy.png` (184x198) | the result screen | File:Happy Bell.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b5/Happy_Bell.png/revision/latest?cb=20200824230826 |
| `bell-spin-1.png` (169x182) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0001.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/Bell_Body_Side_turn0001.png/revision/latest?cb=20180613210037 |
| `bell-spin-2.png` (169x182) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0003.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2b/Bell_Body_Side_turn0003.png/revision/latest?cb=20180613210115 |
| `bell-spin-3.png` (170x183) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0005.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Bell_Body_Side_turn0005.png/revision/latest?cb=20180613210136 |
| `bell-spin-4.png` (169x182) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0007.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c9/Bell_Body_Side_turn0007.png/revision/latest?cb=20180613210202 |
| `bell-spin-5.png` (169x182) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0009.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Bell_Body_Side_turn0009.png/revision/latest?cb=20180613210242 |
| `bell-spin-6.png` (169x182) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0007.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c9/Bell_Body_Side_turn0007.png/revision/latest?cb=20180613210202 |
| `bell-spin-7.png` (170x183) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0005.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Bell_Body_Side_turn0005.png/revision/latest?cb=20180613210136 |
| `bell-spin-8.png` (169x182) | Crown Swing (the whole turn); her attack and finisher (a quarter of it) | File:Bell Body Side turn0003.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2b/Bell_Body_Side_turn0003.png/revision/latest?cb=20180613210115 |
| `bell-zapped-1.png` (175x200) | hit and launched (the official two-frame flicker, looped; the wiki's zapped0003 and 0004 are these two again) | File:Bell zapped0001.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Bell_zapped0001.png/revision/latest?cb=20180622140332 |
| `bell-zapped-2.png` (173x200) | hit and launched (the official two-frame flicker, looped; the wiki's zapped0003 and 0004 are these two again) | File:Bell zapped0002.png; `bell.png` (her face); official body + her own face | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4c/Bell_zapped0002.png/revision/latest?cb=20180622140410 |

### Box (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `box-flaps-1.png` (206x200) | Everything Packed, ticks 0-3 | File:Box with Open Flaps 1 (S4E6).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f6/Box_with_Open_Flaps_1_%28S4E6%29.png/revision/latest?cb=20260815023812 |
| `box-flaps-2.png` (213x200) | Everything Packed, ticks 4-7 | File:Box with Open Flaps 2 (S4E6).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/3/35/Box_with_Open_Flaps_2_%28S4E6%29.png/revision/latest?cb=20260815024221 |
| `box-flaps-3.png` (201x200) | Everything Packed, ticks 8-11 | File:Box with Open Flaps 3 (S4E6).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b0/Box_with_Open_Flaps_3_%28S4E6%29.png/revision/latest?cb=20260815023814 |
| `box-flaps-4.png` (237x200) | Everything Packed, ticks 12-17 | File:Box with Open Flaps 4 (S4E6).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a0/Box_with_Open_Flaps_4_%28S4E6%29.png/revision/latest?cb=20260815023815 |
| `box-running.png` (226x194) | Transcending Time and Space | File:Box Running Out of the Maze (S4E3).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/4/47/Box_Running_Out_of_the_Maze_%28S4E3%29.png/revision/latest?cb=20260515024522 |
| `box-panicked.png` (197x200) | hit | File:Box in a Panicked Expression (S4E3).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f3/Box_in_a_Panicked_Expression_%28S4E3%29.png/revision/latest?cb=20260515024523 |
| `box-smiling.png` (176x198) | the result screen | File:Box Smiling (S4E3).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c3/Box_Smiling_%28S4E3%29.png/revision/latest?cb=20260515024522 |
| `box-fell.png` (229x185) | launched | File:Blindfolded Box Fell Down (S4E3).png; cut-out (wiki pose) (Season 4, in place of the Season 3 Box Damage.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1d/Blindfolded_Box_Fell_Down_%28S4E3%29.png/revision/latest?cb=20260515024523 |

### Tissues (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `tissues-sniff.png` (259x200) | charging his smash | File:TissuesSniff.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/2/22/TissuesSniff.png/revision/latest?cb=20240813215233 |
| `tissues-sneeze.png` (238x200) | CondiShAWn (from the press, as its jet), Sneeze Jump and his smash | File:S2E16 Tissues2.png; episode frame, the room and the snot keyed out (in place of the older Tissues Sneezing.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/7/74/S2E16_Tissues2.png/revision/latest?cb=20241031000345 |
| `tissues-face-1.png` (228x197) | his attack, forward tilt and finisher (pointing) | File:Tissues Face 1.png; episode frame, flat background keyed out, recoloured to his render's turquoise | https://static.wikia.nocookie.net/inanimateinsanity/images/4/48/Tissues_Face_1.png/revision/latest?cb=20220205102621 |
| `tissues-face-2.png` (215x178) | frozen | File:Tissues Face 2.png; episode frame, flat background keyed out, recoloured to his render's turquoise | https://static.wikia.nocookie.net/inanimateinsanity/images/9/93/Tissues_Face_2.png/revision/latest?cb=20220205102624 |
| `tissues-face-3.png` (188x197) | after a sneeze (sick) | File:Tissues Face 3.png; episode frame, flat background keyed out, recoloured to his render's turquoise | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1b/Tissues_Face_3.png/revision/latest?cb=20220205102625 |
| `tissues-face-4.png` (194x200) | after his smash (about to be sick) | File:Tissues Face 4.png; episode frame, flat background keyed out, recoloured to his render's turquoise | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fc/Tissues_Face_4.png/revision/latest?cb=20220205102625 |
| `tissues-scared.png` (224x180) | hit | File:Tissues extremely scared.png; episode frame, grass keyed out | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9a/Tissues_extremely_scared.png/revision/latest?cb=20250614022441 |
| `tissues-out.png` (215x200) | launched | File:TissuesOUT.png; `tissues.png` (the picture itself); face swap: his face (a close-up) on his own render | https://static.wikia.nocookie.net/inanimateinsanity/images/6/61/TissuesOUT.png/revision/latest?cb=20211002113511 |
| `tissues-happy.png` (215x200) | the result screen | File:Tissues looks so happy.png; `tissues.png` (the picture itself); face swap: his face (a cropped frame) on his own render | https://static.wikia.nocookie.net/inanimateinsanity/images/e/ed/Tissues_looks_so_happy.png/revision/latest?cb=20250320023219 |

### Goo (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `goo-engulf-1.png` (367x135) | Engulf: surging out | File:Goo Form E.png; File:GooMouth0007.png; File:Goo happy s4.png (his eyes); official form + official mouth + his own eyes | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b5/Goo_Form_E.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/5/52/GooMouth0007.png/revision/latest?cb=20260911164050 https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |
| `goo-engulf-2.png` (191x200) | Engulf: up tall to gulp | File:Goo Form SW.png; File:GooMouth0010.png; File:Goo happy s4.png (his eyes); official form + official mouth + his own eyes | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d4/Goo_Form_SW.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/d/de/GooMouth0010.png/revision/latest?cb=20260911164050 https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |
| `goo-engulf-3.png` (191x200) | Engulf: swallowing | File:Goo Form SW.png; File:GooMouth0014.png; File:Goo happy s4.png (his eyes); official form + official mouth + his own eyes | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d4/Goo_Form_SW.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/f/f9/GooMouth0014.png/revision/latest?cb=20260911164050 https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |
| `goo-engulf-4.png` (265x176) | Engulf: full | File:Goo Form D 3.png; File:GooMouth0018.png; File:Goo happy s4.png (his eyes); official form + official mouth + his own eyes | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a7/Goo_Form_D_3.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/c/c9/GooMouth0018.png/revision/latest?cb=20260911164050 https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |
| `goo-engulf-5.png` (265x176) | holding a swallowed foe (chewing) | File:Goo Form D 3.png; File:GooMouth0002.png; File:Goo happy s4.png (his eyes); official form + official mouth + his own eyes | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a7/Goo_Form_D_3.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/7/74/GooMouth0002.png/revision/latest?cb=20260911164049 https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |
| `goo-engulf-6.png` (273x171) | holding a swallowed foe (chewing) | File:Goo Form D 2.png; File:GooMouth0003.png; File:Goo happy s4.png (his eyes); official form + official mouth + his own eyes | https://static.wikia.nocookie.net/inanimateinsanity/images/9/96/Goo_Form_D_2.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/f/f3/GooMouth0003.png/revision/latest?cb=20260911164050 https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |
| `goo-splat.png` (273x171) | launched | File:Goo Form D 2.png; File:GooMouth0028.png; official form + official mouth, eyes drawn | https://static.wikia.nocookie.net/inanimateinsanity/images/9/96/Goo_Form_D_2.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/b/b3/GooMouth0028.png/revision/latest?cb=20260911164050 |
| `goo-arm.png` (221x176) | his attack, forward tilt and finisher | File:Goo's Muscular Arm (S4E4).png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b3/Goo%27s_Muscular_Arm_%28S4E4%29.png/revision/latest?cb=20260427061025 |
| `goo-hand.png` (139x200) | Raise Your Hand | File:Goo raises his hand in the S4.webp; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d5/Goo_raises_his_hand_in_the_S4.webp/revision/latest?cb=20260408011100 |
| `goo-scream.png` (221x200) | hit | File:Goo Form SW.png; File:GooMouth0029.png; official form + official mouth, eyes and brows drawn (rebuilt crisp in place of File:Goo screaming.png, as that frame has him) | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d4/Goo_Form_SW.png/revision/latest?cb=20260731170124 https://static.wikia.nocookie.net/inanimateinsanity/images/0/0b/GooMouth0029.png/revision/latest?cb=20260911164050 |
| `goo-happy.png` (208x175) | the result screen | File:Goo happy s4.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/0/05/Goo_happy_s4.png/revision/latest?cb=20250922084409 |

### Paintbrush (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `paintbrush-rage-1.png` (88x197) | the rage meter at a third | File:S4E5 Paintbrush 2.png; File:S4E5 Paintbrush's bristles turn into flames.png (their scowl); episode frame, the room keyed out and recoloured to their render, with the scowl of the close-up (Season 4, in place of the Season 2 PaintbrushIsPissedOff.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/0/00/S4E5_Paintbrush_2.png/revision/latest?cb=20260428185053 https://static.wikia.nocookie.net/inanimateinsanity/images/8/8f/S4E5_Paintbrush%27s_bristles_turn_into_flames.png/revision/latest?cb=20260428185220 |
| `paintbrush-win.png` (82x195) | the result screen | File:Paintbrush IIS4.png; cut-out (wiki pose) (Season 4, in place of the older OMG I Stacked TWO!.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a2/Paintbrush_IIS4.png/revision/latest?cb=20260217214716 |
| `paintbrush-tired.png` (78x195) | launched | File:Paintbrush Tired.png; cut-out (wiki pose), green fringe removed | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f4/Paintbrush_Tired.png/revision/latest?cb=20260420041944 |
| `paintbrush-rage-3.png` (78x200) | the rage meter full (Heat Explosion ready) | File:S4E5 Paintbrush's bristles turn into flames.png; File:S4E5 Paintbrush 2.png (their strap, handle and limbs); episode frames: the flaming close-up keyed, its fire rounded off at the frame's cut, on the body of the other (recoloured to their render) (Season 4, in place of the Season 2 Paintbrush Rage.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/8/8f/S4E5_Paintbrush%27s_bristles_turn_into_flames.png/revision/latest?cb=20260428185220 https://static.wikia.nocookie.net/inanimateinsanity/images/0/00/S4E5_Paintbrush_2.png/revision/latest?cb=20260428185053 |
| `paintbrush-rage-2.png` (86x197) | the rage meter at two thirds; Flame Bristles | File:Paintbrush is very mad..png; episode frame, sky and podium keyed out | https://static.wikia.nocookie.net/inanimateinsanity/images/1/16/Paintbrush_is_very_mad..png/revision/latest?cb=20260411070514 |
| `paintbrush-shocked.png` (96x200) | hit | File:Paintbrush is shocked by Paper.png; `paintbrush.png` (the picture itself); face swap: their face (an episode frame) on their own render | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a5/Paintbrush_is_shocked_by_Paper.png/revision/latest?cb=20211127013148 |

### Teddy Bear (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `teddy-bear-angry.png` (126x200) | Respect THIS! and her finisher | File:Angryteddybear.png; cut-out (wiki pose), recoloured to her render's browns (Season 4, in place of the older TB.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7b/Angryteddybear.png/revision/latest?cb=20261009214819 |
| `teddy-bear-mad.png` (118x200) | charging her smash, the smash, and Front of the Crowd | File:TeddyBearMad.png; cut-out (wiki pose) | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f3/TeddyBearMad.png/revision/latest?cb=20261009214220 |
| `teddy-bear-gun.png` (156x200) | the Paint Gun (the gun out) | File:TeddyBearMad.png; File:Teddy bear laugh gif transparent.gif (the paint gun, frame 1); cut-out (wiki pose) with the paint gun of the laugh GIF in her paw (the Season 4 mad picture in place of the Season 1 laugh-01) | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f3/TeddyBearMad.png/revision/latest?cb=20261009214220 https://static.wikia.nocookie.net/inanimateinsanity/images/a/ae/Teddy_bear_laugh_gif_transparent.gif/revision/latest?cb=20250515231142 |
| `teddy-bear-shaken.png` (118x200) | the first moment of a hit | File:S4E1 Teddy Tramua.png; `teddy-bear.png` (the picture itself); face swap: her face (a cropped frame) on her own render (Season 4, in place of the Season 1 Remastered Teddy Bear Paint.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4d/S4E1_Teddy_Tramua.png/revision/latest?cb=20260206052438 |
| `teddy-bear-grief.png` (109x200) | launched | File:PointOfNoReturn- Teddy Bear's first appearance.png; episode frame, the room keyed out, her hidden right foot copied from her left (Season 4, in place of the Season 1 Remastered TeddyBear-Grief.png) | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d9/PointOfNoReturn-_Teddy_Bear%27s_first_appearance.png/revision/latest?cb=20260804224605 |
| `teddy-bear-dance-01.png` (155x200) | the result screen (all seventeen, looped, at the clip's own speed: 8 ticks a picture) | File:Teddydance.gif; episode GIF, frame 78 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-02.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 80 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-03.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 82 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-04.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 84 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-05.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 86 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-06.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 88 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-07.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 90 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-08.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 92 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-09.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 94 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-10.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 96 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-11.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 98 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-12.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 100 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-13.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 102 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-14.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 104 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-15.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 106 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-16.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 108 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-dance-17.png` (155x200) | the result screen (the dance, looped) | File:Teddydance.gif; episode GIF, frame 110 of 111: Tea Kettle and the night keyed out, the scene's light taken off, her outline drawn back | https://static.wikia.nocookie.net/inanimateinsanity/images/1/14/Teddydance.gif/revision/latest?cb=20261010201504 |
| `teddy-bear-no.png` (118x200) | the rest of a hit | File:Teddy "No!!".png; `teddy-bear.png` (the picture itself); face swap: her face (a cropped frame) on her own render | https://static.wikia.nocookie.net/inanimateinsanity/images/6/62/Teddy_%22No%21%21%22.png/revision/latest?cb=20251120131139 |

### Downloaded and not used

- `Donut R Smile0001.png`, `Donut R N0001.png`, `Donut R Open0001.png`, `Donut R O0001.png`, `Donut R Frown0001.png`: the 169px 2012 versions of the
  right-facing faces. The left-facing faces are the same drawings mirrored, so the 3800px left ones are used and the game mirrors them.
- `Box Opened (S4E5).png`: Box is drawn dark grey in that scene's light; her four flap frames already open her flaps. `Box Open.png` (alt): an empty
  box with no face. `Box Deceased.png`: a tiny closed box on the end of a long string, with no face.
- `TissuesFinalSneeze.png`: the 2013 Season 1 look, and its tissue runs off the top of the frame. `Tissues elim.png`
  (alt): 96px, the elimination icon. `Tissues Face 5.png`: his face under the night scene's purple light, half behind a couch.
- `Goo raising his hand (S3E18).png`: the Season 3 look; the Season 4 alt (`Goo raises his hand in the S4.webp`) matches his render and is used.
  `GooEliminated.png`: half of him is behind the boxing glove that hits him; his launched picture is built from his official parts instead.
- `Lollipop Body copy 3.png` (alt): the same open-mouthed head as `LipOpened.png`, which is used. `Lollipopyay.png` (alt): 94px, with others in it.
- `Bell concern.png` (alt): `Bell avoid.png` is the brace.
- `Paintbrush's boiling point.png`: a 2017 drawing with a speech bubble, their burning head lost in the flames behind it. `Paintbrush sweating.png` (alt):
  a close-up with no body.
- `Teddy Bear Tired.png`, `Teddy Bear Tired Paint.png` (alt): close-ups with no legs, and her being tired is not sent to online players.
- Replaced for art consistency (2026-10-21, below), as older art than the rest of their fighter's set: `Box Damage.png` (Season 3, her old faceless
  body), `Tissues Sneezing.png` (an older pose: a paler cyan, a darker teal outline), `PaintbrushIsPissedOff.png` and `Paintbrush Rage.png`
  (Season 2), `OMG I Stacked TWO!.png` (an older flat pose), `Teddy Bear Paint.png` and `TeddyBear-Grief.png` (Season 1 Remastered), `TB.png`
  (the older 2017 look). `Teddy bear laugh gif transparent.gif` (Season 1) is no longer her win; only its paint gun is still used, in her paw.

### Art consistency: one art era per fighter (2026-10-21)

"use the s4 art" ... "jst try to make it consistent by character.." (the owner, 2026-10-21; "Yes, download them" approved the nine files of
`smash-bal/reports/moves/anim-consistency-download-list.md`, 3,351 KB, fetched once through the wiki API's `imageinfo` url and checked against
it: signature, pixel size, SHA-1). The pictures of Box, Tissues, Paintbrush and Teddy Bear that came from another art era than the rest of their
set were replaced, by the same generator, so each of the four is one era: Season 4 for Box, Paintbrush and Teddy Bear, and his render's late-II /
2024 look for Tissues. In the tables above:
- **Box:** `box-fell.png` (Blindfolded Box Fell Down, S4E3) is her launched picture, in place of `box-damaged.png`.
- **Tissues:** `tissues-sneeze.png` is his S2E16 fit, keyed out of the episode frame; `tissues-face-1.png` to `-4` (no download) are shifted
  from their episode's darker teal onto his render's turquoise by one colour map fitted to his parts; the frozen blue and the sick green stay.
- **Paintbrush:** `paintbrush-rage-1.png` (S4E5, the room keyed out, recoloured from the doorway's backlight to their render, with the scowl of
  the close-up), `paintbrush-rage-3.png` (the S4E5 close-up of their bristles catching fire on that body) and `paintbrush-win.png` (Paintbrush
  IIS4, their infobox pose).
- **Teddy Bear:** `teddy-bear-angry.png` (Angryteddybear, recoloured from its duller brown to her render's) in place of `teddy-bear-fists.png`;
  `teddy-bear-shaken.png` (the S4E1 face on her render) in place of `teddy-bear-paint.png`; `teddy-bear-grief.png` (S4E6, keyed out of the
  hospital room); `teddy-bear-gun.png` (her S4 mad picture with the paint gun in her paw) for the Paint Gun; and her win is her S4 dance
  (Teddydance.gif, S4E7, the owner's pick), `teddy-bear-dance-01.png` to `-17` in place of the seventeen `teddy-bear-laugh-NN.png`: the twirl
  and the bow (frames 78 to 110, every other), Tea Kettle and the night keyed out, the scene's light taken off by tone curves fitted to her
  render, her outline drawn back. She is ~190px tall in the clip, so no upscaling was needed; she is a little softer than her cut-outs.

## Animation batch 2: pose sets for ten more fighters (2026-10-28)

Lifering, Candle, Cammy, Yin-Yang, Leafy, Needle, Snowball, Bomby, Bubble and Teardrop, the same way as batch 1 (`POSE_SETS` and `poseBody` in
`index.html`). Every picture was made by `scripts/make-anim-batch2.mjs` (with `scripts/anim-pose-lib.mjs`) from the files below, downloaded once
from their wiki file pages: the owner approved the Core rows of `smash-bal/reports/moves/anim-batch2-download-list.md` ("Core only", 46 files)
and brought back its nine Season 3 files ("Close enough"). The Season 3 pictures already in the game stay ("Keep them"). Each picture is held
to `fetch-sprites.mjs`'s own checks, is at most 200px tall and is drawn at its fighter's own pixel size, and has a manifest row of its own
(`scripts/sprite-manifest.json` for the BFDI six, `scripts/sprite-manifest-inanimateinsanity.json` for the II four; key `<Fighter> (<pose>)`,
`pose` set) with every source it was made from.

How a source became a picture (the `method` of its row), as in batch 1, plus:

- **recoloured:** a cut-out lit by its scene (Leafy's sprint, yellow; Bomby angry, navy) shifted onto the render's own colours by a colour map fitted to its parts;
  and the pale cream flames of Candle's mad and scared tinted to her render's yellow (the owner's "Keep, tint the flames", fourth pass).
- **face swap:** for the episode frames with a background, someone else, a prop over the fighter or the frame's edge through them, only the face is
  taken (its line-work, and the whites of eyes and teeth or a tongue), and laid on the fighter's own render (Cammy's on their interested cut-out).
- **drawn:** the poses the show never drew, or whose file could not be used, made by bending the fighter's own render: the painted limbs taken
  off along their own outlines (`LIMB_RIG`) and drawn again where the pose has them, the face redrawn in the render's ink, the body turned or
  squashed (Lifering's whistle, flying formation and KO; Candle's Crystal Chime; Yin-Yang's stance, Through the Roof, hit, KO and laugh; Leafy's
  Kindness Parry; Snowball's Dig In; Bomby charred; Bubble's Thermal Rise; Teardrop's kick, throw and run).

### Lifering (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `lifering-whistle.png` (221x200) | We've Got a Sinker!'s wind-up (the whistle) | `lifering.png` (the picture itself); drawn: his own render, his grin turned to an "o" round a whistle (no show file) | https://static.wikia.nocookie.net/inanimateinsanity/images/3/3a/Lifering2024Pose.png/revision/latest?cb=20250628202009 |
| `lifering-flying.png` (186x200) | Proper Flying Formation | `lifering-dive.png` (the picture itself); drawn: his dive picture tilted up, as the plan said | https://static.wikia.nocookie.net/inanimateinsanity/images/b/bf/Liferingdive.png/revision/latest?cb=20241208154131 |
| `lifering-hurt.png` (221x200) | hit | File:Lifering gets his foot run over.png (his squeezed-shut eyes); `lifering.png` (the picture itself); face swap: his eyes (an episode frame) on his own render, his scream drawn | https://inanimateinsanity.fandom.com/wiki/File:Lifering_gets_his_foot_run_over.png |
| `lifering-ko.png` (185x200) | launched | `lifering.png` (the picture itself); drawn: his own render turned over, eyes squeezed shut and mouth open (LiferingEliminated.png hides him behind the glove) | https://static.wikia.nocookie.net/inanimateinsanity/images/3/3a/Lifering2024Pose.png/revision/latest?cb=20250628202009 |
| `lifering-win.png` (186x200) | the result screen | File:Lifering2024PoseAlt.png; cut-out (wiki pose) | https://inanimateinsanity.fandom.com/wiki/File:Lifering2024PoseAlt.png |

### Candle (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `candle-chime.png` (92x200) | Crystal Chime | `candle.png` (the picture itself); drawn: her own render, eyes shut and humming (no show file) | https://static.wikia.nocookie.net/inanimateinsanity/images/8/89/CandleII4Placeholder.png/revision/latest?cb=20260812150503 |
| `candle-maddening.png` (92x200) | the smash's wind-up | File:Candle “this is maddening”.jpeg; `candle.png` (the picture itself); face swap: her face (a close-up, S4E3) on her own render | https://inanimateinsanity.fandom.com/wiki/File:Candle_%E2%80%9Cthis_is_maddening%E2%80%9D.jpeg |
| `candle-mad.png` (104x187) | the smash | File:Candle Mad.png; `candle.png` (her flame's colours); cut-out (wiki pose), her flame tinted to her render's yellow | https://inanimateinsanity.fandom.com/wiki/File:Candle_Mad.png |
| `candle-scared.png` (100x192) | a hit | File:Candle Scared.png; `candle.png` (her flame's colours); cut-out (wiki pose), her flame tinted to her render's yellow | https://inanimateinsanity.fandom.com/wiki/File:Candle_Scared.png |
| `candle-giggle.png` (92x200) | the result screen (first) | File:S4E2 Candle giggles at Cheesy.png; `candle.png` (the picture itself); face swap: her face (an episode frame, S4E2) on her own render | https://inanimateinsanity.fandom.com/wiki/File:S4E2_Candle_giggles_at_Cheesy.png |
| `candle-laughing.png` (102x190) | the result screen (then; her flame set back on) | File:Candle Laughing.png; `candle.png` (her flame); cut-out (wiki pose), her render's flame set back on its wick | https://inanimateinsanity.fandom.com/wiki/File:Candle_Laughing.png |
| `candle-dead.png` (189x96) | launched | File:CandleDead.png; cut-out (wiki pose), a box's outline behind her taken out | https://inanimateinsanity.fandom.com/wiki/File:CandleDead.png |

### Cammy (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `cammy-suspect.png` (227x200) | Do Not Disturb Mode | File:CammySuspect.png; cut-out (wiki pose) | https://inanimateinsanity.fandom.com/wiki/File:CammySuspect.png |
| `cammy-outrage.png` (222x200) | The Power of MePhone Compels ME! | File:CammyOutrage.png; cut-out (wiki pose) | https://inanimateinsanity.fandom.com/wiki/File:CammyOutrage.png |
| `cammy-angry.png` (229x200) | the smash | File:CammyAngry.png; cut-out (wiki pose) | https://inanimateinsanity.fandom.com/wiki/File:CammyAngry.png |
| `cammy-interested.png` (239x200) | the result screen | File:CammyIntrested.png; cut-out (wiki pose) | https://inanimateinsanity.fandom.com/wiki/File:CammyIntrested.png |
| `cammy-scared.png` (239x200) | hit | File:CammyScared.png (their face); File:CammyIntrested.png (their body); face swap: their face (a cut-out cut off by its canvas) on their interested cut-out | https://inanimateinsanity.fandom.com/wiki/File:CammyScared.png https://inanimateinsanity.fandom.com/wiki/File:CammyIntrested.png |
| `cammy-squint.png` (239x200) | the Snapshot's aim (then the flash, already in the game) | File:Cammybutwithsquintedeyes.png (their face); File:CammyIntrested.png (their body); face swap: their face (an episode frame, S4E5) on their interested cut-out | https://inanimateinsanity.fandom.com/wiki/File:Cammybutwithsquintedeyes.png https://inanimateinsanity.fandom.com/wiki/File:CammyIntrested.png |
| `cammy-dies.png` (220x200) | launched | File:CammyDIES.jpeg (their face); File:CammyIntrested.png (their body); face swap: their face (an episode frame, S4E2) on their interested cut-out, knocked over | https://inanimateinsanity.fandom.com/wiki/File:CammyDIES.jpeg https://inanimateinsanity.fandom.com/wiki/File:CammyIntrested.png |

### Yin-Yang (Inanimate Insanity wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `yin-yang-stance.png` (218x196) | standing still (the fight stance) | `yin-yang.png` (the picture itself); drawn: their own render, fists up and brows down (no show file) | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/YinYang2024Pose.png/revision/latest?cb=20250628193516 |
| `yin-yang-roof.png` (127x200) | Through the Roof | `yin-yang.png` (the picture itself); drawn: their own render, both fists driving up (no show file) | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/YinYang2024Pose.png/revision/latest?cb=20250628193516 |
| `yin-yang-hurt.png` (195x200) | hit | `yin-yang.png` (the picture itself); drawn: their own render, wincing, teeth gritted (Yinyang Hurt.png, the Season 3 bandaged look, did not match it) | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/YinYang2024Pose.png/revision/latest?cb=20250628193516 |
| `yin-yang-ko.png` (160x200) | launched | `yin-yang.png` (the picture itself); drawn: their own render knocked over, eyes squeezed shut, mouth open (YinYangEliminated.png hides them behind the glove) | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/YinYang2024Pose.png/revision/latest?cb=20250628193516 |
| `yin-yang-laugh.png` (195x200) | the result screen | `yin-yang.png` (the picture itself); drawn: their own render, eyes shut laughing, both arms thrown up (no show file) | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/YinYang2024Pose.png/revision/latest?cb=20250628193516 |

### Leafy (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `leafy-sprint.png` (144x200) | BFDIA Sprint (the first 8 ticks, into her drawn blade) | File:RUNLEAFYRUNNNN.png; cut-out (wiki pose), recoloured from its scene's yellow to her render's greens, the tip of the leaf (off the file's top) drawn back | https://battlefordreamisland.fandom.com/wiki/File:RUNLEAFYRUNNNN.png |
| `leafy-smug.png` (128x200) | her attack | File:Smugleafy.png (her face); `leafy.png` (the picture itself); face swap: her face (an episode frame) on her own render, its one eye laid for both | https://battlefordreamisland.fandom.com/wiki/File:Smugleafy.png |
| `leafy-angry.png` (128x200) | hit | File:Angry Leafy.png (her face); `leafy.png` (the picture itself); face swap: her face (an episode frame, tipped over: turned upright) on her own render | https://battlefordreamisland.fandom.com/wiki/File:Angry_Leafy.png |
| `leafy-parry.png` (155x200) | Kindness Parry, while it lasts | `leafy.png` (the picture itself); drawn: her own render, a warm smile and arms open (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ca/TPOTLeafyColorCorrected.png |
| `leafy-ko-1.png` (175x136) | launched (looped with ko-2 and ko-3) | File:Leafy sucked by 40003.png; official (the EXIT set), her eyes and mouth drawn | https://battlefordreamisland.fandom.com/wiki/File:Leafy_sucked_by_40003.png |
| `leafy-ko-2.png` (169x65) | launched | File:Leafy sucked by 40005.png; official (the EXIT set), her eyes and mouth drawn | https://battlefordreamisland.fandom.com/wiki/File:Leafy_sucked_by_40005.png |
| `leafy-ko-3.png` (79x95) | launched | File:Leafy sucked by 40007.png; official (the EXIT set), edge-on | https://battlefordreamisland.fandom.com/wiki/File:Leafy_sucked_by_40007.png |

### Needle (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `needle-prick.png` (141x194) | her attack (the three pricks) | File:Pre-NeedySlapTpot8.png; cut-out (wiki pose), her stretched arm shortened, the hand moved in | https://battlefordreamisland.fandom.com/wiki/File:Pre-NeedySlapTpot8.png |
| `needle-stance.png` (56x200) | The Reflex (both), while it lasts | File:Needle mad pointing.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Needle_mad_pointing.png |
| `needle-mad.png` (40x200) | Triple Thrust and its charge (was the Riposte Stance until 2026-11-27) | File:Needle mad.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Needle_mad.png |
| `needle-scared.png` (46x200) | hit | File:Scared Needle.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Scared_Needle.png |
| `needle-proud.png` (54x200) | the result screen | File:Needle proud.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Needle_proud.png |

### Snowball (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `snowball-mad.png` (220x200) | Rage Tackle's wind-up | File:Snowball mad(TPOT16).png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Snowball_mad(TPOT16).png |
| `snowball-charge.png` (207x199) | Rage Tackle | File:Runaway.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Runaway.png |
| `snowball-jump.png` (204x200) | jumping | File:Jumpballsnow.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Jumpballsnow.png |
| `snowball-cheer.png` (225x200) | the result screen | File:Snowball - cheer.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Snowball_-_cheer.png |
| `snowball-falling.png` (198x164) | launched | File:Falling-Snowball-2.png; official (TPOT 2), his eyes and mouth drawn | https://battlefordreamisland.fandom.com/wiki/File:Falling-Snowball-2.png |
| `snowball-dig.png` (225x195) | Dig In, while its armour lasts | `snowball.png` (the picture itself); drawn: his own render hunkered down, legs planted wide (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6b/Tpot_renders0032.png/revision/latest?cb=20250111195131 |

### Bomby (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `bomby-scream.png` (174x200) | Light My Fuse, and the finisher after its wind-up | File:Bombyscreamsfuuuuuuse.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Bombyscreamsfuuuuuuse.png |
| `bomby-flying.png` (246x182) | Short Fuse | File:Bombyflying.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Bombyflying.png |
| `bomby-throw.png` (222x200) | his attack | File:BombyThrowingBlockAside.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:BombyThrowingBlockAside.png |
| `bomby-happy.png` (173x200) | the result screen | File:Bombyhappyandexcited.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Bombyhappyandexcited.png |
| `bomby-angry.png` (208x200) | the finisher's wind-up | File:Angrybombythetpot20.png; cut-out (wiki pose), recoloured from its scene's navy to his render's greys (his body neutral grey, the fuse his rope's tan) | https://battlefordreamisland.fandom.com/wiki/File:Angrybombythetpot20.png |
| `bomby-charred.png` (206x200) | launched | `bomby.png` (the picture itself); drawn: his own render charred, eyes dazed, the fuse burnt down (no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2e/Tpot_renders0015.png |

### Bubble (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `bubble-flinch.png` (189x200) | not used since 2026-12-15 (it was Bubble Shield's first 8 ticks; that down special is now Drop in the Lava) | File:Bubble - phew, i almost got punched.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Bubble_-_phew,_i_almost_got_punched.png |
| `bubble-gasp.png` (207x189) | hit (after the pop) | File:Bubble gasp.png; cut-out (wiki pose) | https://battlefordreamisland.fandom.com/wiki/File:Bubble_gasp.png |
| `bubble-stance.png` (278x181) | her attack | File:Bubble 18 Stance 1.png; cut-out (wiki pose), her film given the see-through alpha of her render | https://battlefordreamisland.fandom.com/wiki/File:Bubble_18_Stance_1.png |
| `bubble-yay.png` (169x200) | the result screen | File:Bubble - yay.png; cut-out (wiki pose), the bubble's edge cut off by its canvas filled from the other side | https://battlefordreamisland.fandom.com/wiki/File:Bubble_-_yay.png |
| `bubble-rise.png` (167x200) | Thermal Rise | `bubble.png` (the picture itself); drawn: her own render rising, arms up, legs tucked (HER JUMP.png is a storyboard sketch) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Bubble_18_Stance_5.png |

### Teardrop (BFDI wiki)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `teardrop-angry.png` (145x200) | unused since 2026-12-15 (it was Silent Counter, replaced by her charge shot) | File:TPOT2teardropangry.png (her face); `teardrop.png` (the picture itself); face swap: her face (a 149px episode frame) on her own render | https://battlefordreamisland.fandom.com/wiki/File:TPOT2teardropangry.png |
| `teardrop-kick-1.png` (153x200) | THE KICK's wind-up | File:TPOT2teardropangry.png (her face); `teardrop.png` (the picture itself); drawn: her own render winding up a kick (no show file of the kick in her TPOT look) | https://battlefordreamisland.fandom.com/wiki/File:TPOT2teardropangry.png |
| `teardrop-kick-2.png` (168x200) | THE KICK | File:TPOT2teardropangry.png (her face); `teardrop.png` (the picture itself); drawn: her own render kicking (no show file of the kick in her TPOT look) | https://battlefordreamisland.fandom.com/wiki/File:TPOT2teardropangry.png |
| `teardrop-throw.png` (141x200) | not wired: her low sweep slot (the plan called it "Ranged"), the owner decides | `teardrop.png` (the picture itself); drawn: her own render, both arms up throwing (Td throwing block.png would not cut out clean) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/08/Tpot_renders0043.png |
| `teardrop-run.png` (167x200) | running | `teardrop.png` (the picture itself); drawn: her own render running, leaning in (Running so fast TD.png would not cut out clean) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/08/Tpot_renders0043.png |
| `teardrop-hurt.png` (145x200) | hit | File:Teardrop hurt.png (her face); `teardrop.png` (the picture itself); face swap: her face (a close-up) on her own render | https://battlefordreamisland.fandom.com/wiki/File:Teardrop_hurt.png |
| `teardrop-blep.png` (145x200) | the result screen | File:Teardrop go blep -3.png (her face); `teardrop.png` (the picture itself); face swap: her face (an episode frame) on her own render | https://battlefordreamisland.fandom.com/wiki/File:Teardrop_go_blep_-3.png |

### Downloaded and not used (batch 2)

- `Lifering Checking Blueberry.png` (Season 3): the plan's First Aid alternative; First Aid keeps the picture already in the game, which is cut
  from the same moment ("Keep them").
- `LiferingEliminated.png`, `CandleEliminated.png` and `YinYangEliminated.png` (Season 3): the boxing glove that hits each, and its burst, cover
  most of them, so none can be cut out whole. Lifering's and Yin-Yang's KOs are drawn on their renders; Candle's is `CandleDead.png`.
- `Yin Body22.png` and `Yang Body33.png` (Season 4 official bodies): Yang alone and the thrown Yin keep their pictures ("Keep them"). (Their names
  also have the halves the other way round from the game's: here Yin's body is the black one.)
- `HER JUMP.png`: a pencil storyboard sketch, not the show's art; Thermal Rise is drawn.
- `Teardrop literally pushes Flower.png` (BFB 27): both arms out and her feet planted -- it does not read as a kick -- and its canvas cuts off her
  left side; THE KICK is drawn (the lead's call: the push first, else drawn).
- `Td throwing block.png` and `Running so fast TD.png`: keyed out of their scenes, neither came out clean (the fence through her tip, an opaque
  body, a smeared ground band, doubled legs), so Teardrop's throw and run are drawn on her render (second pass, 2026-10-28).
- `Candle flabbergasted.png` (S4E1): its face is a mild, almost neutral smile, so it did not read as the first moment of a hit; a hit is
  `Candle Scared.png` throughout (second pass, 2026-10-28).
- `Yinyang Hurt.png` (Season 3, S3E14): their hit until the fourth pass (2026-10-28). Its bandaged grey look did not match their render, and the
  owner chose "Redraw both from render": their hit is drawn on their render (`yin-yang-hurt.png`), and their KO's mouth redrawn in their own ink.

## Event fighters: Spongy's pictures (kit 2, 2026-10-30)

Spongy (he/him) is the second event fighter (`event-fighters-phase1.md`, section 3.2). His art is BFB+TPOT only (approval question 29): his body is
his TPOT 25 render, `spongy.png`, the picture his assist trophy already used (credited under Assist trophies below; the assist keeps it for the boss
endings and the crowd), drawn 3.0 tall and up to 4.3 wide in `SPRITES` (the biggest body in the game), and his poses are the five BFB files the
owner approved, downloaded once from their wiki file pages. Each was decoded to a plain RGBA PNG (the GIF to one PNG a frame) and made into a
picture by `scripts/make-event-spongy.mjs` (with `scripts/anim-pose-lib.mjs`): trimmed, area-averaged to 200 px tall, held to `fetch-sprites.mjs`'s
checks, and drawn at his own pixel size by `POSE_SETS.Spongy` (the jet at `k` 0.514, 140 px tall). Each has a manifest row of its own in
`scripts/sprite-manifest.json` (key `Spongy (<pose>)`, `pose` set) with its source. The same jacknjellify artwork via the BFDI wiki as every row
here, under the same fan-work terms.

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `spongy-vote.png` (291x200) | the result screen (his win), and the end of Soak Up | File:SpongyVoting.png; cut-out (wiki pose), trimmed and scaled | https://battlefordreamisland.fandom.com/wiki/File:SpongyVoting.png |
| `spongy-zapped.png` (286x200) | hit, and launched | File:Spoogy.png (X eyes, a grimace); cut-out, trimmed and scaled | https://battlefordreamisland.fandom.com/wiki/File:Spoogy.png |
| `spongy-suck.png` (240x200) | Soak Up's swelling, and his grab ("his holes soak them in") | File:Spongy Sucking Stapy Up0024.png (an official body with no face, its holes opened up), mirrored to the render's way round; the face and legs of `spongy.png` laid on (liftFace) | https://battlefordreamisland.fandom.com/wiki/File:Spongy_Sucking_Stapy_Up0024.png |
| `spongy-jet.png` (351x200) | his Final Smash, Cannonballs Were on Sale: his body is the jet while he flies it, and it flies off as he parachutes down | File:Spongy in his Private Jet.png (BFB 15), trimmed and scaled | https://battlefordreamisland.fandom.com/wiki/File:Spongy_in_his_Private_Jet.png |
| `spongy-walk-01.png` to `spongy-walk-14.png` (273x200 each) | running, a frame every 3 ticks | File:Spongy---walk.gif, its 14 frames, one crop for all; the dark round shadow baked into every frame lifted (its darkening measured from his own yellow by distance from its middle and divided out; its core, where too little was left to read, refilled with his yellow and his dark-gold outline), and the green fringe round the cut-out recoloured to his outline; then, at 200 px, the shadow's middle re-skinned with the sponge of his TPOT 25 render (`spongy.png`, flipped, its face painted out), feathered in by how much shadow there was, his outline redrawn as the GIF draws it (2026-11-01: the plain refill had left a flat disc, banded rings and a black speck) | https://battlefordreamisland.fandom.com/wiki/File:Spongy---walk.gif |

Everything else of his kit is drawn in code: Wring Out's gush and Hole Squirt's soapy water (SOAKED's blues), his water as darker holes and drips,
the loaves of Baker's Dozen, the cannonballs, and the red and white parachute.

## Event fighter 8-Ball: his pictures (event kit 3, 2026-11-01)

8-Ball (he/him), the third event fighter (`smash-bal/reports/event-fighters-phase1.md`, 3.3), keeps his TPOT render (`8-ball.png`, the picture
his assist trophy already used: see Assist trophies below) and gains a pose set (`POSE_SETS['8-Ball']` in `index.html`), BFB+TPOT art only. The
eleven files below were downloaded once from their BFDI wiki file pages and approved by the owner (the event art list, files 06-16); every
picture was made from them and his render by `scripts/make-event-8ball-art.py`: each cut out along its own alpha, the ball scaled to the
ball in his render (183 px across on its 199x200 canvas, so he is drawn the same size in every pose), at most 200 px tall. Each has a manifest
row of its own (`scripts/sprite-manifest.json`, key `8-Ball (<pose>)`, `pose` set) with every source it was made from. Same provenance as
the table at the top: jacknjellify's character artwork via the BFDI wiki, used under fan-work norms in a disclaimed, non-commercial fan game.

| `8-ball-spin-1.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0001.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0001.png |
| `8-ball-spin-2.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0006.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0006.png |
| `8-ball-spin-3.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0012.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0012.png |
| `8-ball-spin-4.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0017.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0017.png |
| `8-ball-spin-5.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0023.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0023.png |
| `8-ball-spin-6.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0028.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0028.png |
| `8-ball-spin-7.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0034.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0034.png |
| `8-ball-spin-8.png` (199x200) | Stop Shot's spin-up and roll, Top Spin and Spinning Eight (in order), Reverse English (backwards) | File:8-Ball spinning0039.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_spinning0039.png |
| `8-ball-mad.png` (199x200) | Break Shot, a held smash and the Trebuchet Basket | File:8-Ballmad.png; cut-out (wiki pose), the ball scaled to the render's | https://battlefordreamisland.fandom.com/wiki/File:8-Ballmad.png |
| `8-ball-scared.png` (199x200) | hit | File:8bscared.png; `8-ball.png` (his body, the painted face taken off); face swap: the white strokes of his scared face (an episode frame) on his own render, its painted face taken off | https://battlefordreamisland.fandom.com/wiki/File:8bscared.png |
| `8-ball-bite.png` (199x200) | Jawbreaker Bite and the grab | `8-ball.png` (the picture itself); drawn: his own render with the mouth opened wide (question 42: cut from his TPOT render) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Tpot_renders0044.png/revision/latest?cb=20241208104355 |
| `8-ball-flat.png` (238x48) | launched (his KO picture, question 42) | File:8-Ball Flat.png; cut-out (wiki pose), 1.3 balls wide | https://battlefordreamisland.fandom.com/wiki/File:8-Ball_Flat.png |

All eleven downloads are used. His trebuchet, basket and the seven coloured balls of The Break are drawn in code (no picture).

## Event fighters: Black Hole's pictures (kit 4, 2026-11-01)

Black Hole (he/him) is the fourth event fighter (`event-fighters-phase1.md`, section 3.4). Nothing was downloaded for him: his art is BFB+TPOT only,
his one render, `black-hole.png` (475x200, 200 px tall like every render here), the picture his assist trophy already used (credited under Assist
trophies below, with its source; his render never changed between seasons). He has no face and no limbs, so every pose is that render scaled,
spun, squashed or stretched in code by `FIGHTER_ANIM['Black Hole']` (drawn 3.0 tall, `renderSprite("black-hole.png", { imgW:7.2, imgH:3.0 })`):
the gentle bob as he floats, his disk speeding up for Accretion, shrinking to a point for Singularity, turning edge-on into the Wormhole's tunnel,
winding tight and reaching out for Spaghettify, spreading wide for Event Horizon, swelling to his true size for Mass of Twenty Suns. His manifest
row in `scripts/sprite-manifest.json` notes the same.

Everything else of his kit is drawn in code: the floor clod Accretion tears up (it grows in over 12 frames), the pull streaks (only while a pull
is live), the Wormhole's tunnel, the Singularity's point, Spaghettify's stretched path and the foe drawn long and thin while they orbit, the core
of Mass of Twenty Suns, and the two twists his event matches use (the pull's dust drifting in, low gravity's slow motes). No words are drawn.

## Event fighter Cloudy: his pictures (event kit 6, 2026-10-30)

Cloudy (he/him), the sixth event fighter (`smash-bal/reports/event-fighters-phase1.md`, 3.6), keeps his TPOT render (`cloudy.png`, the picture
his assist trophy already used: see Assist trophies below) and gains a pose set (`POSE_SETS.Cloudy` in `index.html`), BFB+TPOT art only. The
two files below were downloaded once from their BFDI wiki file pages and approved by the owner (the event art list, files 20-21); every
picture was made from them and his render by `scripts/make-event-cloudy-art.py`: cut out along its own alpha, scaled to his render (302x200,
drawn at imgW 3.4), at most 200 px tall, the faint resize halo erased. Each has a manifest row of its own (`scripts/sprite-manifest.json`, key
`Cloudy (<pose>)`, `pose` set) with every source it was made from. Same provenance as the table at the top: jacknjellify's character artwork
via the BFDI wiki, used under fan-work norms in a disclaimed, non-commercial fan game.

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `cloudy-thunder.png` (302x200) | his temper (Hey, My Window!'s 14 frames and its strike), Fell Right Through and Perfect Storm | File:CloudyTransThunder.png (the cloud; the white lightning strokes under him left out: the bolt is drawn in code in their style); cut-out (wiki pose), the lightning strokes under him taken off, sized to his render's width (the same cloud) | https://battlefordreamisland.fandom.com/wiki/File:CloudyTransThunder.png |
| `cloudy-puffed.png` (174x200) | Spit Out the Earth's charge (he swells), and its first frames | File:Cloudy puffed up by jawbreaker.png; cut-out (wiki pose), swollen: its area 1.35x his render's, then fitted to 200 px tall | https://battlefordreamisland.fandom.com/wiki/File:Cloudy_puffed_up_by_jawbreaker.png |
| `cloudy-rain.png` (302x200) | Rain Cloud (its wind-up, and while it rains) | `cloudy.png` (the picture itself); tinted: his own render rain-grey, his smile turned down (question 58: his moods are tints of his TPOT render; no show file) | https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/Tpot_renders0024.png/revision/latest?cb=20210113223940 |

Both downloads are used. His bolt, his rain, the thunderhead, the downpour and Perfect Storm's clouds are drawn in code (no picture). Spit Out
the Earth is drawn with the game's TPOT Earth (`attacks/oneearth.png`, File:EarthTPOT4.png, credited under One (the secret boss) below),
the picture One's OUT OF ORBIT! already kicks. `cloudy-puffed.png` has no face: the source shows none (he is swollen round with the
jawbreakers), so its facial-ink count is low (8 px) and it was checked by eye.

## One (the secret boss)

One is not a roster fighter, so her render sits outside the generated inventory above (a re-run of
`scripts/wire-sprites.mjs` would otherwise wire her into the fighter registry). Same provenance:
jacknjellify's character artwork, via battlefordreamisland.fandom.com; no formal license, used under
fan-work norms in a disclaimed, non-commercial fan game.

| Boss | File | Size | Facing | Source |
|---|---|---|---|---|
| One | `one.png` | 148×200 | 0.041 | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b8/One_TPOT_19.png/revision/latest?cb=20250817043721 |
| One (the Fish Monster, SCREECHY!'s scream) | `one-fish.png` | 230×200 | -0.077 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3a/One_as_fish_monster.png/revision/latest?cb=20260901081213 |
| Announcer (Boss 1) | `announcer.png` | 141×200 | front view | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b8/Announcer_Front_Vibrating0001.png/revision/latest |
| Purple Dragon (Boss 6) | `purple-dragon.png` | 149×200 | -0.065 (flipped) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/Polished_Dragon..%3F.png/revision/latest?cb=20231007202646 |

- `File:One_TPOT_19.png`, front-facing, full body with both legs and her eyes. Chosen over the One page's
  infobox image (`File:OneTPOT20PromoArt.png`) because that file's upload history carries two troll
  uploads, and the bytes served for it did not match the sha1 the wiki reports; this one's did
  (a0e2e97aba3bed4f711b6ed461815198a7cc92d5), and its three revisions are all by one uploader.
- Scaled server-side to 200px tall (`scale-to-height-down/200`, `format=original`), all four corners
  alpha 0, 686 near-zero-alpha halo pixels erased, facing measured the fetch-sprites.mjs way.
- `one-fish.png` -- `File:One_as_fish_monster.png`, the look she takes while she screams ("One appears as a fish monster, which screams at the pair", All For One): scaled server-side to 200px tall, corners alpha 0, facing measured the same way (the mouth is on the left, so it is drawn mirrored, `BOSS_SPRITE_FLIP.onefish`).

One's attacks wear the show's art too (boss overhaul, 2026-09-30), cut by `scripts/fetch-attack-sprites.mjs` (its `onemoonrock`, `oneearth`, `oneweird` and `oneskate`
picks, above the early-six slots) into `assets/sprites/attacks/`: standalone, transparent assets on the BFDI wiki (jacknjellify's art), looked at before they were kept.
The knives of KNIFE FLURRY! are the Cake at Stake knife already credited under the Puffball Speaker Box (`psbknife.png`, File:One knife.png): the knife she duplicates
("All For One"). Her hands, her eye lasers, the Vortex, her statues and the fold of FOLDING ISLAND! are drawn in her colours (Cornflower Blue #5D7AF2, outline #000001).
- One (MOON ROCKS!) (onemoonrock.png): a piece of the Moon (TPOT 10 asset; she hurled Moon pieces and a mountain in "Alone") — File:Moonpeice11.png — https://static.wikia.nocookie.net/battlefordreamisland/images/3/32/Moonpeice11.png/revision/latest?cb=20240718185452
- One (OUT OF ORBIT!) (oneearth.png): Earth, which she compressed and kicked out of orbit ("Last One Standing") — File:EarthTPOT4.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/EarthTPOT4.png/revision/latest?cb=20251029162113
- One (OUT OF ORBIT!) (oneweird.png): the Really Weird Planet in the Orion Nebula, which she destroyed ("Last One Standing") — File:Weirdplanettbig.png — https://static.wikia.nocookie.net/battlefordreamisland/images/0/0b/Weirdplanettbig.png/revision/latest?cb=20231002215154
- One (OUT OF ORBIT!) (oneskate.png): the Skateboard Planet, left split into five pieces around its core — File:Nine's Planet.png — https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/Nine%27s_Planet.png/revision/latest?cb=20260301122031

## Attack art

What a fighter THROWS, in the show's own art, fetched by scripts/fetch-attack-sprites.mjs from the
same wiki (and, for the Inanimate Insanity DLC, from inanimateinsanity.fandom.com, AnimationEpic's
designs), cropped to the alpha box and downscaled to 56px tall (never more than 128px on the long side),
RGBA with verified alpha. Only art that is the thrown thing itself is used: renders of the character and
episode screenshots were rejected on sight. scripts/attack-sprite-manifest.json records each file's
size, source and the kit it is for.

Five are CUT OUT of a larger picture, because the object exists nowhere on the wiki on its own; the
cut is in the fetch script, so it reproduces exactly:
- book.png: the remastered cover alone, lifted off the white prop sheet it shares with the season-1 cover.
- shimmerorb.png: only the orb's near-white; Box, his face and his hands are gone, and the two bites
  his hands left in its lower edge are closed with the orb's own flat white.
- paintbomb.png: the page's only picture of a paint bomb is a small crop from the episode, the blue
  balloon over dark streaks, a black shadow and a green backdrop. Only the balloon is kept (its blue
  fill, its shine and its dark-blue outline, as one piece); the streaks, the shadow and the green go.
- piano.png: the owner: "There is a grand piano from the unremastered s1." Its only season-1 file is a
  frame of Episode 2, the piano where it landed on Paper against the pole. The piano is lifted out: its
  wood and gold, and the keys and insides the wood closes round. Paper, the pole and the grass go.
- tpot7bolt.png: the owner asked for "the art from tpot 7". The strike that hits the Volcano in
  "The Seven Wonders of Goiky" is lifted off its plain sky (brightness above the sky becomes alpha,
  anything warm is dropped, and so are the sky's pale shards, a white wash where the glow is cyan), so the bolt
  ships alone, with its cyan glow, and none of the frame.

One fills its own canvas edge to edge, so it is not 12% clear and was passed by eye: Remote's battery
(his own cell, from the BFB accessories). Bracelety's blank board was the same, and no richer than a
drawn rectangle, so her ICY sign (BFB 1) ships instead: tilted, lettered, 9% clear round its edges.
Nickel's first pick, a stack of copper pennies, read as a brown cylinder at the size a coin is drawn,
so the TPOT yellow token ships instead.

- Ice Cube (shatter.png): her shatter — File:Ice Cube's Shatter.png — https://static.wikia.nocookie.net/battlefordreamisland/images/5/54/Ice_Cube%27s_Shatter.png/revision/latest?cb=20170818055658
- Cake (slice.png): a slice of cake — File:Cake slice.png — https://static.wikia.nocookie.net/battlefordreamisland/images/e/e8/Cake_slice.png/revision/latest?cb=20200331160339
- Pencil (van.png): the Supervan — File:SuperVAN!2340001.png — https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/SuperVAN%212340001.png/revision/latest?cb=20240726151857
- Bubble (bubble.png): a bubble — File:Bubble's asset.png — https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Bubble%27s_asset.png/revision/latest?cb=20180311133454
- Pen (cap.png): his cap — File:Pen Cap.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Pen_Cap.png/revision/latest?cb=20171204165618
- Price Tag (tag.png): a price tag — File:Price Tag S2 Asset.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Price_Tag_S2_Asset.png/revision/latest?cb=20250629215323
- Ruler (measure.png): the ruler itself — File:Ruler's Asset.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/cf/Ruler%27s_Asset.png/revision/latest?cb=20200704043629
- Firey / Firey Jr. (fireball.png): a fireball (the BFDI 17 Fireball body, faceless) — File:17body fireball.png — https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/17body_fireball.png/revision/latest?cb=20190725180222
- Bomby (landmine.png): a landmine — File:11body landmine.png — https://static.wikia.nocookie.net/battlefordreamisland/images/5/54/11body_landmine.png/revision/latest?cb=20250226003955
- Flower / Fanny (poof.png): a puff cloud — File:Poof.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/Poof.png/revision/latest?cb=20171206033639
- Tennis Ball (tennisball.png): a served tennis ball (faceless, pink) — File:16body pinktennisball.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/8e/16body_pinktennisball.png/revision/latest?cb=20190722175753
- Blocky (anvil.png): an anvil — File:2b anvil.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/2b_anvil.png/revision/latest?cb=20190808181533
- Golf Ball (zapbolt.png): a zap bolt — File:Lightning 2.png — https://static.wikia.nocookie.net/battlefordreamisland/images/d/dd/Lightning_2.png/revision/latest?cb=20180408173117
- Rocky (barf.png): his barf stream (TPOT intro) — File:Rocky barf (TPOT Intro).png — https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Rocky_barf_%28TPOT_Intro%29.png/revision/latest?cb=20230619005953
- Fries (fry.png): one fry — File:Single Fry.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/Single_Fry.png/revision/latest?cb=20190807024659
- Gelatin (syringe.png): a Freeze Juice syringe — File:Freeze Juice.png — https://static.wikia.nocookie.net/battlefordreamisland/images/4/4c/Freeze_Juice.png/revision/latest?cb=20191120233106
- Nickel (coins.png): a coin (the TPOT yellow token) — File:YellowToken.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/8d/YellowToken.png/revision/latest?cb=20220621111213
- Ruby (gem.png): a red gem — File:RedGemBFDIE.png — https://static.wikia.nocookie.net/battlefordreamisland/images/d/d5/RedGemBFDIE.png/revision/latest?cb=20260130170625
- Yellow Face (star.png): a star (a BFB 21 gift item) — File:Star (BFB 21).png — https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/Star_%28BFB_21%29.png/revision/latest?cb=20210211181436
- Barf Bag (vomit.png): a splat of vomit — File:Leafy-ShapedVomit.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/cf/Leafy-ShapedVomit.png/revision/latest?cb=20170905020203
- Basketball (basketball.png): a basketball prop — File:Basketball prop (bfb 28)0001.png — https://static.wikia.nocookie.net/battlefordreamisland/images/a/a8/Basketball_prop_%28bfb_28%290001.png/revision/latest?cb=20210116222221
- Bracelety (sign.png): her ICY sign (BFB 1) — File:ICY Sign (Bracelety) (BFB 1).png — https://static.wikia.nocookie.net/battlefordreamisland/images/e/ef/ICY_Sign_%28Bracelety%29_%28BFB_1%29.png/revision/latest?cb=20210619191443
- Grassy (bush.png): a bush — File:Bush.png — https://static.wikia.nocookie.net/battlefordreamisland/images/a/a1/Bush.png/revision/latest?cb=20161105234307
- Lollipop (candy.png): a piece of her candy — File:Lollipop Piece 5.png — https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/Lollipop_Piece_5.png/revision/latest?cb=20210715132545
- Marker (inkball.png): a ball of ink — File:16bb inkball.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/88/16bb_inkball.png/revision/latest?cb=20200409194604
- Money (coin.png): one gold coin — File:28b linecoin.png — https://static.wikia.nocookie.net/battlefordreamisland/images/4/41/28b_linecoin.png/revision/latest?cb=20210118010346
- Naily (nail.png): a nail (BFDI 11) — File:BFDI 11 Nail.png — https://static.wikia.nocookie.net/battlefordreamisland/images/3/36/BFDI_11_Nail.png/revision/latest?cb=20200311100209
- Remote (battery.png): Remote's battery — File:Batteryremote.png — https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/Batteryremote.png/revision/latest?cb=20250728054259
- Saw (sawblade.png): a saw blade — File:Sawblade.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Sawblade.png/revision/latest?cb=20260203050959
- Taco (jawbreaker.png): the jawbreaker — File:Jawbreaker better quality.png — https://static.wikia.nocookie.net/battlefordreamisland/images/3/31/Jawbreaker_better_quality.png/revision/latest?cb=20171217213634
- Woody (woodchip.png): a chip of Woody — File:8B3728F4-AFD6-4BD3-A90D-AD47726D9235.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/8B3728F4-AFD6-4BD3-A90D-AD47726D9235.png/revision/latest?cb=20191012181511
- Toothpaste (toothpaste.png): a splat of toothpaste — File:Toothpaste Splat.png — https://static.wikia.nocookie.net/battlefordreamisland/images/5/56/Toothpaste_Splat.png/revision/latest?cb=20260205023536
- Match (flame.png): a flame — File:2b fire0001.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/2b_fire0001.png/revision/latest?cb=20190808182350
- Tree (branch.png): a leafy branch — File:21body twigy.png — https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/21body_twigy.png/revision/latest?cb=20190729232049
- Donut (sprinkles.png): sprinkles — File:Bfdia 17body sprinkles.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/84/Bfdia_17body_sprinkles.png/revision/latest?cb=20250502025230
- Puffball (rainbow.png): the rainbow barf (BFDIA) — File:Barf rainbow long.png — https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Barf_rainbow_long.png/revision/latest?cb=20180209063246
- Roboty (beep.png): BEEP lettering — File:BEEP!.png — https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/BEEP%21.png/revision/latest?cb=20180331203345
- Lightning (tpot7bolt.png): his TPOT 7 strike, lifted off the sky — File:Tpot7dpacas lightningrampage (25).png — https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/Tpot7dpacas_lightningrampage_%2825%29.png/revision/latest?cb=20230917130637
- Taco (II) (lemon.png): a lemon — File:Lemon.png — https://static.wikia.nocookie.net/inanimateinsanity/images/3/35/Lemon.png/revision/latest?cb=20180215211341
- Bow (chair.png): a chair (S1 remaster design) — File:Chair Remaster.png — https://static.wikia.nocookie.net/inanimateinsanity/images/1/10/Chair_Remaster.png/revision/latest?cb=20260424195043
- Baseball (book.png): his Twilight book (the remastered cover, off its white sheet) — File:Twilight Book II Remastered.png — https://static.wikia.nocookie.net/inanimateinsanity/images/f/f0/Twilight_Book_II_Remastered.png/revision/latest?cb=20260406075642
- Apple (pencil.png): a pencil (Minor Items/Prizes) — File:Pencil Prize.png — https://static.wikia.nocookie.net/inanimateinsanity/images/4/49/Pencil_Prize.png/revision/latest?cb=20220817165350
- Knife (fist.png): the Fist Thingy (the hook in his Bag of Tricks) — File:Fist Thingy II.png — https://static.wikia.nocookie.net/inanimateinsanity/images/0/0e/Fist_Thingy_II.png/revision/latest?cb=20230618141946
- Knife (taser.png): the Temporary Paralyzer (the smoke in his Bag of Tricks) — File:Temp Paralyzer.png — https://static.wikia.nocookie.net/inanimateinsanity/images/e/ef/Temp_Paralyzer.png/revision/latest?cb=20190205224400
- Lightbulb (shimmerorb.png): the Shimmer Orb, cut out of Box's hands — File:Box with Shimmer Orb (S2E18).png — https://static.wikia.nocookie.net/inanimateinsanity/images/c/c1/Box_with_Shimmer_Orb_%28S2E18%29.png/revision/latest?cb=20260513002327
- Paintbrush (paintbomb.png): MePhone4's paint bomb, the balloon alone — File:Paint Bombs.png — https://static.wikia.nocookie.net/inanimateinsanity/images/a/ab/Paint_Bombs.png/revision/latest?cb=20220206005836
- Paper (piano.png): the season-1 grand piano (Episode 2), lifted out of the frame — File:Ep2 Piano.png — https://static.wikia.nocookie.net/inanimateinsanity/images/4/47/Ep2_Piano.png/revision/latest?cb=20110504235029


## Item art

The pickups, in the show's own art: the owner asked to "make items look better" and chose "Show art +
polish". Fetched by scripts/fetch-item-sprites.mjs from the same wiki (jacknjellify's designs), cropped
to the alpha box and downscaled to 64px tall (never more than 128px on the long side), RGBA with verified
alpha (every one is at least 12% clear). scripts/item-sprite-manifest.json records each file's size and
source. Only art that is the thing itself is used: renders with faces and legs, and flat crate faces with
no clear pixel round them, were turned down on sight (listed at the bottom of the fetch script).

Two kinds have no art and are drawn in the game instead: marmalade (no file of it exists on either wiki;
the only jam there is Yoyleberry Jam, which is purple) and the boss capsule (a summons, not a thing from
the show).

- heal (heal.png): a heart (the BFDI 4 asset) — File:4b heart.png — https://static.wikia.nocookie.net/battlefordreamisland/images/2/29/4b_heart.png/revision/latest?cb=20190808214339
- throw (throw.png): a wooden crate (BFDI 9) — File:Crate (BFDI 9).png — https://static.wikia.nocookie.net/battlefordreamisland/images/5/52/Crate_%28BFDI_9%29.png/revision/latest?cb=20210315233126
- power (power.png): a Win Token — File:Win Token.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/7f/Win_Token.png/revision/latest?cb=20180414091907
- assist (assist.png): a gold trophy (faceless) — File:Trophy.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/cd/Trophy.png/revision/latest?cb=20170208184213
- yoyle (yoyle.png): a Yoyleberry (faceless) — File:2b yoyleberry.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/2b_yoyleberry.png/revision/latest?cb=20190808184325

## Inanimate Insanity DLC

Inanimate Insanity, its characters and designs are the property of **AnimationEpic** (Adam Katz and Taylor
Grodin). Same footing as above: an unaffiliated, non-commercial fan game, no formal license, used under
fan-work norms. Fetched with `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity`, the 2024 pose set,
downscaled to 200px tall, alpha verified, facing measured.

| Fighter | File | Source |
|---|---|---|
| Balloon | `balloon.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/cd/Balloon2024Pose.png |
| Bomb | `bomb.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fc/Bomb2024Pose.png |
| Knife | `knife.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/97/Knife2024Pose.png |
| Lightbulb | `lightbulb.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/db/Lightbulb2024Pose.png |
| Paintbrush | `paintbrush.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/3/3f/Paintbrush2024Pose.png |
| Taco (II) | `taco-ii.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/8f/Taco2024PoseAlt.png |
| Bow | `bow.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d5/Bow2024Pose.png |
| Marshmallow | `marshmallow.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/51/Marshmallow2024Pose.png |
| Apple | `apple.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/48/Apple2024Pose.png |
| Baseball | `baseball.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/db/Baseball2024Pose.png |
| Pickle | `pickle.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e5/Pickle2024Pose.png |
| Nickel (II) | `nickel-ii.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/cf/Nickel2024Pose.png |
| Paper | `paper.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/82/Paper2024Pose.png |
| Microphone | `microphone.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/04/Microphone2018Pose.png |
| Salt | `salt.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d3/Salt2024Pose.png |
| Pepper (Salt's partner) | `pepper.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b7/Pepper2024Pose.png |
| Test Tube | `test-tube.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/00/Blue_Ray_Test_Tube_S4.png |
| Bot (they/them, a playable fighter; the season-4 look, File:Bot Bandaged S4.png -- the owner: "1, but s4 look.") | `bot.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/98/Bot_Bandaged_S4.png/revision/latest?cb=20260301143149 |
| Box | `box.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9e/Box_Idle_Pose_%282024%29.png/revision/latest?cb=20260309074606 |
| Box's lifeless body (Lifeless Body; Box2024Pose.png) | `box-lifeless.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b3/Box2024Pose.png/revision/latest?cb=20250628193515 |
| Trophy | `trophy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/91/Trophy2024Pose.png/revision/latest?cb=20250628193516 |
| Goo | `goo.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/aa/Goo2024Pose.png/revision/latest?cb=20250628202009 |
| Goo, giant (Puffed Up; GiantGoo.png) | `goo-giant.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c0/GiantGoo.png/revision/latest?cb=20260111024514 |
| Goo, a puddle (Meltdown; Puddle Goo (S3E5).png) | `goo-puddle.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f9/Puddle_Goo_%28S3E5%29.png/revision/latest?cb=20260111024728 |
| Lifering | `lifering.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/3/3a/Lifering2024Pose.png/revision/latest?cb=20250628202009 |
| Lifering, diving (We've Got a Sinker!; Liferingdive.png) | `lifering-dive.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/bf/Liferingdive.png/revision/latest?cb=20241208154131 |
| Lifering, kneeling (First Aid; Liferingpulselonely.png) | `lifering-first-aid.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c2/Liferingpulselonely.png/revision/latest?cb=20241208154241 |
| Lifering's shark, Called in a Favor (shark.png): the Seas the Day shark, File:Shark Shorts.png | `attacks/shark.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/Shark_Shorts.png/revision/latest?cb=20260219040927 |
| Bonesaw | `bonesaw.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/02/Bonesaw.png/revision/latest?cb=20260801002710 |
| Spikey | `spikey.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/7/70/SpikeyII4StickerSheet.png/revision/latest?cb=20250714194652 |
| Spikey, bald after Can't Hold It In | `spikey-spikeless.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c6/Spikey_without_the_spikes.png/revision/latest?cb=20260907153932 |
| Candle | `candle.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/89/CandleII4Placeholder.png/revision/latest?cb=20260812150503 |
| Candle, Inner-Flame (special, smash) | `candle-inner-flame.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/56/Candle_Flame.png/revision/latest?cb=20240129222317 |
| Candle, flame punched out | `candle-flame-out.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/Candle_Weak.png/revision/latest?cb=20260426185548 |
| Cammy | `cammy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a8/Cammy.png/revision/latest?cb=20260802161706 |
| Cammy, pop-up flash (the wiki cut-out's night-sky rim peeled back by scripts/clean-cammy-flash.mjs, then white-balanced by scripts/fix-cammy-flash.mjs) | `cammy-flash.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fa/Cammy_Flash.png/revision/latest?cb=20260419233749 |
| Spikey's spike (spike.png): attack art, the top spike cut from his body asset (`node scripts/fetch-attack-sprites.mjs <out> spike`) | `attacks/spike.png` — File:Spikey Body Front.png | https://static.wikia.nocookie.net/inanimateinsanity/images/5/54/Spikey_Body_Front.png/revision/latest?cb=20260801170935 |
| Cheesy | `cheesy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/0f/Cheesy2024Pose.png/revision/latest?cb=20250628193516 |
| Dough (official S4 art; the owner: "change 4" -- the banner render was a fan rebuild) | `dough.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/0e/Dough_II_S4_.png/revision/latest |
| Fan | `fan.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1e/Fan2024PoseAlt.png/revision/latest?cb=20250628193516 |
| Soap | `soap.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/cf/Soap2024Pose.png/revision/latest?cb=20250628193841 |
| Cheesy's soccer ball (soccerball.png): A Kick in the Right Direction, off its green -- File:Soccer Ball.JPG | `attacks/soccerball.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c9/Soccer_Ball.JPG/revision/latest?cb=20131103220257 |
| Dough's Loser Cage (losercage.png), cut from the S4E5 frame (owner: "Cut from the frames") -- File:S4E5 "I already owned this!".png | `attacks/losercage.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/3/3e/S4E5_%22I_already_owned_this%21%22.png/revision/latest?cb=20260407144512 |
| Soap's portable vacuum (vacuum.png), cut from the S2E6 frame (owner: "Cut from the frames") -- File:S2e6 bow escapes out of the vacuum.png | `attacks/vacuum.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/61/S2e6_bow_escapes_out_of_the_vacuum.png/revision/latest?cb=20170827172834 |
| Soap's blue cleaning cloth (cloth.png), off her render -- File:SoapPro.png | `attacks/cloth.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/5f/SoapPro.png/revision/latest?cb=20130526185952 |
| Stapy's staple (staple.png), the standalone staple -- File:Staple.png | `attacks/staple.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dc/Staple.png/revision/latest?cb=20180416174000 |
| Pie's pie (pie.png), File:Pie.png with the legs cut off | `attacks/pie.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d0/Pie.png/revision/latest?cb=20140331005503 |
| Spongy's cannonballs (cannonball.png), the ball cut from File:Cannonball Attack.png (speed lines and the egg left out) | `attacks/cannonball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/Cannonball_Attack.png/revision/latest?cb=20200606165249 |
| Microphone's dodgeball (dodgeball.png), off its white -- File:Dodgeball.png | `attacks/dodgeball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/10/Dodgeball.png/revision/latest?cb=20180418013115 |
| Pickle's needle (needle.png), File:Needle - huh.png with the legs cut off | `attacks/needle.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/99/Needle_-_huh.png/revision/latest?cb=20210704131903 |
| Tissues | `tissues.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/0e/Tissues2024Pose.png/revision/latest?cb=20250628193516 |
| Tissues, asleep (his Nap, TissuesSittingIdle.png) | `tissues-nap.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4c/TissuesSittingIdle.png/revision/latest?cb=20130406034752 |
| Yin-Yang | `yin-yang.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/eb/YinYang2024Pose.png/revision/latest?cb=20250628193516 |
| Yin-Yang: Yang alone, while Yin is thrown (Yang III.png) | `yin-yang-yang.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/16/Yang_III.png/revision/latest?cb=20260420040832 |
| Yin-Yang: Yang in full control, Mindful Positioning (Yangyang.png) | `yin-yang-mindful.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/3/3b/Yangyang.png/revision/latest?cb=20260420040803 |
| Starfruit | `starfruit.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/6c/Starfruit2024.png/revision/latest?cb=20250228032703 |
| Tissues: his snot jet, cut out of his sneezing pose (Q3: crop from their art) -- attack art (snot.png), File:Tissues Sneezing.png | `attacks/snot.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e9/Tissues_Sneezing.png/revision/latest?cb=20230204200710 |
| Yin-Yang: Yin, the half Yang throws (Tri Your Best) -- attack art (yin.png), File:Yin III.png | `attacks/yin.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/ab/Yin_III.png/revision/latest?cb=20260420040819 |
| Starfruit: Pineapple of Spoiled Lemon, jumping in for the chorus -- attack art (slpineapple.png), File:SL Pineapple Pose.png | `attacks/slpineapple.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a4/SL_Pineapple_Pose.png/revision/latest?cb=20160620194207 |
| Starfruit: Lemon of Spoiled Lemon, jumping in for the chorus -- attack art (sllemon.png), File:SL Lemon Pose.png | `attacks/sllemon.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/92/SL_Lemon_Pose.png/revision/latest?cb=20160620194452 |
| Starfruit: Tomato of Spoiled Lemon, jumping in for the chorus -- attack art (sltomato.png), File:SL Tomato Pose.png | `attacks/sltomato.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/95/SL_Tomato_Pose.png/revision/latest?cb=20160620193248 |
| Starfruit: Guava of Spoiled Lemon, jumping in for the chorus -- attack art (slguava.png), File:SL Guava Pose.png | `attacks/slguava.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/dc/SL_Guava_Pose.png/revision/latest?cb=20160620193105 |
| Starfruit: Mangosteen of Spoiled Lemon, jumping in for the chorus -- attack art (slmangosteen.png), File:SL Mangosteen Pose.png | `attacks/slmangosteen.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f8/SL_Mangosteen_Pose.png/revision/latest?cb=20160620193929 |
| Blueberry | `blueberry.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/85/Blueberry2024Pose.png |
| Cherries | `cherries.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/3/39/Cherries2024Pose.png |
| Clover | `clover.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7a/Clover2024Pose.png |
| Jack | `jack.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/46/Jack.png |
| Magnet | `magnet.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/81/MagnetII4Pose.png/revision/latest?cb=20250717171143 |
| MeTag | `metag.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1d/MeTag_II4_No_Sash.png/revision/latest?cb=20260803171640 |
| Poppy | `poppy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1f/PoppyPose.png/revision/latest?cb=20250910153655 |
| Silver Spoon | `silver-spoon.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e7/Silver2024Pose.png/revision/latest?cb=20250628202009 |
| Tapey | `tapey.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/2b/TapeyII4StickerSheet.png/revision/latest?cb=20250714194652 |
| Tea Kettle | `tea-kettle.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/41/Tea_Kettle_IIS4.png/revision/latest?cb=20260517165422 |
| Teddy Bear (official sticker art; the owner: "change 4" -- TB.png had no source) | `teddy-bear.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/56/TeddyII4StickerSheeeeeeeeet.png/revision/latest?cb=20250716005652 |
| Tea Kettle's hors d'oeuvres tray (horstray.png), File:Hors d'oeuvres.png | `attacks/horstray.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a4/Hors_d%27oeuvres.png/revision/latest?cb=20220819192319 |
| Teddy Bear's paintball (paintball.png): the pink paint in her gun's hopper, cut from the frame and masked round (File:S1RE6 Teddy grabs a paintball gun.png) | `attacks/paintball.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7b/S1RE6_Teddy_grabs_a_paintball_gun.png/revision/latest?cb=20260326141622 |
| Prize fighter A (Steve Cobs's prize; the owner: "Classic orange"): the wiki's 2024 pose render, in the Poses/Artwork section of his gallery page; the upload of 2025-06-28 19:35 UTC | `prize-a.png` | https://inanimateinsanity.fandom.com/?curid=66160 |
| Prize fighter B (Steve Cobs's prize; faces left): the wiki's 2024 pose render, cropped; the upload of 2026-05-31 03:37 UTC | `prize-b.png` | inanimateinsanity.fandom.com (its File: title names her) |
| Prize fighter C (Steve Cobs's prize; drawers shut): the wiki's 2024 pose render, in the Poses section of her gallery page; the upload of 2025-06-28 20:20 UTC | `prize-c.png` | https://inanimateinsanity.fandom.com/?curid=70872 |
| Prize fighter A's glass shard (prizeshard.png): cropped out of File:BookSmashesThroughtheGlass.png, BFDIA 23 "Shattered!" -- the shard flying at Book's shoulder as he smashes up through the glass (the owner: "crop the shards that were stuck to book in shattered", "the episode bfdia 23.") | `attacks/prizeshard.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/43/BookSmashesThroughtheGlass.png/revision/latest?cb=20251205004922 |
| Prize fighter B's bomb (casebomb.png): the bomb Cobs took out of her, cut from the Objects in Mirror frame where he holds it up (File:II218 140.jpeg; the owner: "cut from an Objects in Mirror frame") | `attacks/casebomb.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f6/II218_140.jpeg/revision/latest?cb=20241208023932 |
| Prize fighter B's wrench (wrench.png): hand-masked out of the Marsh on Mars frame (File:S2e2 wow, this should make this challenge a walk in the park!.png; the owner: "cut from the Marsh on Mars frame") | `attacks/wrench.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/64/S2e2_wow%2C_this_should_make_this_challenge_a_walk_in_the_park%21.png/revision/latest?cb=20170706203146 |
| Prize fighter C's file (file.png): the wiki's own standalone folder render, a clean manila folder; the upload of 2023-08-07 16:19 UTC | `attacks/file.png` | inanimateinsanity.fandom.com (its File: title names her) |

What they throw and set down (scripts/fetch-attack-sprites.mjs; Q1 "Cut from the frames" for the rock, the slick and the pager):
- Blueberry (oatcookie.png): the season-3 cookie (Q7: the Oatmeal Raisin smash sets it down; the show's S3 cookie, not a fan edit) — File:Cookie Season 3.png — https://static.wikia.nocookie.net/inanimateinsanity/images/2/21/Cookie_Season_3.png/revision/latest?cb=20240419100816
- Cherries (marsrock.png): the huge rock that sent Marshmallow to Mars, lifted off its frame (Marsh on Mars) — File:MarshmallowHitByRock.png — https://static.wikia.nocookie.net/inanimateinsanity/images/2/2b/MarshmallowHitByRock.png/revision/latest?cb=20130515224832
- Cherries (oliveoil.png): their olive-oil slick, lifted off the floor they slipped on (Fan the Flames) — File:S4E4 The Cherries slip.png — https://static.wikia.nocookie.net/inanimateinsanity/images/d/df/S4E4_The_Cherries_slip.png/revision/latest?cb=20251210031204
- Clover (butterfly.png): one of Clover's butterflies — File:Butterfly.png — https://static.wikia.nocookie.net/inanimateinsanity/images/1/10/Butterfly.png/revision/latest?cb=20260527102905
- Clover (bananapeel.png): a banana peel (Q8: her luck puts it under a foe) — File:Banana Peel.png — https://static.wikia.nocookie.net/inanimateinsanity/images/5/5a/Banana_Peel.png/revision/latest?cb=20260307100357
- Jack (pager.png): his pager in flight, lifted off its frame (Cob Mentality: it hits Bot's leg) — File:S04E02 Pager hits Bot's leg.png — https://static.wikia.nocookie.net/inanimateinsanity/images/4/45/S04E02_Pager_hits_Bot%27s_leg.png/revision/latest?cb=20260122023843

Attack art for Magnet, MeTag, Poppy and Silver Spoon (rebuilt by `node scripts/fetch-attack-sprites.mjs <out> ghostvacuum capturepod immunitycookie`).
The owner, Q1: "Cut from the frames" -- Poppy's vacuum and pod exist only inside All Play and No Work (S4E5), so they are
lifted out of the two frames the plan names (keys `vacuum` and `pod`; the vacuum is brightened, the frame is the haunted
house at night). MeTag's barrier is drawn in code (Q2); Magnet throws nothing.
- Poppy (ghostvacuum.png): the ghost-hunting vacuum (All Play and No Work), lifted out of the frame — File:S4E5 Poppy uses a vacuum to trap Gnife.png — https://static.wikia.nocookie.net/inanimateinsanity/images/2/25/S4E5_Poppy_uses_a_vacuum_to_trap_Gnife.png/revision/latest?cb=20260427153322
- Poppy (capturepod.png): a capture pod from the vacuum (All Play and No Work), lifted out of the hand of Paper — File:S4E5 Poppy and Paper in ghost hunting gear.png — https://static.wikia.nocookie.net/inanimateinsanity/images/9/94/S4E5_Poppy_and_Paper_in_ghost_hunting_gear.png/revision/latest?cb=20260427153647
- Silver Spoon (immunitycookie.png): the Immunity Cookie (III) — File:Immunitycookie.png — https://static.wikia.nocookie.net/inanimateinsanity/images/4/46/Immunitycookie.png/revision/latest?cb=20240204231843

Steve Cobs's prize (2026-09-29, "3, but only after you beat cobs."): three fighters, A, B and C here, hidden until Steve Cobs is
beaten; their names stay out of this file (the owner, 2026-10-25: "Yes, hide them"), so each source above is described, linked by the
wiki's page id where it sits on a gallery page, and dated by its upload; the exact File: titles are kept in the project's fetch records,
which do not ship with the game. Their renders are the same '2024Pose' family as the rest of the pack (scripts/fetch-sprites.mjs
--wiki=inanimateinsanity). Their art (rebuilt by `node scripts/fetch-attack-sprites.mjs <out> prizeshard casebomb wrench file`):
A's puddle is drawn, per the owner; A's shard is cut from the BFDI wiki's File:BookSmashesThroughtheGlass.png (BFDIA 23, key `glass`); B's bomb is cut from the
Objects in Mirror frame where Cobs holds it up (a JPEG, so `png` + key `orb`); B's wrench is hand-masked (`poly`) and keyed
grey out of the Marsh on Mars frame; C's file is the wiki's own folder. The voices are drawn (nothing to cut).

Steve Cobs's fight (the boss overhaul, 2026-09-30; "Yes, cut or draw"): what he throws wears the show's art, fetched by `scripts/fetch-attack-sprites.mjs` (the `cobs*` picks, in its Steve Cobs's fight block;
rebuilt by `node scripts/fetch-attack-sprites.mjs <out> cobsknife cobslolli1 cobslolli2 cobsboomerang cobsvan cobspopcorn`) into `assets/sprites/attacks/`, alpha verified, looked at before it was kept. The boomerang,
the van and the popcorn are lifted out of episode frames (the van and the popcorn hand-masked); the MeKnife and the lollipops are the wiki's own standalone files. His Fist Thingy wears `fist.png` and his unit rounds `pencil.png`, both
credited above (the same files, new keys); his chainsaws keep Saw's blade (`sawblade.png`, above). The Meeple Watch, the crumbs, the glass pane, the thrown MePhone and the candy shards are drawn in code.
- Steve Cobs (cobsknife.png): the MeKnife, a knife with the Meeple logo on its handle (File:MeKnife.png), point up — File:MeKnife.png — https://static.wikia.nocookie.net/inanimateinsanity/images/7/75/MeKnife.png/revision/latest?cb=20260114120122
- Steve Cobs (cobslolli1.png): a lollipop, the red swirl (The Tile Divide: lollipops and chainsaws thrown together) — File:Lollipop1.png — https://static.wikia.nocookie.net/inanimateinsanity/images/0/0d/Lollipop1.png/revision/latest?cb=20260304130137
- Steve Cobs (cobslolli2.png): a lollipop, the green one (The Tile Divide), candy at the left — File:Lollipop2.png — https://static.wikia.nocookie.net/inanimateinsanity/images/f/f1/Lollipop2.png/revision/latest?cb=20260304130155
- Steve Cobs (cobsboomerang.png): the prize boomerang, orange with red tips (The Great Escape), lifted off the dark screen behind MePhone4 — File:S1RE14 MePhone's boomerangs.png — https://static.wikia.nocookie.net/inanimateinsanity/images/6/66/S1RE14_MePhone%27s_boomerangs.png/revision/latest?cb=20260728182417
- Steve Cobs (cobsvan.png): the van that pulls up, throws MePhone4 out of its back doors and drives away (season 2, episode 7), hand-masked out of the frame — File:S2e7 a police van throws mephone4 out of back.png — https://static.wikia.nocookie.net/inanimateinsanity/images/4/4d/S2e7_a_police_van_throws_mephone4_out_of_back.png/revision/latest?cb=20170913191937
- Steve Cobs (cobspopcorn.png): a popped kernel, from the frame of the popcorn he exploded into (Objects in Mirror), hand-masked — File:Popcorn Everywhere!.png — https://static.wikia.nocookie.net/inanimateinsanity/images/d/da/Popcorn_Everywhere%21.png/revision/latest?cb=20250328000023

### Boss Rush

MePhone4, Boss 7 of the gauntlet. Same wiki and footing as the table above. The page's default image is a fan
recreation, so the render was fetched by name: `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity
"MePhone4=2024_II_MePhone4.png"`, from the 2024 pose set, downscaled to 117×200, alpha verified, facing measured
(0.015, not flipped).

| Boss | File | Source |
|---|---|---|
| MePhone4 | `mephone4.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c8/2024_II_MePhone4.png/revision/latest?cb=20250628192616 |
| MePhone4S | `mephone4s.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/8a/Yeyeye.png/revision/latest?cb=20241130080859 |
| Steve Cobs | `steve-cobs.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c9/SteveCobs2024PoseAlt.png/revision/latest?cb=20250830175628 |
| Springy | `springy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c8/Springy.png/revision/latest?cb=20230709173730 |
| Springy (unvitational) | `springy-unvitational.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/6a/Springy0.png/revision/latest?cb=20240128145914 |
| Springy (falling) | `springy-falling.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/dd/Springitfalling.png/revision/latest?cb=20231014092920 |
| Springy (angry) | `springy-angry.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/10/Springypissedoff.png/revision/latest?cb=20230801191401 |
| Steve Cobs (hurt) | `steve-cobs-hurt.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/19/CobsAFTERAPAINFULDROP.png/revision/latest?cb=20241027001954 |

MePhone4S, Boss 9. His page's default image is the Season 4 art, cropped so tight the art touches its bottom edge,
so the render was fetched by name: `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity "MePhone4S=Yeyeye.png"`,
the "Late II2" tab of his infobox (also under Poses in his gallery), downscaled to 135×200, alpha verified (transparent
on every edge), facing measured (0.013, not flipped).

Steve Cobs, Boss 11. File:SteveCobs2024PoseAlt.png, the lead "II2 16-18" tab of his infobox and his page's own image,
from the same 2024 pose set as Knife2024Pose.png: `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity
"Steve Cobs=SteveCobs2024PoseAlt.png"`. The file was overwritten twice on 2025-08-30 and reverted the same day, so its
history was checked first: the current revision is the original 1457×3717 upload, byte for byte the same size.
Downscaled to 78×200, alpha verified (transparent corners; the tall, tight crop touches the edges in a few places),
facing measured (0.041, not flipped).

Steve Cobs left Boss 11 on 2026-09-28 ("replace him with springy": he is the second secret boss now); his render stays,
keyed `cobs`, for that fight.

Steve Cobs (hurt), the secret fight's second look. File:CobsAFTERAPAINFULDROP.png from his II wiki gallery -- the
broken glasses and the bruise after the drop -- fetched by name: `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity
"Steve Cobs (hurt)=CobsAFTERAPAINFULDROP.png"`, downscaled to 80x200, alpha verified (469 halo pixels cleaned), facing
measured (0.026, not flipped), looked at. Keyed `cobshurt`; `cobsLook` puts it on once his glasses break in the Keynote
rage (60% HP) and for Popping Point (under 20% HP), per the owner's "Both in" (cobs-decisions.md).

Springy, Boss 11 ("replace him with springy"). Four looks of one boss, all from his II wiki page and gallery, fetched by
name with `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity "Springy=Springy.png"` and the three below it, each
looked at before it was kept, downscaled to 200 px tall, alpha verified (transparent corners on every one), facing
measured (0.116 / 0.017 / 0.115 / 0.157: all facing right, none flipped). Drawn by `drawBossSprite` through
`springyLook`, which picks the key by his state:
- `springy.png` -- File:Springy.png, his page's own image: the clean III design, a grey spring with the red mittens.
- `springy-unvitational.png` -- File:Springy0.png, the mangled Unvitational-Committee design of the III finale (S3E18-19),
  worn in his phase 3.
- `springy-falling.png` -- File:Springitfalling.png, the falling pose, worn on the way down in TRY NOT TO FALL.
- `springy-angry.png` -- File:Springypissedoff.png, worn while he winds up from phase 2 on.

Springy's MY PURPOSE! (the boss overhaul, Round 10: "the bot toy"): Spring-Bot's own render from the II wiki's Spring-toys gallery, fetched by
`node scripts/fetch-attack-sprites.mjs <out> springbot` (his pick is the one block at the end of the picks list: he has no slot there) into
`assets/sprites/attacks/`, a clean transparent PNG so no cut or key, alpha verified, looked at before it was kept. `drawSpringBot` draws it (the
drawn glyph until it loads). The shots the toy plays back are drawn as the special they copy, so they add no art.
- Springy (springbot.png): Spring-Bot, the toy Springy programmed in the image of Bot (File:Springbot.png): the toy of MY PURPOSE!, whose speaker plays back the specials it hears — File:Springbot.png — https://static.wikia.nocookie.net/inanimateinsanity/images/8/8b/Springbot.png/revision/latest?cb=20240304133653

<!-- The boss overhaul (2026-09-29), CREDITS SLOTS: each early-six builder credits its bosses' new art between its own two
     markers and nowhere else (artifacts/V1/index.html, BOSS SLOTS, has the rule and the list). -->
<!-- @boss:announcer:begin credits -->
### The Announcer (Boss 1), the boss overhaul (2026-09-29)

The show's own art for what the Announcer throws and stands beside, fetched by `node scripts/fetch-attack-sprites.mjs <out> annslice annlime annice annpie anntosser annballoon annacid annspark annpress` (his PICKS slot) from battlefordreamisland.fandom.com,
jacknjellify's designs, used under fan-work norms in a disclaimed, non-commercial fan game. Every file is a clean standalone wiki asset except the two cut out of a bigger picture (the acid glob and the press: the owner, "Yes, cut or draw"),
each looked at before it was kept. Drawn in the game where the show has no clean file: the cake splats, the puddles, the water balloon splash, the laser beams, the crusher and its wire, the podiums, the vote counter and the claw.

- `attacks/annslice.png` (annslice.png): the strawberry slice CAKE AT STAKE! tosses (Cake at Stake, BFDI 2: "Regular cake") -- File:Cake Slice Strawberry side.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/5/55/Cake_Slice_Strawberry_side.png/revision/latest?cb=20191019060048
- `attacks/annlime.png` (annlime.png): the key lime slice (Cake at Stake, BFDI 3: "Key lime pie") -- File:Cake Lime Slice.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/b/b4/Cake_Lime_Slice.png/revision/latest?cb=20130802130617
- `attacks/annice.png` (annice.png): the chunk of ice (Cake at Stake, BFDI 4: "Ice chunks used") -- File:Ice Slice.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Ice_Slice.png/revision/latest?cb=20130802130650
- `attacks/annpie.png` (annpie.png): the explosive blueberry pie (Cake at Stake, BFDI 16: "the pie slices explode upon contact") -- File:One slice of pie.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/e/ea/One_slice_of_pie.png/revision/latest?cb=20240305031040
- `attacks/anntosser.png` (anntosser.png): the Cake Tosser, the arm the cakes come out of (Cake at Stake; Barriers and Pitfalls: "Cake tosser tosses cake at Leafy") -- File:Cake Tosser.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/1/14/Cake_Tosser.png/revision/latest?cb=20130910153247
- `attacks/annballoon.png` (annballoon.png): a water balloon (A Leg Up in the Race: "Ha, ha, water balloons."), from the BFDI Assets/Accessories page -- File:Water balloon.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/b/b1/Water_balloon.png/revision/latest?cb=20170505030249
- `attacks/annacid.png` (annacid.png): the acid he cries (Announcer trivia: "Announcer cries acid instead of tears"), cut out of the glob in File:Thats crying or barfing.png (Speaker Box (species), Scenes) -- File:Thats crying or barfing.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/5/58/Thats_crying_or_barfing.png/revision/latest?cb=20140725033444
- `attacks/annspark.png` (annspark.png): a sparkle along the QUADRUPLE LASER!'s beams (Laser Powered Teleportation Device), File:Pointy Star.png -- File:Pointy Star.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/Pointy_Star.png/revision/latest?cb=20161105202603
- `attacks/annpress.png` (annpress.png): the crusher's press, the grey block under its arm, cut out of the BFDI 2 asset (Announcer Crusher, File:Old announcer crusher.png); a block, so it fills its own canvas -- File:Old announcer crusher.png -- https://static.wikia.nocookie.net/battlefordreamisland/images/5/57/Old_announcer_crusher.png/revision/latest?cb=20240530043506

His ending, "Announcer gets crushed by Spongy" (Don't Pierce My Flesh), wears the Spongy render already credited under Assist trophies (`spongy.png`); his phase-3 look is File:Bittenspeakerfront0006.png ("Flower ... chomped off a piece of Announcer", Return of the Hang Glider), credited below.

| Boss | File | Size | Facing | Source |
|---|---|---|---|---|
| Announcer (bitten, phase 3) | `announcer-bitten.png` | 141×200 | front view | https://static.wikia.nocookie.net/battlefordreamisland/images/a/af/Bittenspeakerfront0006.png/revision/latest?cb=20171028161550 |

`announcer-bitten.png` is File:Bittenspeakerfront0006.png, "Announcer after getting bitten by Flower" (his page's Designs gallery), the same front view as `announcer.png` with the piece Flower chomped
off his top-left corner in Return of the Hang Glider. Scaled server-side to 200 px tall (`scale-to-height-down/200`, `format=original`) like every boss render, the bite transparent, looked at.
<!-- @boss:announcer:end credits -->

<!-- @boss:puffball:begin credits -->
Puffball Speaker Box, Boss 2 (rebuilt in the boss overhaul, 2026-09-29). Her shots wear the show's art where the wiki has a clean file
of the thing, fetched by `node scripts/fetch-attack-sprites.mjs <out> psbknife psbnote` (the picks are in that script's Puffball Speaker Box
slot), and are drawn in code where it has none ("Yes, cut or draw"); scripts/attack-sprite-manifest.json records both files:
- the knives CONSEQUENCES! throws ("Puffball Speaker Box slices Book to pieces with several knives", Catch These Hands/Transcript), and the
  knife stuck in her back from phase 2 (the blade hidden behind her render): the Cake at Stake knife, File:One knife.png (`psbknife.png`);
- the notes of her song in PRIVATE! ("I'll let you sort those out in PRIVATE!"): the BFDIA 14 note body (`psbnote.png`);
- the rainbow stream of RAINBOW BARF! is the rainbow substance that is already `rainbow.png` (File:Barf rainbow long.png, credited above under
  Puffball), laid along each shot's flight;
- SONIC BLAST!'s rings (arcs of sound in the rainbow substance's six colours), the disco floor, the lead-paint lake, the shutters and the
  Clubhouse's backdrop are drawn: File:Sound Wave.png is the Sound Wave character, not a ring, so no file of a sound wave was used;
- her ending's Spongy is the existing assist render (`spongy.png`, credited under Assist trophies); her own render is unchanged
  (`puffball-speaker-box.png`, File:Newpsb.png, in the table at the top).

- Puffball Speaker Box (psbknife.png): one of the knives that slice Book to pieces (Catch These Hands: "slices Book to pieces with several knives"), the Cake at Stake knife; the same knife is the one stuck in her back — File:One knife.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/73/One_knife.png/revision/latest?cb=20200617113300
- Puffball Speaker Box (psbnote.png): a note of her song in PRIVATE! (the BFDIA 14 note body, faceless) — File:Bfdia 14body musicnote.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/f5/Bfdia_14body_musicnote.png/revision/latest?cb=20250417032420
<!-- @boss:puffball:end credits -->

<!-- @boss:firey:begin credits -->
Firey Speaker Box, Boss 3 (the boss overhaul, 2026-09-29). His arena, his plates, his furnace and his geysers are drawn in the game (the volcano of
"Don't Pierce My Flesh", the Metal Furnace of "Hurtful!"); the fire he throws is the fireball and the flame already above. What is the show's own art is
fetched by scripts/fetch-attack-sprites.mjs (`node scripts/fetch-attack-sprites.mjs <out> fsbarm firemonster fsbpart1 ... fsbpart7`, each looked at before it was
kept: a real PNG, transparent, projectile-sized) and recorded in scripts/attack-sprite-manifest.json; the one composite is made by scripts/make-fsb-metal.mjs.
- Firey Speaker Box's arm, the mechanical hands of YOU MUST! ("Pin's limbs are removed by mechanical hands from the Speaker Box", Get in the Van/Transcript; his Gallery: "Firey speaker box's Arm") (fsbarm.png), File:Fsb arm.png -- `attacks/fsbarm.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/d/d9/Fsb_arm.png/revision/latest?cb=20191019173204
- The Fire Monster that lives in the volcano (Volcano, Trivia; it "eats Flower when she runs into it" in Don't Pierce My Flesh), the hazard at the arena's two edges (firemonster.png), File:Fire Monster.png -- `attacks/firemonster.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/6/6d/Fire_Monster.png/revision/latest?cb=20200311110146
- Piece 1 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart1.png), File:Fsb 1.png -- `attacks/fsbpart1.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/Fsb_1.png/revision/latest?cb=20180310152915
- Piece 2 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart2.png), File:Fsb 2.png -- `attacks/fsbpart2.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/Fsb_2.png/revision/latest?cb=20180310152942
- Piece 3 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart3.png), File:Fsb 3.png -- `attacks/fsbpart3.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/6/6e/Fsb_3.png/revision/latest?cb=20180310153049
- Piece 4 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart4.png), File:Fsb 4.png -- `attacks/fsbpart4.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/Fsb_4.png/revision/latest?cb=20180310153117
- Piece 5 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart5.png), File:Fsb 5.png -- `attacks/fsbpart5.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/Fsb_5.png/revision/latest?cb=20180310153146
- Piece 6 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart6.png), File:Fsb 6.png -- `attacks/fsbpart6.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/Fsb_6.png/revision/latest?cb=20180310153212
- Piece 7 of the seven Firey Speaker Box was broken into (Firey Speaker Box, Designs and Gallery: "broken into 7 pieces"), his ending (fsbpart7.png), File:Fsb 7.png -- `attacks/fsbpart7.png` -- https://static.wikia.nocookie.net/battlefordreamisland/images/b/b3/Fsb_7.png/revision/latest?cb=20180310153241
- `firey-speaker-box-metal.png` -- File:Metal FSB front.png (his Yoyle Metal form, "Firey Speaker Box eats the Yoyleberries and turns into metal", Well Rested/Transcript; https://static.wikia.nocookie.net/battlefordreamisland/images/e/eb/Metal_FSB_front.png/revision/latest?cb=20231209055744) set on the hoverboard, thrusters and flames of his render above (File:BFDIA-7FlyingFireySpeaker.png), by scripts/make-fsb-metal.mjs: RAGE MODE, his phase-3 look. 141x200, unflipped like the render it is built on.
<!-- @boss:firey:end credits -->

<!-- @boss:swarm:begin credits -->
The Bug Swarm, Boss 4 (the boss overhaul, 2026-09-29; the owner: "Give the swarm a sprite."). Twelve assets from the Bugs page (its infobox and its Assets/Poses gallery)
and the Host Bug page, each a clean transparent PNG of the thing itself, fetched by `node scripts/fetch-attack-sprites.mjs <dir> bugpurple bugred bugcool bugsting bugegg
bugeggs bugsplat bugbig bughost bugmutant buglarva bugqueen` (its `swarm` picks in that script) and looked at before they were kept: alpha verified, at most 128 px on the long
side. They draw the swarm itself (a cloud of them round the Host Bug, the mutated bug in phase 3) and everything it throws: its tide, its seekers, its ball, its egg
sac and the hatchlings, and the stinger bug of POISON STING! (Round 17: the owner's pick for the tunnel's place, the same File:Bug stinger.png the seekers wear, twice their size)
(`assets/sprites/attacks/`, drawn from ATTACK_SPRITES and swarmDrawBody in index.html). The wiki files its bugs under "Poorly Drawn Characters": they are
crude scribbles by design. The hive and its pitcher plant are drawn in code (Bug Hive), and so is the Delete Bugs button of its ending, not the wiki file.

- The Bug Swarm (bugpurple.png): a purple-spotted bug, the Bugs page asset (BFDIA 3+) — File:Purple bug.png — https://static.wikia.nocookie.net/battlefordreamisland/images/1/11/Purple_bug.png/revision/latest?cb=20240517152428
- The Bug Swarm (bugred.png): a red-spotted bug, the Bugs page asset (BFDIA 3+) — File:Red bug.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/72/Red_bug.png/revision/latest?cb=20240517152230
- The Bug Swarm (bugcool.png): a purple-spotted bug (BFDI 24, BFDIA 12), the swarm's other drawing of one — File:Cool bug.png — https://static.wikia.nocookie.net/battlefordreamisland/images/5/5e/Cool_bug.png/revision/latest?cb=20191217155221
- The Bug Swarm (bugsting.png): a bug with poison stingers, the Bugs page asset: the seekers, and POISON STING!'s pounce — File:Bug stinger.png — https://static.wikia.nocookie.net/battlefordreamisland/images/5/5c/Bug_stinger.png/revision/latest?cb=20191217155229
- The Bug Swarm (bugegg.png): a bug egg, the Bugs page asset — File:Bug egg.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Bug_egg.png/revision/latest?cb=20191217155153
- The Bug Swarm (bugeggs.png): multiple bug eggs: the egg sac Flower throws (Insectophobe's Nightmare 2) — File:Bug eggs.png — https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/Bug_eggs.png/revision/latest?cb=20191217155105
- The Bug Swarm (bugsplat.png): a crushed bug and its sticky adhesive, the Bugs page asset — File:Bug Crushed.png — https://static.wikia.nocookie.net/battlefordreamisland/images/d/d1/Bug_Crushed.png/revision/latest?cb=20200823173955
- The Bug Swarm (bugbig.png): a big bug, the Bugs page asset (the swarm's core) — File:Big buggy.png — https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/Big_buggy.png/revision/latest?cb=20191217155445
- The Bug Swarm (bughost.png): the Host Bug (Insectophobe's Nightmare 4), the Host Bug page's image — File:Bug.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Bug.png/revision/latest?cb=20190927010440
- The Bug Swarm (bugmutant.png): the mutated bug (TPOT 21-23), the Bugs page infobox's Monstrous — File:GiantInsectMonsterBug.png — https://static.wikia.nocookie.net/battlefordreamisland/images/a/a1/GiantInsectMonsterBug.png/revision/latest?cb=20260131191314
- The Bug Swarm (buglarva.png): a bug as a larva (BFB 21), the Bugs page infobox's Larvae — File:Freakywormcritter.png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/8a/Freakywormcritter.png/revision/latest?cb=20241226221947
- The Bug Swarm (bugqueen.png): the Queen Bug (BFDIA 12), 15 pinkish spots, the Bugs page infobox's Queen — File:Screenshot 2024-05-16 6.37.23 PM-removebg-preview.png — https://static.wikia.nocookie.net/battlefordreamisland/images/4/47/Screenshot_2024-05-16_6.37.23_PM-removebg-preview.png/revision/latest?cb=20241226225010
<!-- @boss:swarm:end credits -->

<!-- @boss:purpleface:begin credits -->
Purple Face, Boss 5, rebuilt (the boss overhaul, 2026-09-29). Every file below is the show's own art, from the BFDI wiki, looked at
before it was kept. His arena, Yellow Face's Warehouse, is drawn in code from the BFB 21 warehouse (its shelves, mustard posts, mint,
teal and blue boxes, cables and concrete: File:BFB2197.PNG and the screenshots on the Yellow Face's Warehouse page were the reference,
none is shipped); the Beryllium Fortress is drawn, its warning as a scribble and never as letters. The attack art was fetched with
`node scripts/fetch-attack-sprites.mjs <out> pfacebug pfacetotem pfacetotemw pfaceshoe pfacestar pfacemagnet` (its PICKS, in the
`purpleface` slot); the boss render with `node scripts/fetch-sprites.mjs "Purple Face Gape=Purple Face - blowing bugs.png"`.

- `purple-face-gape.png` -- File:Purple Face - blowing bugs.png, 193x200, facing -0.23 (flipped): the pose with the mouth wide open, worn
  in AD BREAK!'s wind-up and run, TORTURE TIME!'s blow and on the rap's beat (`bossLook`, `pfaceLook`). https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Purple_Face_-_blowing_bugs.png/revision/latest?cb=20210623012333

| Purple Face's art | File | Source |
|---|---|---|
| Purple Face's TORTURE TIME! bug (pfacebug.png): the Purple-spotted Bug (the Bugs page: BFDI 22, BFDIA 3+), hundreds of which Purple Face drops into Flower's tank in TORTURE TIME! (SOS (Save Our Show): "Purple Face releases the bugs into Flower's tank.") -- File:Purple bug.png | `attacks/pfacebug.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/11/Purple_bug.png/revision/latest?cb=20240517152428 |
| Purple Face's black totem (THANK YOU FOR COMING!) (pfacetotem.png): a black totem, rolled out by THANK YOU FOR COMING! (The Tweested Temple: "A totem emerges from the floor." / "The totem rolls away") -- File:Black totem (teardrop).png | `attacks/pfacetotem.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/46/Black_totem_%28teardrop%29.png/revision/latest?cb=20210105043510 |
| Purple Face's white totem (THANK YOU FOR COMING!) (pfacetotemw.png): a white totem, rolled out beside the black one (The Tweested Temple's totem set) -- File:White totem -lollipop-.png | `attacks/pfacetotemw.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/White_totem_-lollipop-.png/revision/latest?cb=20210105043452 |
| Purple Face's Total Slip Shoes So Wah (TOTAL SLIP SHOES!) (pfaceshoe.png): Purple Face's "Total Slip Shoes So Wah", lobbed by TOTAL SLIP SHOES! (Catch These Hands: "Purple Face puts some clown shoes on Yellow Face.") -- File:Total Slip Shoe So Wah.png | `attacks/pfaceshoe.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/Total_Slip_Shoe_So_Wah.png/revision/latest?cb=20250119185358 |
| Purple Face's pointy star (the big beat of FREESTYLE RAP!) (pfacestar.png): a pointy star (the BFDI assets), the spark on the big beat of FREESTYLE RAP! -- File:Pointy Star.png | `attacks/pfacestar.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/Pointy_Star.png/revision/latest?cb=20161105202603 |
| the World's Strongest Magnet over Yellow Face's Warehouse (Purple Face's arena hazard) (pfacemagnet.png): the World's Strongest Magnet over Yellow Face's Warehouse (Fishes and Dishes: "forced the shelves from other sides to fall on top of the team") -- File:World's Strongest Magnet (TPOT 5).png | `attacks/pfacemagnet.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d9/World%27s_Strongest_Magnet_%28TPOT_5%29.png/revision/latest?cb=20240616170341 |
<!-- @boss:purpleface:end credits -->

<!-- @boss:dragon:begin credits -->
Purple Dragon (Boss 6), the hotel roof in the storm. What it throws wears the show's art, cut by `scripts/fetch-attack-sprites.mjs` (its `dragonflame` and
`dragonroboty` picks) into `assets/sprites/attacks/`, alpha verified, looked at before it was kept. Its lightning is the TPOT 7 strike already credited above
(`tpot7bolt.png`, the file Lightning strikes with), drawn again down the column of a rope anchor. Everything else the wind lottery throws -- the Gelatin's
Steakhouse sign, the Recovery Center, Two and Gaty's couch, the chainsaw, the missing poster, the master key -- is drawn in code (`PROJ_SHAPE`), because the
sign's and the Recovery Center's files have their lettering baked in and a match shows no words. Its own render is unchanged (`purple-dragon.png`, above).
- Purple Dragon (dragonflame.png): the flame of its breath (Dragon page: "The dragon breathing fire"), lifted out of the frame — File:Dragony3.png — https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/Dragony3.png/revision/latest?cb=20230729190206
- Purple Dragon (dragonroboty.png): Roboty, who "flies in" through the door in the wind lottery (Category One) — File:Roboty book.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Roboty_book.png/revision/latest?cb=20190908174044
Art 9 (2026-11-19; the owner: "Yes, from the wiki"). Four more of the wind lottery's things now wear the show's pictures; the drawn glyph shows until a picture loads, and each is drawn about the size of its glyph (drawing only, the hits are unchanged). Three were downloaded from the BFDI wiki and made by `scripts/make-art9-props.py` (trimmed, 200 px on the long side, faint halo erased, 256 colours, as `scripts/make-real-assists-art.py` does); the steakhouse logo reuses Gelatin's sign (`gelsign.png`, credited in batch 1 above), which is "the logo for Gelatin's Steakhouse" of the transcript. Each was looked at before it was kept. The couch and the missing poster stay drawn: the wiki's couches are other couches (File:Couch (BFB 22).png is a blue BFB couch; Two and Gaty's is pink-red in TPOT 13's frames) and the poster has no clean file.
- Purple Dragon (dragonrc.png, 200x143): the Wireless Recovery Center that hits Tennis Ball and Pen (Category One: "[[Wireless Recovery Center]] (Tennis Ball and Pen)"), its TPOT 19 render with the sad face ":-(" on its screen painted out in the screen's own dark grey; its WIRELESS Recovery Center lettering, keys and GO button are as the show has them — File:WRCTPOT19OfficialRender.png (1405x1053) — https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/WRCTPOT19OfficialRender.png/revision/latest?cb=20260923031503
- Purple Dragon (dragonkey.png, 200x79): the hotel's master key, Two's prize ("Today's cake is a master key to the hote—"), a key with a 2 on it — File:Masterkeyhotel.png (754x316; a fan upload of the key, not checked against the episode's frames) — https://static.wikia.nocookie.net/battlefordreamisland/images/0/08/Masterkeyhotel.png/revision/latest?cb=20240914213050
- Purple Dragon (dragonsaw.png, 200x75): the chainsaw that "flies in, sawing the couch in half" — File:21b chainsaw.png (1284x481, the BFB 21 chainsaw asset) — https://static.wikia.nocookie.net/battlefordreamisland/images/c/c4/21b_chainsaw.png/revision/latest?cb=20200704195102
<!-- @boss:dragon:end credits -->

<!-- @boss:mephone4:begin credits -->
MePhone4, Boss 6 (rebuilt in the boss overhaul, 2026-09-29): five attacks in the Great Escape's Elimination Area. What he throws and opens wears the II wiki's own art, cut by
`scripts/fetch-attack-sprites.mjs` (its `mp4glove`, `mp4portal` and `mp4boom` picks) into `assets/sprites/attacks/`, alpha verified, looked at before it was kept; his phase-3 body is
a render (the table below). Everything else is drawn in code ("Yes, cut or draw", the owner, 2026-09-29), after the frames the wiki has of it, and no word is ever drawn:
- the Fist Thingy's cuff, its BLANK band and its grey pole (the wiki's file carries the label "Fist Thingy" on the band, and a match shows no words, so only the glove is cut), and the tissue it waves;
- the maze's hedges (the colours and leaves of File:II Mazed and Confused Screenshot Hedge Maze.png), the rayguns and the cannon and its ball (the Mazed and Confused scene has no standalone frame of any);
- the arena (File:S1RE14 Elimination area.png and File:S1RE8EliminationArea.png: the vote TV on its legs, the round white platforms and their lavender rim, the stalks; the radio tower of the Mazed and Confused frames),
  and the MeLife grid on the TV (File:MeLifeInterfaceLS2.png and File:MeLife Extended.png: round coloured icons -- their "MeLife" title is not drawn).
- MePhone4 (mp4glove.png): the red glove of the Fist Thingy, cut from File:Late II Fist Thingy.png before its labelled cuff band (the band and the pole are drawn) — File:Late II Fist Thingy.png — https://static.wikia.nocookie.net/inanimateinsanity/images/8/84/Late_II_Fist_Thingy.png/revision/latest?cb=20230618142937
- MePhone4 (mp4portal.png): the Rejection Portal, pink with yellow rings (the wiki's isolated oval of it) — File:Rejection Portal (Bigger Version).png — https://static.wikia.nocookie.net/inanimateinsanity/images/8/81/Rejection_Portal_%28Bigger_Version%29.png/revision/latest?cb=20200709155512
- MePhone4 (mp4boom.png): one of MePhone4's boomerangs, lifted out of his hand in the Great Escape remaster frame (The Great Escape/Transcript: "MePhone4 throws a boomerang at Party Hat, but before it can reach him, it rebounds and returns to MePhone4's hand") — File:S1RE14 MePhone's boomerangs.png — https://static.wikia.nocookie.net/inanimateinsanity/images/6/66/S1RE14_MePhone%27s_boomerangs.png/revision/latest?cb=20260728182417

| Boss | File | Size | Facing | Source |
|---|---|---|---|---|
| MePhone4 (glitched, phase 3) | `mephone4-glitched.png` | 93×200 | +0.001 (not flipped) | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c5/Glitched_Mephone4.png/revision/latest?cb=20230409124025 |

`mephone4-glitched.png` is File:Glitched Mephone4.png, his "Glitching" body (Hatching the Plan: "glitching, he accidentally generates random items"), worn from phase 3 on (`bossLook`).
Fetched by `node scripts/fetch-sprites.mjs --wiki=inanimateinsanity "MePhone4 Glitched=Glitched_Mephone4.png"` like every render: alpha verified, facing measured, scaled to 200 px tall, looked at.
<!-- @boss:mephone4:end credits -->

<!-- @boss:evilleafy:begin credits -->
Evil Leafy (Boss 7), the Evil Forest. Her vines wear the BFDI wiki's own art ("and add sprites for the tendrils", the owner, 2026-09-29), fetched by
`node scripts/fetch-attack-sprites.mjs <out> elvine elfrozen` (her `picks` slot), each a clean transparent PNG of the thing itself, looked at before it was kept: alpha
verified, at most 128 px on the long side, on the record in scripts/attack-sprite-manifest.json. `elvine.png` is the thorny vine mass: every TENDRILS! vine is built of
it (a column of the mass, its tip drawn in code), a possessed platform thrashes it, the curtains at the forest's edge are tiled from it, and it is the rim of BLACK
HOLE! ("Her vines start to grow again, until it turns into a black circle void that resembles a black hole", She Deserves This/Transcript). `elfrozen.png` is her
ending: "Golf Ball uses freeze juice to freeze Evil Leafy ... Coiny grabs a computer monitor and throws it at her, shattering and killing her" (She Deserves This). Her
own render is unchanged (`evil-leafy.png`, File:Evil Leafy Bfdia 6.png, in the table at the top). Everything else of hers is drawn in code (the forest's conifers, the
Evil Canyon's far wall, the glowing eyes, the cracks, the BOOM rings, the monitor), in the show's flat style; File:The evil forest is a good place to make a picnic.png and
File:Evilleafyvine(transparent).png were the references for the forest and for the thin black vines with thorns, and none of it is shipped.
- Evil Leafy (elvine.png): the black thorny vine mass of Evil Leafy's tendrils (Evil Leafy/Gallery; She Deserves This: her tentacles invade the whole screen) — File:Evil Leafy's Vines.png — https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Evil_Leafy%27s_Vines.png/revision/latest?cb=20260707220156
- Evil Leafy (elfrozen.png): Evil Leafy frozen solid, the moment before she shatters (She Deserves This: Golf Ball freezes her, Coiny throws a monitor) — File:Frozen Evil Leafy.png — https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/Frozen_Evil_Leafy.png/revision/latest?cb=20240525190601
<!-- @boss:evilleafy:end credits -->

<!-- @boss:mephone4s:begin credits -->
MePhone4S (Boss 8), his Super Death Trap over the quicksand. What he holds and drives wears the show's art, cut by `scripts/fetch-attack-sprites.mjs` (its `s4gun`, `s4saw`,
`s4lolli` and `redcar` picks) into `assets/sprites/attacks/`, each lifted out of its Inanimate Insanity frame by a hand mask round the object and a test that drops the backdrop,
alpha verified, looked at before it was kept. His own render (`mephone4s.png`), Taco's (`taco-ii.png`, the launcher of HASTA LA VISTA!), the lemon (`lemon.png`) and the Fist Thingy
(`fist.png`, in his ending) are credited above; the sawblades, the crusher, the cliffs, the cage and the quicksand are drawn in code in the show's style (the death trap's own frame,
File:Mephone4sdeathtrap.jpg, is a JPEG on a pale sky, and the cage and the quicksand pit are in File:Mephone4Scameo.png and File:S1RE8QuicksandPit.png).
- MePhone4S (PUT THAT COOKIE DOWN!) (s4gun.png): the pistol in his hand (4Seeing The Future: "Put that cookie down! (pulls out a gun) Now!"), hand-masked out of the remaster frame — File:S1RE8 MePhone4S pulls out his gun.png — https://static.wikia.nocookie.net/inanimateinsanity/images/9/9d/S1RE8_MePhone4S_pulls_out_his_gun.png/revision/latest?cb=20260618002008
- MePhone4S (ONE OF EACH!) (s4saw.png): the chainsaw MePhone4S holds up as the prize (The Tile Divide: "No! The prizes are chainsaws!"), hand-masked out of the frame; his hand is left behind — File:Screen shot 2012-09-02 at 12.25.17 PM.png — https://static.wikia.nocookie.net/inanimateinsanity/images/8/84/Screen_shot_2012-09-02_at_12.25.17_PM.png/revision/latest?cb=20240713042838
- MePhone4S (ONE OF EACH!) (s4lolli.png): the lollipop MePhone4 holds up (The Tile Divide: "The prizes are lollipops!"), cut from the same frame: the red ball and its stick — File:Screen shot 2012-09-02 at 12.25.17 PM.png — https://static.wikia.nocookie.net/inanimateinsanity/images/8/84/Screen_shot_2012-09-02_at_12.25.17_PM.png/revision/latest?cb=20240713042838
- MePhone4S (I'LL BE BACK!) (redcar.png): his red car (Sugar Rush: "I'll be back. (MePhone4S walks towards a nearby car, which he then proceeds to hit Cheesy with.)"), cut from the frame of it on the night grass — File:MePhone4S's Car.jpg — https://static.wikia.nocookie.net/inanimateinsanity/images/a/a7/MePhone4S%27s_Car.jpg/revision/latest?cb=20260122042116
<!-- @boss:mephone4s:end credits -->

<!-- @boss:two:begin credits -->
Two (Boss 10), the A-twos-ment Park at sunset. What he throws, stacks and rides wears the show's art, cut by `scripts/fetch-attack-sprites.mjs` (its `twosun`, `twoprize`, `twoglow` and
`twoblock0` to `twoblock3` picks) into `assets/sprites/attacks/`, alpha verified, looked at before it was kept: the spiked sun, the prize's orbs, the glow of his power (what a MIND READ! copy with no art of
its own comes back as) and four of the team blocks that stack, fall, lie as steps and make up the carts of the rails. His hands (CLAP!), the rails and carts, the park behind him and the landing pad of his ending
are drawn in code (`PROJ_SHAPE` and the arena's draw functions), because no file of them is clean. His own render is unchanged (`two.png`, above).
- Two (twosun.png): the spiked sun he bashes with and circles himself with ("Two transforms the sun into a spiked ball", The Escape from Four) — File:Spike Ball aka Sun (BFB 16).png — https://static.wikia.nocookie.net/battlefordreamisland/images/1/15/Spike_Ball_aka_Sun_%28BFB_16%29.png/revision/latest?cb=20210202034310
- Two (twoprize.png): the Power of Two's prize, the orbs of THE POWER OF TWO! (The Power of Two (prize): "Outside: Lime Green / Inside: Yellowish Green") — File:TPOT(prize).svg — https://static.wikia.nocookie.net/battlefordreamisland/images/8/83/TPOT%28prize%29.svg/revision/latest?cb=20240825012401
- Two (twoglow.png): the green glow of Two's power, what a MIND READ! copy with no art of its own comes back as — File:Two's Powers.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Two%27s_Powers.png/revision/latest?cb=20260516005603
- Two (twoblock0.png): a red team block (The Strongest Team on Earth's): BLOCK TOWERS! and the carts of I LOVE RIDES! — File:TSTOE Block.png — https://static.wikia.nocookie.net/battlefordreamisland/images/1/1e/TSTOE_Block.png/revision/latest?cb=20250406025814
- Two (twoblock1.png): a yellow team block (Just Not's): BLOCK TOWERS! and the carts of I LOVE RIDES! — File:JN Block.png — https://static.wikia.nocookie.net/battlefordreamisland/images/3/37/JN_Block.png/revision/latest?cb=20250406025815
- Two (twoblock2.png): a periwinkle team block (The S!'s): BLOCK TOWERS! and the carts of I LOVE RIDES! — File:TheS Block.png — https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/TheS_Block.png/revision/latest?cb=20250406025817
- Two (twoblock3.png): a green team block (Are You Okay's): BLOCK TOWERS! and the carts of I LOVE RIDES! — File:AYO Block.png — https://static.wikia.nocookie.net/battlefordreamisland/images/d/d5/AYO_Block.png/revision/latest?cb=20250406025816
<!-- @boss:two:end credits -->

<!-- @boss:four:begin credits -->
Four (Boss 12, the final boss). Beside his own render (`four.png`, in the table above) he wears seven more, one for each thing he does: `scripts/fetch-sprites.mjs` fetched each (it measured the
facing the way it did for the rest) from the BFDI wiki's Four/Gallery/Poses and GIFs, `fourLook` picks which shows, and `BOSS_SPRITE_FLIP` flips the ones that face left. Every one is a clean transparent PNG.
- Four (screech) (`four-screech.png`, 212×200, facing -0.033, flipped): the screech, SCREECHY!'s wind-up and the open mouth of GO BYE-BYE!'s inhale ("de screchy") — File:Four - de screchy.png — https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/Four_-_de_screchy.png/revision/latest?cb=20210506030903
- Four (bye bye) (`four-bye-bye.png`, 171×200, facing 0.023): the wave, GO BYE-BYE!'s wind-up ("The one of you who got the most votes will go bye-bye.", The Escape from Four) — File:Four - bye bye.png — https://static.wikia.nocookie.net/battlefordreamisland/images/2/2e/Four_-_bye_bye.png/revision/latest?cb=20210519151953
- Four (zap) (`four-zap.png`, 218×200, facing 0.017): ZAPPIES!'s wind-up ("he enjoys zappies like alot") — File:Four - he enjoys zappies like alot...he hasn't done them in a while.png — https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Four_-_he_enjoys_zappies_like_alot...he_hasn%27t_done_them_in_a_while.png/revision/latest?cb=20210411170517
- Four (tower) (`four-tower.png`, 306×200, facing -0.033, flipped): TAKE THE TOWER!'s wind-up ("ayo watch me rise this tower"; Take the Tower: "Four raises hills beneath the teams' towers with a wave of his hand") — File:Four - ayo watch me rise this tower.png — https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Four_-_ayo_watch_me_rise_this_tower.png/revision/latest?cb=20210715132917
- Four (love) (`four-love.png`, 187×200, facing -0.042, flipped): LOVE HEARTS!'s wind-up, Four's love pose (Love Hearts: "Four shoots out of his body when he sees something he adores") — File:4 love.png — https://static.wikia.nocookie.net/battlefordreamisland/images/d/d5/4_love.png/revision/latest?cb=20171223183013
- Four (puddle) (`four-puddle.png`, 310×76, facing -0.006): the puddle he slithers as between his turns (Four page: "Four as a puddle (BFB 30, TPOT 18)"; "Regeneration: In 'Enter the Exit', Four reconstitutes himself from a liquid state") — File:Four puddle.png — https://static.wikia.nocookie.net/battlefordreamisland/images/0/01/Four_puddle.png/revision/latest?cb=20210421140945
- Four (mad) (`four-mad.png`, 151×200, facing -0.033, flipped): his look from phase 2 (Mad Four, BFB 28) — File:Four - Mad Four 1 (BFB 28).png — https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Four_-_Mad_Four_1_%28BFB_28%29.png/revision/latest?cb=20210303004248
- Four (next level mad) (`four-next-level-mad.png`, 234×200, facing -0.012): his look in phase 3, "Reality Buckles" ("Next Level Mad Four") — File:Next Level Mad Four.png — https://static.wikia.nocookie.net/battlefordreamisland/images/6/6f/Next_Level_Mad_Four.png/revision/latest?cb=20200721194756
- Four (LOVE HEARTS!) (fourheart.png): 51×48, a Love Heart, the middle one of the wiki bunch of BFB hearts (Love Hearts page: "Four shoots out of his body when he sees something he adores") — File:Love hearts0001.png — https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/Love_hearts0001.png/revision/latest?cb=20180106112358
Everything else he throws or leaves behind is drawn in code, "Yes, cut or draw" (the owner): the wavefront of SCREECHY! (no file of a sound wave is not a character), the bolt of ZAPPIES! (the Zappies page has only an
episode frame), the hills and the Four cactus, I DO THIS!'s shards (in the marked fighter's own colours), the zero of his ending (a ring in Donut's tan: "multiplied by Donut [zero]", the Four page), and both of his
rooms -- Eternal Algebra Class and The Fourest, whose files are frames and backdrops, not assets.
<!-- @boss:four:end credits -->

TV, Static Burst (his Final Smash, 2026-11-03). The Robotic Spider of TPOT 16 ('Bottle For Dream Island') is drawn from the show's own picture, as the Four renders are: Battle for Smash Island is an unaffiliated, non-commercial fan work and
jacknjellify's designs are theirs. `attacks/tvspider.png` (336x300, transparent) is the BODY of File:Robotic Spider.png (the Battle for Dream Island wiki; 1600x720, front-on) -- https://battlefordreamisland.fandom.com/wiki/File:Robotic_Spider.png --
with its legs taken off by `scripts/make-tv-spider.mjs` (the fur's own pixels; the Final Smash draws its own animated legs, in the picture's brown-grey) and the rest cropped and scaled to 300 px tall. Its pick is `tvspider` in
`scripts/fetch-attack-sprites.mjs` and its manifest row is in `scripts/attack-sprite-manifest.json`. A static file: a guest draws the same picture; nothing about it is sent online. The drawn ring is what shows until the file loads.

Show sprites, batch 1 (Final Smash props, 2026-11-04). Battle for Smash Island is an unaffiliated, non-commercial fan work and jacknjellify's designs are theirs. Five props are drawn from the show's own pictures on the Battle for Dream Island wiki (battlefordreamisland.fandom.com), scaled down and, for the trebuchet, cut in two by `scripts/make-fs-show-props.mjs`: `attacks/gelsign.png` (300x123, File:SteakhouseSign.png, Gelatin's sign), `attacks/poppan.png` (300x88, File:Pan new asset 2020 (2).png, Poppy's pan), `attacks/trebpost.png` and `attacks/trebarm.png` (480x426 each, File:Tennis Ball's Trebuchet.png, the frame and the arm), `attacks/bbnet.png` (300x253, File:Basketball Net.png, Basketball's rim and net) and `attacks/pinballoon.png` (201x256, File:RedBalloon.png, Pin's balloon). Static files: a guest draws the same pictures; nothing about them is sent online. The drawn shapes are what show until a file loads.

Show sprites, batch 3 (Final Smash props, 2026-11-10; art A3). Five more props are drawn from the show's own pictures on the Battle for Dream Island wiki (battlefordreamisland.fandom.com; Fandom community assets, jacknjellify's designs), trimmed where they had empty margins and scaled to 200 px on the long side: `attacks/tv.png` (200x162, File:Television's asset.png, Teddy Bear's rage-room TV), `attacks/monitor.png` (200x151, File:Monitor (BFB 16).png, Coiny's monitor), `attacks/money-bag.png` (200x196, File:Money bag.png, Money's bags of coins), `attacks/quill.png` (76x200, File:Quill pen in color asset.png, Book's quill) and `attacks/cactus.png` (127x200, File:Cactus (BFB 27).png, Profily's cactus). Static files: a guest draws the same pictures; nothing about them is sent online. The drawn shapes are what show until a file loads. File:Protractor (BFB 23).png was also fetched for Ruler but is not used (no protractor in his moves) and is not shipped.

Show sprites, batch 4 (drawn props, 2026-11-12; art A4). Five more drawn props now use the show's own pictures from the Battle for Dream Island wiki (battlefordreamisland.fandom.com; Fandom community assets, jacknjellify's designs); the drawn shape shows until the picture loads, and the credits rows are in the attacks table above: `attacks/staple.png` (File:Staple.png, Stapy's staple), `attacks/pie.png` (File:Pie.png, legs cut off, Pie's pie), `attacks/cannonball.png` (File:Cannonball Attack.png, ball cut out, Spongy's Final Smash cannonballs), `attacks/dodgeball.png` (File:Dodgeball.png, Microphone's dodgeball), `attacks/needle.png` (File:Needle - huh.png, legs cut off, Pickle's needle). Firey Jr.'s big fireball reuses `fireball.png`. Drawing-only; no sim values touched.

Show sprites, art 8 (drawn props, 2026-11-18). A further prop is drawn from the show's own picture on the Battle for Dream Island wiki (battlefordreamisland.fandom.com; Fandom community asset, jacknjellify's design), trimmed, mirrored and scaled to 128 px on the long side: `attacks/megaphone.png` (127x128, File:Megaphone (BFB 17).png, Yellow Face's megaphone in Buy Now!). The Evil Leafy ending's thrown monitor now reuses `attacks/monitor.png` (batch 3). The drawn shapes show until a file loads.

Real props (2026-12-02). Named things from the show that the game drew as plain code shapes now use the show's own pictures (Battle for Dream Island wiki, battlefordreamisland.fandom.com; Fandom community assets, jacknjellify's designs). The drawn shape shows until a picture loads, or if it is missing.

| File | What it is | Source file | Source URL |
|---|---|---|---|
| `attacks/ferriswheel.png` (480x480), `attacks/ferriscar.png` (150x84), `attacks/ferrisstand.png` (383x365) | TPOT 17's Ferris wheel: its rim and spokes, one car, its stand (Bottle's Ferris Wheel; the wheel in Two's park). ADAPTED: there is no clean asset of this wheel, so `scripts/make-ferris-wheel.py` cuts it out of the episode's frame; what the cars and the stand cover in the frame is filled from the same wheel's clear parts | File:TheFerrisWheel.jpeg | https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/TheFerrisWheel.jpeg/revision/latest?cb=20250416202137 |
| `attacks/rpboard.png` (66x220) | Pin's corkboard (her Corkboard Slam finisher); the picture's two framed edges put together into the narrow board the move needs | File:Blank Board (BFDI 8).png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Blank_Board_%28BFDI_8%29.png/revision/latest?cb=20210621165906 |
| `attacks/rpmirror.png` (86x130) | Flower's hand mirror (her Vanity Mirror finisher) | File:Flower's Mirror (BFDI 24).png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cd/Flower%27s_Mirror_%28BFDI_24%29.png/revision/latest?cb=20210315233232 |
| `attacks/rpskillet.png` (130x24) | the skillet (Gelatin's Hot Skillet) | File:BFDIA 15 Skillet 3d.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ef/BFDIA_15_Skillet_3d.png/revision/latest?cb=20250425062701 |
| `attacks/rpcarton.png` (87x120) | a carton of fries (Fries' Carton finisher) | File:TPOT 5 Fries.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8d/TPOT_5_Fries.png/revision/latest?cb=20240511225351 |
| `attacks/rpshovel.png` (200x57) | the shovel (Fries' Final Smash) | File:Shovel (BFB 29).png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Shovel_%28BFB_29%29.png/revision/latest?cb=20210902164901 |
| `attacks/rpboulder.png` (130x127) | the boulder (Blueberry's finisher) | File:Boulder.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/21/Boulder.png/revision/latest?cb=20140427003206 |
| `attacks/rpbelt.png` (128x32) | the conveyor belt seen from the side: its two ends, the middle stretched between them (Roboty's press finisher) | File:Conveyor Belt Side (BFDI 14).png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/Conveyor_Belt_Side_%28BFDI_14%29.png/revision/latest?cb=20210717140506 |
| `attacks/rpmic.png` (27x64) | the microphone (Starfruit) | File:Mic 1 (BFB 18).png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/29/Mic_1_%28BFB_18%29.png/revision/latest?cb=20210207002749 |
| `attacks/rpcandle.png` (22x90) | the birthday candle (Cake's up tilt) | File:Candle (BFDI 13).png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Candle_%28BFDI_13%29.png/revision/latest?cb=20210410150149 |
| `attacks/rpclub.png` (24x110) | the golf club (Golf Ball's up air) | File:Golf club.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/71/Golf_club.png/revision/latest?cb=20210106142248 |
| `attacks/rphammer.png` (62x100) | the hammer (Naily) | File:Hammer (BFB 16).png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ec/Hammer_%28BFB_16%29.png/revision/latest?cb=20210306051952 |
| `attacks/rppiggy.png` (102x110) | the Piggy Bank, official recommended-character art (Money's finisher) | File:Piggy Bank.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a3/Piggy_Bank.png/revision/latest?cb=20210301092245 |
| `attacks/rpsack.png` (100x68) | the bag of money (Silver Spoon's finisher) | File:Money Bag (BFDIA 5e).png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/Money_Bag_%28BFDIA_5e%29.png/revision/latest?cb=20210303185642 |
| `attacks/rppillow.png` (120x92) | the pillow (Pillow's Sleepover Smack) | File:Pillow (BFDI 15).png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Pillow_%28BFDI_15%29.png/revision/latest?cb=20210621175041 |
| `attacks/rpcart.png` (110x73) | the shopping cart, official recommended-character art (Marshmallow's back air) | File:Shopping Cart Asset.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/aa/Shopping_Cart_Asset.png/revision/latest?cb=20200408162145 |

Also in this round, pictures the game already had (credited above and below) took the place of more drawn shapes: `anntosser.png` and the slice of cake (Cake's Cake Tosser), `chair.png` (Bow's chairs), `dodgeball.png` (Bot's finisher) and `pfacemagnet.png` (Magnet's mark). The fifteen `rp*.png` files are cut and shrunk by `scripts/make-real-props.py`.

## Assist trophies

"sprites for assist trophies." The thirteen assists of ASSIST_ROSTER are BFDI characters; twelve have a render on
`battlefordreamisland.fandom.com`, fetched with `node scripts/fetch-sprites.mjs "Eraser" "Spongy" "8-Ball" "Black Hole"
"Clock" "Cloudy" "Pie" "Stapy" "Blender" "Shopping Cart" "Beach Ball"` (each page's own image) and
`"Grotato=Grotatoes!_Transparent.png"` (by name, see below): alpha verified, a face found (or, for Black Hole, the whole
body counted as ink), facing measured, downscaled to 200px tall. Every one was looked at before it was kept. Same
provenance as the table at the top: jacknjellify's character artwork via the BFDI wiki, used under fan-work norms in a
disclaimed, non-commercial fan game. Drawn by `drawAssistRender` from the `ASSIST_SPRITE_SRC` registry in index.html,
keyed by the assist's name; MePhone4's hostile adds wear the same art.

| Assist | File | Source |
|---|---|---|
| Eraser | `eraser.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c9/Tpot_renders0037.png/revision/latest?cb=20241226163559 |
| Spongy | `spongy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/41/Spongy_tpot25.png/revision/latest?cb=20260903003643 |
| 8-Ball | `8-ball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Tpot_renders0044.png/revision/latest?cb=20241208104355 |
| Black Hole | `black-hole.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/75/Black_Hole_New_Body.png/revision/latest?cb=20250122024816 |
| Clock | `clock.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Tpot_renders0028.png/revision/latest?cb=20210113224052 |
| Cloudy | `cloudy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/Tpot_renders0024.png/revision/latest?cb=20210113223940 |
| Grotato (the Grotatoes page; Grotatoes! Transparent.png) | `grotato.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/96/Grotatoes%21_Transparent.png/revision/latest?cb=20240401034516 |
| Pie | `pie.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Tpot_renders0005.png/revision/latest?cb=20210113223416 |
| Stapy | `stapy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/Tpot_renders0053.png/revision/latest?cb=20240622133301 |
| Foldy | `foldy.png` (258x200) | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/Tpot_renders0034.png/revision/latest?cb=20210113224312 |
| Blender | `blender.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5a/BlenderTPOT14.png/revision/latest?cb=20251018182459 |
| Shopping Cart | `shopping-cart.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/ShoppingcartTPOT14.png/revision/latest?cb=20251018183502 |
| Beach Ball | `beach-ball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/Elswerebeachball.png/revision/latest?cb=20260102211016 |
| Hot Dog | `hot-dog.png` (388x200) | https://battlefordreamisland.fandom.com/wiki/File:Bfdi_Season_6_Hot_Dog.png (his BFDIE infobox image, 2245x1158) |

### Notes on individual renders

- **`black-hole.png`** -- Black Hole has no face: the render is the black disc with its coloured halo (475x200, the
  halo is what makes it wide). The fetch script accepted it on its own because the whole disc counts as interior ink;
  it was still looked at. Drawn centred on the body (`mid`) and fit by width, so the halo does not tower.
- **`spongy.png`** and **`shopping-cart.png`** are drawn mirrored (`flip`): Spongy's face sits left of his middle
  (facing -0.032). The cart measured -0.018, under the script's -0.02 line, and was flipped by eye: its face is on the
  basket, at the left end of the render, and the basket is the end that leads when it is pushed.
- **`grotato.png`** -- "Grotato" on the wiki redirects to **Grotatoes**, whose page image is the TPOT 22 shot of the
  seed packet at an angle with rough edges (`Grotatoestpot22.png`, fetched first, 198x200). The page's gallery has the
  same packet as a clean cut-out, `Grotatoes! Transparent.png` (5593x7000, 160x200 here), which reads at gameplay scale
  where the angled one is a green blob, so it was fetched by name instead. `Grotato.png` on the same page is an
  annotated diagram of a single grotato with an arrow and a caption ("dash of Yoyle"), not a render, and
  `GrotatoSprout.png` is the seedling: both looked at and passed over.
- **Selfie Stick has no render.** There is no Selfie Stick page on the BFDI wiki: the only selfie stick in the show is
  the one Pin holds Camera on in "PointyPointyPointy" (the Camera and Pin pages), and the one file by that name,
  `Selfie_Stick_AnonymousUser.png`, is a user's own drawing posted on a blog, not jacknjellify's. Per the rule at the top
  of this file (no art beats wrong art), it keeps the drawn body every assist had before.
- **`beach-ball.png`** -- the Beach Ball page's own image, `Elswerebeachball.png`: the ball with its face, arms and legs.
  Drawn centred on the body, and squashed for a few frames on each ricochet.

### Assist batch A2 (event-fighters-phase1.md, section 4)

Seven TPOT newcomers to the assist bag: 9-Ball, Battery, Clapboard, Conch Shell, Rubber Spatula, Scissors and Snare Drum. Each
is the character's TPOT 14 vote picture from `battlefordreamisland.fandom.com` (Rubber Spatula's is his TPOT 7 render, the file the
owner approved for him), one group only (BFB+TPOT). The owner approved the downloads (the event art list); they were not fetched by
`scripts/fetch-sprites.mjs` but cut down here the way the second skins were: trimmed to the drawing, area-averaged to 200 px tall,
the invisible halo erased, the same checks (alpha, coverage, a face found, facing measured), and each looked at before it was kept.
Same provenance as the table at the top: jacknjellify's character artwork via the BFDI wiki, used under fan-work norms in a
disclaimed, non-commercial fan game. Drawn by `drawAssistRender` from `ASSIST_SPRITE_SRC` (ASSIST BATCH A2's rows); listed in
`scripts/sprite-manifest.json` under the assists' names.

| Assist | File | Source |
|---|---|---|
| 9-Ball | `9-ball.png` | https://battlefordreamisland.fandom.com/wiki/File:9ballTPOT14.png (1425x1425 at the source, 200x200 here) |
| Battery | `battery.png` | https://battlefordreamisland.fandom.com/wiki/File:BatteryTPOT14.png (1914x848 at the source, 451x200 here) |
| Clapboard | `clapboard.png` | https://battlefordreamisland.fandom.com/wiki/File:ClapboardTPOT14.png (1561x1583 at the source, 197x200 here) |
| Conch Shell | `conch-shell.png` | https://battlefordreamisland.fandom.com/wiki/File:ConchshellTPOT14.png (1470x1782 at the source, 165x200 here) |
| Rubber Spatula | `rubber-spatula.png` | https://battlefordreamisland.fandom.com/wiki/File:Rubber_Spatula_TPOT_7.png (684x1556 at the source, 79x200 here) |
| Scissors | `scissors.png` | https://battlefordreamisland.fandom.com/wiki/File:ScissorsTPOT14steakhouse.png (2807x1177 at the source, 478x200 here) |
| Snare Drum | `snare-drum.png` | https://battlefordreamisland.fandom.com/wiki/File:SnaredrumTPOT14.png (2111x1737 at the source, 243x200 here) |

- **`9-ball.png`** is drawn centred on the body (`mid`) and never mirrored (`still`), so the 9 on top always reads the right way round.
- **`conch-shell.png`** faces left in its source (facing -0.096) and is drawn mirrored (`flip`), so his horn points the way he blows.
- **`battery.png`** and **`scissors.png`** are wide (451x200 and 478x200): fit by width (`w`) so they do not tower; the scissors'
  blades lead (facing 0.24).
- Their acts draw the rest in code: Battery's wire, Conch Shell's sound rings and Snare Drum's floor ripples (no file of a sound or a
  spark is a character).

## Event fighters: pose pictures

The event fighters (event-fighters-phase1.md) play from their assist trophy's render (credited under Assist trophies); a kit
that needs more pictures adds them here, one art group per fighter (the design's "art from one group only"). Each file was downloaded
once from its wiki file page after the owner approved the list, cut out and scaled to the fighter's own render's pixel size (at most 200px
tall), and has a manifest row of its own (`scripts/sprite-manifest.json`, key `<Fighter> (<pose>)`, `pose` set). Pixels under the
fetch script's alpha floor (24) are erased, as `fetch-sprites.mjs` does.

### Clock (BFDI wiki; BFB+TPOT, kit 5)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `clock-face.png` (191x200) | in a match, his body: his hands are drawn on it in code (clockDrawHands), showing Natural Time and every hand move; clock.png stays for the select screen, the HUD and the result screen | `clock.png` (the picture itself: File:Tpot renders0028.png); drawn: his own render with its two hands painted out in his face's colour (the eyes' ink kept), so the game draws his hands turning on it | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Tpot_renders0028.png/revision/latest?cb=20210113224052 |
| `clock-hurt.png` (185x200) | hit, and launched | File:Bruise Clock.png; cut-out (wiki pose), at his render's pixel size | https://battlefordreamisland.fandom.com/wiki/File:Bruise_Clock.png |
| `clock-ring.png` (197x200) | Strike Twelve's charge (his alarm ringing; never for any other startup) | File:Clock ringaling.png; cut-out (wiki pose), at his render's pixel size; drawn mirrored (flip: his face sits left of the bells' middle) | https://battlefordreamisland.fandom.com/wiki/File:Clock_ringaling.png |
| `clock-win.png` (232x188) | the result screen | File:Happy Clocky.png; cut-out (wiki pose), at his render's pixel size (188 tall: he lies on his side, legs out) | https://battlefordreamisland.fandom.com/wiki/File:Happy_Clocky.png |

His hands, the swingset of Daylight Savings Swingset and the face of Infinitely Powerful are drawn in code (no file: his hands are the
render's own, redrawn turning; the swingset is BFB's playground swing, drawn).

### Stapy (BFDI wiki; BFB+TPOT, kit 8)

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `stapy-win.png` (256x143) | the result screen | File:Stapy book.png; cut-out (wiki pose), scaled to his render's size (his stapler as big as the render's); `scripts/make-event-stapy-art.py` | https://battlefordreamisland.fandom.com/wiki/File:Stapy_book.png |
| `stapy-hurt.png` (240x183) | hit, launched, and the daze at the end of Stapler Instincts | File:Stapy stapler instincts just took over.png; cut-out (wiki pose), scaled to his render's size; drawn mirrored (his face sits on the left); `scripts/make-event-stapy-art.py` | https://battlefordreamisland.fandom.com/wiki/File:Stapy_stapler_instincts_just_took_over.png |

His jaw, staples, ladder, crack, glazed eyes and daze stars are drawn in code (no file). The second-choice picture (File:Stapy ow.png) was not needed.

### Foldy (BFDI wiki; BFB+TPOT, kit 9)

Her TPOT render, `foldy.png` (258x200), made from File:Tpot renders0034.png (700x543) by `scripts/make-event-foldy-art.py` (trimmed, scaled to 200 px tall). Source: https://battlefordreamisland.fandom.com/wiki/File:Tpot_renders0034.png . Her fold, glide, fist, bell, hand signs and the dodecahedron are drawn from it and in code (no file).

| Picture | Shown | Made from | Source |
|---|---|---|---|
| `foldy-plane.png` (256x124) | the dart of Fold and Fly | File:Weirdfoldy.png (2248x1096; BFB 12, partly folded); cut-out (wiki pose), scaled to 256 wide, drawn 0.85 of the render's pixel size; `scripts/make-event-foldy-pose-art.py` | https://battlefordreamisland.fandom.com/wiki/File:Weirdfoldy.png |
| `foldy-hurt.png` (256x206) | hit and launched | File:FLD1.png (878x705; BFB 12, her KO picture, unfolded); cut-out (wiki pose), scaled to 256 wide; `scripts/make-event-foldy-pose-art.py` | https://battlefordreamisland.fandom.com/wiki/File:FLD1.png |
| `foldy-soggy.png` (256x171) | while she is soaked | File:Vomitfoldy.png (538x360; TPOT 1, covered in Rocky's barf); cut-out (wiki pose), scaled to 256 wide; `scripts/make-event-foldy-pose-art.py` | https://battlefordreamisland.fandom.com/wiki/File:Vomitfoldy.png |

## Per-fighter skins (Wardrobe)

215 second renders, each worn by ONE fighter only (its Wardrobe skin), in `assets/sprites/skins/`; every playable fighter has at least
one, and a fighter with several real canon looks has them all. They are loaded only when
worn, never at boot, and the fighter's own render above is unchanged. Each was fetched with the same pipeline as every render
above: `node scripts/fetch-sprites.mjs --wiki=<subdomain> --out-dir=artifacts/V1/assets/sprites/skins
--manifest=scripts/sprite-manifest-skins.json "Skin Name=File.png@Fighter"`, so each one is genuinely transparent, has a face,
was scaled server-side to 200px tall and had its invisible halo erased; and each was looked at before it was kept: one character,
a visible face, no lettering added to the art, nobody else in the shot. The rows (skin, fighter, wiki, File: name, exact source
URL) are in `scripts/sprite-manifest-skins.json`, deliberately NOT in `scripts/sprite-manifest.json`, which
`scripts/wire-sprites.mjs` regenerates the fighter block from, so a re-run of that script never wires a skin in. The Store's
thumbnails of them are downscaled copies of the same files (trimmed, 56px at most on a side), one PNG per skin in
`assets/sprites/thumbs/` under the same file name as its render (`skins/rockstar-poppy.png` -> `thumbs/rockstar-poppy.png`), with
the same provenance as the render they were cut from. `scripts/fetch-sprites.mjs` writes a skin's thumbnail there whenever it writes
the skin into `skins/` (and `node scripts/fetch-sprites.mjs --thumbs` makes any that are missing, without the network); the game
fetches one only when the Store or the Wardrobe first draws that skin. (Until 2026-10-27 they were data: URIs baked into
index.html: 161 of them, 0.38 MB of the page. The files in `thumbs/` are those same PNGs, byte for byte.) The wiki file names are the
wiki's own; they are recorded here and in the manifest and nowhere else.

### Battle for Dream Island wiki skins

Same provenance as the twelve above: jacknjellify's character artwork, via battlefordreamisland.fandom.com; no formal license --
used under fan-work norms in a disclaimed, non-commercial fan game.

| Skin | Fighter | File | Size | Wiki file | Source |
|---|---|---|---|---|---|
| Torn Fries | Fries | `skins/broken-fries.png` | 124×200 | `File:Empty damaged Fries BFDIA 18.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/31/Empty_damaged_Fries_BFDIA_18.png/revision/latest?cb=20250327225508 |
| Robot Pin | Pin | `skins/robot-pin.png` | 171×200 | `File:WirelessPin is Good.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f5/WirelessPin_is_Good.png/revision/latest?cb=20250810010917 |
| Mech Firey | Firey | `skins/mech-firey.png` | 148×200 | `File:FireyMech.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/06/FireyMech.png/revision/latest?cb=20260518190524 |
| Mech Woody | Woody | `skins/mech-woody.png` | 250×200 | `File:Mech Woody.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c6/Mech_Woody.png/revision/latest?cb=20260911072052 |
| Robo Coiny | Coiny | `skins/robo-coiny.png` | 151×200 | `File:Robo Coiny.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/Robo_Coiny.png/revision/latest?cb=20251029225401 |
| Tank Tread TV | TV | `skins/upgraded-tv.png` | 193×200 | `File:UpgradedTV.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/75/UpgradedTV.png/revision/latest?cb=20240914194347 |
| Aqua Fries | Fries | `skins/glow-fries.png` | 141×200 | `File:FriesBFDIA16.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b2/FriesBFDIA16.png/revision/latest?cb=20250129154150 |
| Zombieball | Snowball | `skins/zombieball.png` | 200×200 | `File:Zombie snowball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/96/Zombie_snowball.png/revision/latest?cb=20240507170928 |
| Fractured Golf Ball | Golf Ball | `skins/cracked-golf-ball.png` | 159×200 | `File:CrackedGB.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/93/CrackedGB.png/revision/latest?cb=20250509223836 |
| Shattered Book | Book | `skins/shattered-book.png` | 195×200 | `File:BookGlass.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/BookGlass.png/revision/latest?cb=20251206143042 |
| Bandaged Bomby | Bomby | `skins/bandaged-bomby.png` | 196×200 | `File:BMBO1.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/BMBO1.png/revision/latest?cb=20190704163912 |
| Knight Match | Match | `skins/knight-match.png` | 102×200 | `File:MatchHelmet.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/MatchHelmet.png/revision/latest?cb=20240615092905 |
| Chef Grassy | Grassy | `skins/chef-grassy.png` | 134×200 | `File:Chef Grassy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/Chef_Grassy.png/revision/latest?cb=20260629095836 |
| Pointy Hat Leafy | Leafy | `skins/witch-leafy.png` | 154×200 | `File:WitchLeafy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/72/WitchLeafy.png/revision/latest?cb=20241112172729 |
| Steel Leafy | Leafy | `skins/yoyle-metal-leafy.png` | 120×200 | `File:Metallicleafy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/Metallicleafy.png/revision/latest?cb=20190410173553 |
| Teal Pullover Leafy | Leafy | `skins/sweater-leafy.png` | 155×200 | `File:Leafy - Ayo firey wanna come.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/63/Leafy_-_Ayo_firey_wanna_come.png/revision/latest?cb=20210409033424 |
| Outline Needle | Needle | `skins/algebralien-needle.png` | 82×200 | `File:AlgebralienNeedle.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/AlgebralienNeedle.png/revision/latest?cb=20260628221438 |
| Slate Bubble | Bubble | `skins/yoyleball.png` | 173×200 | `File:Yoyleball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/91/Yoyleball.png/revision/latest?cb=20200323030627 |
| Balloon Bubble | Bubble | `skins/balloon-bubble.png` | 122×200 | `File:Balloonbubble.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5b/Balloonbubble.png/revision/latest?cb=20250621055445 |
| Aloe Bubble | Bubble | `skins/aloe-bubble.png` | 185×200 | `File:Blubblel.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/32/Blubblel.png/revision/latest?cb=20200524035036 |
| Starry Jumper Teardrop | Teardrop | `skins/sweater-teardrop.png` | 149×200 | `File:Teardrop - Magnifying Glass.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/Teardrop_-_Magnifying_Glass.png/revision/latest?cb=20210515164103 |
| Blue Blindfold Teardrop | Teardrop | `skins/blindfolded-teardrop.png` | 189×200 | `File:Teardrop - making puns of teardrop's name drop.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Teardrop_-_making_puns_of_teardrop%27s_name_drop.png/revision/latest?cb=20210422031143 |
| Missing Petal Flower | Flower | `skins/missing-petal-flower.png` | 155×200 | `File:Flower Missing 1 Petal.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c2/Flower_Missing_1_Petal.png/revision/latest?cb=20240402100149 |
| Iron Flower | Flower | `skins/yoyle-metal-flower.png` | 145×200 | `File:Metal Flower Idle.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0d/Metal_Flower_Idle.png/revision/latest?cb=20200403005416 |
| Icy Flower | Flower | `skins/frozen-flower.png` | 174×200 | `File:Flower frozen.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/Flower_frozen.png/revision/latest?cb=20250110193306 |
| Chef Tennis Ball | Tennis Ball | `skins/chef-tennis-ball.png` | 191×200 | `File:ChefTB.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/36/ChefTB.png/revision/latest?cb=20250527012103 |
| Chrome Tennis Ball | Tennis Ball | `skins/yoyle-metal-tennis-ball.png` | 182×200 | `File:Metal Tennis Ball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a8/Metal_Tennis_Ball.png/revision/latest?cb=20230902142315 |
| Nightcap Tennis Ball | Tennis Ball | `skins/sleepy-tennis-ball.png` | 172×200 | `File:SleepyTB.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c0/SleepyTB.png/revision/latest?cb=20250619003530 |
| Shades Blocky | Blocky | `skins/shades-blocky.png` | 227×200 | `File:BlockyGlasses.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1b/BlockyGlasses.png/revision/latest?cb=20250621231625 |
| Glove Blocky | Blocky | `skins/glove-blocky.png` | 200×200 | `File:Blocky - SUPER SPIKY GLOVE.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/Blocky_-_SUPER_SPIKY_GLOVE.png/revision/latest?cb=20210529171524 |
| Capless Pen | Pen | `skins/capless-pen.png` | 81×200 | `File:Pen Without Cap (TPOT 16).png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Pen_Without_Cap_%28TPOT_16%29.png/revision/latest?cb=20250414010735 |
| Gear Earrings Pencil | Pencil | `skins/gear-earrings-pencil.png` | 66×200 | `File:EarringPencil.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9d/EarringPencil.png/revision/latest?cb=20250611003316 |
| Purple Shoes Pencil | Pencil | `skins/purple-shoes-pencil.png` | 67×200 | `File:PencilInPurpleShoesHD.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/30/PencilInPurpleShoesHD.png/revision/latest?cb=20241008082217 |
| Sandstone Rocky | Rocky | `skins/tangerine-rocky.png` | 279×200 | `File:Why isn't rocky orange anymore it makes me sad.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Why_isn%27t_rocky_orange_anymore_it_makes_me_sad.png/revision/latest?cb=20180823172456 |
| Jigsaw Rocky | Rocky | `skins/cracked-rocky.png` | 258×200 | `File:Cracked Rocky.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c8/Cracked_Rocky.png/revision/latest?cb=20260706053525 |
| Iceberg Rocky | Rocky | `skins/frozen-rocky.png` | 253×200 | `File:Team freeze name.PNG-removebg-preview.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e8/Team_freeze_name.PNG-removebg-preview.png/revision/latest?cb=20260719005911 |
| Headphone Gelatin | Gelatin | `skins/headphone-gelatin.png` | 166×200 | `File:Jelloheadphone.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/Jelloheadphone.png/revision/latest?cb=20231002231013 |
| Celtic Knit Gelatin | Gelatin | `skins/sweater-gelatin.png` | 200×200 | `File:55BA9FDA-3486-4325-B614-E1EA3DD6F69F.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/55BA9FDA-3486-4325-B614-E1EA3DD6F69F.png/revision/latest?cb=20210107175827 |
| Tie-Dye Gelatin | Gelatin | `skins/dyed-gelatin.png` | 167×200 | `File:Gelatin27-.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/69/Gelatin27-.png/revision/latest?cb=20210104204521 |
| Triangle Hole Nickel | Nickel | `skins/triangle-hole-nickel.png` | 176×200 | `File:TriangleNickle.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/99/TriangleNickle.png/revision/latest?cb=20250105214259 |
| Pink Nickel | Nickel | `skins/pink-nickel.png` | 179×200 | `File:PinkNickel.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fd/PinkNickel.png/revision/latest?cb=20251210021450 |
| Square Hole Nickel | Nickel | `skins/square-hole-nickel.png` | 176×200 | `File:Nickle Half.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/15/Nickle_Half.png/revision/latest?cb=20241004224524 |
| Frosty Puffball | Puffball | `skins/frozen-puffball.png` | 190×200 | `File:PBFROZEN.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/PBFROZEN.png/revision/latest?cb=20250720194357 |
| Antenna Helmet Puffball | Puffball | `skins/thinking-hat-puffball.png` | 172×200 | `File:Puffballwithtthinkhat.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Puffballwithtthinkhat.png/revision/latest?cb=20230128203401 |
| Gunmetal Ruby | Ruby | `skins/yoyle-metal-ruby.png` | 352×200 | `File:Met rob.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/80/Met_rob.png/revision/latest?cb=20200323061249 |
| Snow-Capped Ruby | Ruby | `skins/snowy-ruby.png` | 283×200 | `File:SnowRuby.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/SnowRuby.png/revision/latest?cb=20250601223757 |
| Bandaged Ruby | Ruby | `skins/bandaged-ruby.png` | 279×200 | `File:Punished Ruby.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2e/Punished_Ruby.png/revision/latest?cb=20240402100255 |
| Pewter Yellow Face | Yellow Face | `skins/yoyle-metal-yellow-face.png` | 195×200 | `File:Metal yf 20001.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/Metal_yf_20001.png/revision/latest?cb=20170729163056 |
| Icy Yellow Face | Yellow Face | `skins/frozen-yellow-face.png` | 194×200 | `File:Yellow Face Frozen.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Yellow_Face_Frozen.png/revision/latest?cb=20200528015714 |
| Green Barf Bag | Barf Bag | `skins/zombie-barf-bag.png` | 197×200 | `File:Barf Bag zombie.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/b/ba/Barf_Bag_zombie.png/revision/latest?cb=20240509072130 |
| Tin Barf Bag | Barf Bag | `skins/yoyle-metal-barf-bag.png` | 207×200 | `File:Metal Barf bag.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/27/Metal_Barf_bag.png/revision/latest?cb=20230818115830 |
| Graphite Basketball | Basketball | `skins/yoyle-metal-basketball.png` | 179×200 | `File:Metal Basketball .png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/Metal_Basketball_.png/revision/latest?cb=20250918014355 |
| Snowdrift Bell | Bell | `skins/snowy-bell.png` | 145×200 | `File:SnowBell.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/SnowBell.png/revision/latest?cb=20250520192230 |
| Ivory Bell | Bell | `skins/twinkle-bell.png` | 135×200 | `File:TwinkleBell.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/11/TwinkleBell.png/revision/latest?cb=20250610234023 |
| Jetpack Fanny | Fanny | `skins/jetpack-fanny.png` | 173×200 | `File:Fanny Jetpack.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/68/Fanny_Jetpack.png/revision/latest?cb=20241115055313 |
| Soaked Money | Money | `skins/soaked-money.png` | 185×200 | `File:Money wet.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/Money_wet.png/revision/latest?cb=20260227000422 |
| Charcoal Naily | Naily | `skins/happy-naily.png` | 349×200 | `File:Nailyhappy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c5/Nailyhappy.png/revision/latest?cb=20231014221639 |
| Charred Pillow | Pillow | `skins/charred-pillow.png` | 153×200 | `File:Charred Pillow Pose.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/43/Charred_Pillow_Pose.png/revision/latest?cb=20230713193406 |
| Acid Remote | Remote | `skins/acid-remote.png` | 239×200 | `File:AcidRemote.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e1/AcidRemote.png/revision/latest?cb=20250701010500 |
| Siren Remote | Remote | `skins/siren-remote.png` | 165×200 | `File:Remote controlled.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/Remote_controlled.png/revision/latest?cb=20210408062010 |
| Frostbitten Rose | Rose | `skins/frozen-rose.png` | 154×200 | `File:Frozen rose.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/Frozen_rose.png/revision/latest?cb=20260208081146 |
| Flamethrower Rose | Rose | `skins/flamethrower-rose.png` | 163×200 | `File:Rose with a cool flamethrower.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Rose_with_a_cool_flamethrower.png/revision/latest?cb=20260122175032 |
| Sizzling Saw | Saw | `skins/sizzling-saw.png` | 163×200 | `File:Saw sizzlin.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/81/Saw_sizzlin.png/revision/latest?cb=20221214222443 |
| Handleless Saw | Saw | `skins/handleless-saw.png` | 156×200 | `File:Saw how are we going to win with such a disadvantage.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/5/58/Saw_how_are_we_going_to_win_with_such_a_disadvantage.png/revision/latest?cb=20180908230400 |
| Fishless Taco | Taco | `skins/fishless-taco.png` | 179×200 | `File:Taco we were recovered.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dc/Taco_we_were_recovered.png/revision/latest?cb=20220103052149 |
| Snake Hair Taco | Taco | `skins/evil-taco.png` | 227×200 | `File:Evil taco.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Evil_taco.png/revision/latest?cb=20200825150609 |
| Glacier Toothpaste | Toothpaste | `skins/half-frozen-toothpaste.png` | 160×200 | `File:Half Frozen Toothpaste.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/Half_Frozen_Toothpaste.png/revision/latest?cb=20260130172115 |
| Bob-Cut Dora | Dora | `skins/bob-cut-dora.png` | 155×200 | `File:Dora Mouth Closed.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Dora_Mouth_Closed.png/revision/latest?cb=20210227225807 |
| Citrus David | David | `skins/tangerine-david.png` | 103×200 | `File:Orange david.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d1/Orange_david.png/revision/latest?cb=20241217041531 |
| Grinning Firey Jr. | Firey Jr. | `skins/grinning-firey-jr.png` | 190×200 | `File:BFDIA Firey Jr.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/BFDIA_Firey_Jr.png/revision/latest?cb=20200422083111 |
| Icicle Fern | Fern | `skins/frozen-fern.png` | 153×200 | `File:Frozen fern.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6a/Frozen_fern.png/revision/latest?cb=20260606183155 |
| Crowned Ruler | Ruler | `skins/crowned-ruler.png` | 131×200 | `File:Rulerbfdia8.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/Rulerbfdia8.png/revision/latest?cb=20240701185050 |
| Shades Sidewalky | Sidewalky | `skins/shades-sidewalky.png` | 220×200 | `File:Angry cool Sidewalky.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4c/Angry_cool_Sidewalky.png/revision/latest?cb=20260212223613 |
| Snow-Dusted Sidewalky | Sidewalky | `skins/snowy-sidewalky.png` | 224×200 | `File:Sidewalky snowy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7e/Sidewalky_snowy.png/revision/latest?cb=20260226211026 |
| Weathered Sidewalky | Sidewalky | `skins/cracked-sidewalky.png` | 219×200 | `File:Sidewalky cracked.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/31/Sidewalky_cracked.png/revision/latest?cb=20260228093735 |
| Leaf Profily | Profily | `skins/leaf-profily.png` | 158×200 | `File:Leafy Profily.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/Leafy_Profily.png/revision/latest?cb=20210104073933 |
| Watch Profily | Profily | `skins/watch-profily.png` | 218×200 | `File:Profilywatch.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/Profilywatch.png/revision/latest?cb=20240731173849 |
| Open Chest Roboty | Roboty | `skins/open-chest-roboty.png` | 153×200 | `File:RobotyChestCompartment.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/RobotyChestCompartment.png/revision/latest?cb=20240616190457 |
| Plunger Roboty | Roboty | `skins/plunger-roboty.png` | 67×200 | `File:RobotyPlunger.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/64/RobotyPlunger.png/revision/latest?cb=20240616190920 |
| Headphone Ice Cube | Ice Cube | `skins/headphone-ice-cube.png` | 157×200 | `File:ICRHBFDIA.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/63/ICRHBFDIA.png/revision/latest?cb=20240513212633 |
| Pink Ice Cube | Ice Cube | `skins/pink-ice-cube.png` | 165×200 | `File:PinkIcy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/PinkIcy.png/revision/latest?cb=20231116223747 |
| Springy Shoes Ice Cube | Ice Cube | `skins/springy-shoes-ice-cube.png` | 216×200 | `File:ICY1.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2e/ICY1.png/revision/latest?cb=20190627233652 |
| Strawberry Cake | Cake | `skins/caked-cake.png` | 154×200 | `File:Rc Caked.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b8/Rc_Caked.png/revision/latest?cb=20210228233106 |
| Iced Donut | Donut | `skins/doughnut.png` | 169×200 | `File:Rc Doughnut BFDI25.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Rc_Doughnut_BFDI25.png/revision/latest?cb=20230919044443 |
| Apricot Balloony | Balloony | `skins/tangerine-balloony.png` | 115×200 | `File:Orange Balloony.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/Orange_Balloony.png/revision/latest?cb=20210226034949 |
| One-Eyed Balloony | Balloony | `skins/one-eyed-balloony.png` | 95×200 | `File:Screenshot 20241201-152151.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/44/Screenshot_20241201-152151.png/revision/latest?cb=20250410072620 |
| Magenta Bracelety | Bracelety | `skins/magenta-bracelety.png` | 293×200 | `File:BFDIA Bracelety.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d0/BFDIA_Bracelety.png/revision/latest?cb=20200402125837 |
| Violet Bracelety | Bracelety | `skins/purple-bracelety.png` | 278×200 | `File:FirstBracelety.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/00/FirstBracelety.png/revision/latest?cb=20210228203903 |
| Holey Gaty | Gaty | `skins/holey-gaty.png` | 236×200 | `File:GatyWithHole.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/GatyWithHole.png/revision/latest?cb=20250118165045 |
| Unpainted Gaty | Gaty | `skins/unpainted-gaty.png` | 283×200 | `File:GatyUnpainted.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ab/GatyUnpainted.png/revision/latest?cb=20240719141926 |
| Sunglasses Lightning | Lightning | `skins/sunglasses-lightning.png` | 238×200 | `File:Lighting just relaxing.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6e/Lighting_just_relaxing.png/revision/latest?cb=20230505021352 |
| Glowing Lightning | Lightning | `skins/glowing-lightning.png` | 182×200 | `File:Lightning Icon Pose.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d3/Lightning_Icon_Pose.png/revision/latest?cb=20200901051408 |
| Jetpack Liy | Liy | `skins/jetpack-liy.png` | 214×200 | `File:Liy jetpack.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/96/Liy_jetpack.png/revision/latest?cb=20250216181634 |
| Big Boots Liy | Liy | `skins/big-boots-liy.png` | 189×200 | `File:BigOlBoots.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/91/BigOlBoots.png/revision/latest?cb=20240616220037 |
| Berry Cardigan Lollipop | Lollipop | `skins/sweater-lollipop.png` | 104×200 | `File:SweaterLollipop.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fb/SweaterLollipop.png/revision/latest?cb=20210817163646 |
| Scribbled Lollipop | Lollipop | `skins/scribbled-lollipop.png` | 98×200 | `File:Lollipop - It means one of us....is leaving. .png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/Lollipop_-_It_means_one_of_us....is_leaving._.png/revision/latest?cb=20210607221949 |
| Backpack Loser | Loser | `skins/backpack-loser.png` | 215×200 | `File:LoserBackpack.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bc/LoserBackpack.png/revision/latest?cb=20250621232021 |
| Uncapped Marker | Marker | `skins/uncapped-marker.png` | 97×200 | `File:Uncapped marker.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Uncapped_marker.png/revision/latest?cb=20191026124851 |
| Purple Cap Marker | Marker | `skins/burnt-marker.png` | 97×200 | `File:Burnt Marker (TPOT 6).png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3d/Burnt_Marker_%28TPOT_6%29.png/revision/latest?cb=20230710043409 |
| Green Tree | Tree | `skins/tree-the-green.png` | 170×200 | `File:Tpot renders0002.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d0/Tpot_renders0002.png/revision/latest |
| Winter Tree | Tree | `skins/snowy-tree.png` | 170×200 | `File:SnowTree.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/SnowTree.png/revision/latest |
| Backpack Firey | Firey | `skins/backpack-firey.png` | 179×200 | `File:Fireywithbackpack.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Fireywithbackpack.png/revision/latest?cb=20250102205925 |
| Glossy Needle | Needle | `skins/cgi-needle.png` | 43×200 | `File:Needle11.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/19/Needle11.png/revision/latest?cb=20230215143100 |
| Tilted Pin | Pin | `skins/early-bfb-pin.png` | 140×200 | `File:Pin pin pin.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/80/Pin_pin_pin.png/revision/latest?cb=20180213182855 |
| Lead Snowball | Snowball | `skins/yoyle-metal-snowball.png` | 177×200 | `File:Metal Snowball minding his own business.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/44/Metal_Snowball_minding_his_own_business.png/revision/latest?cb=20230711131425 |
| Bracelet Bomby | Bomby | `skins/bracelet-bomby.png` | 210×200 | `File:Bomby with yellow bracelet .png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/73/Bomby_with_yellow_bracelet_.png/revision/latest?cb=20250607232337 |
| Bread Coiny | Coiny | `skins/bread-coiny.png` | 240×200 | `File:Bread Coiny.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c9/Bread_Coiny.png/revision/latest?cb=20230709211240 |
| Drooling Pen | Pen | `skins/zombie-pen.png` | 93×200 | `File:ZombiePen.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/09/ZombiePen.png/revision/latest?cb=20240507174456 |
| Headset Golf Ball | Golf Ball | `skins/headset-golf-ball.png` | 185×200 | `File:Golf ball headset.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/Golf_ball_headset.png/revision/latest?cb=20190801152006 |
| Neon Book | Book | `skins/twinkle-book.png` | 212×200 | `File:TwinkleBook.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/TwinkleBook.png/revision/latest?cb=20251017113553 |
| Peach Basketball | Basketball | `skins/orange-basketball.png` | 181×200 | `File:BB orange.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/BB_orange.png/revision/latest?cb=20201001022116 |
| Power Arm Fanny | Fanny | `skins/power-arm-fanny.png` | 138×196 | `File:GreenArmFanny.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/46/GreenArmFanny.png/revision/latest?cb=20250717225553 |
| Green Flame Grassy | Grassy | `skins/twinkle-grassy.png` | 156×200 | `File:TWINKLEBURNINGGRASSY!.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/60/TWINKLEBURNINGGRASSY%21.png/revision/latest?cb=20251017112851 |
| Long-Legged Naily | Naily | `skins/early-bfb-naily.png` | 300×200 | `File:Naily BFB Cute with feet.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/Naily_BFB_Cute_with_feet.png/revision/latest?cb=20210204232657 |
| Moon Pillow | Pillow | `skins/moon-pillow.png` | 193×200 | `File:Moon pillow.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Moon_pillow.png/revision/latest?cb=20251027172743 |
| Wheeled TV | TV | `skins/wheeled-tv.png` | 206×200 | `File:TV with wheels.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3a/TV_with_wheels.png/revision/latest?cb=20230710023438 |
| Marmalade Woody | Woody | `skins/tangerine-woody.png` | 170×200 | `File:Woody scared.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/Woody_scared.png/revision/latest?cb=20180704220001 |
| Porthole Toothpaste | Toothpaste | `skins/announcer-toothpaste.png` | 113×200 | `File:Announcer Costume Toothpaste.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2b/Announcer_Costume_Toothpaste.png/revision/latest?cb=20260116021745 |
| Ponytail Dora | Dora | `skins/ponytail-dora.png` | 129×200 | `File:Dora3.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/29/Dora3.png/revision/latest?cb=20190908012201 |
| Rainbow Match | Match | `skins/rainbow-match.png` | 52×200 | `File:RainbowMatchhh.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/da/RainbowMatchhh.png/revision/latest?cb=20250729000726 |
| Speaker Box David | David | `skins/announcer-david.png` | 94×200 | `File:Babid.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d3/Babid.png/revision/latest?cb=20261025004800 |
| Toxic Firey Jr. | Firey Jr. | `skins/poisoned-firey-jr.png` | 206×200 | `File:Poisoned Firey.jr.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a3/Poisoned_Firey.jr.png/revision/latest?cb=20260701035537 |
| Hooded Fern | Fern | `skins/announcer-fern.png` | 128×200 | `File:Announcer Costume fern.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/45/Announcer_Costume_fern.png/revision/latest?cb=20260116013632 |
| Honey Ruler | Ruler | `skins/bfdia-ruler.png` | 97×200 | `File:BFDIA 11 Ruler.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/BFDIA_11_Ruler.png/revision/latest?cb=20250601132730 |
| Whipped Cream Cake | Cake | `skins/twinkle-cake.png` | 133×200 | `File:CakeOfContagion-removebg-preview.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1b/CakeOfContagion-removebg-preview.png/revision/latest?cb=20250723163651 |
| Glazed Donut | Donut | `skins/twinkle-donut.png` | 181×200 | `File:Right Twinkle.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/Right_Twinkle.png/revision/latest?cb=20180304055635 |

### Inanimate Insanity wiki skins

Inanimate Insanity, its characters and designs are the property of **AnimationEpic** (Adam Katz and Taylor Grodin). Same
footing as above: an unaffiliated, non-commercial fan game, no formal license, used under fan-work norms. From
inanimateinsanity.fandom.com.

| Skin | Fighter | File | Size | Wiki file | Source |
|---|---|---|---|---|---|
| Spiky Wig Poppy | Poppy | `skins/rockstar-poppy.png` | 196×200 | `File:KISS poppy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/ba/KISS_poppy.png/revision/latest?cb=20260331024508 |
| Flying-V Paper | Paper | `skins/rockstar-paper.png` | 174×200 | `File:KISS paper.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/21/KISS_paper.png/revision/latest?cb=20260331024124 |
| Rocker Tapey | Tapey | `skins/rockstar-tapey.png` | 237×200 | `File:KISS tapey.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9b/KISS_tapey.png/revision/latest?cb=20260331024423 |
| Star Paint Starfruit | Starfruit | `skins/rockstar-starfruit.png` | 194×200 | `File:KISS starfruit.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f3/KISS_starfruit.png/revision/latest?cb=20260331024322 |
| Stage Paint Lightbulb | Lightbulb | `skins/rockstar-lightbulb.png` | 124×200 | `File:KISS lightbulb.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/2e/KISS_lightbulb.png/revision/latest?cb=20260331024012 |
| Battered Fan | Fan | `skins/battered-fan.png` | 170×200 | `File:HealedFan.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/ec/HealedFan.png/revision/latest?cb=20260803183634 |
| Tattered Jack | Jack | `skins/tattered-jack.png` | 171×200 | `File:Jack Hurt.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1f/Jack_Hurt.png/revision/latest?cb=20260403164336 |
| Tattered Bow | Bow | `skins/tattered-bow.png` | 208×200 | `File:Tattered Bow (Season 2).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fe/Tattered_Bow_%28Season_2%29.png/revision/latest?cb=20260325034805 |
| Fedora Nickel | Nickel (II) | `skins/snazzy-nickel.png` | 141×200 | `File:Nicklesnazzy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1e/Nicklesnazzy.png/revision/latest?cb=20160808213230 |
| Lab-Coat Test Tube | Test Tube | `skins/lab-coat-test-tube.png` | 86×200 | `File:Lab Coat Test Tube (S2E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4d/Lab_Coat_Test_Tube_%28S2E3%29.png/revision/latest?cb=20260317124319 |
| Detective Yin-Yang | Yin-Yang | `skins/detective-yin-yang.png` | 184×200 | `File:Yin-Yang's Detective Disguise (S4E4).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/86/Yin-Yang%27s_Detective_Disguise_%28S4E4%29.png/revision/latest?cb=20260315063438 |
| Investigator Lifering | Lifering | `skins/investigator-lifering.png` | 184×200 | `File:Investigator's Top Hat Lifering (S3E15).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e7/Investigator%27s_Top_Hat_Lifering_%28S3E15%29.png/revision/latest?cb=20260315063442 |
| Orange Blindfold Taco | Taco (II) | `skins/blindfolded-taco.png` | 240×200 | `File:Blindfolded Taco (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/5e/Blindfolded_Taco_%28S4E3%29.png/revision/latest?cb=20260307055739 |
| Orange Blindfold Microphone | Microphone | `skins/blindfolded-microphone.png` | 115×200 | `File:Blindfolded Microphone (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/21/Blindfolded_Microphone_%28S4E3%29.png/revision/latest?cb=20260307055741 |
| Lime Blindfold Box | Box | `skins/blindfolded-box.png` | 282×200 | `File:Blindfolded Box Running (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/09/Blindfolded_Box_Running_%28S4E3%29.png/revision/latest?cb=20260427060517 |
| Lime Blindfold Trophy | Trophy | `skins/blindfolded-trophy.png` | 181×200 | `File:Blindfolded Trophy (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fb/Blindfolded_Trophy_%28S4E3%29.png/revision/latest?cb=20260307055742 |
| Lime Blindfold Goo | Goo | `skins/blindfolded-goo.png` | 298×200 | `File:Season 4 Goo Blindfold (Transparent PNG).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/11/Season_4_Goo_Blindfold_%28Transparent_PNG%29.png/revision/latest?cb=20260110215246 |
| Lime Blindfold Spikey | Spikey | `skins/blindfolded-spikey.png` | 186×200 | `File:Blindfolded Spikey (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/58/Blindfolded_Spikey_%28S4E3%29.png/revision/latest?cb=20260331021021 |
| Blue Blindfold Candle | Candle | `skins/blindfolded-candle.png` | 111×200 | `File:Blindfolded Candle (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/07/Blindfolded_Candle_%28S4E3%29.png/revision/latest?cb=20260307055742 |
| Blue Blindfold Cheesy | Cheesy | `skins/blindfolded-cheesy.png` | 310×200 | `File:Cheesy Blindfold.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/67/Cheesy_Blindfold.png/revision/latest?cb=20260426151316 |
| Orange Blindfold Soap | Soap | `skins/blindfolded-soap.png` | 164×200 | `File:Soap Blindfold.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c6/Soap_Blindfold.png/revision/latest?cb=20260426153248 |
| Orange Blindfold Tea Kettle | Tea Kettle | `skins/blindfolded-tea-kettle.png` | 233×200 | `File:Blindfolded Tea Kettle (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f4/Blindfolded_Tea_Kettle_%28S4E3%29.png/revision/latest?cb=20260331021203 |
| Orange Blindfold Cherries | Cherries | `skins/blindfolded-cherries.png` | 211×200 | `File:Climbing Gear Cherries (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/23/Climbing_Gear_Cherries_%28S4E3%29.png/revision/latest?cb=20260306112717 |
| Blue Blindfold Magnet | Magnet | `skins/blindfolded-magnet.png` | 168×200 | `File:Climbing Gear Magnet (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/17/Climbing_Gear_Magnet_%28S4E3%29.png/revision/latest?cb=20260331021258 |
| Gold Blindfold MeTag | MeTag | `skins/blindfolded-metag.png` | 198×200 | `File:Climbing Gear MeTag (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d2/Climbing_Gear_MeTag_%28S4E3%29.png/revision/latest?cb=20260307055742 |
| Lime Blindfold Bonesaw | Bonesaw | `skins/blindfolded-bonesaw.png` | 394×200 | `File:Climbing Gear Bonesaw (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/63/Climbing_Gear_Bonesaw_%28S4E3%29.png/revision/latest?cb=20260307061151 |
| Screaming Bot | Bot | `skins/damaged-bot.png` | 276×200 | `File:Season 4 Bot Damaged (Transparent PNG).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d6/Season_4_Bot_Damaged_%28Transparent_PNG%29.png/revision/latest?cb=20260122022718 |
| Compact Cammy | Cammy | `skins/camera-1.png` | 263×200 | `File:Camera 1.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/84/Camera_1.png/revision/latest?cb=20210705173708 |
| Pistol Teddy Bear | Teddy Bear | `skins/tired-teddy-bear.png` | 169×200 | `File:Teddy Bear Tired.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a6/Teddy_Bear_Tired.png/revision/latest?cb=20260216215543 |
| Builder Balloon | Balloon | `skins/hard-hat-balloon.png` | 133×200 | `File:Hard Hat Balloon (S3E17).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/29/Hard_Hat_Balloon_%28S3E17%29.png/revision/latest?cb=20260315063441 |
| Snorkel Bomb | Bomb | `skins/snorkel-bomb.png` | 154×200 | `File:Bomb Snorkel.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/46/Bomb_Snorkel.png/revision/latest?cb=20260424030546 |
| Scratched Knife | Knife | `skins/damaged-knife.png` | 94×200 | `File:Knife damaged.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/90/Knife_damaged.png/revision/latest?cb=20241015012537 |
| Yellow-Tipped Paintbrush | Paintbrush | `skins/painted-paintbrush.png` | 97×200 | `File:Painted Paintbrush.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1d/Painted_Paintbrush.png/revision/latest?cb=20250802193652 |
| Roasted Marshmallow | Marshmallow | `skins/burnt-marshmallow.png` | 140×200 | `File:Marshmallow Burnt 2.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b3/Marshmallow_Burnt_2.png/revision/latest?cb=20260307185716 |
| Slimy Apple | Apple | `skins/snotty-apple.png` | 171×200 | `File:Apple Snot.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/af/Apple_Snot.png/revision/latest?cb=20260426194855 |
| Chocolate Baseball | Baseball | `skins/chocolate-baseball.png` | 158×200 | `File:BaseballChocolate.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/7/76/BaseballChocolate.png/revision/latest?cb=20230506070528 |
| Boxing Pickle | Pickle | `skins/boxing-pickle.png` | 100×200 | `File:Pickle Eyepatch Boxing.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9c/Pickle_Eyepatch_Boxing.png/revision/latest?cb=20260217013034 |
| Face Mask Salt | Salt | `skins/face-mask-salt.png` | 106×200 | `File:Salt Face Gel.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/83/Salt_Face_Gel.png/revision/latest?cb=20260424024034 |
| Buttery Dough | Dough | `skins/solid-dough.png` | 183×200 | `File:DoughForm.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4f/DoughForm.png/revision/latest?cb=20140212190207 |
| Mucky Tissues | Tissues | `skins/snotty-tissues.png` | 175×200 | `File:Tissues Snot.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/6b/Tissues_Snot.png/revision/latest?cb=20260424025752 |
| Amber Blueberry | Blueberry | `skins/golden-blueberry.png` | 166×200 | `File:Unbotheredgoldenblueberry.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/bb/Unbotheredgoldenblueberry.png/revision/latest?cb=20231001152648 |
| Detective Clover | Clover | `skins/detective-clover.png` | 145×200 | `File:Clover's Detective Disguise (S4E4).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/6e/Clover%27s_Detective_Disguise_%28S4E4%29.png/revision/latest?cb=20260315063442 |
| Gilded Silver Spoon | Silver Spoon | `skins/glowing-gold-spoon.png` | 67×200 | `File:Semi-Powerful Silver Spoon (S3E18).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/3/34/Semi-Powerful_Silver_Spoon_%28S3E18%29.png/revision/latest?cb=20260315072657 |
| Whistle Trophy | Trophy | `skins/whistle-trophy.png` | 207×200 | `File:Trophy wearing a Whistle Necklace (S4E4).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/ec/Trophy_wearing_a_Whistle_Necklace_%28S4E4%29.png/revision/latest?cb=20260322064653 |
| Muscular Goo | Goo | `skins/muscular-goo.png` | 252×200 | `File:Goo's Muscular Arm (S4E4).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b3/Goo%27s_Muscular_Arm_%28S4E4%29.png/revision/latest?cb=20260427061025 |
| Tangled Spikey | Spikey | `skins/tangled-spikey.png` | 222×200 | `File:Spikey Tangled in Ropes (S4E4).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d7/Spikey_Tangled_in_Ropes_%28S4E4%29.png/revision/latest?cb=20260315063443 |
| Oily Soap | Soap | `skins/oily-soap.png` | 130×200 | `File:Soap Vinegar.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4c/Soap_Vinegar.png/revision/latest?cb=20260424163856 |
| Sky Blue Balloon | Balloon | `skins/blue-ray-balloon.png` | 162×200 | `File:Balloongugu.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/5c/Balloongugu.png/revision/latest?cb=20251129200337 |
| Soggy Taco | Taco (II) | `skins/soggy-taco.png` | 268×200 | `File:Taco Soggy.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f1/Taco_Soggy.png/revision/latest?cb=20260802002730 |
| Deerstalker Clover | Clover | `skins/deerstalker-clover.png` | 144×200 | `File:Detective's Hat Clover (S3E15).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/26/Detective%27s_Hat_Clover_%28S3E15%29.png/revision/latest?cb=20260315063443 |
| Ice Cream Spoon | Silver Spoon | `skins/ice-cream-spoon.png` | 78×200 | `File:SS Ice Cream.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9e/SS_Ice_Cream.png/revision/latest?cb=20260420042741 |
| Yellow Cap Silver Spoon | Silver Spoon | `skins/hard-hat-silver-spoon.png` | 74×200 | `File:Hard Hat Silver Spoon (S3E17).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c6/Hard_Hat_Silver_Spoon_%28S3E17%29.png/revision/latest?cb=20260315063442 |
| Ice Cream Paintbrush | Paintbrush | `skins/ice-cream-paintbrush.png` | 83×200 | `File:1645292052660.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b1/1645292052660.png/revision/latest?cb=20220219173519 |
| Guacamole Marshmallow | Marshmallow | `skins/guacamole-marshmallow.png` | 238×200 | `File:Guacamolemellow.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/03/Guacamolemellow.png/revision/latest?cb=20251005170934 |
| Oxygen Mask Apple | Apple | `skins/oxygen-mask-apple.png` | 215×200 | `File:AppleOxygenMask.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/69/AppleOxygenMask.png/revision/latest?cb=20260411214025 |
| Scorched Baseball | Baseball | `skins/burnt-baseball.png` | 162×200 | `File:Burnt Baseball.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f1/Burnt_Baseball.png/revision/latest?cb=20250707013425 |
| Light Blue Blueberry | Blueberry | `skins/blue-paint-blueberry.png` | 178×200 | `File:CE3C605E-2943-4813-80B0-23C9A95748BB.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/b/bc/CE3C605E-2943-4813-80B0-23C9A95748BB.png/revision/latest?cb=20231004073226 |
| Plum Bomb | Bomb | `skins/purple-bomb.png` | 186×200 | `File:Purple bomb.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/50/Purple_bomb.png/revision/latest?cb=20250404170647 |
| Smartphone Bot | Bot | `skins/mephone-costume-bot.png` | 228×200 | `File:Greetings and Salutations!.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4a/Greetings_and_Salutations%21.png/revision/latest?cb=20250720000233 |
| Spirit Bow | Bow | `skins/ghost-bow.png` | 209×200 | `File:BowGhost2017Pose.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fd/BowGhost2017Pose.png/revision/latest?cb=20260614151046 |
| Neon Strap Box | Box | `skins/safety-vest-box.png` | 178×200 | `File:BoxSafetySquad.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/69/BoxSafetySquad.png/revision/latest?cb=20260414082000 |
| Flash Cammy | Cammy | `skins/flash-cammy.png` | 234×200 | `File:Cammy Flash.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fa/Cammy_Flash.png/revision/latest?cb=20260419233749 |
| Magenta Flame Candle | Candle | `skins/inner-flame-candle.png` | 105×200 | `File:Inner Flame Candle (S4E8).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/cf/Inner_Flame_Candle_%28S4E8%29.png/revision/latest?cb=20261017131752 |
| Gooey Cherries | Cherries | `skins/snotty-cherries.png` | 184×200 | `File:Cherries in Nasal Mucus (S2E7).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/8/8e/Cherries_in_Nasal_Mucus_%28S2E7%29.png/revision/latest?cb=20260306112718 |
| Bowtie Fan | Fan | `skins/bowtie-fan.png` | 188×200 | `File:THE FANBOW IS BACK!!!.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/2c/THE_FANBOW_IS_BACK%21%21%21.png/revision/latest?cb=20260806003205 |
| Headband Jack | Jack | `skins/headband-jack.png` | 153×200 | `File:Jack Wearing a Headband (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e4/Jack_Wearing_a_Headband_%28S4E3%29.png/revision/latest?cb=20260307055741 |
| Phantom Knife | Knife | `skins/ghost-knife.png` | 90×200 | `File:Knife IIS4 Ghost.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/57/Knife_IIS4_Ghost.png/revision/latest?cb=20260530021840 |
| Hi-Vis Lifering | Lifering | `skins/safety-vest-lifering.png` | 222×200 | `File:LiferingII4StickerSheet.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/56/LiferingII4StickerSheet.png/revision/latest?cb=20250715164441 |
| Pirate Lightbulb | Lightbulb | `skins/pirate-lightbulb.png` | 143×200 | `File:Lightbulb Pirate.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a2/Lightbulb_Pirate.png/revision/latest?cb=20240605220958 |
| Cross-Strap MeTag | MeTag | `skins/safety-vest-metag.png` | 240×200 | `File:Metags4.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1b/Metags4.png/revision/latest?cb=20260803172416 |
| Laughing Microphone | Microphone | `skins/season-4-microphone.png` | 76×200 | `File:UnfliteredMicrophoneS4.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fa/UnfliteredMicrophoneS4.png/revision/latest?cb=20250811055007 |
| Construction Nickel | Nickel (II) | `skins/hard-hat-nickel.png` | 141×200 | `File:Hard Hat Nickel (S3E17).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/e/ee/Hard_Hat_Nickel_%28S3E17%29.png/revision/latest?cb=20260315063441 |
| Party Hat Paper | Paper | `skins/celebration-paper.png` | 174×200 | `File:PaperII4StickerSheet.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7a/PaperII4StickerSheet.png/revision/latest?cb=20250715164441 |
| Lemon Cap Pickle | Pickle | `skins/lemon-cap-pickle.png` | 87×200 | `File:Lemon Cap Eyepatch Pickle (S1E15R).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/9/91/Lemon_Cap_Eyepatch_Pickle_%28S1E15R%29.png/revision/latest?cb=20261026005019 |
| Goggles Poppy | Poppy | `skins/goggles-poppy.png` | 182×200 | `File:Popp6Goggles.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/5/51/Popp6Goggles.png/revision/latest?cb=20260405112624 |
| Plump Salt | Salt | `skins/season-1-salt.png` | 118×200 | `File:Saltidlenew.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/1/1d/Saltidlenew.png/revision/latest?cb=20120908015401 |
| Radiant Starfruit | Starfruit | `skins/possessed-starfruit.png` | 163×200 | `File:Starfruit Possessed by Bow.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/a/a9/Starfruit_Possessed_by_Bow.png/revision/latest?cb=20260503191746 |
| Gold Blindfold Tapey | Tapey | `skins/blindfolded-tapey.png` | 315×200 | `File:Blindfolded Tapey (S4E3).png` | https://static.wikia.nocookie.net/inanimateinsanity/images/c/cf/Blindfolded_Tapey_%28S4E3%29.png/revision/latest?cb=20260313111117 |
| Smiling Tea Kettle | Tea Kettle | `skins/season-3-tea-kettle.png` | 229×200 | `File:Tea Kettle S3 21.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/6/61/Tea_Kettle_S3_21.png/revision/latest?cb=20250807183936 |
| Painted Teddy Bear | Teddy Bear | `skins/painted-teddy-bear.png` | 135×200 | `File:Teddy Bear Paint.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/0/00/Teddy_Bear_Paint.png/revision/latest?cb=20260216203828 |
| Mint Test Tube | Test Tube | `skins/season-3-test-tube.png` | 99×200 | `File:Test Tube S3 21.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/2/21/Test_Tube_S3_21.png/revision/latest?cb=20220705203908 |
| Startled Tissues | Tissues | `skins/season-2-tissues.png` | 196×200 | `File:Tissues2017Pose.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/f/f6/Tissues2017Pose.png/revision/latest?cb=20170513025241 |
| Knife Costume Yin-Yang | Yin-Yang | `skins/knife-costume-yin-yang.png` | 136×200 | `File:YinYangKnifeCostume.png` | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7d/YinYangKnifeCostume.png/revision/latest?cb=20250714183255 |

### Steve Cobs's prize skins

Two looks for each of his three prize fighters (A, B and C, as in the Inanimate Insanity DLC section above), hidden with them until Steve Cobs is
beaten; the owner chose these six (2026-10-25) and approved their download. Same footing as the Inanimate Insanity skins above. Their names stay
out of this file ("Yes, hide them"), so each is described, linked by the wiki's page id of the gallery page it is on where it is on one, and
dated by its upload. Unlike the rest, these were downloaded at full size and cut down here, not by `scripts/fetch-sprites.mjs`: trimmed to the
character, area-averaged to 200 px tall and the invisible halo erased, the same result; each was looked at before it was kept.

| Skin | Fighter | File | Size | Wiki file | Source |
|---|---|---|---|---|---|
| Prize fighter A, skin 1 | Prize fighter A | `skins/prize-a-skin1.png` | 162×200 | the wiki's render of his Season 1 look, remastered (his gallery page, Poses/Artwork); the upload of 2026-04-28 06:35 UTC | https://inanimateinsanity.fandom.com/?curid=66160 |
| Prize fighter A, skin 2 | Prize fighter A | `skins/prize-a-skin2.png` | 152×200 | the wiki's render of his Invitational design (2021), giving a thumbs up (his gallery page, Poses/Artwork); the upload of 2021-09-14 21:50 UTC | https://inanimateinsanity.fandom.com/?curid=66160 |
| Prize fighter B, skin 1 | Prize fighter B | `skins/prize-b-skin1.png` | 193×200 | the wiki's render of her in the "Winner!" sash of Inanimate Insanity II episode 14, its lettering painted out here in the sash's own colours (the word read backwards whenever she faced left); the upload of 2026-03-22 01:57 UTC | inanimateinsanity.fandom.com (its File: title names her) |
| Prize fighter B, skin 2 | Prize fighter B | `skins/prize-b-skin2.png` | 196×200 | the wiki's render of her 2021 design (her gallery page, Poses); the upload of 2024-05-21 20:07 UTC | https://inanimateinsanity.fandom.com/?curid=42988 |
| Prize fighter C, skin 1 | Prize fighter C | `skins/prize-c-skin1.png` | 146×200 | the wiki's render of her golden, holding the Immunity Cookie (Invitational episodes 10 and 14); the upload of 2024-06-22 10:36 UTC | inanimateinsanity.fandom.com (its File: title names her) |
| Prize fighter C, skin 2 | Prize fighter C | `skins/prize-c-skin2.png` | 115×200 | the wiki's render of her in a construction hard hat (Invitational episode 17); the upload of 2026-03-15 06:34 UTC | inanimateinsanity.fandom.com (its File: title names her) |

### Notes on individual skins

- **`skins/tattered-jack.png`** -- the card's own "J" and spade index shows in two corners, exactly as on the fighter's
  `jack.png`; it is the character's design, not lettering added by the skin.
- **`skins/detective-yin-yang.png`** -- the script measured facing -0.076 (flip), but that is the black half pulling the ink
  centroid left. Read by eye it is front-on, so it is not flipped.
- **`skins/knight-match.png`** -- the wiki's helmet pose: the knight's helmet is lifted overhead in both hands, not yet worn.
- **`skins/broken-fries.png`** -- the wiki's empty, damaged Fries (torn corner, no fries). The other damaged-Fries files on the
  wiki (`Ripped Fries.png`, `RottenRippedFriesAsset.png`) are faceless and were ruled out before fetching.
- **`skins/robot-pin.png`** -- the wiki's Mech Pin design (tank treads and a battery), fetched as `WirelessPin is Good.png`.
- **`skins/snazzy-nickel.png`** -- his eyes are behind sunglasses; the face is the glasses and the flat mouth.
- **The blindfolded skins** (`skins/blindfolded-*.png`) -- how each of these Inanimate Insanity fighters looks in the challenge Heavy Metal Pop Stars
  lose: the blindfolded relay of Inanimate Insanity IV episode 3, "Run the Risk!" (the owner: "the challenge where hmps loses" -- "the hmps thing is
  for e3" -- "in s4"). Each is the wiki's own render of that episode, with the blindfold of its team's colour; no one else is in the picture.
- **Where each look comes from.** The first 25 are the owner's own list (Spiky Wig Poppy and the rest). The Inanimate Insanity fighters who
  were in the challenge Heavy Metal Pop Stars lose in Inanimate Insanity IV episode 3, "Run the Risk!" (the blindfolded relay), wear the
  wiki's render of that episode. The cast of "Fan the Flames" (episode 4: the rock show, the Rockstar skins) have their episode-4 looks too
  (a whistle, a muscular arm, ropes, olive oil, the Blue Ray, a fedora). A fighter who has no render from either episode, or was not in them
  (Cammy and Teddy Bear look as they always do in episode 3; Balloon, Bomb, Knife, Paintbrush, Marshmallow, Apple, Baseball, Pickle, Salt,
  Dough, Tissues, Blueberry, Clover and Silver Spoon are not in it), takes a look the character really has from another episode, taken from
  its Designs gallery on the wiki. Every Battle for Dream Island fighter's looks are from its own gallery pages on the BFDI wiki (the episode
  is in each caption there). The "Climbing Gear" renders of episode 3 (Cherries, Magnet, MeTag, Bonesaw) are the blindfold plus the harness
  of the rock-climbing leg. No render with lettering, no render with a second character in it, and none whose face is hidden was kept.
- **Tree's two** (`skins/tree-the-green.png`, `skins/snowy-tree.png`; the owner said yes to both on 2026-10-25, when Tree was the only fighter
  with no skin). Green Tree (the wiki's "Tree the Green", what Four calls him) is his TPOT render, the very drawing his purple `tree.png` is, in green; Winter Tree (the wiki's "Snowy Tree") is his
  TPOT 14 look, as Snow-Capped Ruby and Jetpack Fanny are theirs. These two were not fetched by the script: the wiki files were saved by hand and put
  through its steps locally (cut to the drawing, scaled to 200 px tall, the invisible halo erased, the same checks). Both face the way `tree.png`
  does, so both are flipped as it is.
- **Left out on purpose.** Renders under 200 px tall at the source (the blue Ruler of BFDIA 8). Renders
  that are a photograph or a frame, not a cut-out; renders whose face is covered (a cake in the face, a paint splat, an ice block); renders
  that carry a sign; fan-made colour variants.
- **The second skins** (`skins/backpack-firey.png` to `skins/knife-costume-yin-yang.png`, the last rows of the two tables above; the owner
  approved the art list on 2026-10-27, "Yes, all 56"): a second regular skin for each fighter who had only one, each a look the character really has in
  the show. Like Tree's two and the prize skins, these were downloaded at full size and cut down here, not by `scripts/fetch-sprites.mjs`: trimmed to the
  drawing, area-averaged to 200 px tall (never enlarged: `power-arm-fanny.png` keeps its source's 196 px), the invisible halo erased, the same checks;
  each was looked at before it was kept. `ghost-bow.png` and `ghost-knife.png` are see-through in their source (about 60% opaque) and were made about
  90% opaque so the fighter can be seen in a match; their face lines are too pale for the script's face check, so the face was checked by eye.
  `flash-cammy.png` is the game's own cleaned copy of the same file, `cammy-flash.png` (the night-sky rim peeled back and white-balanced: see Cammy's
  pop-up flash above). Two of the 56 were not kept, because no face shows: Liar Ball Loser (`File:Liarball-0.PNG`, Loser hidden in the ball) and Ice
  Pack Cheesy (`File:Cheesy Icepack.png`). Money, Bonesaw, Magnet and Dough have no clean second picture, so they got none.

Six (the Algebralien Rush, M8): `six.png` (the TPOT 20 promo art, her phase-1 look), `six-mad.png` (File:Malicious Six.png, her phase-2 look) and `six-powerless.png` (File:Six Powerless.png, her ending: the pale look the wiki gives her once her power is gone). The owner said "Yes, all 20" to the Rush's renders by file name (2026-11-02); the three were looked at by eye after the 200 px cut (2026-11-10). They are the Rush's vetted copies (`reports/algebralien-rush/art-vetted/`, fetched with format=original, all four corners transparent), trimmed to the drawn pixels and area-averaged down to 200 px tall, then run through the same facing, halo and face checks as `scripts/fetch-sprites.mjs` (`analyse`, `verdict`, `clean`): no flip. The source column of their rows is the wiki's File: page (the CDN path of each was not recorded when they were staged), and their rows are in `scripts/sprite-manifest.json` with the same fields as the others. Unaffiliated fan work, as the rest of this folder.

Nine (the Algebralien Rush, M6-M7): eleven renders, the owner's "Yes, all 20" by file name (2026-11-02), each looked at by eye after the cut (2026-11-10, one contact sheet): `nine.png` (File:NineCoolPose.png, the default), `nine-chill.png` (Nine chill, the cruise), `nine-skate.png` (Nine Skate, the board run), `nine-tubular.png` (NineTubular, BOOYAH! and GRIND!), `nine-booyah.png` (Booyah!, the entrance), `nine-annoyed.png` (Nine Annoyed, act 3), `nine-scared.png` (NineScared, wipeout, stuck landing and the ending), `nine-cry.png` (NoStylehaha, the act-2 cry), and three props: `nine-board.png` (Nine's Skateboard, trimmed), `nine-crew.png` (Skateboarding Alien, the crew's board) and `nine-glasses.png` (Nine's sunglasses; 40 px tall on purpose: a prop, not a render). Cut the way Six's were (trimmed to the drawn pixels, area-averaged, the same analyse/verdict/clean checks as `scripts/fetch-sprites.mjs`, no flip); the props are 60 px and 40 px tall, not 200. The source column is the wiki's File: page. Unaffiliated fan work, as the rest of this folder.
X (the Algebralien Rush, M11-M12): `x.png` (File:X talk0001.png, his phase-1 look), `x-oh.png` (File:XPoseBFB13.png, the "oh!" look: the phase beat, the dive, the dizzy found state, his ending) and `x-burn.png` (File:Burning X.png, phase 2). The owner said "Yes, all 20" to the Rush's renders by file name (2026-11-02); the three were looked at by eye after the 200 px cut (2026-11-10). Same process as the Six rows above: the vetted copies (`reports/algebralien-rush/art-vetted/`), trimmed to the drawn pixels, area-averaged down to 200 px tall, run through `scripts/fetch-sprites.mjs`'s `analyse`, `verdict` and `clean`: no flip. Unaffiliated fan work, as the rest of this folder.

Three (the Algebralien Rush, M14): `three.png` (File:Angy corrupted three.png, her phase-1 look), `three-crack.png` (File:Cracked three.png, the shatter beat) and `three-pow.png` (File:Three with 1+2+4's power.png, phase 2). The owner said "Yes, all 20" to the Rush's renders by file name (2026-11-02); the three were looked at by eye after the 200 px cut (2026-11-10). Same process as the X rows above: the vetted copies (`reports/algebralien-rush/art-vetted/`), trimmed to the drawn pixels, area-averaged down to 200 px tall, run through `scripts/fetch-sprites.mjs`'s `analyse`, `verdict` and `clean`: no flip. Unaffiliated fan work, as the rest of this folder.

The last boss (the Algebralien Rush, M15-M16): `lastboss-main.png` (its idle look), `lastboss-down.png` (the arms-down look: SLAM, ROOT THEM OUT, FLOOD, CAGE) and `lastboss-grin.png` (the last band's look): three renders from the BFDI wiki (File: pages on battlefordreamisland.fandom.com, jacknjellify's art like everything on this page; the exact file names are kept in `reports/lastboss-art-raw` and in `scripts/sprite-manifest.json`'s note and are not repeated here, because the boss is a secret), cut out (the second from a white backdrop by a border flood fill with the small figures dropped; the third with its grey ground bar cropped off) and scaled to 290 / 268 / 250 px tall (the second also had the stub of an arm, cut by the source frame, cleared). The files have neutral names so that this page does not name the boss.

Zero (the Algebralien Rush, M9-M10): `zero.png` (File:Tpot zero.png, his phase-1 look), `zero-red.png` (File:RedAngryZero.png, the red phase 2) and `zero-giant.png` (File:Giant zero.png, the phase-3 Giant). The owner approved the three files by name (2026-11-10, "WHY DOES ZERO NOT HAVE HIS SPRITE"); they were downloaded by the lead from the Battle for Dream Island wiki (static.wikia.nocookie.net) as WebP files named .png, decoded here with Windows' own image decoder, and cut like Six's and X's: trimmed to the drawing, area-averaged (colour weighted by alpha) to 200 px tall (the Giant to 440 px tall, to match his r 116 body), the invisible halo erased, small specks dropped, the same facing/ink/coverage checks; each was looked at by eye on magenta and on dark grey. The red one also had the torn grey wall behind him cut out (the source draws him bursting through it): grey, low-saturation mid-tones were erased, the black outline and the red, blue and gold were kept. All three had a transparent background already; no white background or halo was left (0 near-white edge pixels).
### Beach Ball (BFDI wiki; BFDIE, event kit 10)

Their picture is the one already in the game and already credited above: `beach-ball.png` (210x200), File:Elswerebeachball.png (BFDIE render). Nothing new was downloaded for the kit: the squash, stretch, pump, pop, pool noodle, sand, the ball of air and the giant of the Final Smash are drawn from that picture and in code (`FIGHTER_ANIM["Beach Ball"]`, `beachDrawBall`).

### Bottle (BFDI wiki; BFDIE, event fighter)

| File | Shown | Made from | Source |
|---|---|---|---|
| `bottle.png` (138x200) | her match picture, the select screen, the HUD and the result screen | the BFDI wiki's render of Bottle (TPOT, 600x871, transparent), trimmed and scaled to 200 tall; `scripts/make-event-bottle-art.py` | Battle for Dream Island wiki (battlefordreamisland.fandom.com), jacknjellify's character artwork; downloaded 2026-11-17 with the owner's approval (the exact file URL was not recorded: to be filled in) |

Every pose of her kit (the flip, lying on her side, the shatter and its shards, the pats, the point, the wave, the hug, the shove, the salute and the crash-test fling, the floor spin, the jump for joy, the dizzy bubble, the flashlight and the dark of her Final Smash) and the house of her contest are drawn in code (`FIGHTER_ANIM.Bottle`, `bottleDrawBubble`, `hsDrawHouse`). Her event skin is a look from the wiki (Event fighters' skins, below).

### Sticker (BFDI wiki; BFDIE, event fighter)

Their BFDIE idle render (a large transparent PNG of the upside-down square sunset sticker with its stick arms and legs; the one picture the owner approved for them, supplied by the lead; its wiki file name was not recorded), made into `sticker.png` (218x200) by `scripts/make-event-sticker-art.py` (trimmed, scaled to 200 px tall). Same provenance as the other renders: jacknjellify's character artwork via the BFDI wiki, used under fan-work norms. Every pose (the sway, the lifted corner, the stash, the held-out hand, the slip, the lid), the trampoline, the junk, the drone and the giant sticker of the Final Smash are that picture bent or drawn in code (`FIGHTER_ANIM.Sticker`).

### Event fighters' skins (wiki looks)

One skin for each event fighter, given by unlocking the fighter, not sold. Until 2026-11-19 these were hue and lightness recolours of the fighters' own renders; the owner asked for real looks from the show, so each is now a second picture of that character from its gallery on the BFDI wiki (an older design, an episode look or a costume). Each was downloaded once from `static.wikia.nocookie.net` (the original file, or the wiki's own copy scaled to 640 px tall where the original is bigger) and cut down here the way the second skins were: trimmed to the drawing, area-averaged to 200 px tall, the invisible halo erased (Bracelet Black Hole also got a transparent margin above and below, so his ball is drawn the size of his render's); each was looked at before it was kept. Thumbnails in `thumbs/` (trimmed, 56 px at most on a side). The ids and the old file paths were kept by renaming (`git mv`), so saved wardrobes and the online codes are untouched. Same provenance as the other renders: jacknjellify's character artwork via battlefordreamisland.fandom.com, used under fan-work norms in a disclaimed, non-commercial fan game. Rows also in `scripts/sprite-manifest-skins.json`.

| Skin | Fighter | File | Size | The look | Wiki file | Source |
|---|---|---|---|---|---|---|
| Bubble Eraser | Eraser | `skins/bubble-eraser.png` | 200x200 | Eraser inside a bubble (TPOT, the wiki gallery's TPOT poses) | `File:Eraser In A Bubble.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Eraser_In_A_Bubble.png/revision/latest?cb=20230520184054 |
| Puppet Spongy | Spongy | `skins/puppet-spongy.png` | 252x200 | Spongy as a puppet (BFDI 16) | `File:Bluspong.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/Bluspong.png/revision/latest?cb=20180408135255 |
| Sandy 8-Ball | 8-Ball | `skins/sandy-8-ball.png` | 197x200 | 8-Ball covered in sand (TPOT 15) | `File:8 ball sand.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/78/8_ball_sand.png/revision/latest?cb=20250102204114 |
| Bracelet Black Hole | Black Hole | `skins/bracelet-black-hole.png` | 252x200 | Black Hole with a bracelet (TPOT 4) | `File:Black Saturn.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fd/Black_Saturn.png/revision/latest?cb=20230419084410 |
| Wooden Clock | Clock | `skins/wooden-clock.png` | 176x200 | Clock's season 1 design, a wooden wall clock (BFDI) | `File:Clock S1 Pose 1 HD.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/Clock_S1_Pose_1_HD.png/revision/latest?cb=20250501203051 |
| News Anchor Cloudy | Cloudy | `skins/news-anchor-cloudy.png` | 264x200 | Cloudy as a news reporter with a collar and tie (the gallery's Other poses) | `File:CloudNews.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/CloudNews.png/revision/latest?cb=20201031072120 |
| Season 1 Pie | Pie | `skins/season-1-pie.png` | 325x200 | Pie's season 1 design (BFDI) | `File:Piebfdi.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/2/29/Piebfdi.png/revision/latest?cb=20231014222003 |
| Season 1 Stapy | Stapy | `skins/season-1-stapy.png` | 358x200 | Stapy's season 1 design, a grey stapler, when he was called Stapler (BFDI 16) | `File:Stapler BFDI16.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/0/00/Stapler_BFDI16.png/revision/latest?cb=20200617214324 |
| Torn Foldy | Foldy | `skins/torn-foldy.png` | 290x200 | Foldy ripped in two (BFB) | `File:FoldyrippedNew.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/4/46/FoldyrippedNew.png/revision/latest?cb=20180316172003 |
| Evil Beach Ball | Beach Ball | `skins/evil-beach-ball.png` | 191x200 | Beach Ball with the evil disease (BFDIE 3) | `File:Evil Beach Ball.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/6/65/Evil_Beach_Ball.png/revision/latest?cb=20260115224041 |
| Lava Bottle | Bottle | `skins/lava-bottle.png` | 139x200 | Bottle filled with lava (BFB 16) | `File:Hurray for lava bottle!!.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Hurray_for_lava_bottle%21%21.png/revision/latest?cb=20200409224256 |
| Season 1 Sticker | Sticker | `skins/season-1-sticker.png` | 235x200 | Sticker's season 1 design, a yellow sticker with its name on it (BFDI) | `File:Stickertrans.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/9/97/Stickertrans.png/revision/latest?cb=20210227215717 |
| Ruler Costume Needy | Needy | `skins/ruler-costume-needy.png` | 397x200 | Needy in her Ruler costume (BFDIE 3) | `File:Ruler Costume needy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/a/aa/Ruler_Costume_needy.png/revision/latest?cb=20260116015150 |
| Season 1 Hot Dog | Hot Dog | `skins/season-1-hot-dog.png` | 362x200 | Hot Dog's season 1 design (BFDI 17) | `File:Hot Dog 16.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/Hot_Dog_16.png/revision/latest?cb=20210228172113 |
| Announcer Costume Jammy | Jammy | `skins/announcer-costume-jammy.png` | 209x200 | Jammy in her Announcer costume (BFDIE 3) | `File:Announcer Costume jammy.png` | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Announcer_Costume_jammy.png/revision/latest?cb=20260116014521 |

### Hot Dog (BFDI wiki; BFDIE, an event fighter)

His picture is his BFDIE infobox image, File:Bfdi Season 6 Hot Dog.png (2245x1158, transparent), downloaded for this build. `hot-dog.png` is made from it by `scripts/make-event-hotdog-art.py`: the whole picture, his two little stick legs included (he has no arms and he has legs; an earlier build cut the legs off by mistake, and on 2026-11-17 they were put back from the same file, already downloaded: nothing new was downloaded), trimmed and scaled to 388x200 (the size the other renders are drawn at). The game walks his legs (`LIMB_RIG["Hot Dog"]`, traced by the same script). Every pose, the scowl, the steam, the mustard, the onions, the poles and the chamber of his Final Smash are drawn in code (`FIGHTER_ANIM["Hot Dog"]`). His event skin is a look from the wiki (Event fighters' skins).

### Needy (BFDI wiki; BFDIE, event fighter)

Her picture is `needy.png` (462x220), made by `scripts/make-event-needy-art.py` from one owner-approved download: `File:NeedyPoseIntro.png` (her BFDIE intro pose, 2438x1166, 527 KB; https://battlefordreamisland.fandom.com/wiki/File:NeedyPoseIntro.png, listed in `reports-archive/event-art-list.md`). The picture has two thin stick legs under the barrel, and they are in `needy.png`: she has no arms and she has legs (an earlier build left the legs out by mistake; on 2026-11-17 they were put back from the same download, so nothing new was downloaded). The game walks her legs (`LIMB_RIG['Needy']`, traced by the same script). Every other pose of hers -- the lids, the pumps, the jet, the serum, the half and the Final Smash's leap -- is that picture moved, cut or drawn over in code (`FIGHTER_ANIM.Needy`). Her event skin is a look from the wiki (Event fighters' skins).

### Jammy (BFDI wiki; BFDIE, event fighter)

Her picture is her official BFDIE render from the BFDI wiki (Jammy's page; a glass jar of peach jam with an orange label, a red and pink gingham lid and thin black arms and legs), 1192x1072, downloaded and checked by the lead before the kit job; the job was handed the file, not its page address, so the address is not recorded here. `jammy.png` is it trimmed and scaled to 222x200 (the size of the other event renders) and `jammy-nolid.png` the same picture with the lid taken off and the open rim drawn in its own outline colour (her Lid Off look), both by `scripts/make-event-jammy-art.py`. Her event skin is a look from the wiki (Event fighters' skins). Every lid throw, jam slosh, jam wave, raised hand and the crack of her Final Smash is drawn in code (`FIGHTER_ANIM.Jammy`, `jamDraw*`).

### Real assists and the show's Toilet and MePad (2026-11-19)

The owner: "use actual assists. like, say, avocado or shampoo tube. or price tag or winner" and "use toilets actual sprite! and mepads acutal sprite".
Twenty non-fighter show characters for 8-Ball's contest and the regular Assist item, and the show's pictures for Toilet and MePad (drawn in code
until then). Each was downloaded from `static.wikia.nocookie.net/battlefordreamisland` (the BFDI wiki; the owner allows that wiki only), checked
(image bytes, size), trimmed to the drawing, scaled to 200 px tall, the invisible halo erased and reduced to a 256-colour palette by
`scripts/make-real-assists-art.py`, and each was looked at before it was kept. Same provenance as the table at the top: jacknjellify's character
artwork via the BFDI wiki, used under fan-work norms in a disclaimed, non-commercial fan game. Drawn by `drawAssistRender` from `ASSIST_SPRITE_SRC`.

| Assist | File | Source |
|---|---|---|
| Toilet | `toilet.png` | https://battlefordreamisland.fandom.com/wiki/File:Toilet_2021.png (Inanimate Insanity, as on the BFDI wiki; 486x603 at the source, 161x200 here) |
| MePad | `mepad.png` | https://battlefordreamisland.fandom.com/wiki/File:MePad_21.png (Inanimate Insanity, as on the BFDI wiki; 556x895 at the source, 119x200 here) |
| Salt Lamp | `salt-lamp.png` | https://battlefordreamisland.fandom.com/wiki/File:SaltlampTPOT14.png (TPOT recommended character; 1043x1766 at the source, 118x200 here) |
| Fire-ette | `fire-ette.png` | https://battlefordreamisland.fandom.com/wiki/File:BFDI_Mini_Firette.png (BFDI Mini; 1272x1476 at the source, 172x200 here) |
| Ice Creamy | `ice-creamy.png` | https://battlefordreamisland.fandom.com/wiki/File:Ice_Creamy_Bfdi_Mini_Resort_Cropped.png (recommended character (BFDI Mini Resort); 422x476 at the source, 178x200 here) |
| Milkshake | `milkshake.png` | https://battlefordreamisland.fandom.com/wiki/File:Milkshake_intro.png (BFDI Mini; 260x416 at the source, 125x200 here) |
| Anchor | `anchor.png` | https://battlefordreamisland.fandom.com/wiki/File:AnchorTPOT14.png (TPOT recommended character; 1173x1521 at the source, 154x200 here) |
| Winner | `winner.png` | https://battlefordreamisland.fandom.com/wiki/File:Tpot_renders0023.png (BFB/TPOT contestant; 574x949 at the source, 121x200 here) |
| Price Tag | `price-tag.png` | https://battlefordreamisland.fandom.com/wiki/File:Tpot_renders0016.png (TPOT contestant; 657x479 at the source, 274x200 here) |
| Credit Card | `credit-card.png` | https://battlefordreamisland.fandom.com/wiki/File:Tpot_18_credit_card.png (BFDI Mini; TPOT 18 cameo; 1218x720 at the source, 338x200 here) |
| Lightning Cherry | `lightning-cherry.png` | https://battlefordreamisland.fandom.com/wiki/File:Vlcsnap-2023-06-08-13h17m02s817.png (recommended character; 748x776 at the source, 194x200 here) |
| Robot Flower | `robot-flower.png` | https://battlefordreamisland.fandom.com/wiki/File:Tpot_renders0030.png (BFB/TPOT contestant; 543x835 at the source, 130x200 here) |
| Propeller Hat | `propeller-hat.png` | https://battlefordreamisland.fandom.com/wiki/File:Propeller_hat_BFDIA17.png (BFDIA recommended character; 1000x935 at the source, 214x200 here) |
| Boombox | `boombox.png` | https://battlefordreamisland.fandom.com/wiki/File:Boombox_TPOT-Photoroom.png (TPOT recommended character; 1669x1911 at the source, 174x200 here) |
| Shampoo | `shampoo.png` | https://battlefordreamisland.fandom.com/wiki/File:ShampooTPOT14.png (TPOT recommended character; 838x2033 at the source, 82x200 here) |
| Kitchen Sink | `kitchen-sink.png` | https://battlefordreamisland.fandom.com/wiki/File:KitchensinkTPOT14.png (TPOT recommended character; 1573x1926 at the source, 163x200 here) |
| Water Bottle | `water-bottle.png` | https://battlefordreamisland.fandom.com/wiki/File:Vlcsnap-2023-06-08-13h19m20s266.png (recommended character; 407x673 at the source, 108x200 here) |
| Coconut Water | `coconut-water.png` | https://battlefordreamisland.fandom.com/wiki/File:Coconut_Water_intro_pose.png (BFDI Mini; 593x695 at the source, 181x200 here) |
| Avocado | `avocado.png` | https://battlefordreamisland.fandom.com/wiki/File:AvocadoTPOT14.png (TPOT recommended character; 794x1212 at the source, 131x200 here) |
| Leek | `leek.png` | https://battlefordreamisland.fandom.com/wiki/File:LeekTPOT14.png (TPOT recommended character; 800x1796 at the source, 89x200 here) |
| Eggy | `eggy.png` | https://battlefordreamisland.fandom.com/wiki/File:Tpot_renders0033.png (BFB/TPOT contestant; 500x612 at the source, 163x200 here) |
| Glue | `glue.png` | https://battlefordreamisland.fandom.com/wiki/File:Glue_tpot_pose_2.png (BFDI Mini; 545x913 at the source, 119x200 here) |

### Animation batch 1 (2026-11-27): show pictures for Firey, Pen, Marshmallow and Tea Kettle

Pictures from the shows themselves, for the moves they match (one picture a move, worn the whole move: `POSE_SETS` in index.html). Downloaded
from the wiki image host (static.wikia.nocookie.net, the originals), cut to their own outline and scaled so the character's body is the size
of the fighter's render (matched by body area); nothing was redrawn or recoloured. Firey and Pen: jacknjellify's designs, from
battlefordreamisland.fandom.com. Marshmallow and Tea Kettle: Inanimate Insanity (AnimationEpic), from inanimateinsanity.fandom.com. Fan-work
use, as everything above. Marshmallow's scream is a season 1 picture (145x171 at the source), so it is scaled up 1.4 and is softer than the rest.

| File | Used for | Source file | Source |
|---|---|---|---|
| `canon/firey/firey-jab.png` (189x209) | Firey: her/his attack (jab) | File:Firey Slap.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d5/Firey_Slap.png/revision/latest?cb=20200305221124 |
| `canon/firey/firey-ba.png` (161x199) | Firey: back air | File:Firey Fling.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/Firey_Fling.png/revision/latest?cb=20161114230031 |
| `canon/firey/firey-dt.png` (199x211) | Firey: down tilt | File:Firey kicked Icy to death.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/Firey_kicked_Icy_to_death.png/revision/latest?cb=20260401155939 |
| `canon/firey/firey-dsmash.png` (196x204) | Firey: down smash | File:Firey with his leg still out.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Firey_with_his_leg_still_out.png/revision/latest?cb=20260401155939 |
| `canon/firey/firey-up.png` (161x192) | Firey: up special | File:Firey Floating Transparent.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d4/Firey_Floating_Transparent.png/revision/latest?cb=20140707111638 |
| `canon/firey/firey-side.png` (197x205) | Firey: side special | File:Firey Run0001.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/27/Firey_Run0001.png/revision/latest?cb=20191210173331 |
| `canon/firey/firey-na.png` (194x195) | Firey: neutral air | File:Firey go wheeeeeeeeeeeee.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/89/Firey_go_wheeeeeeeeeeeee.png/revision/latest?cb=20260401155939 |
| `canon/firey/firey-win.png` (152x218) | Firey: the result screen | File:BFDIA Firey celebrating.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4f/BFDIA_Firey_celebrating.png/revision/latest?cb=20260401155940 |
| `canon/pen/pen-down.png` (85x198) | Pen: down special | File:Pen Pointing (BFDIA 15).png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e3/Pen_Pointing_%28BFDIA_15%29.png/revision/latest?cb=20241006001439 |
| `canon/pen/pen-ua.png` (137x222) | Pen: up air | File:Pen reach.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/23/Pen_reach.png/revision/latest?cb=20190806193741 |
| `canon/pen/pen-up.png` (66x214) | Pen: up special | File:Pen Jumping in BFB 5.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/Pen_Jumping_in_BFB_5.png/revision/latest?cb=20180117145820 |
| `canon/pen/pen-side.png` (123x190) | Pen: side special | File:PenYEEEET.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/64/PenYEEEET.png/revision/latest?cb=20200515103749 |
| `canon/pen/pen-hurt.png` (77x204) | Pen: hit | File:Pen scream.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Pen_scream.png/revision/latest?cb=20190316233623 |
| `canon/pen/pen-win.png` (46x201) | Pen: the result screen | File:Pen yay.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Pen_yay.png/revision/latest?cb=20180627202311 |
| `canon/marshmallow/marshmallow-fa.png` (200x193) | Marshmallow: forward air | File:Marshywithball.png | https://static.wikia.nocookie.net/inanimateinsanity/images/9/98/Marshywithball.png/revision/latest?cb=20230506070717 |
| `canon/marshmallow/marshmallow-side.png` (156x206) | Marshmallow: side special | File:Marshmallow dive.png | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b2/Marshmallow_dive.png/revision/latest?cb=20241116234802 |
| `canon/marshmallow/marshmallow-special.png` (180x204) | Marshmallow: neutral special | File:Marshmallow 6.png | https://static.wikia.nocookie.net/inanimateinsanity/images/2/20/Marshmallow_6.png/revision/latest?cb=20120303132917 |
| `canon/marshmallow/marshmallow-down.png` (158x193) | Marshmallow: down special | File:Marshmallow2024.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/67/Marshmallow2024.png/revision/latest?cb=20241208211443 |
| `canon/marshmallow/marshmallow-hurt.png` (166x193) | Marshmallow: hit | File:MarshmallowS4.png | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e0/MarshmallowS4.png/revision/latest?cb=20260804034944 |
| `canon/marshmallow/marshmallow-win.png` (146x198) | Marshmallow: the result screen | File:MarshmallowCastIdle.png | https://static.wikia.nocookie.net/inanimateinsanity/images/c/cf/MarshmallowCastIdle.png/revision/latest?cb=20121123180538 |
| `canon/tea-kettle/tea-kettle-special.png` (230x206) | Tea Kettle: neutral special | File:TeaKettle2024PoseAlt.png | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7d/TeaKettle2024PoseAlt.png/revision/latest?cb=20250628193516 |
| `canon/tea-kettle/tea-kettle-down.png` (232x202) | Tea Kettle: down special | File:Tea Kettle S3 21.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/61/Tea_Kettle_S3_21.png/revision/latest?cb=20250807183936 |
| `canon/tea-kettle/tea-kettle-nsmash.png` (238x200) | Tea Kettle: neutral smash | File:Screenshot 2023-11-16 12.42.44 PM-removebg-preview.png | https://static.wikia.nocookie.net/inanimateinsanity/images/4/47/Screenshot_2023-11-16_12.42.44_PM-removebg-preview.png/revision/latest?cb=20231116200846 |
| `canon/tea-kettle/tea-kettle-up.png` (234x201) | Tea Kettle: up special | File:Screenshot 2023-11-16 12.42.11 PM-removebg-preview.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/6a/Screenshot_2023-11-16_12.42.11_PM-removebg-preview.png/revision/latest?cb=20231116200846 |
| `canon/tea-kettle/tea-kettle-hurt.png` (235x209) | Tea Kettle: hit | File:TK2.png | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d3/TK2.png/revision/latest?cb=20241202155436 |
| `canon/tea-kettle/tea-kettle-win.png` (236x208) | Tea Kettle: the result screen | File:TeaKettle2024Pose.png | https://static.wikia.nocookie.net/inanimateinsanity/images/b/b2/TeaKettle2024Pose.png/revision/latest?cb=20250628202010 |

### Animation batch 2 (2026-11-27): show pictures for Bubble, Ruby, Pencil, Puffball and Ice Cube

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (matched by body area; Ruby's turning frames, Puffball's talk colours and Pencil's bend frames
share one scale each, so they read as one object); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/bubble/bubble-puff.png` (222x187) | Bubble: pose gallery (BFB poses) | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1f/Bubble_-_about_to_admit.png |
| `canon/bubble/bubble-yoy.png` (207x179) | Bubble: pose gallery (BFDIA-TPOT poses) | https://static.wikia.nocookie.net/battlefordreamisland/images/5/53/Bubble_Yoy.png |
| `canon/bubble/bubble-scream.png` (216x257) | Bubble: pose gallery (BFB poses) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/46/Bubble_-_NOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOO%21.png |
| `canon/bubble/bubble-cracked.png` (187x179) | Bubble: pose gallery (BFB poses), cracked before popping | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c5/8523E3C7-91FC-438A-B665-46A4E86A5776.png |
| `canon/bubble/bubble-pushed.png` (254x262) | Bubble: BFB 18, pushed by the FSB | https://static.wikia.nocookie.net/battlefordreamisland/images/9/95/Bubble_pushed_by_the_FSB_%28BFB_18%29.png |
| `canon/bubble/bubble-hop.png` (245x206) | Bubble: BFB 3 pose | https://static.wikia.nocookie.net/battlefordreamisland/images/2/27/Bubble_BFB3.png |
| `canon/bubble/bubble-jump.png` (174x222) | Bubble: pose gallery (BFB poses) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Jumpbouble.png |
| `canon/bubble/bubble-fight.png` (205x214) | Bubble: pose gallery (BFB poses) | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ed/Bubble_Fight.png |
| `canon/bubble/bubble-cheer.png` (243x239) | Bubble: BFB 21 | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Bubble_-_Yoylecake%21_%28BFB_21%29.png |
| `canon/bubble/bubble-wobble.png` (181x173) | Bubble: asset: brief popped moment, BFB 1 | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7e/Bubble_Body_copy.png |
| `canon/ruby/ruby-throw.png` (231x188) | Ruby: BFB pose, throwing a rock | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b2/Ruby_-_rock_throw.png |
| `canon/ruby/ruby-shake.png` (204x148) | Ruby: gallery pose (BFDIA), shaking | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b3/Ruby_Shake.png |
| `canon/ruby/ruby-t1.png` (204x118) | Ruby: asset: Ruby turning, frame 1 of 20 | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d7/Ruby_turning0008.png |
| `canon/ruby/ruby-t4.png` (200x126) | Ruby: asset: Ruby turning, frame 4 | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/Ruby_turning0011.png |
| `canon/ruby/ruby-t7.png` (189x129) | Ruby: asset: Ruby turning, frame 7 | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d9/Ruby_turning0017.png |
| `canon/ruby/ruby-t10.png` (197x195) | Ruby: asset: Ruby turning, frame 10 (side on) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Ruby_turning0020.png |
| `canon/ruby/ruby-t14.png` (199x128) | Ruby: asset: Ruby turning, frame 14 | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Ruby_turning0024.png |
| `canon/ruby/ruby-t18.png` (202x120) | Ruby: asset: Ruby turning, frame 18 | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5d/Ruby_turning0028.png |
| `canon/ruby/ruby-glow1.png` (174x129) | Ruby: asset: Ruby glowing 1 | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/Ruby_glow_asset0046.png |
| `canon/ruby/ruby-glow5.png` (174x129) | Ruby: asset: Ruby glowing 5 | https://static.wikia.nocookie.net/battlefordreamisland/images/5/51/Ruby_glow_asset0014.png |
| `canon/ruby/ruby-shining.png` (171x182) | Ruby: BFB pose, shining | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Rubt_shining.png |
| `canon/ruby/ruby-shout.png` (239x153) | Ruby: gallery pose (BFDIA), mouth open | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/Rubyopenmouth.png |
| `canon/ruby/ruby-zoom.png` (264x177) | Ruby: gallery pose (BFDIA), lying with speed lines | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0a/Rubywowowow.png |
| `canon/pencil/pencil-point.png` (61x170) | Pencil: BFDIA pose, pointing | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/Pencepointing.png |
| `canon/pencil/pencil-pointt.png` (92x177) | Pencil: TPOT pose, pointing | https://static.wikia.nocookie.net/battlefordreamisland/images/b/ba/Pencil_pointing.png |
| `canon/pencil/pencil-yay.png` (65x174) | Pencil: TPOT pose, arms up | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ea/Pencil_yay.png |
| `canon/pencil/pencil-run.png` (58x167) | Pencil: BFDIA pose, running | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Pencerun.png |
| `canon/pencil/pencil-runh.png` (79x172) | Pencil: TPOT 13 pose | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a9/Pencil_Running_HAPPY_HAPPY_HAPPY_%28TPOT_13%29.png |
| `canon/pencil/pencil-onvan.png` (69x173) | Pencil: TPOT pose, on a van | https://static.wikia.nocookie.net/battlefordreamisland/images/5/50/PencilonaVan.png |
| `canon/pencil/pencil-burning.png` (74x202) | Pencil: gallery pose, Pencil on fire | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fd/Pencil_burning0001.png |
| `canon/pencil/pencil-scribble.png` (100x173) | Pencil: TPOT intro pose | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3d/Pencil_intro.png |
| `canon/pencil/pencil-bend1.png` (72x145) | Pencil: asset: Pencil sucked (bend) 1 | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5f/Pencil_Sucked_1.png |
| `canon/pencil/pencil-bend3.png` (139x137) | Pencil: asset: Pencil sucked (bend) 3 | https://static.wikia.nocookie.net/battlefordreamisland/images/0/01/Pencil_Sucked_3.png |
| `canon/pencil/pencil-thrown.png` (170x68) | Pencil: BFDIA pose, thrown | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3c/Pencilthrown.png |
| `canon/puffball/puffball-att1.png` (193x195) | Puffball: BFB pose, straining (attempt 1) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Puffball_-_Attempt_1.png |
| `canon/puffball/puffball-att2.png` (193x195) | Puffball: BFB pose, straining (attempt 2) | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5d/Puffball_-_Attempt_2.png |
| `canon/puffball/puffball-happy.png` (198x200) | Puffball: BFB pose, open smile | https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/Puffy_a.png |
| `canon/puffball/puffball-shove.png` (193x195) | Puffball: BFB pose, shoving | https://static.wikia.nocookie.net/battlefordreamisland/images/3/39/Puffball_-_Shove_d.png |
| `canon/puffball/puffball-letgo.png` (194x196) | Puffball: BFB pose, shouting LET GO | https://static.wikia.nocookie.net/battlefordreamisland/images/5/54/Puffball_-_LET_GO%2C_LET_GO.png |
| `canon/puffball/puffball-chatter.png` (193x198) | Puffball: BFB pose | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5d/Puffball_-_Chatter.png |
| `canon/puffball/puffball-c1.png` (190x184) | Puffball: asset: Puffball talk colour cycle, frame 1 | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Puffball_Talk0001.png |
| `canon/puffball/puffball-c5.png` (212x184) | Puffball: asset: talk colour cycle, frame 5 | https://static.wikia.nocookie.net/battlefordreamisland/images/7/71/Puffball_Talk0005.png |
| `canon/puffball/puffball-c9.png` (236x201) | Puffball: asset: talk colour cycle, frame 9 | https://static.wikia.nocookie.net/battlefordreamisland/images/2/26/Puffball_Talk0010.png |
| `canon/puffball/puffball-c13.png` (182x195) | Puffball: asset: talk colour cycle, frame 13 | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Puffball_Talk0014.png |
| `canon/puffball/puffball-c17.png` (194x197) | Puffball: asset: talk colour cycle, frame 17 | https://static.wikia.nocookie.net/battlefordreamisland/images/4/46/Puffball_Talk0018.png |
| `canon/puffball/puffball-barf.png` (193x195) | Puffball: asset: body shape for barfing | https://static.wikia.nocookie.net/battlefordreamisland/images/4/41/Puffball_Body_copy_barf.png |
| `canon/ice-cube/ice-cube-mad.png` (186x219) | Ice Cube: BFB pose, mad | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bb/Icy_mad.png |
| `canon/ice-cube/ice-cube-huff.png` (233x203) | Ice Cube: BFB pose (breath puff) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Ice_Cube_went_oof.png |
| `canon/ice-cube/ice-cube-shout.png` (180x217) | Ice Cube: BFB pose, angry shout | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/Ice_Cube_-_I%27m_going_to_switch_teams%21.png |
| `canon/ice-cube/ice-cube-grr.png` (206x288) | Ice Cube: BFB pose, arms up angry | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Icy_grrrrrr.png |
| `canon/ice-cube/ice-cube-tiltyou.png` (200x226) | Ice Cube: BFB pose, tilted | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Icyyou.png |
| `canon/ice-cube/ice-cube-rev1.png` (176x194) | Ice Cube: BFDI pose: I want revenge! | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/Ice-1.png |
| `canon/ice-cube/ice-cube-rev2.png` (184x207) | Ice Cube: BFDIA pose: REVENGE! | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b6/REVENGE_%21%21%21%21.png |
| `canon/ice-cube/ice-cube-scared.png` (228x266) | Ice Cube: BFB pose, scared, tilted | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e9/Iceei.png |

### Animation batch 3 (2026-11-27): show pictures for Teardrop

Pictures from BFDI, BFB, TPOT, BFDI Mini Again and BFDIE (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; Rocky's 600-px assets share one scale; Black Hole's by width or his core, centred
as his render is; a picture of two characters cut to this one); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/teardrop/teardrop-grab.png` (160x229) | Teardrop: BFB pose: about to grab Gelatin | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c0/Teardrop_-_about_to_grab_gelatin.png |
| `canon/teardrop/teardrop-holder.png` (199x224) | Teardrop: BFB pose: holding Gelatin | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e3/Teardrop_-_the_Gelatin_holder.png |
| `canon/teardrop/teardrop-kick.png` (227x210) | Teardrop: BFDI: Teardrop kicks Woody | https://static.wikia.nocookie.net/battlefordreamisland/images/1/19/Td_kicked_woody.png |
| `canon/teardrop/teardrop-evap.png` (121x194) | Teardrop: BFB pose: Teardrop evaporates | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/TDEVAPORATES%21.png |
| `canon/teardrop/teardrop-evaping.png` (123x184) | Teardrop: asset: Teardrop evaporating | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ad/Teardrop_Evaporating.png |
| `canon/teardrop/teardrop-fstare.png` (113x193) | Teardrop: BFB pose: front stare | https://static.wikia.nocookie.net/battlefordreamisland/images/7/76/Teardrop_-_front_stare_1.png |
| `canon/teardrop/teardrop-stare.png` (106x195) | Teardrop: BFDI pose: Teardrop stare | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c2/Teardrop_stare.png |
| `canon/teardrop/teardrop-scream.png` (170x185) | Teardrop: BFB pose: screams silently | https://static.wikia.nocookie.net/battlefordreamisland/images/6/67/Td_screams_silently.png |
| `canon/teardrop/teardrop-cloud.png` (229x132) | Teardrop: asset: Teardrop as a rain cloud (TPOT 7) | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/RainCloudAsset.png |
| `canon/teardrop/teardrop-erun.png` (109x215) | Teardrop: BFB pose: evil run | https://static.wikia.nocookie.net/battlefordreamisland/images/9/91/TD_evil_run.png |

### Animation batch 3 (2026-11-27): show pictures for Rocky

Pictures from BFDI, BFB, TPOT, BFDI Mini Again and BFDIE (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; Rocky's 600-px assets share one scale; Black Hole's by width or his core, centred
as his render is; a picture of two characters cut to this one); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/rocky/rocky-grin.png` (287x226) | Rocky: BFB pose | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0b/Rocky_intro_2.png |
| `canon/rocky/rocky-ab.png` (249x237) | Rocky: TPOT pose: about to barf again | https://static.wikia.nocookie.net/battlefordreamisland/images/3/35/RockyAboutToBarfAgain.png |
| `canon/rocky/rocky-bb.png` (289x171) | Rocky: asset: barfing body (happy) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/IMG_newrockybarf.PNG |
| `canon/rocky/rocky-b25.png` (269x210) | Rocky: BFDI 25: Bleh! | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/RockyBarfingBFDI25.png |
| `canon/rocky/rocky-bwide.png` (288x173) | Rocky: old asset: barfing, wider | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/RockyBarfWide.png |
| `canon/rocky/rocky-spit.png` (288x166) | Rocky: old asset: barfing, spitting a ball (BFDI 13) | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cd/IMG_rockyscream.PNG |
| `canon/rocky/rocky-tilt.png` (274x277) | Rocky: BFB pose, tilted | https://static.wikia.nocookie.net/battlefordreamisland/images/6/66/Rocky_bfbbb.png |
| `canon/rocky/rocky-oof.png` (289x340) | Rocky: BFDI pose, oof | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/Rocky_oof.png |
| `canon/rocky/rocky-fly.png` (289x348) | Rocky: BFDI pose, flying (Wiiii) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a9/RockyWiiiiii.png |
| `canon/rocky/rocky-gopen.png` (289x234) | Rocky: BFB pose | https://static.wikia.nocookie.net/battlefordreamisland/images/6/67/Rocky_BFB.png |
| `canon/rocky/rocky-sneer.png` (289x227) | Rocky: BFB 3 pose | https://static.wikia.nocookie.net/battlefordreamisland/images/5/59/Rocky_BFB3.png |
| `canon/rocky/rocky-btik.png` (316x227) | Rocky: JNJ TikTok barf challenge pose | https://static.wikia.nocookie.net/battlefordreamisland/images/5/57/Rocky_barf_pose_new.png |
| `canon/rocky/rocky-sit.png` (271x198) | Rocky: BFDI pose, sitting | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/RockySit.png |

### Animation batch 3 (2026-11-27): show pictures for Lightning

Pictures from BFDI, BFB, TPOT, BFDI Mini Again and BFDIE (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; Rocky's 600-px assets share one scale; Black Hole's by width or his core, centred
as his render is; a picture of two characters cut to this one); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/lightning/lightning-cool.png` (205x197) | Lightning: BFB pose | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Lightning_cool.png |
| `canon/lightning/lightning-zap.png` (216x239) | Lightning: BFB/TPOT pose: Lightning zapping | https://static.wikia.nocookie.net/battlefordreamisland/images/4/44/Lightning_zap.png |
| `canon/lightning/lightning-zaph.png` (213x195) | Lightning: BFB pose: zapping, happy | https://static.wikia.nocookie.net/battlefordreamisland/images/2/26/Lightning_zap_happy.png |
| `canon/lightning/lightning-zglow.png` (173x197) | Lightning: asset: Lightning zapping | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/Lighting_GlowingIcon.png0002.png |
| `canon/lightning/lightning-angled.png` (157x183) | Lightning: asset: angled body (TPOT 22) | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Lighting_angled.png |
| `canon/lightning/lightning-lean.png` (200x200) | Lightning: BFB 7 pose | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7f/Lightning_in_BFB_7.png |
| `canon/lightning/lightning-woke.png` (192x205) | Lightning: BFB pose | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1a/MAN_WOKE.png |
| `canon/lightning/lightning-inter.png` (175x206) | Lightning: TPOT pose | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b2/Lightning~_Oh_now_you_are_interested_.png |
| `canon/lightning/lightning-shock.png` (167x218) | Lightning: BFB pose: shocked | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Lightshock.png |
| `canon/lightning/lightning-zigzag.png` (171x201) | Lightning: TPOT pose: Lightning's a zigzag | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Lightning%27s_a_ZigZag.png |
| `canon/lightning/lightning-cloud.png` (166x202) | Lightning: BFB pose: Oh my cloud | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1e/Lightning_-_Oh_my_cloud......_.png |

### Animation batch 3 (2026-11-27): show pictures for Black Hole

Pictures from BFDI, BFB, TPOT, BFDI Mini Again and BFDIE (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; Rocky's 600-px assets share one scale; Black Hole's by width or his core, centred
as his render is; a picture of two characters cut to this one); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/black-hole/black-hole-icon.png` (399x200) | Black Hole: asset: icon pose | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/Black_Hole_Icon_Pose.png |
| `canon/black-hole/black-hole-zapped.png` (399x200) | Black Hole: asset: Black Hole zapped | https://static.wikia.nocookie.net/battlefordreamisland/images/3/34/Black_hole_zapped0012.png |
| `canon/black-hole/black-hole-orbit.png` (200x200) | Black Hole: asset: orbit ring | https://static.wikia.nocookie.net/battlefordreamisland/images/0/06/Blackholes_Orbit_.png |
| `canon/black-hole/black-hole-glowless.png` (113x200) | Black Hole: asset: Black Hole without glow | https://static.wikia.nocookie.net/battlefordreamisland/images/9/96/Circle_Eye.png |

### Animation batch 3 (2026-11-27): show pictures for Rose

Pictures from BFDI, BFB, TPOT, BFDI Mini Again and BFDIE (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; Rocky's 600-px assets share one scale; Black Hole's by width or his core, centred
as his render is; a picture of two characters cut to this one); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/rose/rose-slap.png` (149x260) | Rose: BFDIE pose: enraged slapping | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d3/Enraged_Slapping_Rose_with_Drool.PNG |
| `canon/rose/rose-push.png` (141x208) | Rose: BFDIE pose: pushing | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2f/Rose_pushing_some_stairs.png |
| `canon/rose/rose-egg.png` (151x195) | Rose: BFDI Mini Again pose: egg toss | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c8/RoseEggToss.png |
| `canon/rose/rose-joy.png` (170x198) | Rose: BFDI Mini Again pose: joyous | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/RoseJoyous.png |
| `canon/rose/rose-dodge.png` (133x210) | Rose: BFDIE pose: dodge | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2f/RoseDodge.png |
| `canon/rose/rose-bow.png` (140x189) | Rose: BFDI Mini Again pose, eyes closed | https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/Arose.png |
| `canon/rose/rose-ouch.png` (176x153) | Rose: TPOT pose: ouch | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/RoseOUCH.png |
| `canon/rose/rose-run.png` (132x203) | Rose: BFDIE pose: running | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f8/Rose_runs_from_a_knife_wielding_maniac.png |
| `canon/rose/rose-shocked.png` (164x215) | Rose: BFDI Mini Again pose: shocked | https://static.wikia.nocookie.net/battlefordreamisland/images/5/56/Roseshocked.png |
| `canon/rose/rose-ohhh.png` (153x197) | Rose: TPOT pose | https://static.wikia.nocookie.net/battlefordreamisland/images/0/03/Ohhhhhhhhhhh.png |
| `canon/rose/rose-tpot15.png` (149x189) | Rose: TPOT 15 pose | https://static.wikia.nocookie.net/battlefordreamisland/images/9/95/RoseTPOT15.png |
| `canon/rose/rose-arms.png` (138x213) | Rose: BFDIE pose: Don't think of it as cheating | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/Don%27t_think_of_it_as_Cheating.png |

### Animation batch 4 (2026-11-27): show pictures for Pin

Pictures from BFDI, BFDIA, BFB, TPOT and IDFB (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area, or by height or width for a prop, a view asset or the mech suit; Coiny slapping
Firey cut to Coiny alone); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/pin/pin-pointy.png` (111x187) | Pin: TPOT pose | https://static.wikia.nocookie.net/battlefordreamisland/images/6/63/Pointythingy.png |
| `canon/pin/pin-jtilt.png` (140x185) | Pin: BFDIA pose, tilted jump | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7a/Pin_5.png |
| `canon/pin/pin-jumping.png` (139x188) | Pin: BFDIA pose, jumping | https://static.wikia.nocookie.net/battlefordreamisland/images/9/93/Pin_Jumping_%28Updated%29.png |
| `canon/pin/pin-happy.png` (114x187) | Pin: BFDIA 22 pose | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f4/Pinbfdia22.png |
| `canon/pin/pin-flies.png` (180x107) | Pin: BFDI pose: Hey! We're flying! | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3d/Pin_flies.png |
| `canon/pin/pin-ftpot.png` (202x161) | Pin: TPOT pose: Pin flying | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Pin_flying.png |
| `canon/pin/pin-mech.png` (169x240) | Pin: BFDIA pose: angry Mech Pin | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5c/AngryMechPin.png |
| `canon/pin/pin-rolling.png` (156x166) | Pin: old asset: Pin top (BFDIA 5c) | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d6/Pin_rolling.png |

### Animation batch 4 (2026-11-27): show pictures for Coiny

Pictures from BFDI, BFDIA, BFB, TPOT and IDFB (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area, or by height or width for a prop, a view asset or the mech suit; Coiny slapping
Firey cut to Coiny alone); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/coiny/coiny-slaps.png` (272x188) | Coiny: BFDIA pose: Coiny slaps Firey | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d5/Coiny_slaps_Firey.png |
| `canon/coiny/coiny-elim.png` (188x197) | Coiny: BFDI pose | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9f/Elim112coiny.png |
| `canon/coiny/coiny-jump.png` (213x195) | Coiny: BFDI pose | https://static.wikia.nocookie.net/battlefordreamisland/images/2/22/Coiny_GTTTATINT_2.png |
| `canon/coiny/coiny-flying.png` (214x190) | Coiny: BFDI pose, flying | https://static.wikia.nocookie.net/battlefordreamisland/images/4/48/Flyingcoiny.png |
| `canon/coiny/coiny-throw.png` (202x224) | Coiny: BFB pose: throwing stuff | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/No_big_deal_i_love_throwin_stuff.png |
| `canon/coiny/coiny-yeet.png` (263x232) | Coiny: BFB pose: throwing (Yeet) | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ea/Has_he_not_made_this_pose_numerous_times_in_the_past%2C_why_does_this_feel_like_a_throwback_2.png |
| `canon/coiny/coiny-weird.png` (188x235) | Coiny: BFDIA pose | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0d/CoinyWeird.png |
| `canon/coiny/coiny-front.png` (171x171) | Coiny: asset: front | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d8/Coiny_Body_Front_2.png |
| `canon/coiny/coiny-side.png` (62x164) | Coiny: asset: side (edge-on) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Coiny_Side.png |
| `canon/coiny/coiny-below.png` (178x173) | Coiny: asset: from below | https://static.wikia.nocookie.net/battlefordreamisland/images/7/74/Coiny_belowsies.png |

### Animation batch 4 (2026-11-27): show pictures for Woody

Pictures from BFDI, BFDIA, BFB, TPOT and IDFB (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area, or by height or width for a prop, a view asset or the mech suit; Coiny slapping
Firey cut to Coiny alone); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/woody/woody-kicker.png` (243x204) | Woody: BFB pose: kicking | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6d/Woody_-_kicker.png |
| `canon/woody/woody-scared.png` (184x183) | Woody: BFB pose: scared | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Scared_woody.png |
| `canon/woody/woody-scaredal.png` (167x207) | Woody: BFB pose: scared | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0b/Woody_-_scared_as_always.png |
| `canon/woody/woody-about.png` (198x210) | Woody: BFDI pose: about to scream | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a8/Woody_about_to_scream.png |
| `canon/woody/woody-scream.png` (192x229) | Woody: BFDI pose: scream | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/Woody_Scream.PNG |
| `canon/woody/woody-fscream.png` (249x231) | Woody: BFB pose: first scream in BFB | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Woody%27s_First_Scream_In_BFB.png |
| `canon/woody/woody-run.png` (250x187) | Woody: BFB pose: run | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Woodyrun.png |
| `canon/woody/woody-runbfdi.png` (181x190) | Woody: BFDI pose: run | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/Woody_Run0002.png |
| `canon/woody/woody-fainted.png` (233x168) | Woody: BFB pose: unconscious | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4b/Fainted_Woody.png |

### Animation batch 4 (2026-11-27): show pictures for Spongy

Pictures from BFDI, BFDIA, BFB, TPOT and IDFB (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area, or by height or width for a prop, a view asset or the mech suit; Coiny slapping
Firey cut to Coiny alone); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/spongy/spongy-tipping.png` (264x272) | Spongy: BFDIA pose, tipping over (Oh dear) | https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/Ohdear.png |
| `canon/spongy/spongy-flat.png` (372x164) | Spongy: BFDIA pose, lying flat | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9e/Jhewdbgeirw.png |
| `canon/spongy/spongy-side.png` (166x184) | Spongy: asset: side | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cf/Spongy_Body_Side.png |

### Animation batch 4 (2026-11-27): show pictures for Eraser

Pictures from BFDI, BFDIA, BFB, TPOT and IDFB (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area, or by height or width for a prop, a view asset or the mech suit; Coiny slapping
Firey cut to Coiny alone); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/eraser/eraser-smug.png` (196x203) | Eraser: BFB pose, smug grin | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Erase.png |
| `canon/eraser/eraser-smugs.png` (187x206) | Eraser: BFB pose, smug | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b7/Ububu.png |
| `canon/eraser/eraser-thanks.png` (163x220) | Eraser: BFB pose: Thanks Ruby! (arm up) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/47/Eraser_-_Thanks_Ruby%21.png |
| `canon/eraser/eraser-cuberoll.png` (164x190) | Eraser: asset: Eraser cube roll | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Eraser_cuberoll.png |
| `canon/eraser/eraser-back.png` (132x190) | Eraser: asset: back | https://static.wikia.nocookie.net/battlefordreamisland/images/5/50/Eraserbackasset.png |
| `canon/eraser/eraser-lying.png` (266x166) | Eraser: IDFB pose, lying | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/Eraser_wiki_pose.png |
### Animation batch 5 (2026-11-27): show pictures for Golf Ball

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; an open, flat or edge-on book or ring by the render's width or height);
nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/golf-ball/golf-ball-bossy.png` (169x211) | Golf Ball: BFDIA pose: bossy | https://static.wikia.nocookie.net/battlefordreamisland/images/8/84/Golfbossy.png |
| `canon/golf-ball/golf-ball-yippee.png` (180x220) | Golf Ball: BFDIA pose: yippee | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/GolfBallYippee.png |
| `canon/golf-ball/golf-ball-body.png` (165x165) | Golf Ball: asset: current body (BFDIA 6-25) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/Golf_Ball_icon.png |
| `canon/golf-ball/golf-ball-shoes.png` (163x203) | Golf Ball: BFDIA pose: Super-Stick Shoes | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b0/Golf_Ball_Super-Stick_Shoes_So_Ha%21.png |
| `canon/golf-ball/golf-ball-pog.png` (170x209) | Golf Ball: BFDIA pose | https://static.wikia.nocookie.net/battlefordreamisland/images/8/84/GolfballPOG.png |
| `canon/golf-ball/golf-ball-flab.png` (169x203) | Golf Ball: BFDIA pose | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9d/Flabbergolfed.png |
| `canon/golf-ball/golf-ball-reign.png` (170x206) | Golf Ball: BFDIA pose: GB's reign | https://static.wikia.nocookie.net/battlefordreamisland/images/4/47/GB%27s_Reign.png |
| `canon/golf-ball/golf-ball-shoutl.png` (207x168) | Golf Ball: BFDIA pose, shouting | https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/Golfshout_1.png |
| `canon/golf-ball/golf-ball-shout.png` (212x180) | Golf Ball: BFDI pose, shouting | https://static.wikia.nocookie.net/battlefordreamisland/images/b/ba/Golf_Ball_5.png |
| `canon/golf-ball/golf-ball-determined.png` (167x212) | Golf Ball: BFDI pose | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Golf_b.png |

### Animation batch 5 (2026-11-27): show pictures for Tennis Ball

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; an open, flat or edge-on book or ring by the render's width or height);
nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/tennis-ball/tennis-ball-chatter.png` (190x211) | Tennis Ball: BFB pose, chatter | https://static.wikia.nocookie.net/battlefordreamisland/images/3/31/Tennis_Ball_-_chatter.png |
| `canon/tennis-ball/tennis-ball-jumps.png` (180x209) | Tennis Ball: BFDIA pose: jumps | https://static.wikia.nocookie.net/battlefordreamisland/images/4/46/TB_JUMPS_TO_HIS_DOOOM.png |
| `canon/tennis-ball/tennis-ball-prep.png` (181x196) | Tennis Ball: TPOT pose: preparing to jump | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b5/TBpreparingtoJump.png |
| `canon/tennis-ball/tennis-ball-away.png` (242x181) | Tennis Ball: TPOT pose: jumping away | https://static.wikia.nocookie.net/battlefordreamisland/images/e/eb/JumpawayfromtheFourse.png |
| `canon/tennis-ball/tennis-ball-bounced.png` (191x190) | Tennis Ball: gallery pose (Other): bounced off by Blocky | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/TB_getting_bounced_off_by_Blocky.png |
| `canon/tennis-ball/tennis-ball-squished.png` (229x76) | Tennis Ball: asset: squished (Shattered!) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fd/Tb_squished.png |
| `canon/tennis-ball/tennis-ball-sqh.png` (192x137) | Tennis Ball: asset: stuck in Woody's hole (BFDI 3) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8c/CrushedTennisBall.png |
| `canon/tennis-ball/tennis-ball-side.png` (178x177) | Tennis Ball: asset: side | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1e/9B08CB79-4156-46B4-AB1B-FAC15B790B0A.png |
| `canon/tennis-ball/tennis-ball-turn1.png` (179x176) | Tennis Ball: asset: Tennis Ball turning 1 | https://static.wikia.nocookie.net/battlefordreamisland/images/3/37/89784501-CE40-4FC6-82BB-CF74B3C85FA1.png |
| `canon/tennis-ball/tennis-ball-turn2.png` (179x176) | Tennis Ball: asset: Tennis Ball turning 2 | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cd/331085D9-E67E-4F3B-B475-533BBF9EF11D.png |
| `canon/tennis-ball/tennis-ball-turn3.png` (179x176) | Tennis Ball: asset: Tennis Ball turning 3 | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d8/908CE021-C6D1-474D-A184-4FA3726DDBA3.png |
| `canon/tennis-ball/tennis-ball-angled.png` (180x177) | Tennis Ball: asset: angled | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b6/AB82E3E5-BC1E-4120-B495-EF1D3F117668.png |
| `canon/tennis-ball/tennis-ball-bottom.png` (179x176) | Tennis Ball: asset: looking up (bottom) | https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Tennis_Ball_Bottom.png |

### Animation batch 5 (2026-11-27): show pictures for Flower

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; an open, flat or edge-on book or ring by the render's width or height);
nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/flower/flower-angry.png` (143x202) | Flower: BFDI 21 pose, angry | https://static.wikia.nocookie.net/battlefordreamisland/images/7/72/Flower_angery_bfdi_21.png |
| `canon/flower/flower-atk.png` (139x263) | Flower: BFDI: about to kick Ice Cube | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1f/Flower_about_to_kick_Ice_Cube.png |
| `canon/flower/flower-kicked.png` (293x263) | Flower: BFDI: kicks Ice Cube | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9f/Flower_kicked_Ice_Cube.png |
| `canon/flower/flower-kicker.png` (174x182) | Flower: BFB pose: the kicker | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Flower_-_Don%27t_you_see%2C_She_WAS_the_kicker.png |
| `canon/flower/flower-bbfb.png` (147x202) | Flower: BFB pose: beautiful | https://static.wikia.nocookie.net/battlefordreamisland/images/6/62/Beautiful.png |
| `canon/flower/flower-bbfdi.png` (138x265) | Flower: BFDI 1: Ice Cube, don't you think I look beautiful? | https://static.wikia.nocookie.net/battlefordreamisland/images/6/67/Flowerfirstappearance.png |
| `canon/flower/flower-flail.png` (201x211) | Flower: BFDI pose: flailing | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4d/Flower_Flailing0001.png |
| `canon/flower/flower-hifive.png` (170x185) | Flower: BFDI pose: hi-five | https://static.wikia.nocookie.net/battlefordreamisland/images/5/55/Flower_Hi-five.png |
| `canon/flower/flower-mirror.png` (185x174) | Flower: BFDI pose with a hand mirror | https://static.wikia.nocookie.net/battlefordreamisland/images/2/25/Flower%27s_Unhappy_Face.PNG |
| `canon/flower/flower-oomw.png` (147x264) | Flower: BFDI: Out of my way, I need my space! | https://static.wikia.nocookie.net/battlefordreamisland/images/3/30/Flower_Action_2.png |
| `canon/flower/flower-rejoin.png` (198x221) | Flower: BFDI pose | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Flowerrejoin.png |
| `canon/flower/flower-swing.png` (247x215) | Flower: BFB pose: push my swing | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/Flower_-_push_my_Swing.png |

### Animation batch 5 (2026-11-27): show pictures for Book

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; an open, flat or edge-on book or ring by the render's width or height);
nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/book/book-throw.png` (246x196) | Book: BFDIA pose: throwing | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8e/Book-throw.png |
| `canon/book/book-throw2.png` (225x206) | Book: BFDIA 5d pose: throwing | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Book-throw2_5d.png |
| `canon/book/book-cover.png` (149x198) | Book: asset: front cover open | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/Bookopen.png |
| `canon/book/book-open.png` (280x180) | Book: asset: open book | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Book_Open.png |
| `canon/book/book-open7.png` (280x156) | Book: asset: open (TPOT 7) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/49/BookopenTpot7.png |
| `canon/book/book-open5.png` (149x198) | Book: asset: opened body (TPOT 5) | https://static.wikia.nocookie.net/battlefordreamisland/images/1/12/Book_Opened_Body_%28TPOT_5%29.png |
| `canon/book/book-angled.png` (106x168) | Book: asset: angled | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ad/Book_body_copy.png |
| `canon/book/book-side2.png` (73x168) | Book: asset: side, turning | https://static.wikia.nocookie.net/battlefordreamisland/images/0/04/Book_side_2.png |
| `canon/book/book-side3.png` (110x168) | Book: asset: side, turning further | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cb/Book_side_2_copy.png |
| `canon/book/book-spine.png` (35x168) | Book: asset: side (spine only) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Book_side.png |
| `canon/book/book-flat.png` (185x33) | Book: asset: lying flat (on Spongy) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/Book_on_Spongy_asset.png |
| `canon/book/book-reveal.png` (164x205) | Book: BFB pose: the opening reveal | https://static.wikia.nocookie.net/battlefordreamisland/images/8/88/Book_-_The_Opening_Reveal.png |
| `canon/book/book-racket.png` (288x167) | Book: BFDIA pose: opens up and takes out a racket | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Book_opens_up_and_tales_out_Racket.png |
| `canon/book/book-body.png` (152x168) | Book: asset: body | https://static.wikia.nocookie.net/battlefordreamisland/images/3/34/Book_Icon.png |
| `canon/book/book-zapped.png` (153x169) | Book: asset: zapped | https://static.wikia.nocookie.net/battlefordreamisland/images/4/49/Bookzap1.png |
| `canon/book/book-mouth.png` (158x190) | Book: TPOT pose: mouth open | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Book_Mouth_Open.png |

### Animation batch 5 (2026-11-27): show pictures for Donut

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md) on the BFDI
wiki (battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the
character's body is the size of the fighter's render (by body area; an open, flat or edge-on book or ring by the render's width or height);
nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Wiki asset | Source |
|---|---|---|
| `canon/donut/donut-mad.png` (278x242) | Donut: BFB pose, angry | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b1/Donut_baby.png |
| `canon/donut/donut-shout.png` (200x199) | Donut: BFDIA pose | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f8/DUNUT.png |
| `canon/donut/donut-stretch.png` (240x204) | Donut: BFB pose: stretched wide | https://static.wikia.nocookie.net/battlefordreamisland/images/6/66/Fat0001.png |
| `canon/donut/donut-lying.png` (180x78) | Donut: BFB pose, lying on his side | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/DONT3.png |
| `canon/donut/donut-flat.png` (170x73) | Donut: asset: Donut flat (BFB 1) | https://static.wikia.nocookie.net/battlefordreamisland/images/b/be/Donutsidenew.png |
| `canon/donut/donut-ringflat.png` (201x69) | Donut: BFB pose: flattened ring (hula hoop shape) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3b/THICC_donut.png |
| `canon/donut/donut-squash.png` (272x205) | Donut: BFB still, squashed ring (cut-out) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/40/Screenshot_17_-removebg-preview.png |
| `canon/donut/donut-recover.png` (207x178) | Donut: BFB pose: recover | https://static.wikia.nocookie.net/battlefordreamisland/images/3/33/Recover_Donut.png |
| `canon/donut/donut-dying.png` (241x230) | Donut: BFB pose | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/Hes_dying.png |
| `canon/donut/donut-diary.png` (220x199) | Donut: gallery pose (Other): The new diary is for me! | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/The_new_diary_is_for_me%21.png |
| `canon/donut/donut-twinkle.png` (184x203) | Donut: BFB pose: glowing (twinkle) | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/Right_Twinkle.png |
| `canon/donut/donut-twinklea.png` (174x210) | Donut: BFB pose: glowing, angry | https://static.wikia.nocookie.net/battlefordreamisland/images/7/73/Wrong_Tinkle.png |

## Seasonal canon looks (2026-11-29)

The owner, 2026-11-29: "yeah, get canon looks from the wiki". The Halloween and Christmas costumes below are the show's own pictures of the fighter in
that look, replacing the costume the game had drawn for them; every other seasonal costume is still drawn. Found on the BFDI wiki
(battlefordreamisland.fandom.com) and taken from its image host (static.wikia.nocookie.net). Each was trimmed to its own outline and scaled to 200 px
tall; nothing was redrawn or recoloured. Art: BFDI / jacknjellify. Fan-work use, as everything above.

| Set | Look | Fighter | File | Size | Wiki file | Source page | Image | What it is |
|---|---|---|---|---|---|---|---|---|
| Halloween | Dyed Green Bubble | Bubble | `skins/green-bubble.png` | 211x200 | `File:GreenBubble.png` | https://battlefordreamisland.fandom.com/wiki/PUMPKIN_2.0_-_BFDI_Halloween_Shorts | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5f/GreenBubble.png | "PUMPKIN 2.0 - BFDI Halloween Shorts" (2020), costume contest short: Bubble dyed green. BFDI / jacknjellify |
| Halloween | Dice Ice Cube | Ice Cube | `skins/dice-ice-cube.png` | 173x200 | `File:Ice Cube as a Dice.png` | https://battlefordreamisland.fandom.com/wiki/PUMPKIN_2.0_-_BFDI_Halloween_Shorts | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/Ice_Cube_as_a_Dice.png | "PUMPKIN 2.0", costume contest short: Ice Cube dressed as a game die. BFDI / jacknjellify |
| Halloween | Paint-Stained Ruby | Ruby | `skins/paint-stained-ruby.png` | 232x200 | `File:RubyArt.png` | https://battlefordreamisland.fandom.com/wiki/PUMPKIN_2.0_-_BFDI_Halloween_Shorts | https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/RubyArt.png | "PUMPKIN 2.0", costume contest short: Ruby covered in stains, a toilet-paper roll on top. BFDI / jacknjellify |
| Halloween | Scary Mask Blocky | Blocky | `skins/scary-mask-blocky.png` | 175x200 | `File:Blocky with his Scary Mask (BFB Halloween Shorts) FILTERLESS.png` | https://battlefordreamisland.fandom.com/wiki/PUMPKIN_2.0_-_BFDI_Halloween_Shorts | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Blocky_with_his_Scary_Mask_%28BFB_Halloween_Shorts%29_FILTERLESS.png | "PUMPKIN 2.0", "Blocky scare" short: Blocky in his scary mask. BFDI / jacknjellify |
| Halloween | Football Leafy | Leafy | `skins/football-leafy.png` | 130x200 | `File:AFRICALEAFFOOTBALL.png` | https://battlefordreamisland.fandom.com/wiki/PUMPKIN_2.0_-_BFDI_Halloween_Shorts | https://static.wikia.nocookie.net/battlefordreamisland/images/8/87/AFRICALEAFFOOTBALL.png | "PUMPKIN 2.0", "Leafy football" short: Leafy dressed as a football (her witch-hat look from the same video is already the year-round skin Witch Leafy). BFDI / jacknjellify |
| Halloween | Witch Dora | Dora | `skins/witch-dora.png` | 167x200 | `File:Witch dora.png` | https://battlefordreamisland.fandom.com/wiki/Variations_of_David_and_Dora_(S%E2%80%93Z) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/93/Witch_dora.png | Witch Dora, a recommended character drawn by jacknjellify in BFDIA "Respect to the Wicked" (fan-suggested, show-drawn; a low-resolution video frame). BFDI / jacknjellify |
| Halloween | Vampire Needle | Needle | `skins/vampire-needle.png` | 42x200 | `File:BFDIA VampireNeedy.png` | https://battlefordreamisland.fandom.com/wiki/Variations_of_Needle | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/BFDIA_VampireNeedy.png | Vampire Needle, a recommended character drawn by jacknjellify in BFDIA "Taste the Sweetness" (fan-suggested, show-drawn). BFDI / jacknjellify |
| Christmas | Christmas Firey | Firey | `skins/christmas-firey.png` | 180x200 | `File:Christmas Firey.png` | https://battlefordreamisland.fandom.com/wiki/Variations_of_Firey | https://static.wikia.nocookie.net/battlefordreamisland/images/3/31/Christmas_Firey.png | Christmas Firey, a recommended character drawn by jacknjellify in BFDIA "Get in the Van" (fan-suggested, show-drawn): Firey in red and green. BFDI / jacknjellify |

### Animation batch 6 (2026-11-29): show pictures for Gelatin

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), found on the BFDI wiki (battlefordreamisland.fandom.com: Gelatin's Gallery pages)
and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the character is the size of the
fighter's render (by body area; an edge-on coin or a launching bag by the render's height, a run of frames at one scale); nothing was redrawn
or recoloured. Fan-work use, as everything above.

| File | What it is | Wiki file page | Image |
|---|---|---|---|
| `canon/gelatin/gelatin-syringe.png` (183x173) | Gelatin: BFDIA pose: holding the Freeze Juice syringe | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_holding_Ice_Seringe.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c6/Gelatin_holding_Ice_Seringe.png |
| `canon/gelatin/gelatin-syrh.png` (263x165) | Gelatin: BFB pose: syringe holder | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_syringe_holder.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e7/Gelatin_syringe_holder.png |
| `canon/gelatin/gelatin-phones.png` (233x238) | Gelatin: BFDIA pose: with the Revolutionary Headphones | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_with_those_headie_bois.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/25/Gelatin_with_those_headie_bois.png |
| `canon/gelatin/gelatin-steak.png` (178x203) | Gelatin: BFB pose: Oh my steak | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_-_Oh_my_steak.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/92/Gelatin_-_Oh_my_steak.png |
| `canon/gelatin/gelatin-wiggle.png` (283x211) | Gelatin: BFB pose: wiggle | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_wiggle.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/34/Gelatin_wiggle.png |
| `canon/gelatin/gelatin-flat.png` (244x175) | Gelatin: BFB pose: flattened after being flung | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_-_and_this_is_what_happens_when_you_are_flung.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e9/Gelatin_-_and_this_is_what_happens_when_you_are_flung.png |
| `canon/gelatin/gelatin-dive.png` (170x280) | Gelatin: IDFB pose: dive | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_Dive.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e1/Gelatin_Dive.png |
| `canon/gelatin/gelatin-slide.png` (231x200) | Gelatin: BFB pose: sliding | https://battlefordreamisland.fandom.com/wiki/File:Transparent_he_goes2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/26/Transparent_he_goes2.png |
| `canon/gelatin/gelatin-reachy.png` (298x250) | Gelatin: BFB pose: reaching | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_reachy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5e/Gelatin_reachy.png |
| `canon/gelatin/gelatin-fight.png` (188x236) | Gelatin: BFB pose: fight | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_Fight.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Gelatin_Fight.png |
| `canon/gelatin/gelatin-push.png` (261x216) | Gelatin: BFB pose: immediate push | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_-_immediate_push.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b9/Gelatin_-_immediate_push.png |
| `canon/gelatin/gelatin-gofight.png` (214x222) | Gelatin: BFB pose: Go Fight! | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_-_Go_Fight%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/Gelatin_-_Go_Fight%21.png |
| `canon/gelatin/gelatin-ohno.png` (265x227) | Gelatin: BFB pose: screaming | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_-_OH_NO%21%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c8/Gelatin_-_OH_NO%21%21.png |
| `canon/gelatin/gelatin-flung.png` (283x279) | Gelatin: BFB pose: screaming while flung | https://battlefordreamisland.fandom.com/wiki/File:Gelatin_-_screaming_while_flung.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/Gelatin_-_screaming_while_flung.png |
| `canon/gelatin/gelatin-intro.png` (181x188) | Gelatin: BFDIA intro pose | https://battlefordreamisland.fandom.com/wiki/File:Gelati_BFDIA.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Gelati_BFDIA.png |
| `canon/gelatin/gelatin-wee.png` (227x205) | Gelatin: BFDIA pose: WEE! | https://battlefordreamisland.fandom.com/wiki/File:WEE%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9a/WEE%21.png |

### Animation batch 6 (2026-11-29): show pictures for Nickel

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), found on the BFDI wiki (battlefordreamisland.fandom.com: Nickel's Gallery pages)
and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the character is the size of the
fighter's render (by body area; an edge-on coin or a launching bag by the render's height, a run of frames at one scale); nothing was redrawn
or recoloured. Fan-work use, as everything above.

| File | What it is | Wiki file page | Image |
|---|---|---|---|
| `canon/nickel/nickel-front.png` (175x174) | Nickel: asset: front (current) | https://battlefordreamisland.fandom.com/wiki/File:Nickel_front_new.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5d/Nickel_front_new.png |
| `canon/nickel/nickel-left.png` (180x165) | Nickel: asset: body turned left | https://battlefordreamisland.fandom.com/wiki/File:Nickel_Body_left.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Nickel_Body_left.png |
| `canon/nickel/nickel-right.png` (180x165) | Nickel: asset: body turned right | https://battlefordreamisland.fandom.com/wiki/File:Nickel_Body_right.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/26/Nickel_Body_right.png |
| `canon/nickel/nickel-edge.png` (73x168) | Nickel: asset: side, edge-on (current) | https://battlefordreamisland.fandom.com/wiki/File:New_Nickel_Side.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/22/New_Nickel_Side.png |
| `canon/nickel/nickel-up.png` (176x170) | Nickel: asset: tipped slightly up | https://battlefordreamisland.fandom.com/wiki/File:Nickel_slightlyupasset.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Nickel_slightlyupasset.png |
| `canon/nickel/nickel-prepared.png` (194x212) | Nickel: TPOT pose: Nickel is prepared | https://battlefordreamisland.fandom.com/wiki/File:Nickel_is_PREPARED.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e1/Nickel_is_PREPARED.png |
| `canon/nickel/nickel-happy.png` (185x201) | Nickel: BFDI 14 pose | https://battlefordreamisland.fandom.com/wiki/File:Nickel_Happy_%28BFDI_14%29.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Nickel_Happy_%28BFDI_14%29.png |
| `canon/nickel/nickel-kick.png` (211x189) | Nickel: BFDIA 6 pose | https://battlefordreamisland.fandom.com/wiki/File:6nickel4.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ee/6nickel4.png |
| `canon/nickel/nickel-falling.png` (244x173) | Nickel: IDFB pose: falling | https://battlefordreamisland.fandom.com/wiki/File:Falling_Nickel.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Falling_Nickel.png |
| `canon/nickel/nickel-chatter.png` (211x226) | Nickel: BFB pose: chatter | https://battlefordreamisland.fandom.com/wiki/File:Nickel_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/62/Nickel_-_chatter.png |
| `canon/nickel/nickel-woo.png` (188x217) | Nickel: BFB pose: woo | https://battlefordreamisland.fandom.com/wiki/File:Nickel_woo.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6c/Nickel_woo.png |
| `canon/nickel/nickel-shrug.png` (186x215) | Nickel: TPOT pose: shrugging | https://battlefordreamisland.fandom.com/wiki/File:Nickel_srugs.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Nickel_srugs.png |
| `canon/nickel/nickel-crazy.png` (189x200) | Nickel: TPOT pose: going crazy | https://battlefordreamisland.fandom.com/wiki/File:Nickel_goin%27_crazzy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/Nickel_goin%27_crazzy.png |
| `canon/nickel/nickel-joyous.png` (243x231) | Nickel: TPOT pose: joyous | https://battlefordreamisland.fandom.com/wiki/File:Nickel_joyous.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/11/Nickel_joyous.png |
| `canon/nickel/nickel-angy.png` (189x203) | Nickel: TPOT pose: very angry | https://battlefordreamisland.fandom.com/wiki/File:The_Very_Angy_Nickle.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d2/The_Very_Angy_Nickle.png |
| `canon/nickel/nickel-noo.png` (219x268) | Nickel: TPOT pose: NOO | https://battlefordreamisland.fandom.com/wiki/File:NickelNOO.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/NickelNOO.png |
| `canon/nickel/nickel-thing.png` (229x169) | Nickel: TPOT pose | https://battlefordreamisland.fandom.com/wiki/File:New_Project-83.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/New_Project-83.png |
| `canon/nickel/nickel-audition.png` (213x271) | Nickel: TPOT pose: audition, crazy | https://battlefordreamisland.fandom.com/wiki/File:Nickel%27s_Audition_Pose-CRAZY.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/65/Nickel%27s_Audition_Pose-CRAZY.png |
| `canon/nickel/nickel-think.png` (186x217) | Nickel: BFB pose: thinking | https://battlefordreamisland.fandom.com/wiki/File:Nickel_Think.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/20/Nickel_Think.png |

### Animation batch 6 (2026-11-29): show pictures for Yellow Face

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), found on the BFDI wiki (battlefordreamisland.fandom.com: Yellow Face's Gallery pages)
and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the character is the size of the
fighter's render (by body area; an edge-on coin or a launching bag by the render's height, a run of frames at one scale); nothing was redrawn
or recoloured. Fan-work use, as everything above.

| File | What it is | Wiki file page | Image |
|---|---|---|---|
| `canon/yellow-face/yellow-face-s1a.png` (195x200) | Yellow Face: asset: smile 1, talking 3 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_1_Talk0003.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f6/Yellow_Face_Smile_1_Talk0003.png |
| `canon/yellow-face/yellow-face-s1b.png` (195x200) | Yellow Face: asset: smile 1, talking 4 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_1_Talk0004.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/65/Yellow_Face_Smile_1_Talk0004.png |
| `canon/yellow-face/yellow-face-s1c.png` (195x200) | Yellow Face: asset: smile 1, talking 5 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_1_Talk0005.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/Yellow_Face_Smile_1_Talk0005.png |
| `canon/yellow-face/yellow-face-s2a.png` (196x201) | Yellow Face: asset: smile 2, talking 3 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_2_Talk0003.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fd/Yellow_Face_Smile_2_Talk0003.png |
| `canon/yellow-face/yellow-face-s2b.png` (196x201) | Yellow Face: asset: smile 2, talking 4 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_2_Talk0004.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/Yellow_Face_Smile_2_Talk0004.png |
| `canon/yellow-face/yellow-face-s2c.png` (195x201) | Yellow Face: asset: smile 2, talking 5 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_2_Talk0005.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/25/Yellow_Face_Smile_2_Talk0005.png |
| `canon/yellow-face/yellow-face-s3a.png` (195x201) | Yellow Face: asset: smile 3, talking 3 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_3_Talk0003.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8a/Yellow_Face_Smile_3_Talk0003.png |
| `canon/yellow-face/yellow-face-s3b.png` (195x201) | Yellow Face: asset: smile 3, talking 4 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_3_Talk0004.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/56/Yellow_Face_Smile_3_Talk0004.png |
| `canon/yellow-face/yellow-face-s3c.png` (195x201) | Yellow Face: asset: smile 3, talking 5 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_3_Talk0005.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b8/Yellow_Face_Smile_3_Talk0005.png |
| `canon/yellow-face/yellow-face-fra.png` (195x200) | Yellow Face: asset: frown, talking 3 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Frown_Talk0003.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/47/Yellow_Face_Frown_Talk0003.png |
| `canon/yellow-face/yellow-face-frb.png` (195x200) | Yellow Face: asset: frown, talking 4 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Frown_Talk0004.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/Yellow_Face_Frown_Talk0004.png |
| `canon/yellow-face/yellow-face-frc.png` (195x200) | Yellow Face: asset: frown, talking 5 | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Frown_Talk0005.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/15/Yellow_Face_Frown_Talk0005.png |
| `canon/yellow-face/yellow-face-en1.png` (208x195) | Yellow Face: asset: enraged 1 | https://battlefordreamisland.fandom.com/wiki/File:YF_Enraged_1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/YF_Enraged_1.png |
| `canon/yellow-face/yellow-face-en2.png` (204x195) | Yellow Face: asset: enraged 2 | https://battlefordreamisland.fandom.com/wiki/File:YF_Enraged_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/YF_Enraged_2.png |
| `canon/yellow-face/yellow-face-en3.png` (208x194) | Yellow Face: asset: enraged 3 | https://battlefordreamisland.fandom.com/wiki/File:YF_Enraged_3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/YF_Enraged_3.png |
| `canon/yellow-face/yellow-face-mad.png` (219x221) | Yellow Face: asset: mad | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Mad.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Yellow_Face_Mad.png |
| `canon/yellow-face/yellow-face-pog.png` (207x225) | Yellow Face: TPOT 4 pose: pog | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Pog_TPOT_4.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/Yellow_Face_Pog_TPOT_4.png |
| `canon/yellow-face/yellow-face-chatter.png` (195x200) | Yellow Face: BFB asset: chatter | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/49/Yellow_Face_-_chatter.png |
| `canon/yellow-face/yellow-face-back.png` (193x199) | Yellow Face: asset: back view | https://battlefordreamisland.fandom.com/wiki/File:Yellow_Face_Smile_1_copy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5b/Yellow_Face_Smile_1_copy.png |
| `canon/yellow-face/yellow-face-fall.png` (212x175) | Yellow Face: asset: side, falling | https://battlefordreamisland.fandom.com/wiki/File:Yf_side_fall.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f8/Yf_side_fall.png |
| `canon/yellow-face/yellow-face-eat1.png` (239x160) | Yellow Face: asset: eating 1 | https://battlefordreamisland.fandom.com/wiki/File:YellowFaceEating1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/YellowFaceEating1.png |
| `canon/yellow-face/yellow-face-eat2.png` (221x175) | Yellow Face: asset: eating 2 | https://battlefordreamisland.fandom.com/wiki/File:YellowFaceEating2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b1/YellowFaceEating2.png |
| `canon/yellow-face/yellow-face-eat3.png` (162x167) | Yellow Face: asset: eating 3 | https://battlefordreamisland.fandom.com/wiki/File:YellowFaceEating3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/YellowFaceEating3.png |
| `canon/yellow-face/yellow-face-scared.png` (184x115) | Yellow Face: asset: scared | https://battlefordreamisland.fandom.com/wiki/File:YellowFaceScared.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/YellowFaceScared.png |
| `canon/yellow-face/yellow-face-blink.png` (196x200) | Yellow Face: asset: blink | https://battlefordreamisland.fandom.com/wiki/File:Yellowy_face_blink.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/49/Yellowy_face_blink.png |
| `canon/yellow-face/yellow-face-farewell.png` (195x200) | Yellow Face: asset: eyes shut, smiling | https://battlefordreamisland.fandom.com/wiki/File:Yellow_face_fair_well.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/10/Yellow_face_fair_well.png |

### Animation batch 6 (2026-11-29): show pictures for Barf Bag

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), found on the BFDI wiki (battlefordreamisland.fandom.com: Barf Bag's Gallery pages)
and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the character is the size of the
fighter's render (by body area; an edge-on coin or a launching bag by the render's height, a run of frames at one scale); nothing was redrawn
or recoloured. Fan-work use, as everything above.

| File | What it is | Wiki file page | Image |
|---|---|---|---|
| `canon/barf-bag/barf-bag-gag.png` (222x208) | Barf Bag: BFB pose: Oh gag, now it's coming out of 2 holes! | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_-_Oh_Gag%2C_Now_it%27s_coming_out_of_2_holes%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Barf_Bag_-_Oh_Gag%2C_Now_it%27s_coming_out_of_2_holes%21.png |
| `canon/barf-bag/barf-bag-everybody.png` (227x216) | Barf Bag: BFB pose: Everybody! | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_-_Everybodyy%21%21%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Barf_Bag_-_Everybodyy%21%21%21.png |
| `canon/barf-bag/barf-bag-amazing.png` (190x212) | Barf Bag: BFB pose: amazing | https://battlefordreamisland.fandom.com/wiki/File:Barf_bag_amazing.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dd/Barf_bag_amazing.png |
| `canon/barf-bag/barf-bag-aboutthrow.png` (177x196) | Barf Bag: TPOT pose: about to throw some vomit | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_about_to_throw_sum_vomit.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e9/Barf_Bag_about_to_throw_sum_vomit.png |
| `canon/barf-bag/barf-bag-dive.png` (221x274) | Barf Bag: BFB pose: diving | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_-_diving_no_shovel.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3a/Barf_Bag_-_diving_no_shovel.png |
| `canon/barf-bag/barf-bag-flutter.png` (224x206) | Barf Bag: BFB pose: flutter | https://battlefordreamisland.fandom.com/wiki/File:Barf_bag_flutter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1b/Barf_bag_flutter.png |
| `canon/barf-bag/barf-bag-pushups.png` (301x158) | Barf Bag: TPOT pose: push-ups | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_push-ups.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9e/Barf_Bag_push-ups.png |
| `canon/barf-bag/barf-bag-explain.png` (207x203) | Barf Bag: BFB pose: explaining | https://battlefordreamisland.fandom.com/wiki/File:Barf_bag_explain.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/34/Barf_bag_explain.png |
| `canon/barf-bag/barf-bag-strong.png` (189x216) | Barf Bag: TPOT pose: strong | https://battlefordreamisland.fandom.com/wiki/File:Strong_barfy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3f/Strong_barfy.png |
| `canon/barf-bag/barf-bag-cheer.png` (180x203) | Barf Bag: BFDIA pose: cheering | https://battlefordreamisland.fandom.com/wiki/File:Barf_bag_cheering.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Barf_bag_cheering.png |
| `canon/barf-bag/barf-bag-noo.png` (187x197) | Barf Bag: BFB pose: noo | https://battlefordreamisland.fandom.com/wiki/File:Barf_bag_noo.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b6/Barf_bag_noo.png |
| `canon/barf-bag/barf-bag-chatter.png` (213x198) | Barf Bag: BFB pose: chatter | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/59/Barf_Bag_-_chatter.png |
| `canon/barf-bag/barf-bag-leaking.png` (290x211) | Barf Bag: BFB pose: leaking | https://battlefordreamisland.fandom.com/wiki/File:Barf_bag_leaking.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/Barf_bag_leaking.png |
| `canon/barf-bag/barf-bag-barfball.png` (204x197) | Barf Bag: BFB pose | https://battlefordreamisland.fandom.com/wiki/File:Barf_ball.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Barf_ball.png |
| `canon/barf-bag/barf-bag-givebarf.png` (187x220) | Barf Bag: TPOT pose: and I'll give you some barf | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_and_I%C2%B4ll_give_you_some_barf.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2f/Barf_Bag_and_I%C2%B4ll_give_you_some_barf.png |
| `canon/barf-bag/barf-bag-cover.png` (214x200) | Barf Bag: BFB pose: Take cover! | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_-_Take_Cover%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fa/Barf_Bag_-_Take_Cover%21.png |
| `canon/barf-bag/barf-bag-mad.png` (176x205) | Barf Bag: BFB pose: mad | https://battlefordreamisland.fandom.com/wiki/File:Mad_Barfy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/36/Mad_Barfy.png |
| `canon/barf-bag/barf-bag-point.png` (223x205) | Barf Bag: BFB pose: pointing | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_point.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ab/Barf_Bag_point.png |
| `canon/barf-bag/barf-bag-ouch.png` (212x226) | Barf Bag: TPOT pose: ouch | https://battlefordreamisland.fandom.com/wiki/File:BbagOUCH.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/BbagOUCH.png |
| `canon/barf-bag/barf-bag-dizzy.png` (237x189) | Barf Bag: BFB pose: dizzy | https://battlefordreamisland.fandom.com/wiki/File:Dizzy_Barf_Bag.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/42/Dizzy_Barf_Bag.png |
| `canon/barf-bag/barf-bag-yay.png` (212x237) | Barf Bag: BFB pose: yay | https://battlefordreamisland.fandom.com/wiki/File:Barfy_yay.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Barfy_yay.png |
| `canon/barf-bag/barf-bag-l09.png` (97x156) | Barf Bag: BFB 3 asset: launching, frame 9 | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_3D_READY_TO_LAUNCH0009.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6b/Barf_Bag_3D_READY_TO_LAUNCH0009.png |
| `canon/barf-bag/barf-bag-l17.png` (97x156) | Barf Bag: BFB 3 asset: launching, frame 17 | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_3D_READY_TO_LAUNCH0017.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/Barf_Bag_3D_READY_TO_LAUNCH0017.png |
| `canon/barf-bag/barf-bag-l25.png` (91x156) | Barf Bag: BFB 3 asset: launching, frame 25 | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_3D_READY_TO_LAUNCH0025.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/57/Barf_Bag_3D_READY_TO_LAUNCH0025.png |
| `canon/barf-bag/barf-bag-l32.png` (239x162) | Barf Bag: BFB 3 asset: launching, frame 32 | https://battlefordreamisland.fandom.com/wiki/File:Barf_Bag_3D_READY_TO_LAUNCH0032.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0d/Barf_Bag_3D_READY_TO_LAUNCH0032.png |

### Animation batch 6 (2026-11-29): show pictures for Basketball

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), found on the BFDI wiki (battlefordreamisland.fandom.com: Basketball's Gallery pages)
and taken from its image host (static.wikia.nocookie.net). Each is cut to its own outline and scaled so the character is the size of the
fighter's render (by body area; an edge-on coin or a launching bag by the render's height, a run of frames at one scale); nothing was redrawn
or recoloured. Fan-work use, as everything above.

| File | What it is | Wiki file page | Image |
|---|---|---|---|
| `canon/basketball/basketball-go.png` (181x213) | Basketball: TPOT pose: go | https://battlefordreamisland.fandom.com/wiki/File:Basketball_go.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/71/Basketball_go.png |
| `canon/basketball/basketball-hitsnow.png` (176x186) | Basketball: TPOT pose: hitting Snowball | https://battlefordreamisland.fandom.com/wiki/File:Basketballhitsnowball.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b1/Basketballhitsnowball.png |
| `canon/basketball/basketball-skies.png` (187x230) | Basketball: TPOT pose: takes to the skies | https://battlefordreamisland.fandom.com/wiki/File:Basketball_takes_to_the_skies.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5b/Basketball_takes_to_the_skies.png |
| `canon/basketball/basketball-body.png` (179x179) | Basketball: asset: body (left) | https://battlefordreamisland.fandom.com/wiki/File:New_Basketball_IDFB_Body.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/66/New_Basketball_IDFB_Body.png |
| `canon/basketball/basketball-angled.png` (179x179) | Basketball: asset: slightly angled | https://battlefordreamisland.fandom.com/wiki/File:THEIS.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/THEIS.png |
| `canon/basketball/basketball-front.png` (177x176) | Basketball: asset: front | https://battlefordreamisland.fandom.com/wiki/File:Basketball_front.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ed/Basketball_front.png |
| `canon/basketball/basketball-inb2.png` (179x179) | Basketball: asset: side-to-main in-between 2 | https://battlefordreamisland.fandom.com/wiki/File:Side_and_main_asset_inbetween_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6e/Side_and_main_asset_inbetween_2.png |
| `canon/basketball/basketball-inb1.png` (179x179) | Basketball: asset: side-to-main in-between | https://battlefordreamisland.fandom.com/wiki/File:Side_and_main_asset_inbetween.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0a/Side_and_main_asset_inbetween.png |
| `canon/basketball/basketball-right.png` (179x179) | Basketball: asset: body (right) | https://battlefordreamisland.fandom.com/wiki/File:Basketball_Body_copee.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/48/Basketball_Body_copee.png |
| `canon/basketball/basketball-run.png` (195x209) | Basketball: BFB pose: running | https://battlefordreamisland.fandom.com/wiki/File:Basketballrun0001.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3c/Basketballrun0001.png |
| `canon/basketball/basketball-pushed.png` (179x209) | Basketball: TPOT pose: pushed | https://battlefordreamisland.fandom.com/wiki/File:Basketballpushed.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Basketballpushed.png |
| `canon/basketball/basketball-precheer.png` (182x211) | Basketball: BFB pose: before the cheer | https://battlefordreamisland.fandom.com/wiki/File:Basketball_-_before_cheer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Basketball_-_before_cheer.png |
| `canon/basketball/basketball-cheer.png` (188x221) | Basketball: BFB pose: the cheer | https://battlefordreamisland.fandom.com/wiki/File:Basketball_-_the_cheer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Basketball_-_the_cheer.png |
| `canon/basketball/basketball-onhead.png` (180x179) | Basketball: TPOT pose: bouncing on a head | https://battlefordreamisland.fandom.com/wiki/File:Basketball_bouncing_on_Four%E2%80%99s_head.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3d/Basketball_bouncing_on_Four%E2%80%99s_head.png |
| `canon/basketball/basketball-bouncy.png` (181x198) | Basketball: TPOT pose: it's nice to be bouncy | https://battlefordreamisland.fandom.com/wiki/File:It%27s_nice_to_be_bouncy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/02/It%27s_nice_to_be_bouncy.png |
| `canon/basketball/basketball-runt.png` (178x208) | Basketball: TPOT 1 pose: running | https://battlefordreamisland.fandom.com/wiki/File:BasketballRunTPOT1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/49/BasketballRunTPOT1.png |
| `canon/basketball/basketball-great.png` (185x185) | Basketball: TPOT pose: doing great | https://battlefordreamisland.fandom.com/wiki/File:Basketball.DoingGreat%21.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/Basketball.DoingGreat%21.png |
| `canon/basketball/basketball-happy.png` (179x204) | Basketball: TPOT pose: happy | https://battlefordreamisland.fandom.com/wiki/File:Basketball_is_feelin%27_happy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/33/Basketball_is_feelin%27_happy.png |
| `canon/basketball/basketball-toobouncy.png` (176x199) | Basketball: BFB pose: too bouncy | https://battlefordreamisland.fandom.com/wiki/File:BasketballIsTooBouncy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/BasketballIsTooBouncy.png |
| `canon/basketball/basketball-angry.png` (179x201) | Basketball: IDFB pose: angry | https://battlefordreamisland.fandom.com/wiki/File:AngryBasketBall.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d5/AngryBasketBall.png |
| `canon/basketball/basketball-gasp.png` (186x216) | Basketball: TPOT pose: gasp | https://battlefordreamisland.fandom.com/wiki/File:Gaspsketball.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Gaspsketball.png |
| `canon/basketball/basketball-thrown.png` (189x178) | Basketball: TPOT pose: being thrown | https://battlefordreamisland.fandom.com/wiki/File:Basketball_casually_being_thrown.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/Basketball_casually_being_thrown.png |
| `canon/basketball/basketball-gasp2.png` (188x218) | Basketball: TPOT pose: gasp | https://battlefordreamisland.fandom.com/wiki/File:Basketball_gasp.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Basketball_gasp.png |

### Animation batch 7 (2026-11-29): show pictures for Liy, Money, Blocky and Fries

Pictures from BFDIA, BFB, TPOT and BFDIE (jacknjellify; BFDIE as the BFDI wiki lists it), from the BFDI wiki (battlefordreamisland.fandom.com),
taken from its image host (static.wikia.nocookie.net). Blocky's and Fries's were found by the canon-art catalogue (reports-archive/art-next/
canon-art-catalog.md); Liy's and Money's were found for this batch on their wiki Gallery pages (gallery poses: the wiki does not give the episode).
Each is cut to its own outline and scaled so the character's body is the size of the fighter's render (by body area; Blocky's flat body and Money
lying flat by the render's width); nothing was redrawn or recoloured. Candle's moves reuse her Inanimate Insanity pictures already listed above
(`candle-inner-flame.png`, `candle-maddening.png`, `candle-mad.png`): no new file for her. Fan-work use, as everything above.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/liy/liy-angry.png` (200x193) | Liy: angry, both fists up | File:Liy_angry.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/Liy_angry.png/revision/latest?cb=20210426021140 |
| `canon/liy/liy-squish.png` (228x204) | Liy: "try squishing it", the long arm out | File:Liy_squish.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/12/Liy_squish.png/revision/latest?cb=20210426021813 |
| `canon/liy/liy-bucko.png` (144x194) | Liy: "Switch up, Bucko", her switch flipped up | File:Switch_Up,_Bucko.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/Switch_Up%2C_Bucko.png/revision/latest?cb=20260726072314 |
| `canon/liy/liy-climb.png` (218x222) | Liy: tipped forward, reaching (climbing) | File:Liy_climb.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/25/Liy_climb.png/revision/latest?cb=20210426192301 |
| `canon/liy/liy-boost.png` (249x197) | Liy: pointing, arm out | File:Liy_boost.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Liy_boost.png/revision/latest?cb=20210426192151 |
| `canon/liy/liy-spedup.png` (210x195) | Liy: Sped Up Liy: lit up, running | File:Sped_Up_Liy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8e/Sped_Up_Liy.png/revision/latest?cb=20260729130249 |
| `canon/liy/liy-devious.png` (176x210) | Liy: Devious Liy: the lights off | File:Devious_Liy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d9/Devious_Liy.png/revision/latest?cb=20260203154344 |
| `canon/liy/liy-speedster.png` (218x211) | Liy: "The speedster": her switch flipped, running | File:Liy_The_speedster.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/Liy_The_speedster.png/revision/latest?cb=20260801032905 |
| `canon/liy/liy-strong.png` (166x195) | Liy: strong (flexing) | File:Liy_strong.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b4/Liy_strong.png/revision/latest?cb=20230909174318 |
| `canon/liy/liy-ouch.png` (202x189) | Liy: "ouch" | File:LIYOUCH.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4c/LIYOUCH.png/revision/latest?cb=20200328143539 |
| `canon/liy/liy-zapped.png` (223x235) | Liy: zapped (x eyes) | File:Liy_zapped.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Liy_zapped.png/revision/latest?cb=20210426022311 |
| `canon/liy/liy-defend.png` (220x190) | Liy: defending, arms out | File:Liy_defend.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d2/Liy_defend.png/revision/latest?cb=20210426022936 |
| `canon/liy/liy-yay.png` (189x185) | Liy: yay | File:Liy_yay.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bf/Liy_yay.png/revision/latest?cb=20210426021938 |
| `canon/money/money-mad.png` (197x195) | Money: Mad Money | File:Mad_moneh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2a/Mad_moneh.png/revision/latest?cb=20260303141214 |
| `canon/money/money-calm.png` (223x191) | Money: "Calm down", arms out | File:CalmDownMoney.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5a/CalmDownMoney.png/revision/latest?cb=20260214144434 |
| `canon/money/money-forweeks.png` (212x187) | Money: "For weeks!!!", shaking mad | File:For_weeks!!!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1e/For_weeks%21%21%21.png/revision/latest?cb=20260227135954 |
| `canon/money/money-evil.png` (175x198) | Money: "Money starts her evil arc" | File:Money_starts_her_evil_arc.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/78/Money_starts_her_evil_arc.png/revision/latest?cb=20260227135951 |
| `canon/money/money-you.png` (211x237) | Money: "Money YOU!!", hopping | File:Money_YOU!!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Money_YOU%21%21.png/revision/latest?cb=20260227135952 |
| `canon/money/money-cheers.png` (214x193) | Money: cheering, arms out | File:Money_cheers_as_Sticker's_extra_points_are_gone.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f9/Money_cheers_as_Sticker%27s_extra_points_are_gone.png/revision/latest?cb=20260303141214 |
| `canon/money/money-float.png` (203x189) | Money: floating, looking concerned | File:Money_Floating_While_Looking_Concerned.PNG | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4b/Money_Floating_While_Looking_Concerned.PNG/revision/latest?cb=20260209161626 |
| `canon/money/money-angry.png` (192x193) | Money: angry | File:AngryMoney.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/AngryMoney.png/revision/latest?cb=20260214144357 |
| `canon/money/money-sitting.png` (212x171) | Money: sitting down happily | File:Money_Sitting_Down_Happily.PNG | https://static.wikia.nocookie.net/battlefordreamisland/images/6/69/Money_Sitting_Down_Happily.PNG/revision/latest?cb=20260209152058 |
| `canon/money/money-scared.png` (196x202) | Money: scared | File:MoneyScared.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d0/MoneyScared.png/revision/latest?cb=20260205221306 |
| `canon/money/money-nomore.png` (212x84) | Money: "No more money", lying flat | File:No_more_money.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/No_more_money.png/revision/latest?cb=20260114130359 |
| `canon/money/money-proud.png` (191x197) | Money: proud | File:MoneyProud.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6c/MoneyProud.png/revision/latest?cb=20260227135953 |
| `canon/blocky/blocky-throw.png` (205x194) | Blocky: BFB pose: throw | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/Blocky_throw.png |
| `canon/blocky/blocky-atk.png` (265x216) | Blocky: BFB pose: about to kick Woody | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/99/Blocky_-_about_to_kick_Woodyyy.png |
| `canon/blocky/blocky-kick.png` (317x196) | Blocky: BFB pose: kick | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Blockick.png |
| `canon/blocky/blocky-prank.png` (193x174) | Blocky: BFB 24: For a prank! | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4b/Blocky_-_For_a_Prank%21_%28BFB_24%29.png |
| `canon/blocky/blocky-spinpose.png` (200x209) | Blocky: BFDI pose, tilted | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f7/Blocky_pose1.png |
| `canon/blocky/blocky-fdi.png` (195x192) | Blocky: item: Blocky's Funny Doings logo | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3e/BlockysFunnyDoings.png |
| `canon/blocky/blocky-glove.png` (198x198) | Blocky: BFB pose: super spiky glove | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/Blocky_-_SUPER_SPIKY_GLOVE.png |
| `canon/blocky/blocky-spin1.png` (191x190) | Blocky: asset: diamond spin (Symbol 0001) | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b4/Symbol_00001.png |
| `canon/blocky/blocky-spin4.png` (192x182) | Blocky: asset: diamond spin (Symbol 10004) | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bf/Symbol_10004.png |
| `canon/blocky/blocky-spin7.png` (188x178) | Blocky: asset: diamond spin (Symbol 10007) | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a5/Symbol_10007.png |
| `canon/blocky/blocky-fail.png` (156x188) | Blocky: BFB pose: prank failure | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9f/Prank_failure.png |
| `canon/blocky/blocky-tumble.png` (147x156) | Blocky: asset: tumbling (Blockrrrr6) | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/Blockrrrr6.png |
| `canon/fries/fries-shout.png` (137x214) | Fries: BFDIA 12 voting pose | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/6/69/Fries_BFDIA_12_Voting.png |
| `canon/fries/fries-last.png` (155x201) | Fries: IDFB 1: holding his only fry | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8e/IDFB_Fries_last_fry.png |
| `canon/fries/fries-running.png` (146x222) | Fries: BFDIA pose | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6c/Fries5.png |
| `canon/fries/fries-below.png` (133x187) | Fries: asset: seen from below | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/08/Fries_Body_Below.png |
| `canon/fries/fries-fof.png` (163x208) | Fries: BFDIA pose: Fry or Flight | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Fry_or_Flight.png |
| `canon/fries/fries-back.png` (134x185) | Fries: asset: back | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/48/Friesbackside.png |
| `canon/fries/fries-angrylast.png` (138x216) | Fries: IDFB 1: angry, a single fry remaining | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cd/ANGRY1Fry%21.png |
| `canon/fries/fries-lying.png` (272x157) | Fries: BFDIA still, lying (cut-out) | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Screenshot_2024-06-24_1.24.22_PM-removebg-preview.png |

### Animation batch 8 (2026-11-29): show pictures for Bomby, Snowball, David, Tree and Loser

Pictures from BFDI, BFDIA, BFB and TPOT (jacknjellify), from the BFDI wiki (battlefordreamisland.fandom.com), taken from its image host
(static.wikia.nocookie.net). Bomby's and Snowball's were found by the canon-art catalogue (reports-archive/art-next/canon-art-catalog.md);
David's, Tree's and Loser's were found for this batch on their wiki Gallery pages (gallery poses: the wiki does not always give the episode).
Tree's are all TPOT "Tree the Purple" pictures, to match his purple render. Each is cut to its own outline and scaled so the character's body
is the size of the fighter's render (by body area; David's stick figure and the jumpscare by height, Bomby's by the width of his grey ball,
Loser's by the area of his cream cube); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/david/david-angry1.png` (103x200) | David: angry, eyebrows down | File:AngryDavid1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/AngryDavid1.png/revision/latest?cb=20260307192526 |
| `canon/david/david-angry2.png` (103x200) | David: angry, shouting | File:AngryDavid2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/AngryDavid2.png/revision/latest?cb=20260307192600 |
| `canon/david/david-stern.png` (103x200) | David: eyebrows down, stern | File:Eyebrow'd_David.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/63/Eyebrow%27d_David.png/revision/latest?cb=20260307192427 |
| `canon/david/david-climb.png` (110x200) | David: climbing, one arm up | File:David_Climbing.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/David_Climbing.png/revision/latest?cb=20260526181122 |
| `canon/david/david-bruhhh.png` (108x160) | David: slumped over ("bruh") | File:David_BRUHHH.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1d/David_BRUHHH.png/revision/latest?cb=20200413060121 |
| `canon/david/david-u1.png` (249x230) | David: BFDI 18 jumpscare, frame 1 (red, sparking) | File:David_U0001.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/57/David_U0001.png/revision/latest?cb=20170712185529 |
| `canon/david/david-u3.png` (255x230) | David: BFDI 18 jumpscare, frame 3 | File:David_U0003.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/David_U0003.png/revision/latest?cb=20220703023442 |
| `canon/david/david-u5.png` (222x230) | David: BFDI 18 jumpscare, frame 5 | File:David_U0005.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/David_U0005.png/revision/latest?cb=20170712185604 |
| `canon/david/david-teeth.png` (105x200) | David: smiling with teeth | File:David_smiling_with_teeth.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/David_smiling_with_teeth.png/revision/latest?cb=20231025053101 |
| `canon/david/david-ouch.png` (103x200) | David: mouth open, hurt | File:David_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f0/David_2.png/revision/latest?cb=20170105232832 |
| `canon/david/david-xeyes.png` (103x200) | David: X eyes | File:David_body_X-eyes.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fc/David_body_X-eyes.png/revision/latest?cb=20180305194828 |
| `canon/tree/tree-smile.png` (171x179) | Tree: BFDIA Tree the Purple, smiling | File:BFDIA_Tree_the_Purple.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/BFDIA_Tree_the_Purple.png/revision/latest?cb=20251004025154 |
| `canon/tree/tree-shout.png` (176x211) | Tree: TPOT, complaining | File:Complaining.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/54/Complaining.png/revision/latest?cb=20250802165633 |
| `canon/tree/tree-halflid.png` (172x200) | Tree: TPOT, complaining, half-lidded | File:Complaining2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ea/Complaining2.png/revision/latest?cb=20250802165645 |
| `canon/tree/tree-march.png` (167x198) | Tree: TPOT, marching | File:Marching.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f5/Marching.png/revision/latest?cb=20250802164801 |
| `canon/tree/tree-gasp.png` (160x205) | Tree: TPOT, "may his flabbers be gasted" | File:May_his_flabbers_be_gasted.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/May_his_flabbers_be_gasted.png/revision/latest?cb=20250802164142 |
| `canon/tree/tree-oh.png` (172x208) | Tree: TPOT, a round "o" | File:PURPLE_TREE_PURPLE_TREE.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c6/PURPLE_TREE_PURPLE_TREE.png/revision/latest?cb=20250714224011 |
| `canon/tree/tree-yell.png` (177x219) | Tree: TPOT, shouting | File:TreeThePurpleGreenArm.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0a/TreeThePurpleGreenArm.png/revision/latest?cb=20250718001225 |
| `canon/tree/tree-unacc.png` (173x215) | Tree: TPOT, "unacceptable" | File:TreeUnacceptable.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/23/TreeUnacceptable.png/revision/latest?cb=20250802165214 |
| `canon/tree/tree-smug.png` (171x204) | Tree: TPOT 19, eyes shut | File:Tree_The_Purple_Tpot_19.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/35/Tree_The_Purple_Tpot_19.png/revision/latest?cb=20250714183008 |
| `canon/tree/tree-think.png` (170x200) | Tree: Tree the Purple, thinking | File:Tree_the_Purple.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/81/Tree_the_Purple.png/revision/latest?cb=20250714210826 |
| `canon/loser/loser-proud.png` (160x198) | Loser: proud of himself | File:LoserProudOfHimself.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/84/LoserProudOfHimself.png/revision/latest?cb=20250222175602 |
| `canon/loser/loser-whatsup.png` (169x198) | Loser: "What's up?" | File:LoserWhat'sUp.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/26/LoserWhat%27sUp.png/revision/latest?cb=20200425093804 |
| `canon/loser/loser-run.png` (165x195) | Loser: BFB, running | File:Loser_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Loser_2.png/revision/latest?cb=20180222214635 |
| `canon/loser/loser-point.png` (173x200) | Loser: BFB, pointing | File:Loser_8.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6d/Loser_8.png/revision/latest?cb=20180622224351 |
| `canon/loser/loser-armsup.png` (223x202) | Loser: arms up | File:Loser_Arms_Up.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/Loser_Arms_Up.png/revision/latest?cb=20200328082850 |
| `canon/loser/loser-tilt.png` (152x197) | Loser: BFB 3, tilted back | File:Loser_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4b/Loser_BFB3.png/revision/latest?cb=20210322101454 |
| `canon/loser/loser-fgun.png` (221x193) | Loser: finger guns | File:Loser_finger_gunnnnnn.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f9/Loser_finger_gunnnnnn.png/revision/latest?cb=20200305020300 |
| `canon/loser/loser-happy.png` (267x205) | Loser: happy, both arms up | File:Loser_happy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1d/Loser_happy.png/revision/latest?cb=20200425103244 |
| `canon/loser/loser-oof.png` (211x216) | Loser: "oof", kicked | File:Loser_oof.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6d/Loser_oof.png/revision/latest?cb=20200505020551 |
| `canon/loser/loser-w.png` (196x207) | Loser: leaning back | File:Loser_w.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/Loser_w.png/revision/latest?cb=20171223203942 |
| `canon/loser/loser-meh.png` (176x202) | Loser: "meh", a shrug | File:Loser_meh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Loser_meh.png/revision/latest?cb=20180707010209 |
| `canon/bomby/bomby-lit.png` (220x226) | Bomby: TPOT 5 pose: lit | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Bombylittpot5.png |
| `canon/bomby/bomby-shocked.png` (246x222) | Bomby: TPOT 5 pose: lit, shocked | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/39/Bombylitshockedtpot5.png |
| `canon/bomby/bomby-flyaway.png` (215x205) | Bomby: BFDI pose: flies away before exploding | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/7/72/Bomby_fly_away_before_exploding.png |
| `canon/bomby/bomby-hold.png` (166x193) | Bomby: BFB pose: holding his fuse | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/4/45/Bomby_holding_fuse.png |
| `canon/bomby/bomby-run.png` (239x183) | Bomby: BFB pose: no time for this, we gotta run | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/89/Theresnotimeforthiswegottarun0001.png |
| `canon/bomby/bomby-fiery.png` (222x239) | Bomby: BFB pose: lit, sacrificing himself to save his team | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f6/Bomby_fiery_lit.png |
| `canon/bomby/bomby-exploded.png` (205x183) | Bomby: asset: a little bit exploded (BFB 3) | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/3/30/Bomby_DED.png |
| `canon/bomby/bomby-litfuse.png` (197x215) | Bomby: BFDI pose: Firey, you lit my fuse! | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Firey_you_lit_my_fuse%21.png |
| `canon/snowball/snowball-angry.png` (221x209) | Snowball: BFB pose: angry | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2a/AngryBoi.png |
| `canon/snowball/snowball-armsup.png` (223x207) | Snowball: BFB pose, angry, arms up | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/SNB1.png |
| `canon/snowball/snowball-fists.png` (243x213) | Snowball: BFB pose, fists raised | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2f/4211.png |
| `canon/snowball/snowball-what.png` (190x209) | Snowball: BFB pose: what should I throw | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/85/Snowball_what_should_I_throw.png |
| `canon/snowball/snowball-strong.png` (250x210) | Snowball: TPOT: STRONG SNOWBALL! | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/STRONGSNOWBALL%21.png |
| `canon/snowball/snowball-mad16.png` (227x205) | Snowball: TPOT 16 pose: mad | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/Snowball_mad%28TPOT16%29.png |
| `canon/snowball/snowball-shout.png` (254x234) | Snowball: BFB voting icon pose, shouting | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5a/Snowball_voting_Icon.png |
| `canon/snowball/snowball-body.png` (178x178) | Snowball: asset: current body | (catalogue) | https://static.wikia.nocookie.net/battlefordreamisland/images/1/19/SnowballNewAsset.png |

### Animation batch 9 (2026-11-29): show pictures for Cake, Gaty, Taco, Lollipop and Bell

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), from the BFDI wiki (battlefordreamisland.fandom.com), taken from its image host
(static.wikia.nocookie.net). They were found for this batch on the five characters' wiki Gallery pages (gallery poses: the wiki does not
always give the episode); reports-archive/art-next/canon-art-catalog-b9.md lists them by move. Each is cut to its own outline and scaled so
the character's body is the size of the fighter's render (by body area); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/cake/cake-grin.png` (146x201) | Cake: a big grin | File:CakeCleaned2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ef/CakeCleaned2.png/revision/latest?cb=20260920145028 |
| `canon/cake/cake-bite.png` (143x200) | Cake: mouth open (BFDIA) | File:BFDIAcaket.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/29/BFDIAcaket.png/revision/latest?cb=20241102151639 |
| `canon/cake/cake-present.png` (179x180) | Cake: wiki pose, one arm up | File:Cake_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/72/Cake_wiki_pose.png/revision/latest?cb=20181016025157 |
| `canon/cake/cake-yay.png` (143x206) | Cake: "yay" | File:Cake_yay.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7f/Cake_yay.png/revision/latest?cb=20171223204137 |
| `canon/cake/cake-flat.png` (221x188) | Cake: lying flat | File:Brokencake.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cd/Brokencake.png/revision/latest?cb=20190717231930 |
| `canon/cake/cake-coward.png` (182x202) | Cake: cowering, tilted back | File:Cake_coward_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/Cake_coward_2.png/revision/latest?cb=20241202215559 |
| `canon/cake/cake-scared.png` (184x205) | Cake: scared, tilted back | File:Cake_scared.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/19/Cake_scared.png/revision/latest?cb=20180705150035 |
| `canon/cake/cake-squint.png` (155x200) | Cake: eyes screwed shut | File:CAKEclosinghiseyes.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/48/CAKEclosinghiseyes.png/revision/latest?cb=20210320003534 |
| `canon/cake/cake-armup.png` (202x266) | Cake: pushing his team's buzzer, one arm up | File:Cake.Pushinghisteamsbuzzer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9e/Cake.Pushinghisteamsbuzzer.png/revision/latest?cb=20230915195821 |
| `canon/cake/cake-kick.png` (192x216) | Cake: a step out, leaning back | File:One_small_step_for_cake.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d2/One_small_step_for_cake.png/revision/latest?cb=20200218032756 |
| `canon/cake/cake-blush.png` (149x202) | Cake: smiling, blushing (TPOT) | File:Tpot_renders0018.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/14/Tpot_renders0018.png/revision/latest?cb=20250202025229 |
| `canon/cake/cake-angry.png` (145x199) | Cake: angry | File:Angry_Cake.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8c/Angry_Cake.png/revision/latest?cb=20220620083502 |
| `canon/cake/cake-protect.png` (142x192) | Cake: determined, gritted (TPOT 2) | File:Cake.ProtectorTPOT2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8b/Cake.ProtectorTPOT2.png/revision/latest?cb=20230918210845 |
| `canon/gaty/gaty-kick.png` (391x254) | Gaty: wiki pose, a leg out | File:Gaty_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d9/Gaty_wiki_pose.png/revision/latest?cb=20181016025615 |
| `canon/gaty/gaty-shout.png` (291x244) | Gaty: shouting | File:Gaty_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Gaty_-_chatter.png/revision/latest?cb=20210613081611 |
| `canon/gaty/gaty-calm.png` (304x195) | Gaty: sitting, eyes shut | File:GATE3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/ba/GATE3.png/revision/latest?cb=20190629181518 |
| `canon/gaty/gaty-stern.png` (275x214) | Gaty: frowning, sitting low | File:Gaty_face.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a3/Gaty_face.png/revision/latest?cb=20180823172219 |
| `canon/gaty/gaty-coward.png` (311x285) | Gaty: cowering, tilted back | File:Gaty_coward_1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8d/Gaty_coward_1.png/revision/latest?cb=20241202215603 |
| `canon/gaty/gaty-tongue.png` (288x276) | Gaty: tongue out, winking | File:Gaty_tounge.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/08/Gaty_tounge.png/revision/latest?cb=20190206032229 |
| `canon/gaty/gaty-evil.png` (293x254) | Gaty: "gets evil", a sly grin | File:Gaty_gets_evillll.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c5/Gaty_gets_evillll.png/revision/latest?cb=20180823172224 |
| `canon/gaty/gaty-zapped.png` (293x291) | Gaty: wide eyes, tumbling | File:Asdsadsada.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f4/Asdsadsada.png/revision/latest?cb=20190319202557 |
| `canon/gaty/gaty-flat.png` (373x203) | Gaty: lying flat | File:Gaty_laying0001.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c5/Gaty_laying0001.png/revision/latest?cb=20180814013826 |
| `canon/gaty/gaty-grit.png` (283x234) | Gaty: gritted teeth | File:Gaty_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Gaty_2.png/revision/latest?cb=20190916085038 |
| `canon/gaty/gaty-welcome.png` (284x203) | Gaty: happy ("hey Taco") | File:Gaty_happy_hey_taco.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/92/Gaty_happy_hey_taco.png/revision/latest?cb=20191216220211 |
| `canon/gaty/gaty-smug.png` (305x251) | Gaty: smug grin | File:Gta.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/25/Gta.png/revision/latest?cb=20210320155205 |
| `canon/gaty/gaty-laugh.png` (290x245) | Gaty: laughing | File:GatepOser.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e7/GatepOser.png/revision/latest?cb=20210508190502 |
| `canon/gaty/gaty-grr.png` (296x233) | Gaty: "grrr" | File:Grrrratiry.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f3/Grrrratiry.png/revision/latest?cb=20190728193942 |
| `canon/taco/taco-grin.png` (209x181) | Taco: grinning (BFDIA 15) | File:Tacobell_bfdia_15.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ed/Tacobell_bfdia_15.png/revision/latest?cb=20250407074933 |
| `canon/taco/taco-smile.png` (210x178) | Taco: smiling (IDFB) | File:TacoBell_IDFB.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d1/TacoBell_IDFB.png/revision/latest?cb=20230113164557 |
| `canon/taco/taco-windup.png` (210x209) | Taco: about to throw seeds, arm up | File:Taco_about_to_throw_seeds.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Taco_about_to_throw_seeds.png/revision/latest?cb=20220103050439 |
| `canon/taco/taco-murderer.png` (239x191) | Taco: "what do you want, murderer" | File:Taco_what_do_you_want_murderer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4f/Taco_what_do_you_want_murderer.png/revision/latest?cb=20220103050502 |
| `canon/taco/taco-trapped.png` (251x188) | Taco: screeched, gritted | File:Screehed12.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Screehed12.png/revision/latest?cb=20220103050530 |
| `canon/taco/taco-armsup.png` (210x242) | Taco: both arms up, scared | File:Taco_jawbreaker_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/Taco_jawbreaker_2.png/revision/latest?cb=20220103050831 |
| `canon/taco/taco-tilt.png` (221x222) | Taco: tilted, alarmed | File:Taco_jawbreaker_4.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a9/Taco_jawbreaker_4.png/revision/latest?cb=20220103050851 |
| `canon/taco/taco-cock.png` (222x201) | Taco: arm cocked back | File:Taco_jawbreaker_11.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c9/Taco_jawbreaker_11.png/revision/latest?cb=20220103051016 |
| `canon/taco/taco-fold.png` (224x177) | Taco: tipped over backwards | File:Taco_jawbreaker_12.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/41/Taco_jawbreaker_12.png/revision/latest?cb=20220103051025 |
| `canon/taco/taco-tumble.png` (246x196) | Taco: tumbling, screaming | File:Taco_jawbreaker_14.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/Taco_jawbreaker_14.png/revision/latest?cb=20220103051045 |
| `canon/taco/taco-slide.png` (225x211) | Taco: low, legs out, tongue out | File:Taco_jawbreaker_15.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/Taco_jawbreaker_15.png/revision/latest?cb=20220103051056 |
| `canon/taco/taco-set.png` (198x170) | Taco: set, frowning | File:TCO3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/TCO3.png/revision/latest?cb=20220103051351 |
| `canon/taco/taco-fists.png` (208x219) | Taco: fists up, gritted | File:Grrrtaco.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/92/Grrrtaco.png/revision/latest?cb=20220103051704 |
| `canon/taco/taco-scream.png` (224x203) | Taco: screaming, eyes shut | File:Taco_d0018.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/73/Taco_d0018.png/revision/latest?cb=20220103051755 |
| `canon/taco/taco-toss.png` (230x207) | Taco: "that's right", arm over her head | File:Taco_thats_right.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/54/Taco_thats_right.png/revision/latest?cb=20220103052304 |
| `canon/taco/taco-mad.png` (218x198) | Taco: angry, fists up | File:Taco_still_trapped.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d8/Taco_still_trapped.png/revision/latest?cb=20220103052350 |
| `canon/taco/taco-bite.png` (178x203) | Taco: mouth open, teeth | File:Taco_realization.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Taco_realization.png/revision/latest?cb=20220103052508 |
| `canon/lollipop/lollipop-sass.png` (93x181) | Lollipop: sassy, gritted, arm out | File:SassPop.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/SassPop.png/revision/latest?cb=20250730152527 |
| `canon/lollipop/lollipop-kick.png` (116x187) | Lollipop: wiki pose, leaning back, a leg up | File:Lollipop_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/88/Lollipop_wiki_pose.png/revision/latest?cb=20181016025722 |
| `canon/lollipop/lollipop-can.png` (97x185) | Lollipop: holding the fork repellent | File:Lollipop_fork.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Lollipop_fork.png/revision/latest?cb=20171218175831 |
| `canon/lollipop/lollipop-spray.png` (104x182) | Lollipop: pointing, the can in hand | File:Agreeing_to_it.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/Agreeing_to_it.png/revision/latest?cb=20240922173059 |
| `canon/lollipop/lollipop-crash.png` (140x128) | Lollipop: arms flung out, shouting | File:Lollipop_xgetdownspeech.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/37/Lollipop_xgetdownspeech.png/revision/latest?cb=20240612232001 |
| `canon/lollipop/lollipop-smug.png` (94x192) | Lollipop: smug grin (BFB 3) | File:Lollipop_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/52/Lollipop_BFB3.png/revision/latest?cb=20210322091205 |
| `canon/lollipop/lollipop-hmmph.png` (94x192) | Lollipop: "hmmph", hand on hip | File:Lollipop_hmmph.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9e/Lollipop_hmmph.png/revision/latest?cb=20190412170510 |
| `canon/lollipop/lollipop-angry.png` (94x187) | Lollipop: angry (BFB) | File:Lollipop_in_BFB_.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b1/Lollipop_in_BFB_.png/revision/latest?cb=20180318190637 |
| `canon/lollipop/lollipop-reach.png` (176x283) | Lollipop: one arm thrown up ("grab") | File:Lollipop_Grab.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/44/Lollipop_Grab.png/revision/latest?cb=20190326233133 |
| `canon/lollipop/lollipop-noseup.png` (93x201) | Lollipop: "everyone is so mad", nose up | File:Everyone_is_so_mad.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Everyone_is_so_mad.png/revision/latest?cb=20190829024349 |
| `canon/lollipop/lollipop-happy.png` (96x183) | Lollipop: happy | File:Lollihappy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d7/Lollihappy.png/revision/latest?cb=20190728214302 |
| `canon/lollipop/lollipop-shout.png` (98x186) | Lollipop: shouting | File:Lolliangry_and_yes_the_arms_are_like_that_really.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e8/Lolliangry_and_yes_the_arms_are_like_that_really.png/revision/latest?cb=20190728214245 |
| `canon/bell/bell-check.png` (186x213) | Bell: "check it", grinning | File:Bell_Check_It.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f5/Bell_Check_It.png/revision/latest?cb=20250531065332 |
| `canon/bell/bell-clang.png` (186x200) | Bell: chatter face, angry | File:Bell_-_chatter_face.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/09/Bell_-_chatter_face.png/revision/latest?cb=20210517020352 |
| `canon/bell/bell-stern.png` (186x200) | Bell: angry idle | File:Bell_angry_idle.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4a/Bell_angry_idle.png/revision/latest?cb=20210402081405 |
| `canon/bell/bell-laugh.png` (186x200) | Bell: happy, laughing | File:Happy_Bell.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b5/Happy_Bell.png/revision/latest?cb=20200824230826 |
| `canon/bell/bell-none.png` (186x200) | Bell: "none of your business" | File:Bell_none_of_your_business.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d3/Bell_none_of_your_business.png/revision/latest?cb=20210401205955 |
| `canon/bell/bell-hup.png` (186x200) | Bell: "hup", straining | File:Bell_hup.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/Bell_hup.png/revision/latest?cb=20210401210101 |
| `canon/bell/bell-hup2.png` (186x200) | Bell: "hup", straining (2) | File:Bell_hup_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9a/Bell_hup_2.png/revision/latest?cb=20210401210229 |
| `canon/bell/bell-swing.png` (199x293) | Bell: swinging on her string | File:BLL1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f6/BLL1.png/revision/latest?cb=20190627232918 |
| `canon/bell/bell-whoa.png` (218x346) | Bell: swinging on her string, startled | File:I_want_a_transparent_of_thiis.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/I_want_a_transparent_of_thiis.png/revision/latest?cb=20200219072403 |
| `canon/bell/bell-shout.png` (186x203) | Bell: chatter, shouting | File:Bell_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Bell_-_chatter.png/revision/latest?cb=20210613074202 |
| `canon/bell/bell-scare.png` (186x200) | Bell: scared | File:Bell_scare.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/96/Bell_scare.png/revision/latest?cb=20210402081240 |

### Animation batch 10 (2026-11-30): show pictures for Fanny, Pillow, Remote, Saw and Naily

Pictures from BFDIA, IDFB, BFB and TPOT (jacknjellify), from the BFDI wiki (battlefordreamisland.fandom.com), taken from its image host
(static.wikia.nocookie.net). They were found for this batch on the five characters' wiki Gallery pages (gallery poses: the wiki does not
always give the episode); reports-archive/art-next/canon-art-catalog-b10.md lists them by move. Each is cut to its own outline and scaled so
the character's body is the size of the fighter's render (by body area); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/fanny/fanny-angry.png` (155x227) | Fanny: angry | File:Fanny_angry.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a4/Fanny_angry.png/revision/latest?cb=20171218173116 |
| `canon/fanny/fanny-chatter.png` (162x217) | Fanny: chatter, shouting | File:Fanny_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Fanny_-_chatter.png/revision/latest?cb=20210613074357 |
| `canon/fanny/fanny-yell.png` (162x238) | Fanny: yelling (BFB 13) | File:Fannybfb13.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6c/Fannybfb13.png/revision/latest?cb=20190907144214 |
| `canon/fanny/fanny-sit.png` (154x202) | Fanny: sitting, a smirk | File:Fanny_sitting.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0a/Fanny_sitting.png/revision/latest?cb=20210713042440 |
| `canon/fanny/fanny-calm.png` (149x214) | Fanny: IDFB pose, calm | File:FannyIDFB.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bc/FannyIDFB.png/revision/latest?cb=20220611164414 |
| `canon/fanny/fanny-scream.png` (164x227) | Fanny: screaming | File:Fanny_screaming_at_the_top_of_her_lungs.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b4/Fanny_screaming_at_the_top_of_her_lungs.png/revision/latest?cb=20201027180823 |
| `canon/fanny/fanny-frown.png` (155x219) | Fanny: frowning (BFB 11) | File:Fanny_in_BFB_11.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/23/Fanny_in_BFB_11.png/revision/latest?cb=20180528124903 |
| `canon/fanny/fanny-happy.png` (162x204) | Fanny: happy, mouth open | File:She_angy_hapy_2_be_with_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4b/She_angy_hapy_2_be_with_2.png/revision/latest?cb=20201001034823 |
| `canon/fanny/fanny-mad.png` (153x229) | Fanny: mad | File:Fanny_hate01.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/57/Fanny_hate01.png/revision/latest?cb=20180326194808 |
| `canon/fanny/fanny-scowl.png` (153x213) | Fanny: scowling, recovered | File:Fanny_Recovered.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/Fanny_Recovered.png/revision/latest?cb=20201001035602 |
| `canon/fanny/fanny-intro.png` (149x222) | Fanny: intro pose | File:Fanny_intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/ff/Fanny_intro.png/revision/latest?cb=20190119015219 |
| `canon/fanny/fanny-stern.png` (149x223) | Fanny: stern | File:Fannyu.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/da/Fannyu.png/revision/latest?cb=20180326194743 |
| `canon/fanny/fanny-tipped.png` (193x207) | Fanny: wiki pose, tipped back | File:Fanny_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3e/Fanny_wiki_pose.png/revision/latest?cb=20181016025441 |
| `canon/fanny/fanny-flower.png` (187x201) | Fanny: yelling, leaning in | File:I_hate_flower.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/32/I_hate_flower.png/revision/latest?cb=20200204175405 |
| `canon/fanny/fanny-ow.png` (151x234) | Fanny: "ow" | File:Fanny_-_ow.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/40/Fanny_-_ow.png/revision/latest?cb=20210520123338 |
| `canon/fanny/fanny-zapped.png` (165x227) | Fanny: zapped, X eyes | File:Fanny_Zapped.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8c/Fanny_Zapped.png/revision/latest?cb=20251124130947 |
| `canon/pillow/pillow-grump.png` (202x212) | Pillow: arms out, annoyed | File:Come_on_Coiny_show_some_respect.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/Come_on_Coiny_show_some_respect.png/revision/latest?cb=20200723065018 |
| `canon/pillow/pillow-side.png` (163x205) | Pillow: looking aside, cross | File:Pillow_mad.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/93/Pillow_mad.png/revision/latest?cb=20180823172625 |
| `canon/pillow/pillow-happy.png` (184x218) | Pillow: happy (BFB 3) | File:Pillow_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d8/Pillow_BFB3.png/revision/latest?cb=20210322101813 |
| `canon/pillow/pillow-run.png` (187x214) | Pillow: running | File:Pillow_Run_transparent.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/Pillow_Run_transparent.png/revision/latest?cb=20250419075623 |
| `canon/pillow/pillow-reach.png` (173x211) | Pillow: reaching out | File:Come_on_and_hug_pillow.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cf/Come_on_and_hug_pillow.png/revision/latest?cb=20250419090316 |
| `canon/pillow/pillow-smile.png` (146x201) | Pillow: IDFB pose, smiling | File:PillowIDFB_Pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/23/PillowIDFB_Pose.png/revision/latest?cb=20230113164416 |
| `canon/pillow/pillow-float.png` (219x205) | Pillow: tipped over, eyes shut | File:Peelow.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dd/Peelow.png/revision/latest?cb=20200218152120 |
| `canon/pillow/pillow-grin.png` (185x218) | Pillow: grinning | File:Pillow_flutter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/68/Pillow_flutter.png/revision/latest?cb=20171218180217 |
| `canon/pillow/pillow-oh.png` (154x200) | Pillow: "oh" | File:Pillow_-_Oh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d7/Pillow_-_Oh.png/revision/latest?cb=20210521143140 |
| `canon/pillow/pillow-wave.png` (191x214) | Pillow: wiki pose, one arm up | File:Pillow_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f6/Pillow_wiki_pose.png/revision/latest?cb=20181016030241 |
| `canon/pillow/pillow-guard.png` (142x200) | Pillow: arms crossed, mouth shut tight | File:Pillow_arms_crossed.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Pillow_arms_crossed.png/revision/latest?cb=20190103014949 |
| `canon/pillow/pillow-shout.png` (165x219) | Pillow: chatter, shouting | File:Pillow_-_Chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4f/Pillow_-_Chatter.png/revision/latest?cb=20210613074349 |
| `canon/pillow/pillow-scream.png` (243x233) | Pillow: screaming, arms up | File:Hulp.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/20/Hulp.png/revision/latest?cb=20200229033212 |
| `canon/pillow/pillow-notes.png` (168x214) | Pillow: writing her notes | File:24_pillow_writing.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9b/24_pillow_writing.png/revision/latest?cb=20190908011418 |
| `canon/pillow/pillow-smug.png` (144x215) | Pillow: smug (BFB 13) | File:Pillowbfb13.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1a/Pillowbfb13.png/revision/latest?cb=20190907150705 |
| `canon/pillow/pillow-fright.png` (184x207) | Pillow: frightened | File:Pillow_Frightended.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Pillow_Frightended.png/revision/latest?cb=20171217180615 |
| `canon/pillow/pillow-coward.png` (200x203) | Pillow: cowering | File:Pillow_coward_1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/15/Pillow_coward_1.png/revision/latest?cb=20241202215608 |
| `canon/pillow/pillow-proud.png` (186x201) | Pillow: proud | File:PROUDPILLOW.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c6/PROUDPILLOW.png/revision/latest?cb=20190713024650 |
| `canon/remote/remote-angry.png` (197x200) | Remote: angry | File:A_N_G_E_R_Y_Remote.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/da/A_N_G_E_R_Y_Remote.png/revision/latest?cb=20210408055820 |
| `canon/remote/remote-reach.png` (200x194) | Remote: reaching out ("grab") | File:Remote_grab.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/40/Remote_grab.png/revision/latest?cb=20210408061026 |
| `canon/remote/remote-woohoo.png` (195x196) | Remote: "woohoo", arms up | File:Remote_woohoo.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d0/Remote_woohoo.png/revision/latest?cb=20210408161554 |
| `canon/remote/remote-splits.png` (227x168) | Remote: doing the splits | File:RemoteDoesTheSplits.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/30/RemoteDoesTheSplits.png/revision/latest?cb=20210408060212 |
| `canon/remote/remote-grit.png` (206x196) | Remote: gritted teeth (intro) | File:Remote_intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/Remote_intro.png/revision/latest?cb=20190831012442 |
| `canon/remote/remote-hop.png` (190x192) | Remote: a hop, smiling | File:Remote_hop.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/86/Remote_hop.png/revision/latest?cb=20210408161413 |
| `canon/remote/remote-crazy.png` (206x200) | Remote: a crazy walk | File:Remote_crazy_walk.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Remote_crazy_walk.png/revision/latest?cb=20210408060003 |
| `canon/remote/remote-hup.png` (212x213) | Remote: "hup" | File:Remote_hup.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4f/Remote_hup.png/revision/latest?cb=20210408161535 |
| `canon/remote/remote-mute.png` (222x182) | Remote: mouth covered | File:Remote_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Remote_-_chatter.png/revision/latest?cb=20210613172541 |
| `canon/remote/remote-batt.png` (198x192) | Remote: her batteries, cross | File:Remote_its_batteries.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/15/Remote_its_batteries.png/revision/latest?cb=20210408061036 |
| `canon/remote/remote-nr1.png` (223x221) | Remote: not responding (1) | File:Remote_not_responding.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5d/Remote_not_responding.png/revision/latest?cb=20210408161441 |
| `canon/remote/remote-nr2.png` (214x212) | Remote: not responding (2) | File:Remote_not_responding_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a1/Remote_not_responding_2.png/revision/latest?cb=20210408161449 |
| `canon/remote/remote-nr3.png` (228x220) | Remote: not responding (3) | File:Remote_not_responding_3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1d/Remote_not_responding_3.png/revision/latest?cb=20210408161457 |
| `canon/remote/remote-jam.png` (193x232) | Remote: controlled, her light on | File:Remote_controlled.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/Remote_controlled.png/revision/latest?cb=20210408062010 |
| `canon/remote/remote-grin.png` (190x193) | Remote: grinning | File:Remote_grin.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3e/Remote_grin.png/revision/latest?cb=20210408061049 |
| `canon/remote/remote-stand.png` (190x202) | Remote: standing | File:Remote_stand.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/14/Remote_stand.png/revision/latest?cb=20210408061012 |
| `canon/remote/remote-smile.png` (190x199) | Remote: smiling | File:Remote_smile.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/Remote_smile.png/revision/latest?cb=20210408161343 |
| `canon/remote/remote-scared.png` (205x218) | Remote: scared | File:Remote_scared.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/Remote_scared.png/revision/latest?cb=20210408061059 |
| `canon/remote/remote-fall.png` (217x201) | Remote: falling over | File:Remote_fall.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Remote_fall.png/revision/latest?cb=20210408161508 |
| `canon/saw/saw-grr.png` (85x195) | Saw: determined | File:Saw_tired.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/48/Saw_tired.png/revision/latest?cb=20220726225801 |
| `canon/saw/saw-explain.png` (131x203) | Saw: explaining, arms out | File:Saw_thinking.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e2/Saw_thinking.png/revision/latest?cb=20190801152346 |
| `canon/saw/saw-cheer.png` (109x207) | Saw: cheering, arm up | File:Saw_-_cheer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f8/Saw_-_cheer.png/revision/latest?cb=20210603221909 |
| `canon/saw/saw-run.png` (95x193) | Saw: running, smiling | File:Saw_TPOT_1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c3/Saw_TPOT_1.png/revision/latest?cb=20250216101135 |
| `canon/saw/saw-reach.png` (117x189) | Saw: pointing up | File:Saw_sa.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/66/Saw_sa.png/revision/latest?cb=20210507133510 |
| `canon/saw/saw-grin.png` (106x191) | Saw: a big grin | File:Hi_there.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3c/Hi_there.png/revision/latest?cb=20200328020200 |
| `canon/saw/saw-smirk.png` (99x199) | Saw: before the cheer | File:Saw_-_before_cheer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Saw_-_before_cheer.png/revision/latest?cb=20210603221901 |
| `canon/saw/saw-oh.png` (118x210) | Saw: "oh", mouth open | File:Pinksaw.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a7/Pinksaw.png/revision/latest?cb=20200114004245 |
| `canon/saw/saw-stare.png` (84x189) | Saw: staring down | File:Sawey.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/53/Sawey.png/revision/latest?cb=20200619002737 |
| `canon/saw/saw-worried.png` (93x202) | Saw: worried | File:Saw_asami.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/Saw_asami.png/revision/latest?cb=20200327200021 |
| `canon/saw/saw-scream.png` (120x204) | Saw: screaming, X eyes | File:Saw_8.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1a/Saw_8.png/revision/latest?cb=20241207093938 |
| `canon/naily/naily-mad.png` (350x199) | Naily: mad | File:Naily_Mad.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/62/Naily_Mad.png/revision/latest?cb=20210724131219 |
| `canon/naily/naily-nailed.png` (340x271) | Naily: "NAILED!" | File:Naily_-_NAILED!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Naily_-_NAILED%21.png/revision/latest?cb=20210504155245 |
| `canon/naily/naily-intro.png` (300x268) | Naily: intro pose, tipped up | File:Naily_intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e9/Naily_intro.png/revision/latest?cb=20171217200158 |
| `canon/naily/naily-see.png` (340x199) | Naily: "see", a sly grin | File:Naily_-_See.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bf/Naily_-_See.png/revision/latest?cb=20210504155258 |
| `canon/naily/naily-catch.png` (351x254) | Naily: about to catch | File:Naily_-_about_to_catch_gelatin_unless_he_jumps.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Naily_-_about_to_catch_gelatin_unless_he_jumps.png/revision/latest?cb=20210504155216 |
| `canon/naily/naily-smirk.png` (339x223) | Naily: "that ain't a problem" | File:Naily_-_Bomby,_That_ain't_a_problem.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/41/Naily_-_Bomby%2C_That_ain%27t_a_problem.png/revision/latest?cb=20210504155222 |
| `canon/naily/naily-nailed2.png` (294x207) | Naily: "I... NAILED", laughing | File:Naily_-_I..NAILED.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/65/Naily_-_I..NAILED.png/revision/latest?cb=20210504155240 |
| `canon/naily/naily-bruh.png` (321x242) | Naily: "bruh" | File:Naily_-_bruh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e2/Naily_-_bruh.png/revision/latest?cb=20210504155229 |
| `canon/naily/naily-yay.png` (361x216) | Naily: ultra happy | File:Naily_ultrahappy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/85/Naily_ultrahappy.png/revision/latest?cb=20190827190555 |
| `canon/naily/naily-madeit.png` (333x192) | Naily: "she made it" | File:Naily_-_she_made_it.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/aa/Naily_-_she_made_it.png/revision/latest?cb=20210504155303 |
| `canon/naily/naily-check.png` (352x217) | Naily: "check it" | File:Naily_Check-It.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e0/Naily_Check-It.png/revision/latest?cb=20200927230408 |
| `canon/naily/naily-wiki.png` (332x190) | Naily: wiki pose | File:Naily_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/01/Naily_wiki_pose.png/revision/latest?cb=20181016030049 |
| `canon/naily/naily-drop.png` (204x368) | Naily: "cowabunga!", point down | File:Naily_-_Cowabunga!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/89/Naily_-_Cowabunga%21.png/revision/latest?cb=20210504155234 |
| `canon/naily/naily-idfb.png` (341x220) | Naily: IDFB pose | File:NailyIDFB_Pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/NailyIDFB_Pose.png/revision/latest?cb=20250825224746 |
| `canon/naily/naily-chatter.png` (388x232) | Naily: chatter, shouting | File:Naily_-_chatter.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/Naily_-_chatter.png/revision/latest?cb=20210613081216 |
| `canon/naily/naily-smile.png` (344x229) | Naily: smiling | File:Naily_-_smiling.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/89/Naily_-_smiling.png/revision/latest?cb=20210504155309 |
| `canon/naily/naily-scream.png` (400x288) | Naily: screaming | File:Naily_-_screaming.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/92/Naily_-_screaming.png/revision/latest?cb=20210504155250 |
| `canon/naily/naily-coward.png` (198x360) | Naily: cowering, upright | File:Naily_coward_3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a1/Naily_coward_3.png/revision/latest?cb=20241202215607 |
| `canon/naily/naily-happy.png` (344x266) | Naily: voting pose, happy | File:Naily_Voting_Pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/88/Naily_Voting_Pose.png/revision/latest?cb=20200928154147 |

### Animation batch 11 (2026-11-30): show pictures for Balloony, TV, Grassy, Firey Jr. and Bracelety

Pictures from BFDI, BFB and TPOT (jacknjellify), from the BFDI wiki (battlefordreamisland.fandom.com), taken from its image host
(static.wikia.nocookie.net). They were found for this batch on the five characters' wiki Gallery pages (gallery poses: the wiki does not
always give the episode); reports-archive/art-next/canon-art-catalog-b11.md lists them by move. Each is cut to its own outline and scaled so
the character's body is the size of the fighter's render (by body area; TV and Bracelety by their whole outline); nothing was
redrawn or recoloured. Fan-work use, as everything above.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/balloony/balloony-lunge.png` (146x187) | Balloony: lunging, an arm out | File:Badroomlooony.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/Badroomlooony.png/revision/latest?cb=20200628052944 |
| `canon/balloony/balloony-rise.png` (123x203) | Balloony: arms up, rising | File:Loonyeah.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7f/Loonyeah.png/revision/latest?cb=20191007181943 |
| `canon/balloony/balloony-kick.png` (168x159) | Balloony: kicking a leg out | File:Ballooo.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Ballooo.png/revision/latest?cb=20191007163401 |
| `canon/balloony/balloony-reach.png` (177x190) | Balloony: arms out | File:Balloonysarcasm.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6e/Balloonysarcasm.png/revision/latest?cb=20180301220603 |
| `canon/balloony/balloony-grit.png` (88x186) | Balloony: intro pose, gritted | File:Balloony_intro_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dc/Balloony_intro_2.png/revision/latest?cb=20180213183503 |
| `canon/balloony/balloony-grin.png` (91x194) | Balloony: a big grin | File:Obnoxious.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/Obnoxious.png/revision/latest?cb=20241202183130 |
| `canon/balloony/balloony-leanback.png` (168x193) | Balloony: leaning back (BFB) | File:BFB_Balloony.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/70/BFB_Balloony.png/revision/latest?cb=20260627232929 |
| `canon/balloony/balloony-laugh.png` (139x137) | Balloony: laughing, puffed up | File:BAWOONY.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ef/BAWOONY.png/revision/latest?cb=20260627231725 |
| `canon/balloony/balloony-smug.png` (90x188) | Balloony: arms crossed, smug | File:Boonyb0004.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/53/Boonyb0004.png/revision/latest?cb=20200220151840 |
| `canon/balloony/balloony-jet.png` (237x195) | Balloony: flying forward, arms out | File:Balloony_pull.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1c/Balloony_pull.png/revision/latest?cb=20210524045958 |
| `canon/balloony/balloony-zip.png` (198x89) | Balloony: flat out, flying | File:Balloodead.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/01/Balloodead.png/revision/latest?cb=20200321005049 |
| `canon/balloony/balloony-deflated.png` (264x100) | Balloony: deflated | File:Deflatee.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/Deflatee.png/revision/latest?cb=20230617154007 |
| `canon/balloony/balloony-squeak.png` (110x183) | Balloony: hands on his face, squealing | File:Tutuy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ae/Tutuy.png/revision/latest?cb=20180401214551 |
| `canon/balloony/balloony-frown.png` (94x192) | Balloony: a frown | File:Sorrymasterofbaking.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/84/Sorrymasterofbaking.png/revision/latest?cb=20200612120714 |
| `canon/balloony/balloony-upside.png` (143x164) | Balloony: wiki pose, upside down | File:Balloony_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/ea/Balloony_wiki_pose.png/revision/latest?cb=20181016024817 |
| `canon/balloony/balloony-tumble.png` (167x209) | Balloony: screaming, tumbling | File:Balloony_Screaming.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Balloony_Screaming.png/revision/latest?cb=20190712205155 |
| `canon/balloony/balloony-look.png` (131x185) | Balloony: looking down | File:I_dont_know_what_to_call_this.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/88/I_dont_know_what_to_call_this.png/revision/latest?cb=20180201031124 |
| `canon/balloony/balloony-scared.png` (109x212) | Balloony: intro pose, scared | File:Balloony_intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b3/Balloony_intro.png/revision/latest?cb=20171217195815 |
| `canon/balloony/balloony-thrown.png` (128x156) | Balloony: thrown back, shouting | File:Balloony_yah.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a3/Balloony_yah.png/revision/latest?cb=20181208020908 |
| `canon/balloony/balloony-smile.png` (88x190) | Balloony: smiling (BFDI 16) | File:Ballonnybfdia16.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/52/Ballonnybfdia16.png/revision/latest?cb=20250403172423 |
| `canon/tv/tv-grit.png` (239x220) | TV: tipped, gritting (coward 2) | File:TV_coward_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9a/TV_coward_2.png/revision/latest?cb=20241202215612 |
| `canon/tv/tv-bump.png` (239x234) | TV: tipped, legs kicking | File:Tvwj2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2d/Tvwj2.png/revision/latest?cb=20190914180501 |
| `canon/tv/tv-happy.png` (220x199) | TV: happy, looking up | File:TV_happy_looking_up.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ce/TV_happy_looking_up.png/revision/latest?cb=20190103004402 |
| `canon/tv/tv-low.png` (232x229) | TV: leaning back, legs out | File:Tvwj1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c2/Tvwj1.png/revision/latest?cb=20190914180446 |
| `canon/tv/tv-roll.png` (232x229) | TV: tipped forward, walking | File:BFB-tehveh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6e/BFB-tehveh.png/revision/latest?cb=20171217175745 |
| `canon/tv/tv-frown.png` (196x255) | TV: tipped, a frown (BFB 17) | File:TV_17.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0a/TV_17.png/revision/latest?cb=20210207034344 |
| `canon/tv/tv-oh.png` (239x220) | TV: tipped, "oh" (coward 3) | File:TV_coward_3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/68/TV_coward_3.png/revision/latest?cb=20241202215612 |
| `canon/tv/tv-thumbs.png` (221x184) | TV: a thumbs up on his screen | File:TV_Thumbs_Up.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e7/TV_Thumbs_Up.png/revision/latest?cb=20210207034126 |
| `canon/tv/tv-music.png` (222x184) | TV: music notes on his screen | File:TVMusicTeam.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/35/TVMusicTeam.png/revision/latest?cb=20240715104731 |
| `canon/tv/tv-cracked.png` (231x225) | TV: cracked screen | File:TVBroken.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/91/TVBroken.png/revision/latest?cb=20240715104154 |
| `canon/tv/tv-alert.png` (243x211) | TV: an exclamation mark on his screen | File:TV_!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/TV_%21.png/revision/latest?cb=20190103015126 |
| `canon/tv/tv-off.png` (219x191) | TV: wiki pose, screen dark | File:TV_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/TV_wiki_pose.png/revision/latest?cb=20190911180148 |
| `canon/tv/tv-smile.png` (220x214) | TV: smiling (BFDI 17) | File:TV_bfdi17.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4b/TV_bfdi17.png/revision/latest?cb=20180430060909 |
| `canon/tv/tv-shh.png` (221x183) | TV: "shhh" on his screen | File:Tv_shhh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cf/Tv_shhh.png/revision/latest?cb=20190412153910 |
| `canon/tv/tv-spiral.png` (219x218) | TV: intro pose, a spiral (BFB 3) | File:TV_intro_2_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/TV_intro_2_BFB3.png/revision/latest?cb=20210322023619 |
| `canon/tv/tv-stars.png` (220x184) | TV: stars on his screen | File:TV1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d7/TV1.png/revision/latest?cb=20190824053217 |
| `canon/tv/tv-teapot.png` (219x200) | TV: the teapot on his screen (TPOT) | File:Tpot_renders0036.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/Tpot_renders0036.png/revision/latest?cb=20210113224339 |
| `canon/tv/tv-ears.png` (256x256) | TV: his antennas up | File:Tee_va.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/Tee_va.png/revision/latest?cb=20200318165541 |
| `canon/tv/tv-glitch.png` (223x184) | TV: picture breaking up | File:FacelessShaterredTV.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/FacelessShaterredTV.png/revision/latest?cb=20250715011024 |
| `canon/tv/tv-sad.png` (221x184) | TV: disappointed | File:Tv_disappointed.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c6/Tv_disappointed.png/revision/latest?cb=20210207033643 |
| `canon/tv/tv-glare.png` (221x183) | TV: glaring | File:TV_noticed_GB.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f9/TV_noticed_GB.png/revision/latest?cb=20230710014853 |
| `canon/tv/tv-grin.png` (221x209) | TV: a big grin | File:Rc_TV_(2).png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Rc_TV_%282%29.png/revision/latest?cb=20210228183626 |
| `canon/grassy/grassy-swish.png` (174x209) | Grassy: arms out, eyes shut (BFB) | File:Grassy_bfb.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a3/Grassy_bfb.png/revision/latest?cb=20241106191810 |
| `canon/grassy/grassy-swipe.png` (143x246) | Grassy: an arm swung up, a leg out | File:Grassywj2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/24/Grassywj2.png/revision/latest?cb=20190914180036 |
| `canon/grassy/grassy-armup.png` (202x239) | Grassy: an arm up, a big smile (BFB 6) | File:Grassy_in_BFB_6_.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/Grassy_in_BFB_6_.png/revision/latest?cb=20180816192151 |
| `canon/grassy/grassy-sly.png` (153x231) | Grassy: a sly look | File:Grassy_confused.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a6/Grassy_confused.png/revision/latest?cb=20190328153114 |
| `canon/grassy/grassy-arms.png` (182x221) | Grassy: arms out, smiling | File:Grassy_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/18/Grassy_2.png/revision/latest?cb=20250501194934 |
| `canon/grassy/grassy-laugh.png` (134x235) | Grassy: laughing (BFB 3) | File:Grassy_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4c/Grassy_BFB3.png/revision/latest?cb=20210322101621 |
| `canon/grassy/grassy-toss.png` (205x217) | Grassy: holding the chalk up | File:Chalk_Grassy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Chalk_Grassy.png/revision/latest?cb=20251228225443 |
| `canon/grassy/grassy-back.png` (180x203) | Grassy: running, shouting (BFDI 14) | File:Grassy_bfdi14.PNG | https://static.wikia.nocookie.net/battlefordreamisland/images/3/37/Grassy_bfdi14.PNG/revision/latest?cb=20210227212934 |
| `canon/grassy/grassy-cheer.png` (204x217) | Grassy: arms out, a grin | File:Its_Grassy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/44/Its_Grassy.png/revision/latest?cb=20180823171619 |
| `canon/grassy/grassy-calm.png` (128x216) | Grassy: calm, smiling | File:Greesy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/43/Greesy.png/revision/latest?cb=20190718153902 |
| `canon/grassy/grassy-smile.png` (149x211) | Grassy: smiling (BFB) | File:Grassy_BFB.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5b/Grassy_BFB.png/revision/latest?cb=20171104093400 |
| `canon/grassy/grassy-brace.png` (171x219) | Grassy: bracing, worried (coward 2) | File:Grassy_coward_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d7/Grassy_coward_2.png/revision/latest?cb=20241202215604 |
| `canon/grassy/grassy-jump.png` (192x258) | Grassy: jumping, cheering | File:Grassywj1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/Grassywj1.png/revision/latest?cb=20190914180025 |
| `canon/grassy/grassy-grit.png` (138x233) | Grassy: shocked, gritted | File:Grassy_Shocked.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/35/Grassy_Shocked.png/revision/latest?cb=20200723065209 |
| `canon/grassy/grassy-wide.png` (180x227) | Grassy: arms out both ways, grinning | File:NEVER_GONNA_GIVE_U_UP.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bc/NEVER_GONNA_GIVE_U_UP.png/revision/latest?cb=20190704003752 |
| `canon/grassy/grassy-itchy.png` (136x240) | Grassy: laughing, squirming (intro 2) | File:Grassy_intro_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b3/Grassy_intro_2.png/revision/latest?cb=20180213192448 |
| `canon/grassy/grassy-squat.png` (153x230) | Grassy: crouched low (BFB 5) | File:Grassy_in_BFB_5_.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6f/Grassy_in_BFB_5_.png/revision/latest?cb=20180627235853 |
| `canon/grassy/grassy-shock.png` (167x228) | Grassy: shocked, mouth open | File:Moreplaranteprant.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/37/Moreplaranteprant.png/revision/latest?cb=20190728195500 |
| `canon/grassy/grassy-flung.png` (225x168) | Grassy: wiki pose, flying | File:Grassy_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3d/Grassy_wiki_pose.png/revision/latest?cb=20181016025637 |
| `canon/grassy/grassy-glee.png` (179x231) | Grassy: happy, laughing | File:Grassy_happy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8e/Grassy_happy.png/revision/latest?cb=20180627235043 |
| `canon/firey-jr/firey-jr-punch.png` (181x171) | Firey Jr.: punching forward | File:Fireyjrnice_burned.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/12/Fireyjrnice_burned.png/revision/latest?cb=20210128022045 |
| `canon/firey-jr/firey-jr-lick.png` (211x215) | Firey Jr.: leaning, an arm up | File:Firey_jr_firey_jr.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c8/Firey_jr_firey_jr.png/revision/latest?cb=20180213183200 |
| `canon/firey-jr/firey-jr-kick.png` (151x183) | Firey Jr.: kicking along | File:Firey_Jr._aw_man.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/04/Firey_Jr._aw_man.png/revision/latest?cb=20200929072222 |
| `canon/firey-jr/firey-jr-reach.png` (224x184) | Firey Jr.: reaching (TPOT) | File:Tpot_renders0048.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ac/Tpot_renders0048.png/revision/latest?cb=20260410150529 |
| `canon/firey-jr/firey-jr-grit.png` (217x181) | Firey Jr.: gritting (TPOT) | File:FireyJrTPOT.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c1/FireyJrTPOT.png/revision/latest?cb=20251111154522 |
| `canon/firey-jr/firey-jr-toss.png` (190x188) | Firey Jr.: jumping, laughing | File:Junior_jump.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/71/Junior_jump.png/revision/latest?cb=20200327192529 |
| `canon/firey-jr/firey-jr-turn.png` (193x193) | Firey Jr.: mad, hands on hips (BFB 1) | File:Firey_Jr_BFB_1_Mad.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Firey_Jr_BFB_1_Mad.png/revision/latest?cb=20220724215937 |
| `canon/firey-jr/firey-jr-armup.png` (187x255) | Firey Jr.: an arm up | File:Huhbn.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/Huhbn.png/revision/latest?cb=20210531192538 |
| `canon/firey-jr/firey-jr-squint.png` (189x163) | Firey Jr.: squinting, cross | File:Firey_jr_ears.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bd/Firey_jr_ears.png/revision/latest?cb=20200327050905 |
| `canon/firey-jr/firey-jr-flick.png` (172x180) | Firey Jr.: a hop, grinning | File:Firey_Jr_Hop.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/50/Firey_Jr_Hop.png/revision/latest?cb=20240616083247 |
| `canon/firey-jr/firey-jr-whirl.png` (162x186) | Firey Jr.: leaning, determined | File:Firey_Jr_-_You...png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/79/Firey_Jr_-_You...png/revision/latest?cb=20240616083330 |
| `canon/firey-jr/firey-jr-flare.png` (230x220) | Firey Jr.: shouting, arms out | File:Junior4teen.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f3/Junior4teen.png/revision/latest?cb=20241110182555 |
| `canon/firey-jr/firey-jr-sit.png` (193x170) | Firey Jr.: sitting, yelling | File:FireplaceJunior.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/05/FireplaceJunior.png/revision/latest?cb=20241110133054 |
| `canon/firey-jr/firey-jr-back.png` (185x156) | Firey Jr.: lying on his back | File:Thicc_Jr.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/8f/Thicc_Jr.png/revision/latest?cb=20191119233748 |
| `canon/firey-jr/firey-jr-top.png` (239x203) | Firey Jr.: squinting, shouting | File:Firey_Jr_-_SUUUCKKK!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/Firey_Jr_-_SUUUCKKK%21.png/revision/latest?cb=20240616083348 |
| `canon/firey-jr/firey-jr-stomp.png` (154x198) | Firey Jr.: stamping along | File:FOREYJR.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/FOREYJR.png/revision/latest?cb=20190714153357 |
| `canon/firey-jr/firey-jr-yell.png` (213x180) | Firey Jr.: yelling | File:Fireyjr_poses_0001.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4f/Fireyjr_poses_0001.png/revision/latest?cb=20200327030542 |
| `canon/firey-jr/firey-jr-shock.png` (142x173) | Firey Jr.: gasping | File:JRGASP.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1d/JRGASP.png/revision/latest?cb=20190705013607 |
| `canon/firey-jr/firey-jr-growl.png` (207x205) | Firey Jr.: growling | File:FireyJr.Ofcourseweleave!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/aa/FireyJr.Ofcourseweleave%21.png/revision/latest?cb=20230914184344 |
| `canon/firey-jr/firey-jr-grin.png` (151x172) | Firey Jr.: pointing, grinning | File:Firey_Jr._Point.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Firey_Jr._Point.png/revision/latest?cb=20251103230947 |
| `canon/bracelety/bracelety-laugh.png` (391x241) | Bracelety: leaning in, laughing | File:Brg.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/59/Brg.png/revision/latest?cb=20241225022748 |
| `canon/bracelety/bracelety-swat.png` (367x221) | Bracelety: leaning, laughing, an arm up | File:Woahhhhh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/53/Woahhhhh.png/revision/latest?cb=20171218173357 |
| `canon/bracelety/bracelety-wave.png` (409x198) | Bracelety: arms out, grinning (intro) | File:Bracelety_intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c6/Bracelety_intro.png/revision/latest?cb=20180321210742 |
| `canon/bracelety/bracelety-low.png` (366x209) | Bracelety: wiki pose, low | File:Bracelety_wiki_pose.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/14/Bracelety_wiki_pose.png/revision/latest?cb=20181016025134 |
| `canon/bracelety/bracelety-lean.png` (426x225) | Bracelety: leaning, arms out | File:Brcaey.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Brcaey.png/revision/latest?cb=20180321201221 |
| `canon/bracelety/bracelety-smirk.png` (407x197) | Bracelety: a smirk (BFB 3) | File:Bracelety_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/62/Bracelety_BFB3.png/revision/latest?cb=20210322101723 |
| `canon/bracelety/bracelety-armsup.png` (405x199) | Bracelety: arms up, happy (BFB 13) | File:Braceletybfb13.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f3/Braceletybfb13.png/revision/latest?cb=20190907143430 |
| `canon/bracelety/bracelety-fall.png` (369x275) | Bracelety: falling back | File:Bracelety_without_Bells_string.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a0/Bracelety_without_Bells_string.png/revision/latest?cb=20171231011536 |
| `canon/bracelety/bracelety-grin.png` (400x187) | Bracelety: jumping, grinning | File:Brace_jump.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/82/Brace_jump.png/revision/latest?cb=20200327192711 |
| `canon/bracelety/bracelety-frown.png` (343x190) | Bracelety: a frown (TPOT) | File:Tpot_renders0045.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/56/Tpot_renders0045.png/revision/latest?cb=20240622132009 |
| `canon/bracelety/bracelety-aim.png` (409x198) | Bracelety: side on, a smirk (intro 2) | File:Bracelety_intro_2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/eb/Bracelety_intro_2.png/revision/latest?cb=20180213192636 |
| `canon/bracelety/bracelety-throw.png` (403x179) | Bracelety: grinning, arms out | File:Capture_1775005647233_1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/22/Capture_1775005647233_1.png/revision/latest?cb=20260401055136 |
| `canon/bracelety/bracelety-happy.png` (335x184) | Bracelety: smiling, arms out | File:Bracelety_So_which_one_of_us.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/21/Bracelety_So_which_one_of_us.png/revision/latest?cb=20241001070252 |
| `canon/bracelety/bracelety-woah.png` (320x211) | Bracelety: arms out, shouting | File:Brace_woahsers0001.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/09/Brace_woahsers0001.png/revision/latest?cb=20200321044446 |
| `canon/bracelety/bracelety-cartwheel.png` (336x263) | Bracelety: intro pose, arms and legs out | File:Bracelety_intro_1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d8/Bracelety_intro_1.png/revision/latest?cb=20190817233321 |
| `canon/bracelety/bracelety-scream.png` (351x296) | Bracelety: screaming, arms up | File:Bracelety_scream.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Bracelety_scream.png/revision/latest?cb=20261128145841 |
| `canon/bracelety/bracelety-ohmy.png` (395x183) | Bracelety: "oh my", shouting | File:EYESKYOOB.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/20/EYESKYOOB.png/revision/latest?cb=20250804171521 |
| `canon/bracelety/bracelety-squeeze.png` (371x191) | Bracelety: straining (BFB) | File:Bracelety_from_bfb.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/Bracelety_from_bfb.png/revision/latest?cb=20210507191503 |
| `canon/bracelety/bracelety-shock.png` (306x168) | Bracelety: "huh?" | File:Bracelety~Huh?.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0d/Bracelety~Huh%3F.png/revision/latest?cb=20210628140448 |
| `canon/bracelety/bracelety-lying.png` (429x190) | Bracelety: lying flat | File:Bracie.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/Bracie.png/revision/latest?cb=20200316231457 |
| `canon/bracelety/bracelety-flat.png` (330x176) | Bracelety: standing, flat look | File:NewerBracelety.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0e/NewerBracelety.png/revision/latest?cb=20230113163521 |
| `canon/bracelety/bracelety-smile.png` (392x227) | Bracelety: "hey!", a big smile | File:Bracelety_Hey!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f1/Bracelety_Hey%21.png/revision/latest?cb=20260209183944 |

### Animation batch 12 (2026-12-01): show pictures for Fern, Profily, Toothpaste, Ruler and Cloudy

Pictures from BFB and TPOT (jacknjellify), from the BFDI wiki (battlefordreamisland.fandom.com), taken from its image host
(static.wikia.nocookie.net). They were found for this batch on the five characters' wiki Gallery pages (gallery poses: the wiki does not
always give the episode); reports-archive/art-next/canon-art-catalog-b12.md lists them by move. Each is cut to its own outline and scaled so
the character's body is the size of the fighter's render (by body area); nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/fern/fern-point.png` (164x208) | Fern: pointing, gritted | File:My_tag_is_gone.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/de/My_tag_is_gone.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-armup.png` (135x202) | Fern: an arm up | File:A_Flower_to_top_off_the_appearance!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/34/A_Flower_to_top_off_the_appearance%21.png/revision/latest?cb=20260310154911 |
| `canon/fern/fern-kick.png` (137x206) | Fern: kicking, gritted | File:Fern_woah.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6b/Fern_woah.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-arms.png` (149x198) | Fern: arms out, a grin | File:Yay,_you're_back!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/Yay%2C_you%27re_back%21.png/revision/latest?cb=20260310154911 |
| `canon/fern/fern-grit.png` (128x204) | Fern: gritting | File:Fern_oke.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/28/Fern_oke.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-grin.png` (144x202) | Fern: a grin, an arm out | File:The_ol'_fair_way!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/67/The_ol%27_fair_way%21.png/revision/latest?cb=20260310155543 |
| `canon/fern/fern-run.png` (159x198) | Fern: running | File:Fern_hiubvfhgfeudskhidwefih.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/90/Fern_hiubvfhgfeudskhidwefih.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-cheer.png` (172x209) | Fern: cheering, arms up | File:Fern_happy_pole.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cb/Fern_happy_pole.png/revision/latest?cb=20260310155543 |
| `canon/fern/fern-stern.png` (141x207) | Fern: stern | File:Fern_got_his_tag.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c7/Fern_got_his_tag.png/revision/latest?cb=20260310153101 |
| `canon/fern/fern-bask.png` (137x183) | Fern: smiling, content | File:Fern_after_throwing_his_dead_speakybox_in_the_ground.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1d/Fern_after_throwing_his_dead_speakybox_in_the_ground.png/revision/latest?cb=20260310154911 |
| `canon/fern/fern-jump.png` (180x216) | Fern: jumping | File:JUMP_FOR_THAT_TAGGG.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/68/JUMP_FOR_THAT_TAGGG.png/revision/latest?cb=20260310153101 |
| `canon/fern/fern-plant.png` (131x208) | Fern: eyes shut, gritted | File:OK_OK_STOP_THAT'S_ENOUGH.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c9/OK_OK_STOP_THAT%27S_ENOUGH.png/revision/latest?cb=20260310154910 |
| `canon/fern/fern-strain.png` (134x205) | Fern: straining | File:Plz_get_away_from_me_toothpaste_;-;.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/75/Plz_get_away_from_me_toothpaste_%3B-%3B.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-press.png` (167x213) | Fern: arms up, smiling | File:Fern_jump.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/19/Fern_jump.png/revision/latest?cb=20260310155543 |
| `canon/fern/fern-wide.png` (146x206) | Fern: arms out both ways, shouting | File:Fern_hey_that's_my_pole.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/db/Fern_hey_that%27s_my_pole.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-laugh.png` (126x220) | Fern: laughing | File:Ferncheer(2).png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/98/Ferncheer%282%29.png/revision/latest?cb=20260310154910 |
| `canon/fern/fern-shout.png` (163x214) | Fern: shouting, arms out | File:Fern_AHH.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/61/Fern_AHH.png/revision/latest?cb=20260310153100 |
| `canon/fern/fern-shock.png` (131x219) | Fern: shocked | File:Fern_scared_jump.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/54/Fern_scared_jump.png/revision/latest?cb=20260310153101 |
| `canon/fern/fern-flung.png` (269x133) | Fern: flung flat, dizzy | File:Fern_knocked_out_by_Hotdog.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fb/Fern_knocked_out_by_Hotdog.png/revision/latest?cb=20260310154910 |
| `canon/fern/fern-brace.png` (128x205) | Fern: gritted, braced | File:That's_not_fairrrr.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/55/That%27s_not_fairrrr.png/revision/latest?cb=20260310154911 |
| `canon/fern/fern-wave.png` (144x199) | Fern: waving, smiling | File:Yknow_what_would_be.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c2/Yknow_what_would_be.png/revision/latest?cb=20260310154911 |
| `canon/profily/profily-swat.png` (255x238) | Profily: a fist up, gritted | File:Profily_Allow_Me_To_Correct.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/Profily_Allow_Me_To_Correct.png/revision/latest?cb=20210315190839 |
| `canon/profily/profily-armup.png` (245x292) | Profily: an arm up, laughing | File:Im_even_In_the_Intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/88/Im_even_In_the_Intro.png/revision/latest?cb=20201221171209 |
| `canon/profily/profily-kick.png` (261x238) | Profily: kicking, grinning | File:Profily_Final_6.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/16/Profily_Final_6.png/revision/latest?cb=20210104232715 |
| `canon/profily/profily-reach.png` (254x238) | Profily: reaching, gritted | File:ProfilyBFDI.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fd/ProfilyBFDI.png/revision/latest?cb=20210104073812 |
| `canon/profily/profily-grit.png` (299x238) | Profily: gritting | File:Profily_That's_Terrible.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/Profily_That%27s_Terrible.png/revision/latest?cb=20210315190744 |
| `canon/profily/profily-cheer.png` (273x246) | Profily: cheering, an arm up | File:Profily_intro.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/Profily_intro.png/revision/latest?cb=20201107125602 |
| `canon/profily/profily-glare.png` (310x227) | Profily: glaring, pointing back | File:Pf_Loser_lied_about_EVERYTHING!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/Pf_Loser_lied_about_EVERYTHING%21.png/revision/latest?cb=20260211143741 |
| `canon/profily/profily-armsup.png` (246x233) | Profily: arms up, smiling | File:Profily_Done.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7d/Profily_Done.png/revision/latest?cb=20210315192810 |
| `canon/profily/profily-frown.png` (198x237) | Profily: a frown | File:Profily_Erm.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9c/Profily_Erm.png/revision/latest?cb=20210315190826 |
| `canon/profily/profily-aim.png` (236x240) | Profily: pointing, gritted | File:Profily_I_Said.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/ca/Profily_I_Said.png/revision/latest?cb=20210315190939 |
| `canon/profily/profily-hoist.png` (209x282) | Profily: an arm up, smiling | File:Profily_has_killed_Taco.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/3c/Profily_has_killed_Taco.png/revision/latest?cb=20260211143741 |
| `canon/profily/profily-shout.png` (233x238) | Profily: shouting | File:Profily_Really.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Profily_Really.png/revision/latest?cb=20210315190754 |
| `canon/profily/profily-evil.png` (199x242) | Profily: an evil grin, fists | File:Pf_I'm_back.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c1/Pf_I%27m_back.png/revision/latest?cb=20260211143741 |
| `canon/profily/profily-beam.png` (267x254) | Profily: beaming, arms up | File:Profily_I'm_Here.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d2/Profily_I%27m_Here.png/revision/latest?cb=20210315191040 |
| `canon/profily/profily-worried.png` (249x229) | Profily: worried | File:1605131551240.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/dd/1605131551240.png/revision/latest?cb=20201111215256 |
| `canon/profily/profily-dizzy.png` (223x218) | Profily: dizzy, falling | File:Confuzzled.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/17/Confuzzled.png/revision/latest?cb=20210302203706 |
| `canon/profily/profily-grr.png` (211x233) | Profily: angry, crouched | File:Profily_-_Do_I_have_a_Say_(BFB_26).png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4d/Profily_-_Do_I_have_a_Say_%28BFB_26%29.png/revision/latest?cb=20210304100639 |
| `canon/profily/profily-happy.png` (255x239) | Profily: a big grin | File:ProfilyOldBFDI.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/80/ProfilyOldBFDI.png/revision/latest?cb=20210104073746 |
| `canon/toothpaste/toothpaste-point.png` (138x203) | Toothpaste: pointing, gritted | File:Toothpaste_Sidewalky!!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Toothpaste_Sidewalky%21%21.png/revision/latest?cb=20260303142341 |
| `canon/toothpaste/toothpaste-jab.png` (127x202) | Toothpaste: pointing ahead, gritted | File:Toothpaste_HATES_Fern.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/59/Toothpaste_HATES_Fern.png/revision/latest?cb=20260205215208 |
| `canon/toothpaste/toothpaste-yay.png` (120x195) | Toothpaste: arms up, a big smile | File:Newest_Friend!!!!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/ab/Newest_Friend%21%21%21%21.png/revision/latest?cb=20260319124905 |
| `canon/toothpaste/toothpaste-low.png` (144x205) | Toothpaste: low, a leg out | File:Toothpaste_kick.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/85/Toothpaste_kick.png/revision/latest?cb=20260227182305 |
| `canon/toothpaste/toothpaste-lean.png` (129x205) | Toothpaste: leaning, walking | File:Toothpaste_nope!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/30/Toothpaste_nope%21.png/revision/latest?cb=20260319124905 |
| `canon/toothpaste/toothpaste-flick.png` (116x204) | Toothpaste: a finger flicked up, grinning | File:I_forgive_you_Fern!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/50/I_forgive_you_Fern%21.png/revision/latest?cb=20260114181322 |
| `canon/toothpaste/toothpaste-strain.png` (114x204) | Toothpaste: straining | File:And_I_am_NOT_an_enemy_you_want_to_make!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/d3/And_I_am_NOT_an_enemy_you_want_to_make%21.png/revision/latest?cb=20260303142341 |
| `canon/toothpaste/toothpaste-grab.png` (105x202) | Toothpaste: grinning, arms out | File:Toothpaste_Throw.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/97/Toothpaste_Throw.png/revision/latest?cb=20260114181322 |
| `canon/toothpaste/toothpaste-grit.png` (107x201) | Toothpaste: gritting | File:Toothpaste_uhoh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/cc/Toothpaste_uhoh.png/revision/latest?cb=20260227182306 |
| `canon/toothpaste/toothpaste-smug.png` (125x206) | Toothpaste: smug | File:Toothpaste_minus_Knife.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/5e/Toothpaste_minus_Knife.png/revision/latest?cb=20260114181321 |
| `canon/toothpaste/toothpaste-flip.png` (197x175) | Toothpaste: tumbling | File:Toothpaste_Ready_To_Tackle.PNG | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b2/Toothpaste_Ready_To_Tackle.PNG/revision/latest?cb=20260209161308 |
| `canon/toothpaste/toothpaste-up.png` (93x195) | Toothpaste: looking up | File:Go_Fern!!!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/20/Go_Fern%21%21%21.png/revision/latest?cb=20260319124904 |
| `canon/toothpaste/toothpaste-stern.png` (95x196) | Toothpaste: stern | File:Toothpaste_preparing_a_Big_snowballl.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6d/Toothpaste_preparing_a_Big_snowballl.png/revision/latest?cb=20260122184201 |
| `canon/toothpaste/toothpaste-throw.png` (118x203) | Toothpaste: a flick of the arm | File:ToothpasreNeutral.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/6e/ToothpasreNeutral.png/revision/latest?cb=20260114181322 |
| `canon/toothpaste/toothpaste-calm.png` (110x203) | Toothpaste: eyes shut, calm | File:Toothpaste_Throw2.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/65/Toothpaste_Throw2.png/revision/latest?cb=20260114181321 |
| `canon/toothpaste/toothpaste-look.png` (111x209) | Toothpaste: looking down, a frown | File:Toothpaste_wait_wut.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/38/Toothpaste_wait_wut.png/revision/latest?cb=20260227182306 |
| `canon/toothpaste/toothpaste-laugh.png` (138x203) | Toothpaste: laughing | File:Toothpaste_Happeh.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c2/Toothpaste_Happeh.png/revision/latest?cb=20260114181321 |
| `canon/toothpaste/toothpaste-yell.png` (106x210) | Toothpaste: yelling | File:She_LOOKED_at_me_funny.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f8/She_LOOKED_at_me_funny.png/revision/latest?cb=20260227182305 |
| `canon/toothpaste/toothpaste-squeeze.png` (94x206) | Toothpaste: squinting, shouting | File:I_want_to_apologize....png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f7/I_want_to_apologize....png/revision/latest?cb=20260319124906 |
| `canon/toothpaste/toothpaste-rocket.png` (139x201) | Toothpaste: tipped, shouting | File:My_enemy_needs_to_DIE,_JAMMY.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/b8/My_enemy_needs_to_DIE%2C_JAMMY.png/revision/latest?cb=20260227182306 |
| `canon/toothpaste/toothpaste-scared.png` (104x199) | Toothpaste: running, scared | File:NO_NO_PLZ_DON'T_CRUSH_ME.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a8/NO_NO_PLZ_DON%27T_CRUSH_ME.png/revision/latest?cb=20260303142341 |
| `canon/toothpaste/toothpaste-glare.png` (127x193) | Toothpaste: glaring | File:She's_mad_at_Fern_again.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/21/She%27s_mad_at_Fern_again.png/revision/latest?cb=20260122184201 |
| `canon/toothpaste/toothpaste-smile.png` (119x217) | Toothpaste: smiling | File:Is_now_my....png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f7/Is_now_my....png/revision/latest?cb=20260319124905 |
| `canon/ruler/ruler-grit.png` (81x202) | Ruler: gritted | File:Funny_tomska_ruler.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/07/Funny_tomska_ruler.png/revision/latest?cb=20260122184201 |
| `canon/ruler/ruler-laugh.png` (102x206) | Ruler: tipped back, laughing | File:Ruler_found_another_ball.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/32/Ruler_found_another_ball.png/revision/latest?cb=20260122184202 |
| `canon/ruler/ruler-sly.png` (100x205) | Ruler: sly | File:I'm_surprised_you're_alive,_Sidewalky,_the_Lava_really_should've_superheated_the_water_inside_of_you_.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/be/I%27m_surprised_you%27re_alive%2C_Sidewalky%2C_the_Lava_really_should%27ve_superheated_the_water_inside_of_you_.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-reach.png` (116x195) | Ruler: arms out, gritted | File:Ruler_recovered.png | https://static.wikia.nocookie.net/battlefordreamisland/images/c/c4/Ruler_recovered.png/revision/latest?cb=20260301153437 |
| `canon/ruler/ruler-strain.png` (82x204) | Ruler: straining | File:Ruler_found_a_loophole.png | https://static.wikia.nocookie.net/battlefordreamisland/images/d/df/Ruler_found_a_loophole.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-grin.png` (92x200) | Ruler: a grin | File:A_new_henchman!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/15/A_new_henchman%21.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-tilt.png` (123x204) | Ruler: tipped, startled | File:Ruler_wants_to_beat_up_Sticker.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/35/Ruler_wants_to_beat_up_Sticker.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-yay.png` (92x202) | Ruler: cheering | File:Pfft,_Can't_listen.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Pfft%2C_Can%27t_listen.png/revision/latest?cb=20260319124905 |
| `canon/ruler/ruler-frown.png` (111x203) | Ruler: a frown | File:I_should_probably_back_away_before_something_bad_happens.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/77/I_should_probably_back_away_before_something_bad_happens.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-shout.png` (116x203) | Ruler: shouting | File:Expanding_the_air....png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9a/Expanding_the_air....png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-leap.png` (122x210) | Ruler: leaping, gritted | File:Ruler_Ordering.PNG | https://static.wikia.nocookie.net/battlefordreamisland/images/f/f2/Ruler_Ordering.PNG/revision/latest?cb=20260209161344 |
| `canon/ruler/ruler-brace.png` (100x190) | Ruler: braced, an arm out | File:I'll_miss_you,_david.png | https://static.wikia.nocookie.net/battlefordreamisland/images/4/4e/I%27ll_miss_you%2C_david.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-smug.png` (96x203) | Ruler: a smug grin | File:To_a_former_henchman!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/aa/To_a_former_henchman%21.png/revision/latest?cb=20260319124905 |
| `canon/ruler/ruler-oh.png` (92x202) | Ruler: "oh" | File:Ruler_BFDIE4.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/1f/Ruler_BFDIE4.png/revision/latest?cb=20260122184201 |
| `canon/ruler/ruler-scared.png` (87x201) | Ruler: scared | File:RulerWalk(2).png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/65/RulerWalk%282%29.png/revision/latest?cb=20260122184201 |
| `canon/ruler/ruler-tumble.png` (114x200) | Ruler: tipped, falling | File:RulerSad1.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7c/RulerSad1.png/revision/latest?cb=20260301153439 |
| `canon/ruler/ruler-smile.png` (103x197) | Ruler: smiling | File:RulerBFDIE.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a2/RulerBFDIE.png/revision/latest?cb=20261108014746 |
| `canon/cloudy/cloudy-puff.png` (313x207) | Cloudy: a grin | File:ASdaS.png | https://static.wikia.nocookie.net/battlefordreamisland/images/7/7a/ASdaS.png/revision/latest?cb=20260207232707 |
| `canon/cloudy/cloudy-shove.png` (312x210) | Cloudy: shouting, cross | File:Cloudy_angry_bfb.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bc/Cloudy_angry_bfb.png/revision/latest?cb=20180112124234 |
| `canon/cloudy/cloudy-smirk.png` (312x209) | Cloudy: a sly grin | File:Cloudy_-_the_cheer.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/91/Cloudy_-_the_cheer.png/revision/latest?cb=20210603220052 |
| `canon/cloudy/cloudy-flat.png` (298x198) | Cloudy: a flat look | File:Cloudys.png | https://static.wikia.nocookie.net/battlefordreamisland/images/3/33/Cloudys.png/revision/latest?cb=20200312002931 |
| `canon/cloudy/cloudy-drift.png` (307x204) | Cloudy: smiling, sideways | File:Cloudy_BFB3.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0c/Cloudy_BFB3.png/revision/latest?cb=20210322101830 |
| `canon/cloudy/cloudy-grit.png` (306x205) | Cloudy: gritted | File:Whatareyoutalkingabout?.png | https://static.wikia.nocookie.net/battlefordreamisland/images/f/fe/Whatareyoutalkingabout%3F.png/revision/latest?cb=20251030151908 |
| `canon/cloudy/cloudy-squint.png` (309x205) | Cloudy: squinting | File:Yummythoughts.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/92/Yummythoughts.png/revision/latest?cb=20251030151844 |
| `canon/cloudy/cloudy-cross.png` (304x206) | Cloudy: cross | File:Cloudy_angry.png | https://static.wikia.nocookie.net/battlefordreamisland/images/2/2c/Cloudy_angry.png/revision/latest?cb=20200426124127 |
| `canon/cloudy/cloudy-back.png` (309x211) | Cloudy: looking back, squinting | File:Cloudywitnessbottledead.png | https://static.wikia.nocookie.net/battlefordreamisland/images/8/84/Cloudywitnessbottledead.png/revision/latest?cb=20251030152533 |
| `canon/cloudy/cloudy-calm.png` (302x200) | Cloudy: calm, smiling | File:Tpot_renders0024.png | https://static.wikia.nocookie.net/battlefordreamisland/images/1/13/Tpot_renders0024.png/revision/latest?cb=20210113223940 |
| `canon/cloudy/cloudy-stern.png` (303x201) | Cloudy: stern | File:UpsetwithClock.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/9a/UpsetwithClock.png/revision/latest?cb=20251030142610 |
| `canon/cloudy/cloudy-grin.png` (304x209) | Cloudy: a wide grin | File:Woahanothercloud!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/e/e5/Woahanothercloud%21.png/revision/latest?cb=20251030152647 |
| `canon/cloudy/cloudy-soft.png` (303x199) | Cloudy: a soft smile | File:He_has_tons_of_stuff!.png | https://static.wikia.nocookie.net/battlefordreamisland/images/6/63/He_has_tons_of_stuff%21.png/revision/latest?cb=20251030152011 |
| `canon/cloudy/cloudy-worry.png` (304x205) | Cloudy: worried | File:Cloudylookingdown.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/93/Cloudylookingdown.png/revision/latest?cb=20251030152453 |
| `canon/cloudy/cloudy-squeeze.png` (299x200) | Cloudy: squeezed shut | File:RockyCloudy.png | https://static.wikia.nocookie.net/battlefordreamisland/images/9/94/RockyCloudy.png/revision/latest?cb=20250618010218 |
| `canon/cloudy/cloudy-gasp.png` (312x207) | Cloudy: gasping | File:How's_Winner_gonna_get_up?.png | https://static.wikia.nocookie.net/battlefordreamisland/images/5/51/How%27s_Winner_gonna_get_up%3F.png/revision/latest?cb=20251030152434 |
| `canon/cloudy/cloudy-shock.png` (307x204) | Cloudy: surprised | File:BottleisDEAD.png | https://static.wikia.nocookie.net/battlefordreamisland/images/0/0f/BottleisDEAD.png/revision/latest?cb=20251030142636 |
| `canon/cloudy/cloudy-scream.png` (316x209) | Cloudy: screaming | File:So_you_don't_wanna_join?.png | https://static.wikia.nocookie.net/battlefordreamisland/images/a/a9/So_you_don%27t_wanna_join%3F.png/revision/latest?cb=20251030152612 |
| `canon/cloudy/cloudy-happy.png` (316x213) | Cloudy: happy, mouth open | File:Clod_haha.png | https://static.wikia.nocookie.net/battlefordreamisland/images/b/bb/Clod_haha.png/revision/latest?cb=20200328020123 |

### Bow from the show's pictures (2026-12-01): her frame by frame, from Inanimate Insanity

Pictures of Bow from Inanimate Insanity (AnimationEpic), from the Inanimate Insanity wiki (inanimateinsanity.fandom.com), taken from its image
host (static.wikia.nocookie.net), found on her wiki page and her Gallery page (the wiki does not give the episode for most). Each is cut to
its own outline; her pinks are put on the render's two (body #f870f0, outline #f800e8), so pictures from different seasons are the same Bow
(the dark green outline and legs of File:Bow_Flattened.png were made her magenta and black); the ghost pictures keep their own pale colours.
Each is scaled so her pink is the area of her render's. Nothing was redrawn. Fan-work use, as everything above.

(2026-12-05) `canon/bow/parts/bow-<name>.png`: the same pictures, each cut into her body and her arms and legs (32 of them; the ghosts and one
other have no limbs to cut), so the game can bend her limbs a little every frame. Cut from each picture's own pixels; where a black arm lay over
her pink loop, the loop's own pink round it is filled in under it. Nothing was drawn new.

| File | Character: picture | Wiki file | Source |
|---|---|---|---|
| `canon/bow/bow-rest.png` (192x200) | Bow: her 2024 pose, beaming (the render) | File:Bow2024Pose.png | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d5/Bow2024Pose.png/revision/latest?cb=20250628193515 |
| `canon/bow/bow-cheer.png` (182x192) | Bow: cheering, one arm up | File:BowBannerPose.png | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9d/BowBannerPose.png/revision/latest?cb=20250119133137 |
| `canon/bow/bow-yay.png` (180x189) | Bow: a big open-mouthed grin | File:Bow_(remake).png | https://static.wikia.nocookie.net/inanimateinsanity/images/8/88/Bow_%28remake%29.png/revision/latest?cb=20250228160359 |
| `canon/bow/bow-pose17.png` (179x195) | Bow: arms up, grinning | File:BowNormal2017Pose.png | https://static.wikia.nocookie.net/inanimateinsanity/images/5/5f/BowNormal2017Pose.png/revision/latest?cb=20250214174300 |
| `canon/bow/bow-thumbs.png` (209x187) | Bow: arms flung out both ways, grinning | File:Bow_of_Coolness.png | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7f/Bow_of_Coolness.png/revision/latest?cb=20150122060109 |
| `canon/bow/bow-leap.png` (209x200) | Bow: leaping, laughing | File:Bow_2021_(Normal).png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/67/Bow_2021_%28Normal%29.png/revision/latest?cb=20241118234132 |
| `canon/bow/bow-whee.png` (206x197) | Bow: laughing, arms up | File:Bow_in_thumbnail.png | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7c/Bow_in_thumbnail.png/revision/latest?cb=20220719082541 |
| `canon/bow/bow-laugh.png` (197x183) | Bow: laughing, mouth wide | File:BowS1Remaster.png | https://static.wikia.nocookie.net/inanimateinsanity/images/8/81/BowS1Remaster.png/revision/latest?cb=20260421223023 |
| `canon/bow/bow-wave.png` (204x176) | Bow: bounding along, grinning | File:Bow_S3_21.png | https://static.wikia.nocookie.net/inanimateinsanity/images/9/9f/Bow_S3_21.png/revision/latest?cb=20210914214711 |
| `canon/bow/bow-point.png` (214x191) | Bow: leaning in, an arm up | File:Bow.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/65/Bow.png/revision/latest?cb=20250707200243 |
| `canon/bow/bow-step.png` (200x205) | Bow: a step, grinning | File:Bow!.png | https://static.wikia.nocookie.net/inanimateinsanity/images/4/4c/Bow%21.png/revision/latest?cb=20140411220127 |
| `canon/bow/bow-cast.png` (202x196) | Bow: a little wave | File:BowCastIdle.png | https://static.wikia.nocookie.net/inanimateinsanity/images/3/30/BowCastIdle.png/revision/latest?cb=20121105180331 |
| `canon/bow/bow-cre.png` (188x192) | Bow: walking, smiling | File:BowCreation.png | https://static.wikia.nocookie.net/inanimateinsanity/images/f/ff/BowCreation.png/revision/latest?cb=20130301044514 |
| `canon/bow/bow-jump.png` (219x202) | Bow: a jump, grinning | File:BowNewWikiIdleJump.png | https://static.wikia.nocookie.net/inanimateinsanity/images/3/36/BowNewWikiIdleJump.png/revision/latest?cb=20121108201313 |
| `canon/bow/bow-side.png` (170x174) | Bow: side on (her turn) | File:Bow19.png | https://static.wikia.nocookie.net/inanimateinsanity/images/c/ca/Bow19.png/revision/latest?cb=20230506070553 |
| `canon/bow/bow-smug.png` (205x164) | Bow: a pleased, sly grin | File:Bow_10.png | https://static.wikia.nocookie.net/inanimateinsanity/images/c/c6/Bow_10.png/revision/latest?cb=20120415140934 |
| `canon/bow/bow-smirk.png` (198x160) | Bow: a smirk | File:Bow_11.png | https://static.wikia.nocookie.net/inanimateinsanity/images/0/07/Bow_11.png/revision/latest?cb=20120415140944 |
| `canon/bow/bow-strain.png` (191x160) | Bow: eyes screwed shut, straining | File:Bow_12.png | https://static.wikia.nocookie.net/inanimateinsanity/images/8/86/Bow_12.png/revision/latest?cb=20120503173958 |
| `canon/bow/bow-glance.png` (189x190) | Bow: a sideways grin | File:Bow_2.png | https://static.wikia.nocookie.net/inanimateinsanity/images/3/36/Bow_2.png/revision/latest?cb=20120302012255 |
| `canon/bow/bow-bliss.png` (173x181) | Bow: eyes shut, smiling | File:Bow_3.png | https://static.wikia.nocookie.net/inanimateinsanity/images/3/30/Bow_3.png/revision/latest?cb=20120302015117 |
| `canon/bow/bow-worry.png` (200x173) | Bow: worried | File:Bow_5.png | https://static.wikia.nocookie.net/inanimateinsanity/images/5/5a/Bow_5.png/revision/latest?cb=20120303180842 |
| `canon/bow/bow-shout.png` (209x169) | Bow: shouting | File:Bow_6.png | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d6/Bow_6.png/revision/latest?cb=20260818122113 |
| `canon/bow/bow-grump.png` (225x163) | Bow: a cross frown | File:Bow_7.png | https://static.wikia.nocookie.net/inanimateinsanity/images/4/46/Bow_7.png/revision/latest?cb=20120306160144 |
| `canon/bow/bow-holler.png` (231x215) | Bow: yelling, arm up | File:Bow_8.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/63/Bow_8.png/revision/latest?cb=20120306160152 |
| `canon/bow/bow-wince.png` (194x179) | Bow: wincing | File:Bow_9.png | https://static.wikia.nocookie.net/inanimateinsanity/images/9/97/Bow_9.png/revision/latest?cb=20120306160200 |
| `canon/bow/bow-grit.png` (182x165) | Bow: gritted, determined | File:Bow_Angry.png | https://static.wikia.nocookie.net/inanimateinsanity/images/7/7d/Bow_Angry.png/revision/latest?cb=20120901162451 |
| `canon/bow/bow-yelp.png` (188x157) | Bow: screaming (hit by a chair) | File:Bow's_Face_when_Getting_Hit_by_a_Chair_(S1RE10).png | https://static.wikia.nocookie.net/inanimateinsanity/images/e/e0/Bow%27s_Face_when_Getting_Hit_by_a_Chair_%28S1RE10%29.png/revision/latest?cb=20260414054828 |
| `canon/bow/bow-derp.png` (169x180) | Bow: dazed | File:Bow_derp.png | https://static.wikia.nocookie.net/inanimateinsanity/images/d/d6/Bow_derp.png/revision/latest?cb=20241116235757 |
| `canon/bow/bow-dive.png` (169x177) | Bow: eyes shut, content | File:Bow_dive.png | https://static.wikia.nocookie.net/inanimateinsanity/images/0/0e/Bow_dive.png/revision/latest?cb=20241116235522 |
| `canon/bow/bow-hmm.png` (190x165) | Bow: a small smile | File:Bowy.png | https://static.wikia.nocookie.net/inanimateinsanity/images/0/09/Bowy.png/revision/latest?cb=20121011161026 |
| `canon/bow/bow-grin2.png` (181x185) | Bow: an arm up, grinning | File:BowNormal2017Pose2.png | https://static.wikia.nocookie.net/inanimateinsanity/images/9/93/BowNormal2017Pose2.png/revision/latest?cb=20170502021839 |
| `canon/bow/bow-idle2.png` (187x181) | Bow: standing, grinning | File:Bow_New_Idle.png | https://static.wikia.nocookie.net/inanimateinsanity/images/9/92/Bow_New_Idle.png/revision/latest?cb=20160623045810 |
| `canon/bow/bow-flat.png` (248x133) | Bow: flattened | File:Bow_Flattened.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/60/Bow_Flattened.png/revision/latest?cb=20260217050528 |
| `canon/bow/bow-ghost.png` (207x198) | Bow: her ghost, grinning | File:BowGhost2017Pose.png | https://static.wikia.nocookie.net/inanimateinsanity/images/f/fd/BowGhost2017Pose.png/revision/latest?cb=20260614151046 |
| `canon/bow/bow-ghost3.png` (206x185) | Bow: her ghost, laughing | File:Bow_ghost.png | https://static.wikia.nocookie.net/inanimateinsanity/images/6/63/Bow_ghost.png/revision/latest?cb=20140411220435 |
| `canon/bow/bow-ghost4.png` (206x194) | Bow: her ghost, happy | File:GhostBowBannerPose.png | https://static.wikia.nocookie.net/inanimateinsanity/images/0/04/GhostBowBannerPose.png/revision/latest?cb=20260614145308 |

### Frame by frame, batch 2 (2026-12-09): ten more show pictures of Marshmallow

Downloaded with the owner's OK from the Inanimate Insanity wiki (inanimateinsanity.fandom.com) by the coordinating session; the exact image-host
addresses were not kept, so the wiki file pages are given. Each is cut to its own outline and scaled so her body is as wide as in her render;
nothing was redrawn or recoloured. Fan-work use, as everything above.

| File | Used for | Source file | Source |
|---|---|---|---|
| `canon/marshmallow/marshmallow-step.png` (133x193) | Marshmallow: walking, a step (neutral face) | File:MarshII211.png | https://inanimateinsanity.fandom.com/wiki/File:MarshII211.png |
| `canon/marshmallow/marshmallow-stride.png` (165x186) | Marshmallow: walking and running, a stride (smiling) | File:MarshmallowPOSE.png | https://inanimateinsanity.fandom.com/wiki/File:MarshmallowPOSE.png |
| `canon/marshmallow/marshmallow-run.png` (181x198) | Marshmallow: running | File:Marshmallow2024Pose.png | https://inanimateinsanity.fandom.com/wiki/File:Marshmallow2024Pose.png |
| `canon/marshmallow/marshmallow-cheer.png` (172x202) | Marshmallow: rising, up air, up throw | File:Sweet_Marshmallow.png | https://inanimateinsanity.fandom.com/wiki/File:Sweet_Marshmallow.png |
| `canon/marshmallow/marshmallow-surprised.png` (134x194) | Marshmallow: falling, up special | File:Marshsurprised.png | https://inanimateinsanity.fandom.com/wiki/File:Marshsurprised.png |
| `canon/marshmallow/marshmallow-scream.png` (136x200) | Marshmallow: launched | File:Marsh_NOT_FILLER.png | https://inanimateinsanity.fandom.com/wiki/File:Marsh_NOT_FILLER.png |
| `canon/marshmallow/marshmallow-sad.png` (144x200) | Marshmallow: the end of a flinch | File:Marshmallow_11.PNG | https://inanimateinsanity.fandom.com/wiki/File:Marshmallow_11.PNG |
| `canon/marshmallow/marshmallow-point.png` (217x206) | Marshmallow: neutral smash, forward throw | File:Marshmallow_NOT_FILLER.png | https://inanimateinsanity.fandom.com/wiki/File:Marshmallow_NOT_FILLER.png |
| `canon/marshmallow/marshmallow-raise.png` (160x197) | Marshmallow: up smash | File:Marshmallow2018Pose-0.png | https://inanimateinsanity.fandom.com/wiki/File:Marshmallow2018Pose-0.png |
| `canon/marshmallow/marshmallow-angry.png` (170x192) | Marshmallow: grab | File:MarshMallow.png | https://inanimateinsanity.fandom.com/wiki/File:MarshMallow.png |
