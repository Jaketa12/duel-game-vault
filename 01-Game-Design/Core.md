DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. Marks: "(Vision)" its words, "(Decided)" the designer's answers, "Recommendation (pending designer OK)" Claude's picks (none pending now), "reading:" a reading still to confirm, "Suggestion" a Knife Tools reference detail, linked (overview: [[Knife-Tools-Breakdown]]). We take their ideas and a similar map style, with our own models and assets, never their art or names.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) Each player rolls their own loadout around one standard knife, with paid rerolls; "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu, or just join the always-running casual free-for-all. (Decided)
2. Load in. (Vision) Map vote once per match; casual free-for-all's map changes every 30 minutes. (Decided)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) Each player rolls their own slots: before every team round (and sees the loadout just before the fight), or every minute in casual free-for-all. (Decided) reading: ranked free-for-all too, and not team modes (Q1).
4. Fight to 5 round wins (team modes), for one 5-minute round (ranked free-for-all), or drop in and play (casual free-for-all). (Decided)
5. Rewards: XP and coins, plus ELO/MMR in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. After a match, back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4: the team win rule (Vision), first to 5 round wins (Decided). See Round and match flow.
- Casual free-for-all (Decided): always running in each lobby, never ending; anyone there can join, with no player cap of its own. Placement comes from kills and damage (payout: Q4). The map changes every 30 minutes, not by vote. Everyone's rolled slots reroll every minute. reading: the real limit is the lobby server's Max Players: 200 for every creator, 700 only in an allow-list beta (Q5). Max Players is set per place on the Creator Dashboard and is read-only in scripts. https://devforum.roblox.com/t/experience-join-improvements-server-size-join-queues-and-social-slots-reservations/2294621 ; https://create.roblox.com/docs/reference/engine/classes/Players
- Ranked free-for-all (Decided): one 5-minute round, no rounds. ELO/MMR comes from kills (how: Q6). The whole match votes on the map. reading: 12 players per match (Q7), the every-minute reroll (Q1) and respawns (Q3). The old round rules (last player standing, most damage at time-out, drawn rounds, placement by round wins) are gone.
- Every mode has a ranked version; parties can play all of them, ranked free-for-all included. (Decided) Suggestion: a "+" invite slot by PLAY. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch: about 5 primaries, 4 secondaries and 4 gadgets, plus the knife. (Decided)
- Slots: knife, primary, secondary, gadget/utility. Weapon types: knives (the standard knife), guns and gadgets/utility. The knife is one standard knife for everyone: not rolled, not owned, untouched by rerolls; knife skins show on it. (Decided)
- Launch gadgets, for now (Decided): Frag grenade (area damage that chips team total health), Smoke grenade (blocks sightlines; an out against a long gun), Flashbang (a short, flashy blind), Impulse grenade (launches you; fits the movement). Med-stim (a small heal) to test later: it swings the health time-out.
- Rolls and rerolls (Decided):
  - Team modes (casual and ranked): each player rolls their own primary, secondary and gadget/utility before every round, then has 15 seconds to reroll.
  - Free-for-all: everyone's rolled slots reroll for free every minute, wanted or not (ranked: reading, Q1). Paid rerolls here: Q2.
  - Paid rerolls: unlimited in the team-mode roll window, per reroll (a cheap, repeatable developer product), in all modes, ranked included (free-for-all timing: Q2). Coins buy them too, expensively (Q10).
  - VIP (a game pass) gives more rerolls; so far, one free per round (Q9).
  - A reroll changes every rolled slot, never the knife. Platform rule: see Progression.
- The designer wants some pay-to-win ("in a way all games are like that"), paid rerolls in ranked included. (Decided) The vision says the loadout "has to be fair".
- Only headshots kill in one shot, and every weapon's headshot does ("yes prob all"). (Decided)
- Stats live in config modules; the server validates every hit. [[Decisions]] Feel notes: [[_Feel]].
- Suggestions: a low, near-centre framing with a dot crosshair that shows skins and wraps [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]; bigger headshot-kill feedback [[KT-Kill-Confirm-Hit-Feedback]]; covered rooms and long sightlines, so no range owns the map [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]].

## Round and match flow
From the vision: a match is "max 2 to 3 minutes", and rounds "work how all the other games do": eliminate the whole other team, or have the most total team health when time runs out.

Decided (team modes):
- First to 5 round wins. Each round: the 15-second roll window, then a hard 2-minute max, which the health time-out uses. With no match cap, the vision's "2 to 3 minutes" is read as the round length.
- Time-out: the highest team total health wins, then damage dealt; kills are not used. Equal on both: drawn round, nobody scores.

Match length: a 5-4 team match is 9 rounds, up to about 18 minutes of fighting plus roll windows, votes and countdowns; ranked free-for-all is 5 minutes plus the vote; casual never ends.

The vision says "A match should be max 2 to 3 minutes"; ranked free-for-all's one round is 5 minutes, longer than that (the designer's call, round 5).

