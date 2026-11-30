DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. Knife Tools references only fill in details, marked "Suggestion" with a link. Overview: [[Knife-Tools-Breakdown]]. We take ideas, never their art, names or look.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth, techie matches of 2 to 3 minutes at most.

## Core loop
1. Queue for a mode, or load straight in. How: Not decided (Q1).
2. Load in. (Vision)
3. Loadout is randomized: fair, "anticipating and fun". (Vision)
4. Fight. (Vision: max 2-3 minutes)
5. A round is won by eliminating the whole other team, or by having the most total team health when time runs out. (Vision)
6. Rewards. The vision names ranks (Q19) and crates. What one match pays: Not decided (Q23).
7. Unlocks: skins, skin crates, wraps. (Vision)
8. Requeue. Not in the vision. Not decided (Q2).

Suggestion: queue from lobby pads, with a top banner (mode, timer, cancel) and PLAY turning into CANCEL (Q1). See [[KT-Lobby-Mode-Pads-Teleport]] and [[KT-Lobby-Matchmaking-Queue]].

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4 use the team win rule.
- Free-for-all: Not decided (Q3). There are no teams, so the team-health rule needs a new meaning.
- Ranked: Not decided whether it is its own mode or a ranked version of others (Q4).
- Parties: Not decided (Q5). Suggestion: a "+" invite slot by the PLAY button. [[KT-Lobby-Matchmaking-Queue]]
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". The list is Not decided (Q8, Q9).
- Repo brief: knife and gun; the vision names none (Q8).
- Stats live in config modules. The server validates every hit. [[Decisions]]
- Weapon feel notes: [[_Feel]].
- Fairness: Q6.
- Suggestion: hold every weapon in the same low, near-centre framing with a dot crosshair, big enough to show its skin or wrap, so swaps feel smooth. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]
- Suggestion: keep health meaningful. A 999 damage number hints at one-hit kills (unclear if real). With one-hit kills, the health time-out becomes "most players alive" (Q11). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: mix covered rooms and long sightlines, so neither close nor long range owns the map. [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]]

## Round and match flow
From the vision:
- A match is "max 2 to 3 minutes". Hard timer or target length: Not decided (Q14).
- Rounds "work how all the other games do": a round is won by eliminating the whole other team, or by having the most total team health when time runs out. Which clock: Not decided (Q16).

Not decided: how rounds add up to a match (Q12), roll per round or per match (Q13), exact length (Q15), ties (Q17).

Suggested flow, from the references:
1. Map vote: three cards, about 5 seconds (Q18). [[KT-Pre-Match-Map-Vote]]
2. Reveal the winning map for about 1 second. A good spot to show the loadout roll (Q7). [[KT-Map-Vote-Result-Reveal]]
3. Big 3-2-1 countdown, with our win rule under the scoreboard. [[KT-Round-Start-Countdown]]
4. Fight with one top bar (portraits, timer, score), one HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
5. Round banner with a one-line recap (who, how fast, which weapons each side rolled) and a kill feed with the weapon icon. We also need a time-out version. [[KT-Round-Won-Banner-Kill-Feed]]

