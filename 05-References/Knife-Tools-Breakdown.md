# Knife Tools Breakdown

Knife Tools is an existing Roblox knife-duel game we mine for ideas, never its art, names or exact look. A teammate took 19 screenshots; each is a reference note with a KT- (Knife Tools) prefix, filed next to its image. Our goals live in [[vision|Vision]] and [[Core]], and the vision wins wherever a reference disagrees.

## Biggest patterns

1. **Minimal HUD.** One top-centre bar (portraits, timer, score) plus one bottom HP bar keeps the screen clear. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
2. **Low, clean viewmodel.** The knife sits low near centre under a dot crosshair. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]]
3. **Fast pre-match loop.** Queue toast, three-card vote, one-card reveal, then a big centre countdown; the reveal and countdown frames sit 5 seconds apart in one clip. [[KT-Lobby-Matchmaking-Queue]], [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]], [[KT-Round-Start-Countdown]]
4. **Layered kill payoff.** Hit flash, damage number, "Eliminated" banner, itemised XP, and a kill feed showing the killer's skin. [[KT-Kill-Confirm-Hit-Feedback]], [[KT-Kill-Confirm-XP-Popup]], [[KT-4v4-Team-Bar-HUD]]
5. **Lobby as progression hub.** Two currencies, level bar, daily quests, Pass, Shop, an ELO board and mode pads. [[KT-Lobby-Quests-Currency]], [[KT-Lobby-Mode-Pads-Teleport]]
6. **Compact arenas.** Waist-high cover, ramps, high ground, a landmark and indoor pockets, so players meet within seconds. [[KT-Blockout-Arena-Cover-Layout]], [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]]
7. **Short clocks.** Every in-match timer reads under a minute (start time unknown; round or match timer unclear), and one recap says a kill came "in 27 seconds". [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-Round-Won-Banner-Kill-Feed]]
8. **Knife-only, realistic or greybox look.** Only knives seen: the same serrated ring-handle knife in every viewmodel (other skins show only in the kill feed), on construction-site or grid-block maps. [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-4v4-Team-Bar-HUD]], [[KT-Rooftop-Arena-Central-Tower]]

## Ideas worth taking

1. **Team health on the HUD.** A tile per player that flips to dead, plus a team-total health number, since our time-out rule depends on it. [[KT-4v4-Team-Bar-HUD]], [[KT-Duel-HUD-Timer-Scoreboard]]
2. **Loadout reveal before the fight.** Show each player's rolled loadout beside the winning map card, right after a short three-map vote. [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]]
3. **One shared viewmodel framing** for every random weapon: low, dot crosshair, big enough to show skins and wraps. Track it in [[_Feel]]. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-4v4-Arena]]
4. **Layered kill-confirm** with itemised XP, our own bonuses (such as a weak-roll kill) and a sound per line. [[KT-Kill-Confirm-Hit-Feedback]], [[KT-Kill-Confirm-XP-Popup]]
5. **Rolled weapon in the kill feed and round recap**, plus how fast the kill was. [[KT-Round-Won-Banner-Kill-Feed]]
6. **3-2-1 countdown with our win rule on screen**: wipe them or lead team health. [[KT-Round-Start-Countdown]]
7. **Map recipe**: one landmark, low cover, ramps, covered rooms with 2+ entrances, 1-2 long sightlines with cover nearby, a simple backdrop for frame rate. [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Rooftop-Arena-Skyline-Edge]]
8. **Queue toast and mode pads** for 1v1, 2v2, 3v3, 4v4, FFA and Ranked, with a PLAY/CANCEL toggle. [[KT-Lobby-Matchmaking-Queue]], [[KT-Lobby-Mode-Pads-Teleport]]
9. **Progression hub**: soft and premium currency, a level bar previewing the next reward, daily quests (play, kill, win), a ranked board. [[KT-Lobby-Quests-Currency]]

## Best support for the vision

- [[KT-4v4-Team-Bar-HUD]]: the 1v1-4v4 modes and the win rule (wipe the team, or most total team health at time-out).
- [[KT-Pre-Match-Map-Vote]]: "anticipating and fun" randomized loadouts, via a reveal in the pre-match slot.
- [[KT-Kill-Confirm-XP-Popup]]: grinding for ranks and unlocks; weak-roll bonuses could make loadouts feel fair.
- [[KT-Rooftop-Covered-Interior-Room]]: fair random loadouts, since rooms plus lanes mean no weapon type owns the map.
- [[KT-Lobby-Mode-Pads-Teleport]]: three of the vision's modes as pads (2v2, 3v3, 4v4), in a glass, chevron and light-strip style we can push toward techie.
- [[KT-Kill-Confirm-Hit-Feedback]]: flashy and fast.

