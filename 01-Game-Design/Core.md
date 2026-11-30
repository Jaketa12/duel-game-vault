DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. "(Vision)" marks the vision's words, "(Decided)" the designer's answers, "Recommendation (pending designer OK)" Claude's picks awaiting the designer's OK (none pending now), "reading:" a reading of an answer that still needs confirming, and "Suggestion" a Knife Tools reference detail, with a link (overview: [[Knife-Tools-Breakdown]]). We take their ideas and a similar style to their maps, with our own models and assets, never their art or names.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) Each player rolls their own loadout around one standard knife, before every round in team modes and every minute in free-for-all (ranked: Q1), with paid rerolls; "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu; casual free-for-all is always running, so you just join. (Decided)
2. Load in. (Vision) Map vote once per match; casual free-for-all's map changes every 30 minutes. (Decided)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) Each player rolls their own slots: in team modes before every round, with a 15-second reroll window, seeing the loadout just before the fight; in free-for-all every minute, for everyone (ranked: Q1). (Decided)
4. Fight to 5 round wins (team modes), for one 5-minute round (ranked free-for-all), or drop in and play (casual free-for-all). (Decided)
5. Rewards: XP and coins, plus ELO/MMR in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. After a match, back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4: the team win rule (Vision), first to 5 round wins (Decided). Round rules: see Round and match flow.
- Casual free-for-all (Decided): always running in each lobby and never ends; anyone in the lobby can join, with no player cap of its own. Placement comes from kills and damage (when rewards pay: Q4). The map changes every 30 minutes, on a timer, not a vote. Every minute, everyone's rolled slots reroll for free, wanted or not. The real cap is the lobby server's Max Players: 200 is the highest every creator can set (per place, on the Creator Dashboard); up to 700 is an allow-list beta only (lobby size: Q5). https://devforum.roblox.com/t/experience-join-improvements-server-size-join-queues-and-social-slots-reservations/2294621 ; https://create.roblox.com/docs/reference/engine/classes/Players
- Ranked free-for-all (Decided): one 5-minute round, no rounds. ELO/MMR comes from kills (how: Q6). The whole match votes on the map, once per match. reading: 12 players per match (Q7), everyone's rolled slots reroll every minute as in casual (Q1), and players respawn (Q3). The old ranked free-for-all round rules (last player standing wins a round, most damage at time-out, drawn rounds score nobody, placement by round wins then damage) are gone.
- Every mode has a ranked version. Parties can play every mode, ranked free-for-all included. (Decided) Suggestion: a "+" invite slot by PLAY. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch: about 5 primaries, 4 secondaries and 4 gadgets, plus the standard knife. (Decided)
- Weapon types: knives (the knife slot is the one standard knife), guns and gadgets/utility. Slots: knife, primary, secondary and gadget/utility. The standard knife is the same for everyone: not rolled, not owned, untouched by rerolls. Knife skins show on it. (Decided)
- Launch gadgets, for now (Decided): Frag grenade (area damage that chips team total health, which the time-out uses), Smoke grenade (blocks sightlines, a way out of a bad roll against a long gun), Flashbang (a short, flashy blind) and Impulse grenade (launches you; fits the movement). Med-stim (a small heal over time) is to test later: it swings the health time-out, so playtest first.
- Rolls and rerolls (Decided):
  - Team modes: each player rolls their own primary, secondary and gadget/utility before every round, then has a 15-second window to reroll, in casual and ranked.
  - Free-for-all: every minute, every player's rolled slots reroll for free, wanted or not (ranked too: reading, Q1).
  - Paid rerolls are unlimited in the roll window, paid per reroll (a cheap, repeatable developer product), in all modes, ranked included; when they can be bought in free-for-all is open (Q2). Coins also buy rerolls, at a high price (prices: Q10).
  - VIP (a game pass) gives more rerolls; so far that is one free reroll per round (how many, and in free-for-all: Q9).
  - A reroll rerolls every rolled slot; the knife stays. Platform rule: see Progression.