Their match format, first to 6 points, is one option for Q12 c). Six may not fit the 2-3 minute cap. [[KT-Round-Start-Countdown]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps. "All the good stuff."

Suggestions:
- Daily quests (play, kills, wins) that pay currency. [[KT-Lobby-Quests-Currency]]
- XP per kill with itemised bonuses (kill, headshot, plus our own, such as a weak-roll kill, so a bad roll still pays). [[KT-Kill-Confirm-XP-Popup]]
- Account level with an XP bar that shows the next reward. [[KT-Lobby-Quests-Currency]]
- Two currencies: one you earn, one you buy. [[KT-Lobby-Matchmaking-Queue]]
- A skill-rating (ELO) leaderboard wall in the lobby for ranked. [[KT-Lobby-Matchmaking-Queue]]
- Show the killer's skin in the kill feed, so skins get seen. [[KT-4v4-Team-Bar-HUD]]

Not decided: what "ranks" means (Q19), crates (Q20), currencies (Q21), a season pass (Q22), match pay (Q23), skins on random weapons (Q24), trading and clans (Q27, Q28).

## Game feel
From the vision: flashy, smooth and fast, and it "needs to feel techie".
- Movement: Not decided (Q26); the designer will send video references. "Techie" follows the movement line, so it may mean movement tech (Q25).
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- Suggestion (if techie means a look): start from the glass-and-chevron lobby runway, the closest to techie [[KT-Lobby-Mode-Pads-Teleport]]. Keep the rooftop layouts but restyle the realistic look with neon trim and scan lines [[KT-Rooftop-Arena-Skyline-Edge]].

## What makes us different
- The randomized loadout: the references use one fixed knife, our weapon changes. (Vision)
- A techie feel, not a construction site. (Vision; what techie means: Q25)
- Suggestion: the roll as a reveal moment (Q7). [[KT-Map-Vote-Result-Reveal]]
- Suggestion: show team total health on the HUD, since the vision's time-out rule uses it. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
- A skins and wraps collection. (Vision) Suggestion: it replaces their Knives tab. A fixed owned weapon in any mode: Not decided (Q30). [[KT-Lobby-Quests-Currency]]

## What we're NOT doing
The vision says "I'm not sure what I don't want", so nothing is cut. Candidates (Q18, Q27-30): trading and clans (their nav bar has both, [[KT-Lobby-Matchmaking-Queue]]), extra modes (their lobby has a Zombies leaderboard), a fixed owned-weapon picker, a map vote in ranked.

## Open questions

### Loop and modes
1. How do players queue? a) Pads in the lobby b) A menu c) Both d) No lobby: you load straight into a match
2. What happens after a match? a) Back to the lobby b) Auto requeue c) Player picks d) Straight into the next match
3. How does free-for-all pick a winner at time-out? a) Most own health b) Most kills c) Something else
4. Is ranked its own mode or a ranked version of other modes? Which ones? a) 1v1 only b) All team sizes c) All team sizes plus free-for-all d) 1v1 plus one team size
5. Can friends queue as a party? a) All team modes b) Casual only c) No

### Loadout and weapons
6. How is the loadout random but fair? a) Same roll for everyone b) Each player rolls from a balanced point budget c) Mirrored team rolls
7. How does the roll build anticipation? a) A reveal just before the fight b) Shown during the map vote or reveal c) Rolled and shown at the start of each round
8. Are guns in the pool, as the repo brief says? a) Knives and guns b) Knives only c) Knives, guns and other types
9. Roughly how many weapons at launch? a) 6-8 b) 10-15 c) 20+
10. What is in one loadout? a) One weapon b) One knife and one gun c) Several slots
11. Can a hit kill in one shot? a) Never b) Only headshots c) Some weapons

### Rounds and match
12. Is a match one round or several? The vision says "the rounds", plural: how do round wins add up to a match win? a) One round b) Best of 3 inside the time cap c) First to a set score
13. (Only if Q12 is b or c) Does the loadout roll once per match or every round?
14. Is 2-3 minutes a hard timer or a target length?
15. Is the cap 2 minutes or 3?
16. Which clock triggers the health time-out? a) The match cap b) A per-round timer (how long?)
17. What happens if total team health is tied? a) Short overtime, next hit wins b) Draw c) Tiebreak by kills or damage dealt
18. Do we want a map vote? a) All modes b) Casual only c) No, random map

### Progression
19. What are the "ranks" players grind? a) Ranked-mode tiers from wins b) Account levels from playing c) Both
20. How are skin crates obtained? a) Earned by playing b) Bought c) Both
21. One currency or two (coins you earn plus gems you buy)?
22. Do we want a season pass (a reward track you level up)? (Their lobby has a Pass button; we never see inside.)
23. What does a match pay? Pick any: XP, currency, rank points
24. How do cosmetics work with random weapons? a) Each skin belongs to one weapon and shows when you roll it b) Wraps apply to whatever you roll c) Both: weapon skins plus universal wraps

### Feel
25. What does "techie" mean? a) Movement tech (skill moves, advanced movement) b) A tech/sci-fi look c) Both
26. Which movement moves are in? Tick any: slide, dash, wall-run, double jump, slide-jump. Your videos will refine this.

### Not doing
27. Do we want trading?
28. Do we want clans?
29. Any modes beyond the six in the vision?
30. Should any mode let players pick a fixed owned weapon?
