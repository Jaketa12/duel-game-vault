# Knife Tools Breakdown

Knife Tools is an existing Roblox knife-duel game we mine for ideas; our style is similar to its maps, built with our own models and assets, never its art or names. A teammate took 19 screenshots, plus 2 more on 2026-11-30 (that batch is mostly RIVALS: [[Teammate-References-Breakdown]]); each is a reference note with a KT- (Knife Tools) prefix, filed next to its image. Our goals live in [[vision|Vision]] and [[Core]], and the vision wins wherever a reference disagrees.

## Biggest patterns

1. **Minimal HUD.** One top-centre bar (portraits, timer, score) plus one bottom HP bar keeps the screen clear. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
2. **Low, clean viewmodel.** The knife sits low near centre under a dot crosshair. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]]
3. **Fast pre-match loop.** Queue toast, three-card vote, one-card reveal, then a big centre countdown; the reveal and countdown frames sit 5 seconds apart in one clip. [[KT-Lobby-Matchmaking-Queue]], [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]], [[KT-Round-Start-Countdown]]
4. **Layered kill payoff.** Hit flash, damage number, "Eliminated" banner, itemised XP, and a kill feed showing the killer's skin. [[KT-Kill-Confirm-Hit-Feedback]], [[KT-Kill-Confirm-XP-Popup]], [[KT-4v4-Team-Bar-HUD]]
5. **Lobby as progression hub.** Two currencies, level bar, daily quests, Pass, Shop, an ELO board and mode pads, with a ranked centre lane on the pad runway. [[KT-Lobby-Quests-Currency]], [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Ranked-Runway-Quests]]
6. **Compact arenas.** Waist-high cover, ramps, high ground, a landmark and indoor pockets, so players meet within seconds. [[KT-Blockout-Arena-Cover-Layout]], [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]]
7. **Short clocks.** Every in-match timer reads under a minute (start time unknown; round or match timer unclear), and one recap says a kill came "in 27 seconds". [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-Round-Won-Banner-Kill-Feed]]
8. **Knife-only, realistic or greybox look.** Only knives seen: the same serrated ring-handle knife in every viewmodel (other skins show only in the kill feed), on construction-site or grid-block maps. [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-4v4-Team-Bar-HUD]], [[KT-Rooftop-Arena-Central-Tower]]

## Ideas worth taking

1. **Team health on the HUD.** A tile per player that flips to dead, plus a team-total health number, since our time-out rule depends on it. [[KT-4v4-Team-Bar-HUD]], [[KT-Duel-HUD-Timer-Scoreboard]]
2. **Loadout reveal before the fight.** Decided: a guaranteed knife slot with one standard knife for everyone, plus primary, secondary and gadget/utility, each rolled before every round, with a 15-second roll window to reroll those three in team modes (in casual free-for-all they reroll for everyone every minute; reading: ranked too), and revealed just before each fight ([[Decisions]]), for example with the 3-2-1 countdown rather than on the map vote or winning map card. [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]], [[KT-Round-Start-Countdown]]
3. **One shared viewmodel framing** for every random weapon: low, dot crosshair, big enough to show skins and wraps. Track it in [[_Feel]]. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-4v4-Arena]]
4. **Layered kill-confirm** with itemised XP, our own bonuses (such as a weak-roll kill) and a sound per line. [[KT-Kill-Confirm-Hit-Feedback]], [[KT-Kill-Confirm-XP-Popup]]
5. **Rolled weapon in the kill feed and round recap**, plus how fast the kill was. [[KT-Round-Won-Banner-Kill-Feed]]
6. **3-2-1 countdown with our win rule on screen**: wipe them or lead team health (team modes). [[KT-Round-Start-Countdown]]
7. **Map recipe**: one landmark, low cover, ramps, covered rooms with 2+ entrances, 1-2 long sightlines with cover nearby, a simple backdrop for frame rate. [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Rooftop-Arena-Skyline-Edge]]
8. **Queue toast and mode pads** for 1v1, 2v2, 3v3, 4v4 and FFA, with a PLAY/CANCEL toggle. Decided: queue from pads and a menu, with ranked in every mode; casual FFA is joined, not queued, since it is always running in each lobby ([[Decisions]]). [[KT-Lobby-Matchmaking-Queue]], [[KT-Lobby-Mode-Pads-Teleport]]
9. **Progression hub**: coins (Decided: our only in-game currency, earned in play and also sold for Robux; it buys wraps and rerolls, with coin rerolls at a high price; all VIP get more XP, coins and rerolls, and players in restricted countries get a cheaper VIP with no rerolls, [[Decisions]]), a level bar previewing the next reward, daily quests (play, kill, win), a ranked board per mode. [[KT-Lobby-Quests-Currency]]
10. **Settings that help movement**: an Auto Sprint toggle and a mobile sprint button (sprint is Decided movement), a press-or-release throw option for our thrown gadgets, and look sensitivity, each with a one-line hint. Aim assist on mobile and console raises a platform question in [[Core]]. [[KT-Settings-Controls]]

## Best support for the vision