- The designer wants some pay-to-win ("in a way all games are like that") and chose paid rerolls in ranked. (Decided) The vision says the loadout "has to be fair".
- Only headshots kill in one shot, and every weapon's headshot does ("yes prob all"). (Decided)
- Stats live in config modules; the server validates every hit. [[Decisions]] Feel notes: [[_Feel]].
- Suggestions: one low, near-centre framing with a dot crosshair, big enough to show skins and wraps [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]; bigger feedback for headshot kills [[KT-Kill-Confirm-Hit-Feedback]]; covered rooms and long sightlines, so no range owns the map [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]].

## Round and match flow
From the vision: a match is "max 2 to 3 minutes", and rounds "work how all the other games do": eliminate the whole other team, or have the most total team health when time runs out.

Decided:
- Team modes: first to 5 round wins. Each round is the 15-second roll window, then a hard 2-minute max, which the health time-out uses. With no match cap, the vision's "2 to 3 minutes" is read as the round length.
- Team time-out: the highest team total health wins; if tied, damage dealt decides; kills are not used. Equal health and damage: drawn round, nobody scores.
- Free-for-all: ranked is one 5-minute round with no rounds; casual never ends.
- Map vote once per match in every match-based mode, ranked included (in ranked free-for-all the whole match votes). Casual free-for-all's map changes every 30 minutes.

Match length: a 5-4 team match is 9 rounds, up to about 18 minutes of fighting plus roll windows, votes and countdowns; ranked free-for-all is 5 minutes of fighting plus the vote.

Suggested flow, from the references:
1. Map vote: three cards for about 5 seconds, then the winner for about 1. [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]]
2. Each round: the loadout reveal with a reroll button, then a big 3-2-1 countdown showing our win rule. [[KT-Round-Start-Countdown]]
3. Fight with one top bar (portraits, timer, score), one HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
4. A round banner with a one-line recap (who, how fast, what each side rolled), a time-out version, and a kill feed with weapon icons. [[KT-Round-Won-Banner-Kill-Feed]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps, "all the good stuff".

Decided:
- Ranks come from ELO/MMR (gained on a win, lost on a loss), with set thresholds. Each ranked mode has its own ELO/MMR; in ranked free-for-all it comes from kills (how: Q6).
- 7 tiers, lowest to highest: Bronze, Silver, Gold, Platinum, Diamond, Master, Apex. Apex is a leaderboard spot counted per mode: the top 100 in each mode for now, the top 1,000 per mode once the game is popular (when: Q8).
- Casual pays XP and coins; ranked also pays ELO/MMR. Casual free-for-all pays by placement, from kills and damage (when: Q4).
- XP levels up an account level. Account levels give skins, wraps, and titles or banners.
- Coins are the one in-game currency, earned in play and also sold for Robux. They buy wraps and rerolls (rerolls at a high price).
- No other paid edge (weapons in your pool, better odds) has been decided.
- Skin crates are bought with Robux and contain wraps. Wraps also come from coins; some fit one weapon, universal wraps fit any.
- Skins change one weapon's look and show when you roll it (the standard knife's, always). They are bought with Robux, or come from the season pass or account levels, not crates.
- The season pass has a free track and a paid Robux track, advanced by XP and matches played. Both have skins; the free track gets one per season, for whichever weapon we pick that season.
- Clans give a tag, a social group and a clan leaderboard.
- VIP (a game pass): all VIP get more XP, more coins and more rerolls (how many rerolls: Q9; bonus sizes and prices: Q10). Players in restricted countries get no rerolls, so their VIP is cheaper and still gives the extra XP and coins.

Platform rule (Roblox): anything random bought with Robux, directly, indirectly or via Robux-bought currency, must show every outcome with odds summing to 100% before purchase; rerolls count. Odds boosters must state their effect in numbers and update the shown odds. If PolicyService:GetPolicyInfoForPlayerAsync returns ArePaidRandomItemsRestricted = true (checked per player; Roblox publishes no country list), hide the feature, block the purchase, or offer a free earnable path or direct purchase. Covered: crates, rerolls (coin rerolls too, since coins are sold for Robux), anything random bought with coins, and likely VIP's rerolls. Restricted players get crates and all rerolls hidden, coin and VIP rerolls included. (Decided) https://create.roblox.com/docs/production/monetization/paid-random-items ; https://create.roblox.com/docs/reference/engine/classes/PolicyService

