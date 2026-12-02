# UI Breakdown
#ui
What the UI references have in common, and which parts fit our game. The design rules that came out of it are in [[UI-Plan]]; the screens are in the Figma file linked there.

Sources: 31 notes from three games.
- **Knife Tools (KT, 14):** 10 in `04-UI`, 3 in `05-References` and [[KT-Knife-Viewmodel-Rooftop-Duel]]. Covers the fight HUD, round flow, lobby, map vote and settings. It's the closest game to ours: first person, knife-first, short rounds.
- **RIVALS (RV, 10):** in `04-UI`. Covers the HUD hotbar, lobby, daily tasks, contracts, pass and shop.
- **Murder Duels (MD, 7):** in `04-UI/References`. Covers the shop, a timed offer pop-up, What's New and settings.

All three games' UI comes from stills, so motion below is read from the layouts and the notes, not watched.

## Common patterns

### Fight HUD
- **Score at the top centre:** the timer in the middle, flanked by a portrait and score per side in team colours ([[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]). Team modes add a tile per player that flips when they die.
- **HP at the bottom centre:** a long bar with the number on it ([[KT-Duel-HUD-Timer-Scoreboard]]). Nothing else sits there, so a glance down always finds it.
- **Hotbar at the bottom right:** a row of slots, each with a key and a weapon icon ([[RV-Duel-HUD-Loadout-Hotbar]]). With random loadouts, slot changes need to animate so a new roll reads at once.
- **Kill feed at the top right:** killer, weapon icon, victim ([[KT-Round-Won-Banner-Kill-Feed]], [[KT-Kill-Confirm-Hit-Feedback]]). The weapon icon is what makes random loadouts readable.
- **Kill feedback is layered:** a hit flash, a damage number, then stacked XP lines per bonus ([[KT-Kill-Confirm-Hit-Feedback]], [[KT-Kill-Confirm-XP-Popup]]).
- **Off the fight HUD:** daily tasks and other lobby panels ([[RV-Duel-HUD-Loadout-Hotbar]]).

### Round flow
- **Countdown:** a big centred 3-2-1 before each round, with the win rule under it ([[KT-Round-Start-Countdown]]).
- **Round banner:** a full-width band plus a one-line recap of who won, how fast and with which weapons ([[KT-Round-Won-Banner-Kill-Feed]]).
- **Map vote:** 3 cards, a short timer, then the winning card zooms in as the bridge into the arena ([[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]]).

### Lobby and menus
- **Pads and a menu:** KT and RV both have walk-on pads per mode, plus a menu or queue toast showing the mode, timer and cancel ([[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]], [[RV-Lobby-Runway-Team-Pads]], [[RV-Lobby-1v1-Pads-Daily-Tasks]]).
- **Three daily tasks:** play, kill and win, paid in coins, with a reset timer ([[KT-Lobby-Quests-Currency]], [[RV-Daily-Tasks-Streak-Event]]).
- **A short nav:** Shop, Pass, Skins, Clans, Settings ([[KT-Lobby-Quests-Currency]]).
- **What's New:** a panel with a "new" dot on its button until it's opened ([[MD-Whats-New-Patch-Notes]]).

### Shop
- **Structure:** a labelled tab rail on the left, a featured hero card, a daily row with a refresh timer, then crates and currency ([[MD-Shop-Featured-Bundle-Card]], [[MD-Shop-Daily-Rarity-Cards]], [[MD-Shop-Coin-Packs]], [[RV-Shop-Home-Cases-Pass]]).
- **Bundles show their parts:** the parts are joined by "+" and priced one by one, so the deal is visible ([[MD-Shop-Featured-Bundle-Card]], [[MD-Shop-Bundle-Starter-Pack]], [[RV-Shop-Skin-Bundles]]).
- **Rarity on the card:** a tint plus a coloured label, and each card states its item type ([[MD-Shop-Daily-Rarity-Cards]], [[MD-Timed-Offer-Popup]]).
- **Currency by icon:** Robux and coin prices are told apart by icon and button style ([[MD-Shop-Coin-Packs]], [[RV-Shop-Home-Cases-Pass]]).

### Settings
- **Rows:** one setting per full-width row (label left, control right) under coloured section headers.
- **Performance toggles for phones:** low textures, low effects, simplified enemy avatars.
- **A crosshair tab** ([[MD-Settings-Audio-Performance]], [[KT-Settings-Controls]]).

## Layouts
- **HUD:** information sits on the edges and corners, and the centre stays clear for aiming. Top centre holds the score and timer, bottom centre the HP, bottom right the hotbar, top right the kill feed. All three games agree on this, so players already expect it.
- **Full-screen menus:** a tab rail or nav on one side and a scrolling content area of cards. Close is always top right.
- **Pop-ups:** a centred card with one primary button and a close top right ([[MD-Timed-Offer-Popup]]).
- **Cards everywhere:** shop items, modes, map vote and rewards all use the same shape (image on top, name, type, price or status at the bottom), so one card component covers most screens.

## Colour styles
- **KT:** dark translucent panels over the game, white text and team red/blue as the only strong colours. It's quiet, so the fight stays readable.
- **RV:** dark panels with saturated accents, and price buttons coloured by currency.
- **MD:** bright and cartoony, with chunky outlines, brush strokes, rarity-tinted cards, and green for buy buttons, sliders and toggles.
- **All three:**
  - Team colours are red vs blue.
  - Rarity is told by colour (a tint plus a label).
  - Each game keeps one stand-out colour for buy or play buttons.

## Fonts
- **The common pattern:** one heavy display face, often italic or condensed, for big numbers, titles and banners, and a plain sans for labels and body text. Labels are in caps.
- **Numbers carry the HUD:** timer, score, HP, prices. They need a face with clear, wide digits.
- **Our pick:** Sarpanch for display and numbers, Titillium Web for text. Both are in Roblox's font list; details are in [[UI-Plan]].

## Animations
Read from the stills and notes:
- **Big moments slam in:** the countdown numbers, the round banner and the map vote winner scale down from large with an overshoot ([[KT-Round-Start-Countdown]], [[KT-Map-Vote-Result-Reveal]]).
- **Kill confirm stacks:** each XP line pops in after the last, with its own sound ([[KT-Kill-Confirm-XP-Popup]]).
- **Rolled slots change visibly** on each roll and reroll ([[RV-Duel-HUD-Loadout-Hotbar]]).
- **Lobby UI is calmer:** toasts and panels slide or fade.

## What fits our vision best
The vision asks for duels that are "flashy, smooth and fast", that "feel techie", with random loadouts that are fair and exciting ([[vision|Vision]], [[Core]]). Against that:

- **Take KT's HUD layout and round flow.** KT is the closest game to ours, and its quiet dark panels keep fights readable at speed. Add our own flash on top: hit markers, the round banner and the countdown slam.
- **Take RV's bottom-right hotbar** with the knife on its own key, and the animated slot change. A random loadout only feels fair if you can read it at once.
- **Take MD's shop structure and its punch, on our techie base.**
  - Keep: the rail, bundles shown as parts, the daily row, rarity on cards and currency icons.
  - Keep its punch too: chunky raised buttons, outlined white text, glowing item cards and red close buttons (the reference polish pass, see [[UI-Plan]]).
  - Drop: brush strokes, green-everything and rounded cartoon panels.
  - Our panels stay sharp with 4 px corners, which suits "techie".
- **Show both rolls.** On top of the round recap, the round end screen shows both players' rolls. Players learn the pool, and losing to a roll feels explained instead of unfair.
- **Leave out:**
  - daily tasks on the fight HUD
  - a big "Eliminated" pop-up (Knife-Plan: the hit marker says it)
  - "$" on prices
  - crates without visible odds (platform rule, [[Core]])
  - anything copied from these games' art, names or icons ([[Decisions]])

## Where each reference went
| Mockup (Figma) | Main references |
|---|---|
| 01 Main Menu | [[KT-Lobby-Quests-Currency]], [[KT-Lobby-Matchmaking-Queue]], [[RV-Daily-Tasks-Streak-Event]], [[MD-Whats-New-Patch-Notes]] |
| 02 HUD | [[KT-Duel-HUD-Timer-Scoreboard]], [[RV-Duel-HUD-Loadout-Hotbar]], [[KT-Knife-Viewmodel-Rooftop-Duel]] |
| 03 Kill Feed | [[KT-Kill-Confirm-Hit-Feedback]], [[KT-Kill-Confirm-XP-Popup]], [[KT-4v4-Team-Bar-HUD]] |
| 04 Round Start | [[KT-Round-Start-Countdown]] |
| 05 Round End | [[KT-Round-Won-Banner-Kill-Feed]] |
| 06 Match End | [[KT-Round-Won-Banner-Kill-Feed]], [[RV-Season-Pass-Track]] (progress bars) |
| 07 Loadout | [[RV-Duel-HUD-Loadout-Hotbar]] |
| 08 Shop | [[MD-Shop-Featured-Bundle-Card]], [[MD-Shop-Bundle-Starter-Pack]], [[MD-Shop-Daily-Rarity-Cards]], [[MD-Shop-Coin-Packs]], [[RV-Shop-Home-Cases-Pass]] |
| 09 Settings | [[MD-Settings-Audio-Performance]], [[KT-Settings-Controls]] |
| 10 Map Vote | [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]] |
| 11 Season Pass | [[RV-Season-Pass-Track]] |
| 12 Party & Friends | [[KT-Lobby-Matchmaking-Queue]], [[RV-Lobby-Weapons-Hall-Join-Duel]] |
| 13 What's New | [[MD-Whats-New-Patch-Notes]] |
| 14 Timed Offer | [[MD-Timed-Offer-Popup]], [[MD-Shop-Bundle-Starter-Pack]] |

Not mocked up yet:
- contracts and backpack ([[RV-Contracts-Weapon-Map-Goals]], [[RV-Backpack-Duplicate-Cosmetics]])
- lobby pads ([[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Ranked-Runway-Quests]], [[RV-Lobby-Runway-Team-Pads]], [[RV-Lobby-1v1-Pads-Daily-Tasks]], [[RV-Lobby-Weapons-Hall-Join-Duel]])

## Related
- [[UI-Plan]]: design rules and the Figma file
- [[Knife-Tools-Breakdown]], [[Teammate-References-Breakdown]]: the original reference breakdowns
- [[Skin-Design-Guide]]: tier ladder used for rarity colours