Suggested flow, from the references:
1. Map vote: three cards for about 5 seconds, then the winner for about 1. [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]]
2. Each round: a loadout reveal with a reroll button, then a big 3-2-1 countdown showing our win rule. [[KT-Round-Start-Countdown]]
3. Fight: one top bar (portraits, timer, score), an HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
4. A round banner with a one-line recap (who, how fast, what each side rolled), a time-out version, and a kill feed with weapon icons. [[KT-Round-Won-Banner-Kill-Feed]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps, "all the good stuff".

Decided:
- Ranks come from ELO/MMR (gained on a win, lost on a loss) with set thresholds, one ELO/MMR per ranked mode; ranked free-for-all's comes from kills (Q6).
- 7 tiers, lowest first: Bronze, Silver, Gold, Platinum, Diamond, Master, Apex. Apex is a per-mode leaderboard spot: the top 100 in each mode for now, the top 1,000 once the game is popular (when: Q8).
- Casual pays XP and coins; ranked adds ELO/MMR. Casual free-for-all pays by placement (Q4). XP raises an account level, which gives skins, wraps, and titles or banners.
- Coins, the one in-game currency, are earned in play and sold for Robux; they buy wraps and expensive rerolls. No other paid edge (weapons in your pool, better odds) is decided.
- Skin crates are bought with Robux and contain wraps. Wraps also come from coins, for one weapon or universal.
- Skins change one weapon's look and show when you roll it (the knife's, always). They come from Robux, the season pass or account levels, not crates.
- The season pass has a free and a paid Robux track, advanced by XP and matches played. Both have skins; the free track one per season, for a weapon we pick.
- Clans give a tag, a social group and a clan leaderboard.
- VIP (a game pass): more XP, more coins and more rerolls (rerolls: Q9; sizes and prices: Q10). Players in restricted countries get no rerolls, so their VIP is cheaper and still gives the extra XP and coins.

Platform rule (Roblox): random items bought with Robux, directly, indirectly or via Robux-bought coins, must show every outcome's odds (summing to 100%) before purchase; odds boosters must state their effect in numbers, and the shown odds must update while they are active. If PolicyService:GetPolicyInfoForPlayerAsync returns ArePaidRandomItemsRestricted = true (per player; Roblox lists no countries), hide the feature, block the purchase, or offer a free earnable path or direct purchase. Restricted players get crates and all rerolls (Robux, coin and VIP) hidden. (Decided) https://create.roblox.com/docs/production/monetization/paid-random-items ; https://create.roblox.com/docs/reference/engine/classes/PolicyService

Implementation note: a pass has one default price, never per player or group (regional discounts follow economic location, not this flag), so a cheaper VIP for restricted players means a second, reroll-free pass that our own shop shows to restricted players (Roblox can't hide a pass by country; a Listed pass also appears outside the game, and what an unlisted pass can do is unconfirmed), with perks set by the pass owned plus the player's current flag, so it doesn't matter who buys which. Describe it accurately; no rule found forbids or explicitly allows this. https://devforum.roblox.com/t/introducing-regional-pricing-for-passes/3621382 ; https://create.roblox.com/docs/production/monetization/passes

Suggestions: daily coin quests and an XP bar showing the next reward [[KT-Lobby-Quests-Currency]]; XP per kill with itemised bonuses, such as headshot or a weak-roll kill [[KT-Kill-Confirm-XP-Popup]]; an ELO leaderboard wall in the lobby [[KT-Lobby-Matchmaking-Queue]]; the killer's skin in the kill feed [[KT-4v4-Team-Bar-HUD]].

## Game feel
From the vision: flashy, smooth and fast, and it "needs to feel techie".
- "Techie" means movement tech, not a visual look. (Decided)
- Movement: slide, sprint and vault. (Decided) The designer's videos may add more.
- Visual style: like the Knife Tools map references, with our own models and assets. (Decided) [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Arena-Skyline-Edge]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Blockout-Arena-Cover-Layout]] References from other games may follow.
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- Suggestion: the glass-and-chevron lobby runway [[KT-Lobby-Mode-Pads-Teleport]] and rooftop skyline arenas [[KT-Rooftop-Arena-Skyline-Edge]] as layout and mood references.

## What makes us different
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]); here each player rolls their own slots around one standard knife, with no fixed owned weapon. (Decided)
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
1. Confirm the every-minute reroll covers both free-for-alls, not team modes (which keep the pre-round roll and 15-second window).
2. Paid rerolls in free-for-all: when can players buy one? a) Any time b) In a short window after each minute roll c) Not in free-for-all (this would reverse the decided "paid rerolls in all modes")
3. Do players respawn in ranked free-for-all (reading: yes), and with what loadout? a) Respawn, keeping it until the next minute roll b) Respawn with a fresh roll c) No respawns in ranked

### Casual free-for-all
4. When do placement rewards pay out? a) At each 30-minute map change b) When you leave c) Every few minutes
5. Lobby size: "infinite" isn't possible. Confirm the cap is the lobby server's Max Players (200 for every creator, 700 only in an allow-list beta). How many should a lobby server hold?

### Ranked free-for-all
6. How do kills become ELO? a) Rank players by kills (damage breaks ties), then ELO by placement b) ELO per kill, minus some per death c) Something else
7. Confirm 12 players per match (the answer "6,12").

### Ranks
8. When does the top tier switch from the top 100 to the top 1,000 per mode? a) By hand at a season start b) Automatically once a mode passes a set number of ranked players

### VIP and prices
9. How many free rerolls is VIP's "more rerolls", and how do they work in free-for-all, where everyone rerolls every minute? a) 1 per team round and 1 per free-for-all minute roll b) More (how many, and per what in free-for-all?)
10. Prices (can wait): rerolls in Robux and in coins, both VIP prices (full and restricted), and VIP's extra XP and coins.
