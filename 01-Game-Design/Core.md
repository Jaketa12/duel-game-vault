DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. "(Vision)" marks the vision's words, "(Decided)" the designer's answers, "Recommendation (pending designer OK)" Claude's picks, waiting for the designer's OK, and "Suggestion" a Knife Tools reference detail, with a link (overview: [[Knife-Tools-Breakdown]]). We take their ideas and a similar style to their maps, with our own models and assets, never their art or names.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) Each player rolls their own loadout every round around one standard knife, with paid rerolls (casual free-for-all: Q2); "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu; casual free-for-all is always running, so you just join. (Decided)
2. Load in. (Vision) Map vote once per match (casual free-for-all: Q4). (Decided)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) Each player rolls their own slots before every round, can reroll in a 15-second window, and sees the loadout just before the fight (casual free-for-all: Q2). (Decided)
4. Fight to 5 round wins (team modes), for 5 rounds (ranked free-for-all; reading: exactly 5, Q5), or drop in and play (casual free-for-all). (Decided)
5. Rewards: XP and coins, plus ELO/MMR in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. After a match, back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4: the team win rule (Vision), first to 5 round wins (Decided).
- Casual free-for-all: always running in each lobby, anyone can join, rewarded per placement. (Decided) With no rounds, the round rules don't apply (last player standing, most damage at time-out, drawn rounds, first to 5, the 2-minute timer); placement, the roll window, lobby size and the map vote need a drop-in version (Q1-Q4).
- Ranked free-for-all: 5 rounds (reading: exactly 5, Q5). The last player standing wins a round; at time-out, most damage dealt wins; a tie is a drawn round and nobody scores. Placement: round wins, then damage dealt. (Decided)
- Every mode has a ranked version. Parties can play every mode, ranked free-for-all included. (Decided) Suggestion: a "+" invite slot by PLAY. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch. (Decided)
- Weapon types: knives (the knife slot is the one standard knife), guns and gadgets/utility. Slots: knife, primary, secondary and gadget/utility. The standard knife is the same for everyone: not rolled, not owned, untouched by rerolls. Knife skins show on it. (Decided)
- Recommendation (pending designer OK), launch gadgets (Q7): Frag grenade (area damage that chips team total health, which the time-out uses), Smoke grenade (blocks sightlines, a way out of a bad roll against a long gun), Flashbang (a short, flashy blind) and Impulse grenade (launches you; fits the movement). Test later: Med-stim (a small heal over time; it swings the health time-out, so playtest first). Pool: about 5 primaries, 4 secondaries and 4 gadgets, plus the knife (Q8).
- Rolls and rerolls (Decided):
  - Each player rolls their own primary, secondary and gadget/utility before every round, then has a 15-second window to reroll, in casual and ranked (casual free-for-all: Q2).
  - Rerolls are unlimited in the window, paid per reroll (a cheap, repeatable developer product), in all modes, ranked included (casual free-for-all: Q2). Coins also buy rerolls, at a high price (prices: Q12).
  - VIP (a game pass) gives one free reroll per round.
  - A reroll rerolls every rolled slot; the knife stays. Platform rule: see Progression.
- The designer wants some pay-to-win ("in a way all games are like that") and chose paid rerolls in ranked. (Decided) The vision says the loadout "has to be fair".
- Only headshots kill in one shot, and every weapon's headshot does ("yes prob all"). (Decided)
- Stats live in config modules; the server validates every hit. [[Decisions]] Feel notes: [[_Feel]].
- Suggestions: one low, near-centre framing with a dot crosshair, big enough to show skins and wraps [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]; bigger feedback for headshot kills [[KT-Kill-Confirm-Hit-Feedback]]; covered rooms and long sightlines, so no range owns the map [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]].

## Round and match flow
From the vision: a match is "max 2 to 3 minutes", and rounds "work how all the other games do": eliminate the whole other team, or have the most total team health when time runs out.

Decided:
- Each round: the 15-second roll window, then a hard 2-minute max, which the health time-out uses. With no match cap, the vision's "2 to 3 minutes" is read as the round length.
- Team time-out: the highest team total health wins; if tied, damage dealt decides; kills are not used. Equal health and damage: drawn round, nobody scores.
- Map vote once per match in every match-based mode, ranked included; casual free-for-all's map is open (Q4).