Implementation note: Roblox sets one default price per pass, never per player or per group (its regional discounts follow economic location, not this flag), so the cheaper VIP would be a second pass without rerolls, shown in our own shop only to restricted players, with perks granted by the pass owned plus the player's current flag (no rule found forbids or explicitly allows this). https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382 ; https://create.roblox.com/docs/production/monetization/regional-pricing

Suggestions: daily coin quests (play, kills, wins) and an XP bar showing the next reward [[KT-Lobby-Quests-Currency]]; XP per kill with itemised bonuses, such as headshot or our own weak-roll kill [[KT-Kill-Confirm-XP-Popup]]; an ELO leaderboard wall in the lobby [[KT-Lobby-Matchmaking-Queue]]; the killer's skin in the kill feed [[KT-4v4-Team-Bar-HUD]].

## Game feel
From the vision: flashy, smooth and fast, and it "needs to feel techie".
- "Techie" means movement tech, not a visual look. (Decided)
- Movement: slide, sprint and vault. (Decided) The designer's videos may add more.
- Visual style: like the Knife Tools map references, with our own models and assets. (Decided) [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Arena-Skyline-Edge]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Blockout-Arena-Cover-Layout]] References from other games may follow.
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- Suggestion: the glass-and-chevron lobby runway [[KT-Lobby-Mode-Pads-Teleport]] and rooftop skyline arenas [[KT-Rooftop-Arena-Skyline-Edge]] as layout and mood references.

## What makes us different
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]); here each player rolls their own slots around one standard knife, every round in team modes and every minute in free-for-all (ranked: Q1), with no fixed owned weapon. (Decided)
- A "techie" feel (Vision), meaning movement tech. (Decided)
- Suggestion: the roll as a reveal moment before each fight. [[KT-Map-Vote-Result-Reveal]]
- Suggestion: team total health on the HUD, since the time-out uses it. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
- A skins and wraps collection. (Vision) Suggestion: it replaces their Knives tab. [[KT-Lobby-Quests-Currency]]

## What we're NOT doing
The vision says "I'm not sure what I don't want". These cuts are the designer's answers. (Decided)
- No trading, though their nav bar has it. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond the six for now (their lobby has a Zombies leaderboard).
- No fixed owned-weapon picker in any mode.
- No clan matches, and no look-changing skins in crates.

## Open questions
Answered 2026-11-29 and 2026-11-30 (rounds 1-5): see [[Decisions]].

### Free-for-all rolls and respawns
1. Confirm the every-minute reroll applies to both free-for-alls (ranked too) and not to team modes, which keep the roll and 15-second window before each round.
2. Paid rerolls in free-for-all: when can players buy one? a) Any time b) In a short window after each minute roll c) Not in free-for-all
3. Respawns: do players respawn in ranked free-for-all (reading: yes), and what loadout does a respawn bring? a) Respawn, keeping your loadout until the next minute roll b) Respawn with a fresh roll c) No respawns in ranked

### Casual free-for-all
4. When do placement rewards pay out? a) At each 30-minute map change b) When you leave c) Every few minutes
5. Lobby size: "infinite" isn't possible, since Roblox caps a server at 200 players for every creator (700 only in an allow-list beta). How many players should a lobby server hold?

### Ranked free-for-all
6. How do kills become ELO? a) Rank players by kills (damage breaks ties) and give ELO by placement b) ELO per kill, minus some per death c) Something else
7. Confirm 12 players per match (the answer "6,12").

### Ranks
8. When does the top tier switch from the top 100 to the top 1,000 per mode? a) By hand at the start of a season b) Automatically once a mode passes a set number of ranked players

### VIP and prices
9. How many free rerolls does VIP's "more rerolls" mean? a) 1 per round in team modes and 1 per minute roll in free-for-all b) More than that (how many?)
10. Prices (can wait): rerolls in Robux and in coins, both VIP prices (full and restricted), and how much extra XP and coins VIP gives.