## Where they clash with the vision

- **Knife-only.** Only knives seen, plus a "Knives" lobby tab; the vision wants a lot of weapons in a randomized but fair loadout. Their Knives tab becomes our skins/wraps tab. [[KT-Lobby-Quests-Currency]], [[KT-Lobby-Matchmaking-Queue]]
- **Possible one-hit kills.** The "999" damage number hints at instant kills (unclear if real). With one-hit kills, everyone alive has full health, so "most total health at time-out" turns into "most players alive". [[KT-Kill-Confirm-Hit-Feedback]]
- **Win rule and length.** "FIRST TO 6 POINTS" vs our wipe or most total health; six points may not fit 2-3 minutes. [[KT-Round-Start-Countdown]]
- **Own HP only.** The duel HUD shows only your own HP; no clear team-health readout (the 4v4 tile strips may or may not be health). [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
- **Not techie (if techie means a look).** Construction rooftops, beige concrete, greybox grids, plain arms, flat white text. Keep layouts, restyle the look. The vision says "techie" right after movement, so it may mean movement tech instead; see Q25 in [[Core]]. [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Blockout-Arena-Cover-Layout]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Kill-Confirm-XP-Popup]]
- **Extras.** Clans and Trade aren't in the vision. [[KT-Lobby-Matchmaking-Queue]]
- **Ranged fairness.** If guns are in the pool (the repo brief says knife/gun; the vision names no weapons), long sightlines and open lanes may need more cover. [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Blockout-Arena-Cover-Layout]]

Settle these in [[Decisions]].

## Gaps

- **No guns.** No gun viewmodel, recoil, ammo HUD or weapon variety.
- **No loadout roll.** No loadout pick or roll appears anywhere, so randomized-but-fair has no reference.
- **No movement.** Stills can't show speed or smoothness; the designer's movement videos haven't arrived.
- **No monetisation screens.** No Shop, crate opening, skin/wrap inventory or Pass; only nav buttons.
- **Thin ranked.** Only the in-world ELO board; no rank screen or rank-up.
- **Missing modes.** Only 1v1 and 4v4 in play; 2v2 and 3v3 appear only as lobby pads, FFA not at all.
- **No match end.** No time-out (most total health wins) ending or results screen; only a round-won banner.
- **Other.** No death or spectate view, audio, or settings screen (only a Settings button).

## All references

### 02-Weapons
- [[KT-Knife-Viewmodel-4v4-Arena]]: knife viewmodel, 4v4 grid arena
- [[KT-Knife-Viewmodel-Rooftop-Duel]]: knife and duel HUD, 1v1 rooftop
- [[KT-Knife-Viewmodel-Rooftop-Lane]]: low framing on the rooftop walkway

### 03-Maps
- [[KT-Blockout-Arena-Cover-Layout]]: grid arena, low cover, ramps
- [[KT-Rooftop-Arena-Central-Tower]]: tall landmark tower
- [[KT-Rooftop-Arena-Skyline-Edge]]: skyline backdrop, map edge
- [[KT-Rooftop-Covered-Interior-Room]]: indoor close-range pocket
- [[KT-Rooftop-Sightline-Raised-Platform]]: long sightline, high ground

### 04-UI
- [[KT-4v4-Team-Bar-HUD]]: team tiles, skulls, kill feed
- [[KT-Duel-HUD-Timer-Scoreboard]]: 1v1 timer, portraits, HP bar
- [[KT-Lobby-Matchmaking-Queue]]: queue toast, nav bar, ELO board
- [[KT-Lobby-Mode-Pads-Teleport]]: mode pads, teleport banner
- [[KT-Lobby-Quests-Currency]]: currencies, daily quests, PLAY
- [[KT-Map-Vote-Result-Reveal]]: winning map card
- [[KT-Pre-Match-Map-Vote]]: three-map vote, countdown
- [[KT-Round-Won-Banner-Kill-Feed]]: round-won banner, recap, kill feed

### 05-References
- [[KT-Kill-Confirm-Hit-Feedback]]: hit flash, 999, Eliminated banner
- [[KT-Kill-Confirm-XP-Popup]]: itemised XP popup
- [[KT-Round-Start-Countdown]]: big "3" countdown, "first to 6 points"