- [[KT-4v4-Team-Bar-HUD]]: the 1v1-4v4 modes and the win rule (wipe the team, or most total team health at time-out).
- [[KT-Pre-Match-Map-Vote]]: "anticipating and fun" build-up before a match. Decided: one map vote per match, ranked included, and the loadout reveal comes just before the fight, not in the vote; the always-running casual free-for-all has no vote, its map changes every 30 minutes ([[Decisions]]).
- [[KT-Kill-Confirm-XP-Popup]]: the grind (Decided: ranks come from ELO/MMR, gained on a win and lost on a loss, or from kills in ranked free-for-all; ranks run Bronze, Silver, Gold, Platinum, Diamond, Master, Apex, and the top tier is the top 100 per mode for now, the top 1,000 once the game is popular; XP levels up an account level, and the season pass advances with XP and matches played, [[Decisions]]); weak-roll bonuses could make loadouts feel fair.
- [[KT-Rooftop-Covered-Interior-Room]]: fair random loadouts, since rooms plus lanes mean no weapon type owns the map.
- [[KT-Lobby-Mode-Pads-Teleport]]: three of the vision's modes (2v2 and 3v3 pads, a 4v4 queue banner), fitting the Decided pads-plus-menu queue ([[Decisions]]); the visual style follows the Knife Tools map references (03-Maps), built with our own models and assets, never their art or names ([[Decisions]]).
- [[KT-Kill-Confirm-Hit-Feedback]]: flashy and fast.

## Where they clash with the vision

- **Knife-only.** Only knives seen, plus a "Knives" lobby tab; the vision wants a lot of weapons in a randomized but fair loadout. Decided: the pool has knives, guns and gadgets/utility; a loadout has a guaranteed knife slot with one standard knife for everyone, plus primary, secondary and gadget/utility, each rolled before every round, and no mode lets players pick a fixed owned weapon ([[Decisions]]). Their Knives tab becomes our skins/wraps tab; each skin belongs to one weapon and shows when you roll it, or every round for the standard knife. [[KT-Lobby-Quests-Currency]], [[KT-Lobby-Matchmaking-Queue]]
- **Possible one-hit kills.** The "999" damage number hints at instant kills (unclear if real; that kill was a headshot). Decided: every weapon kills with one headshot, and only headshots kill in one shot ([[Decisions]]), so body hits keep health meaningful and "most total health at time-out" doesn't turn into "most players alive". [[KT-Kill-Confirm-Hit-Feedback]]
- **Win rule and length.** "FIRST TO 6 POINTS" vs our wipe or most total health per round. Decided: team modes are first to 5 round wins, with a hard 2-minute timer per round; ranked free-for-all is one 5-minute round, with ELO from kills; casual free-for-all is always running in each lobby, with no rounds, placement from kills and damage, and a new map every 30 minutes ([[Decisions]]). Decided: no cap on team matches; we read the vision's "2 to 3 minutes" as the round length. [[KT-Round-Start-Countdown]]
- **Own HP only.** The duel HUD shows only your own HP; no clear team-health readout (the 4v4 tile strips may or may not be health). [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
- **Techie is movement, not a look.** Decided: "techie" means movement tech: slide, sprint and vault ([[Decisions]]). Their look (construction rooftops, beige concrete) isn't a clash: Decided, our visual style follows the Knife Tools map references (03-Maps), built with our own models and assets, never their art or names ([[Decisions]]). Plain arms and flat white text still need more flash. [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Blockout-Arena-Cover-Layout]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Kill-Confirm-XP-Popup]]
- **Extras.** Clans and Trade aren't in the vision. Decided: clans are in (a clan tag and a clan leaderboard), trading is out ([[Decisions]]). [[KT-Lobby-Matchmaking-Queue]]
- **Ranged fairness.** Guns and gadgets/utility are in the pool (Decided, [[Decisions]]), so long sightlines and open lanes may need more cover. [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Blockout-Arena-Cover-Layout]]

Settle the rest in [[Decisions]].

## Gaps

- **No guns.** No gun viewmodel, recoil, ammo HUD or weapon variety.
- **No loadout roll.** No loadout pick or roll appears anywhere, so randomized-but-fair has no reference.
- **No movement.** Stills can't show speed or smoothness; the designer's movement videos haven't arrived.
- **No monetisation screens.** No Shop, crate opening, skin/wrap inventory or Pass; only nav buttons.
- **Thin ranked.** Only the in-world ELO board and a "Ranked" lane on the lobby runway (its prompt looks like "Unlock at LV 30", unclear); no rank screen or rank-up. [[KT-Lobby-Ranked-Runway-Quests]]
- **Missing modes.** Only 1v1 and 4v4 in play; 2v2 and 3v3 appear only as lobby pads, FFA not at all.
- **No match end.** No time-out (most total health wins) ending or results screen; only a round-won banner.
- **Other.** No death or spectate view, and no audio. The settings screen arrived on 2026-11-30: [[KT-Settings-Controls]].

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
- [[KT-Lobby-Ranked-Runway-Quests]]: ranked lane, quests, level bar, winstreak list (added 2026-11-30)
- [[KT-Map-Vote-Result-Reveal]]: winning map card
- [[KT-Pre-Match-Map-Vote]]: three-map vote, countdown
- [[KT-Round-Won-Banner-Kill-Feed]]: round-won banner, recap, kill feed
- [[KT-Settings-Controls]]: settings: aim assist, auto sprint, instant throw (added 2026-11-30)

### 05-References
- [[KT-Kill-Confirm-Hit-Feedback]]: hit flash, 999, Eliminated banner
- [[KT-Kill-Confirm-XP-Popup]]: itemised XP popup
- [[KT-Round-Start-Countdown]]: big "3" countdown, "first to 6 points"