Match length: a 5-4 team match is 9 rounds, up to about 18 minutes of fighting plus roll windows, votes and countdowns; ranked free-for-all is 5 rounds, up to about 10 minutes of fighting if it is exactly 5 (Q5).

Suggested flow, from the references:
1. Map vote: three cards for about 5 seconds, then the winner for about 1. [[KT-Pre-Match-Map-Vote]], [[KT-Map-Vote-Result-Reveal]]
2. Each round: the loadout reveal with a reroll button, then a big 3-2-1 countdown showing our win rule. [[KT-Round-Start-Countdown]]
3. Fight with one top bar (portraits, timer, score), one HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
4. A round banner with a one-line recap (who, how fast, what each side rolled), a time-out version, and a kill feed with weapon icons. [[KT-Round-Won-Banner-Kill-Feed]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps, "all the good stuff".

Decided:
- Ranks come from ELO/MMR (gained on a win, lost on a loss), with set thresholds. Each ranked mode has its own ELO/MMR. 7 tiers; the top tier is the top 1,000 players (reading: per mode, Q10).
- Casual pays XP and coins; ranked also pays ELO/MMR. Both free-for-alls pay by placement.
- XP levels up an account level. Account levels give skins, wraps, and titles or banners.
- Coins are the one in-game currency, earned in play and also sold for Robux. They buy wraps and rerolls (rerolls at a high price).
- No other paid edge (weapons in your pool, better odds) has been decided.
- Skin crates are bought with Robux and contain wraps. Wraps also come from coins; some fit one weapon, universal wraps fit any.
- Skins change one weapon's look and show when you roll it (the standard knife's, always). They are bought with Robux, or come from the season pass or account levels, not crates.
- The season pass has a free track and a paid Robux track, advanced by XP and matches played. Both have skins; the free track gets one per season, for whichever weapon we pick that season.
- Clans give a tag, a social group and a clan leaderboard.

Platform rule (Roblox): anything random bought with Robux, directly, indirectly or via Robux-bought currency, must show every outcome with odds summing to 100% before purchase; rerolls count. Odds boosters must state their effect in numbers and update the shown odds. If PolicyService:GetPolicyInfoForPlayerAsync returns ArePaidRandomItemsRestricted = true, hide the feature, block the purchase, or offer a free earnable path or direct purchase. Covered: crates, rerolls (coin rerolls too, since coins are sold for Robux), anything random bought with coins, and likely VIP's free reroll. Restricted players get crates and all rerolls hidden, coin rerolls included; restricted VIP players get something else instead of the free reroll. (Decided) https://create.roblox.com/docs/production/monetization/paid-random-items

Recommendations (pending designer OK):
- Rank names, lowest to highest (Q9): Bronze, Silver, Gold, Platinum, Diamond, Master, and Apex for the top 1,000. Metal names read instantly; Apex is a leaderboard spot, not an ELO threshold.
- Restricted VIP players (Q11): a fixed, non-random perk such as bonus XP per match, so VIP stays worth buying without a paid random item.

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
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]); here each player rolls their own slots every round around one standard knife, with no fixed owned weapon (casual free-for-all: Q2). (Decided)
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
Answered 2026-11-29 and 2026-11-30 (rounds 1-4): see [[Decisions]].

### Drop-in free-for-all (casual)
1. How is placement measured (and so when rewards pay)? a) Kills in a set time window (e.g. every 5 minutes) b) Best streak in one life c) Leaderboard snapshot when you leave
2. When do players roll? a) On every respawn, with the 15-second window b) On every respawn, with a shorter window c) An instant roll, with rerolls from the respawn screen. If players roll on respawn, does VIP's free reroll become one per respawn?
3. How many players per lobby?
4. Which map? a) One map per lobby b) Rotates on a timer c) A vote every so often (this mode never ends, so a once-per-match vote can't work)

### Ranked free-for-all
5. Confirm exactly 5 rounds (not first to 5), placed by round wins, then damage dealt.
6. How many players per match? Above 5, some can't win a round, so damage decides more places.

### Loadout
7. Launch gadgets: OK with Claude's list?
8. Pool split: OK with about 5 primaries, 4 secondaries and 4 gadgets?

### Ranks
9. Rank names: OK with Claude's list?
10. Is the top 1,000 counted per mode or across all modes?

### Rerolls and VIP
11. Restricted VIP players: OK with bonus XP per match instead of the free reroll?
12. Reroll prices in Robux and in coins (can wait).
