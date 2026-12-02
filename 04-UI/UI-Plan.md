# UI Plan
#ui
Figma file: **[Duel Game UI](https://www.figma.com/design/LinlKiHhXgxoOu8kkVhTNV)**
- Page "Design System": tokens, type, components, icons, spacing, motion.
- Page "Mockups": desktop screens at 1920 × 1080 and phone screens P1–P10 at 1560 × 720, with notes under each, plus a click-through prototype.

Why the screens look the way they do: [[UI-Breakdown]].

## Status
- **Designs only.** Nothing is built in Roblox yet, and no game code was touched.
- **Build later:** these screens will be built as Roblox ScreenGuis in `src/client/UI` (synced by Rojo into StarterPlayerScripts), working from the Figma designs.
  - one ScreenGui per screen
  - one reusable module per component
  - `friend/rounds` already has placeholder round screens (score HUD, round banner, end screen, queue banner; [[Rounds]]). Building these designs restyles them; it doesn't change how rounds work.
- **Where the file lives:** Jaketa12's Figma drafts. It was built on the free Starter plan, which allows one mode per variable collection, so each collection has one mode.
- **Figma plan:** Jaketa12's account moved to a paid plan on 2026-12-01, which lifted the connector's monthly call cap, so Claude can edit the file again. Move the file from drafts into the team so it uses the paid plan's limits.

## What's in the file
**Design System page**
| Board | Contents |
|---|---|
| 00 Cover | Principles |
| 01 Colour | Every colour variable, with its job |
| 02 Type | The two fonts, their Roblox enums and the type scale |
| 03 Buttons | Primary, Secondary, Ghost and Buy, each Normal, Hover and Pressed; icon buttons |
| 04 Components | Tab, Toggle, KeyCap, CurrencyPill, HotbarSlot, KillFeedRow, Panel, ItemCard |
| 05 Icons | 26 UI icons and 4 weapon silhouettes |
| 06 Spacing & Layout | Spacing scale, radii, the safe box and the scaling rule |
| 07 Motion | One row per animation, with its TweenService settings |
| 08 Icon Art | The 33 glossy icons from [[Icon-Art-Brief]] as `Art/` components |
| 09 Screen Parts | Slider (5 levels), MapCard (Default, Voted, with a "Map art" swap slot), PassTier (Claimed, Current, Locked), FriendRow (Duel, Lobby, Offline), and stand-in map thumbnails (Map/Dockyard, Map/Rooftops, Map/Skyline Edge) |

Effect styles: Shadow/Panel, Shadow/HUD text, Glow/Volt, Shadow/Title (hard 4 px drop under titles) and Depth/Raised (the top highlight and bottom lip on buttons and raised tiles). Rule 4 says how each one is built in Roblox.

**Mockups page**
| Frame | Shows |
|---|---|
| 01 Main Menu | Top nav, Casual/Ranked switch, mode list with live counts, PLAY + party slots, What's New, daily tasks, rank card, your avatar with its knife skin |
| 02 HUD | Score bar (portraits, HP bars, score, timer), dot crosshair, HP bottom centre, hotbar bottom right (1, 2, gap, Q knife), ping |
| 03 Kill Feed | 2v2 team score bar with team HP, 4 feed rows, red headshot hit marker, stacked XP lines |
| 04 Round Start | 3-2-1 in a diamond, round number, win rule, your locked loadout |
| 05 Round End | ROUND WON band, one-line recap, first-to-5 pips, both players' rolls, next round timer |
| 06 Match End | VICTORY, final score, a stat card per player, round history, rewards (XP, coins, ELO), PLAY AGAIN / LOBBY |
| 07 Loadout | The 15 s roll window: three rolled cards with role tags and stats, the fixed knife card, VIP / Robux / coin rerolls, odds link, READY, opponent status |
| 08 Shop | Tab rail, coin pill, featured bundle shown as parts, a crate with odds on the card, daily row of item cards |
| 09 Settings | Section nav (Gameplay, Controls, Audio, Video, Accessibility); sensitivity and FOV sliders, HUD toggles, crosshair colour with a live preview, key binds, Reduced motion; RESET / APPLY |
| 10 Map Vote | Three map cards with live vote counts (yours framed), a timer ring and voted pips |
| 11 Season Pass | Tier track with free and pass rows (claimed, current, locked), XP bar, "Get the pass" buy panel, how to earn XP |
| 12 Party & Friends | Party slots with leader and READY tags, empty invite slots, the modes the party queues for; friends grouped In a duel (WATCH), In the lobby (INVITE) and Offline; Roblox invite |
| 13 What's New | Patch-notes pop-up: season banner, changes tagged NEW, CHANGED or FIXED, GOT IT |
| 14 Timed Offer | Pop-up pack: three fixed items joined by "+", each with its type and price alone, a timer, the struck total and one Buy button. No random items |
| P1 Phone — Main Menu | Icon rail on the left, mode chip above a big PLAY bottom right, compact daily tasks |
| P2 Phone — HUD (touch) | Move stick and SPRINT on the left; FIRE, AIM, JUMP, SLIDE, RELOAD on the right; health top left, tappable hotbar bottom centre, pause |
| P3 Phone — Shop | Top tab strip, the featured bundle and crate at 115 %, the daily row scrolls up from below |
| P4 Phone — Lobby HUD | The lobby HUD around the edges of the touch safe box; no main menu |
| P5 Phone — Settings | Five tabs over a scrolling panel (PR 6's phone layout), 52 px slider knobs, RESET / APPLY in the bottom corners |
| P6 Phone — Loadout | Four slot tabs, the selected item's card, a 3-column skin grid that scrolls; tap a skin to equip it |
| P7 Phone — Play | The Play panel as a full-height 640 px sheet on the right; the mode list scrolls, PLAY pinned bottom right |
| P8 Phone — Round Start | The P2 touch HUD with the countdown diamond; touch controls dimmed until GO, hotbar lit |
| P9 Phone — Round End | ROUND WON band, recap, pips, both rolls, next round timer; no touch controls |
| P10 Phone — Match End | VICTORY and the score on one row, two stat cards, rewards, LOBBY / PLAY AGAIN in the bottom corners |

Every desktop mockup has a hidden layer, "Mobile safe box (1560×720)", to check the mobile rule below. The phone frames are that box at full size, with the top-left corner kept clear for Roblox's buttons.

**Prototype:** press Play on the Mockups page. It has four flows:
- **Play a match:** Main Menu → PLAY → Loadout → READY → Round Start → HUD → Round End → Match End → LOBBY. The fight screens move on by themselves after 2.5–3 s.
- **From the menu:** Shop, Pass, settings, the party "+" and the What's New card open their screens, and every close button returns to the menu.
- **Ranked free-for-all vote:** Map Vote → HUD.
- **Timed offer, Phone:** the offer pop-up on its own, and the phone menu, which links to the phone HUD and shop. P4's SETTINGS, LOADOUT and mode chip open P5, P6 and P7 (close returns to P4), and P7's PLAY runs P8 → P2; P9 → P10 → LOBBY (P4) or PLAY AGAIN (P8). Nothing links into P4 from a flow start yet, so select P4 before pressing Play.

Screen changes use a 0.2 s ease-out dissolve, the "Panel open" row of the motion table.

## Design rules

### 1. Colour jobs
Each colour has one job. Don't borrow a colour for another job.

| Token | Hex | Job |
|---|---|---|
| ink/950 … ink/50 | #07090C … #F2F5F8 | Surfaces and text. Surfaces: 950 scrim, 900 screen background, 850 panels, 800 raised or selected, 700 bar tracks, 600 borders. Text: 50 main, 200 secondary, 300 labels, 400 muted. |
| signal/500 (400, 600, 900) | #FF6A1F | **The action colour:** primary buttons, the selected tab or mode, the countdown, the winner highlight. One signal focus per area of a screen. |
| volt/500 (400, 600, 900) | #2DE2E6 | **Information and progress:** XP, rank and ELO, rolls and rerolls, odds links, role tags. Never a buy button. |
| team/blue · team/red | #3D8BFF · #FF3D57 | Sides only: you and your team are blue, the enemy is red. |
| state/health · warn · danger | #3EE07F · #FFC23D · #FF3D57 | HP, the low-time timer, warnings. Danger also fills every close and cancel button. |
| buy/500 (600) | #2FD27A | Every purchase button. The currency shows by icon: Robux icon or coin icon. |
| currency/coin | #FFC83D | Coin amounts only |
| tier/common · rare · epic · legendary · mythic | #9AA5B4 · #3D8BFF · #B45CFF · #FFC23D · #F0283C | Rarity only: the card bar, frame, label and art glow. Decided 2026-12-01 ([[Decisions]]). Rare shares team blue and Mythic is close to team red, so rarity stays on cards and labels and never goes on the fight HUD. |

- **Panels over the game:** ink/850 at 85–95 % opacity, with a 2 px ink/600 stroke. No blur; Roblox has no UI backdrop blur.
- **Gradients,** always as a UIGradient, only for:
  - backdrops and banners
  - the sheen on buttons and raised tiles (rule 4)
  - item card art backgrounds: a soft glow and light rays in the tier colour
  - the skin tint on a weapon silhouette in the menu, shop and loadout: a UIGradient on the ImageLabel in the skin's colours. Standard weapons and the whole fight HUD stay white.
  - big gold banner titles (VICTORY, SEASON 1)
- **Never on body text or labels.**

### 2. Fonts
Both are in Roblox's built-in font list.

| Use | Font | Roblox | Weights used |
|---|---|---|---|
| Display, banners, numbers | Sarpanch | `Enum.Font.Sarpanch` | Black, ExtraBold, Bold |
| Labels and body | Titillium Web | `Enum.Font.TitilliumWeb` | Bold, SemiBold, Regular |

- **Setting a font in code:** `Font.fromEnum(Enum.Font.Sarpanch)`, then set `.Weight` (for example `Enum.FontWeight.Black`).
- **Check the weights in Studio:** they were checked online only. Confirm each one in Studio's FontFace picker before building. If one is missing, use Bold.

Type scale (px at 1080p, the same names as the Figma text styles):

| Style | Font, weight | Size |
|---|---|---|
| Numeric/Hero | Sarpanch Black | 220 (countdown only) |
| Display/XL · L · M · S | Sarpanch Black · Black · ExtraBold · ExtraBold | 128 · 80 · 48 · 32 |
| Numeric/XL · L · M · S | Sarpanch Black · ExtraBold · Bold · Bold | 96 · 56 · 36 · 24 |
| Title/L · M | Titillium Bold | 32 · 24 |
| Label/L · M | Titillium Bold, caps, +8 % / +10 % tracking | 24 · 20 |
| Body/L · M | Titillium Regular · SemiBold | 24 · 20 |

- **Text on bright fills** (orange, green and cyan buttons, tags and bars): white, with a 2–3 px ink/950 UIStroke. Never dark text on orange.
- **Titles and big numbers** get a hard shadow (Shadow/Title): a second TextLabel behind, 4 px lower, in ink/950 at about 30 % transparency.
- **Smallest text is 20 px** at 1080p.
- **TextScaled stays off.** Size comes from the UIScale (rule 3).

### 3. Size, spacing and mobile
- **Design size:** design at 1920 × 1080, and build at those numbers in offset pixels.
- **One UIScale per ScreenGui:**
  - Desktop and console: Scale = screen height ÷ 1080.
  - Touch devices: Scale = screen height ÷ 720. The centred 1560 × 720 safe box then fills a phone screen in landscape.
  - "Screen" means the device safe area (notch and home bar taken off), so the canvas is always exactly 1080 or 720 tall ([[Decisions]] 2026-12-02).
- **What goes inside the safe box:** every screen's essentials (what you must read or press). Anything outside it is one of two things:
  - anchored to a screen edge: top bar, hotbar, close button
  - extra that may be cut off on a phone
- **Top bar:**
  - Keep the top 58 px clear on the left, where Roblox's own buttons are (phones: the top-left 300 × 96).
  - `ScreenGui.ScreenInsets` is DeviceSafeInsets (`Util.screen` sets it), so the canvas includes the strip under Roblox's top bar. Was CoreUISafeInsets until 2026-12-02 ([[Decisions]]).
- **Touch targets:** anything you can tap is at least 80 px on its short side. That's about 43 pt on a phone.
- **Spacing:** 4, 8, 12, 16, 24, 32, 48, 64, 96.
- **Corner radius:** 0, 4 (most panels and buttons), 8 (big cards), pill.
- **Strokes:** 2 px.

### 4. Building blocks: Figma → Roblox
- **Panel:** Frame + UICorner (4 or 8) + UIStroke (2 px), 5–15 % background transparency.
- **Button** (Primary, Secondary, Ghost, Buy × Normal, Hover, Pressed): chunky and raised.
  - TextButton + UICorner + UIStroke + a UIGradient sheen (white at about 80 % transparency at the top, clear in the middle, black at about 80 % at the bottom).
  - Two inset frames make the depth (Depth/Raised): a 2 px white top highlight and a 6 px dark bottom lip.
  - The label is Label/L, white with a dark stroke (rule 2).
  - States are tweened (rule 5). The glow is one shared soft 9-slice image behind the button.
- **Raised tiles** (tabs, toggles, setting rows, currency pills, price bars) use the same sheen and lip.
- **Screen headers:** the screen's art icon at 128 px, tilted −6° and overlapping the header rule, a Display/L title with Shadow/Title, and a 240 px signal accent under it.
- **Map thumbnails:** the `Map/` components in Figma are stand-ins. In Roblox, use rendered thumbnails of our own maps.
- **Images only for:** icons, weapon silhouettes, the glow, light rays, map thumbnails and scene art. Everything else is frames, strokes and gradients, so it stays sharp at any scale.
- **Icons:** two kinds.
  - **Menus, shop, rewards and buttons:** glossy 3D cartoon icons in our colours, made in ChatGPT from [[Icon-Art-Brief]]. They're full-colour PNGs (512 px masters, 256 px for Roblox), never tinted.
    - **Backgrounds:** put them on dark panels, raised tiles or dark tinted cards. They melt into solid signal-orange or cyan fills, so on an orange or cyan button they sit in a round ink/900 well. The coin on buy green is fine.
    - **Smallest size:** 40 px. At 28 px the crate and calendar get busy.
  - **Fight HUD:** the flat line icons from the Figma file, which stay readable mid-fight. Masters are drawn at 64 px with a 6 px stroke; export them white at 128 px and tint them with ImageColor3.
  - Both kinds are our own designs, never copied from other games.
- **Components:** each becomes one module later.
  - IconButton (Default, Close)
  - Tab, Toggle, KeyCap, CurrencyPill
  - HotbarSlot (Empty, Default, Selected)
  - KillFeedRow (Highlight off/on)
  - Panel
  - ItemCard (5 tiers)
  - Slider (12 px track, glowing signal fill, white knob with a signal ring), MapCard (with a map art slot), PassTier, FriendRow

### 5. Motion
"Smooth and fast": short ease-out tweens, with one bigger slam for the moments that matter. Every row is one TweenService call.

| What | How | Tween |
|---|---|---|
| Button hover | Fill to the hover colour, glow on, scale 1.00 → 1.03 | Quad Out · 0.12 s |
| Button press | Fill to the pressed colour, scale → 0.96, glow off | Quad Out · 0.08 s |
| Panel open / close | Scrim fades in; the panel fades and rises 24 px | Quad Out · 0.20 s / In 0.15 s |
| Tab change | Underline slides to the new tab; content cross-fades | Quad Out · 0.18 s |
| Round banner | Scales 1.4 → 1.0 and fades in, holds 2.5 s, fades out | Back Out · 0.30 s |
| Countdown 3-2-1 | Each number scales 1.6 → 1.0 and fades in; GO flashes signal | Back Out · 0.25 s per tick |
| Loadout roll | Slot icons cycle every 0.06 s, slow to a stop over 1.2 s, then flash volt | Linear, then Quint Out |
| Kill feed row | Slides in 40 px from the right, holds 5 s, fades | Quad Out · 0.16 s / 0.3 s fade |
| Hit marker | Four bars pop in, then fade | Quad Out · 0.35 s |
| HP loss | The bar drops at once; a white ghost bar trails behind | Quad Out · 0.40 s |
| Low time | Timer turns warn at 0:10, danger at 0:05, and pulses once a second | Sine InOut · 0.5 s |
| Score change | The new number drops in from above while the old one drops out | Back Out · 0.25 s |

- **Timing conflicts:** where a mockup's notes give a different timing, this table (the Motion board) wins.
- **Reduced motion:** honour `GuiService.ReducedMotionEnabled`. Skip scales and slides and only fade.

### 6. HUD rules
- **Clear centre:** only the dot crosshair and the hit marker go there. One exception: the sniper's scope overlay fills the view while scoped; the HP bar, timer, score, kill feed and hit marker still draw over it ([[Sniper-Plan]] Q8, Jaketa12, 2026-12-02).
- **Hit marker:** four bars, white on a hit, red on a kill, bigger on a headshot. No "Eliminated" text ([[Knife-Plan]]).
- **Positions:**
  - Top centre: score bar.
  - Bottom centre: HP.
  - Top right: kill feed, at most 4 rows.
  - Bottom right: hotbar, with guns on 1 and 2, a gap, then the knife on its own key (Q, D-pad up; [[Decisions]]). The gadget slot joins later.
- **Time-out tiebreak:** HP stays visible for both sides in the score bar, because more health wins at time-out. Team modes show team total health.

### 7. Shop and money rules
- **One currency:** coins, shown with the coin icon. Robux prices use the Robux icon. Never "$".
- **Paid random items:** crates and rerolls show their odds before purchase, on the card or one tap away. Players in restricted countries don't see them (PolicyService `ArePaidRandomItemsRestricted`; [[Core]]).
- **Crates hold wraps only.**
- **Bundles list their parts** joined by "+", with the price of each part bought alone.

## Open questions
- **Font weights:** each one still needs confirming in Studio.
- **Prices are placeholders:**
  - rerolls in Robux and in coins ([[Core]] Q10)
  - how many free rerolls VIP gets (Q9)
  - crate odds
  - the pass price, tier count, XP amounts and season length
  - the timed offer's items and prices
- **Other placeholder content:** map names and vote counts, the patch version and date, player names, and every default setting value.
- **Gadget key:** the mockups use G as a placeholder. It isn't decided.
- **Opponent during the roll window:** the mockup shows only CHOOSING… or READY, and their roll stays hidden until round end. Should we show their reroll count?
- **Draw versions:** a drawn round and the NO WINNER match end ([[Rounds]]) aren't mocked up yet.
- **Map vote tie:** what happens when two maps tie isn't decided.
- **Watching friends:** WATCH on a friend's live duel (spectating) is a suggestion, not decided.
- **Touch controls:** the phone HUD is a first pass. Should players be able to move the buttons?
- **Not designed yet:**
  - ranks screen
  - contracts and backpack
  - phone versions of the pass, party, map vote, What's New and timed offer (settings, loadout, Play and the round screens are P5–P10, added 2026-12-02)
- **Game name and logo:** "DUEL//GAME" is a working title.

## Related
- [[UI-Breakdown]]: patterns across the references and what we take
- [[Core]], [[Rounds]], [[Knife-Plan]], [[Decisions]]: the rules these screens show
- [[Skin-Design-Guide]]: tiers and skin effects
