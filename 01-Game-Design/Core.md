DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. "(Vision)" marks what the vision says; "(Decided)" marks the designer's later answers. Knife Tools references only fill in details, marked "Suggestion" with a link. Overview: [[Knife-Tools-Breakdown]]. We take ideas, never their art, names or look.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) The loadout re-rolls every round, and "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu. (Decided)
2. Load in. (Vision) Map vote, in all modes. (Decided; once per match or every round: Q10)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) It is revealed just before each round's fight. (Decided)
4. Fight rounds until one side reaches the target score. (Decided) Round rules: see Round and match flow.
5. Rewards: XP and coins, plus ELO in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. The player picks: back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL, for both pads and menu. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4 use the team win rule. (Vision)
- Free-for-all: last player alive wins; at time-out, most damage dealt wins. (Decided; reading to confirm, Q8)
- Ranked: a ranked version of every mode, free-for-all included. (Decided)
- Parties can queue in all team modes. (Decided; ranked and free-for-all: Q5) Suggestion: a "+" invite slot by the PLAY button. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch. (Decided)
- The pool has knives, guns and other types (Q3). (Decided)
- A loadout has several slots (Q2). (Decided)
- Only headshots can kill in one shot (which weapons: Q4). (Decided)
- Stats live in config modules. The server validates every hit. [[Decisions]]
- Weapon feel notes: [[_Feel]].
- Suggestion: hold every weapon in the same low, near-centre framing with a dot crosshair, big enough to show its skin or wrap. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]
- Suggestion: give headshot kills their own, bigger hit feedback. [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: mix covered rooms and long sightlines, so no single range owns the map. [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]]

## Round and match flow
From the vision:
- A match is "max 2 to 3 minutes".
- Rounds "work how all the other games do": eliminate the whole other team, or have the most total team health when time runs out.

Decided:
- Each round has a hard 2-minute max. The health time-out uses this round timer.
- A match is first to a set score of round wins (Q6).
- The loadout re-rolls every round and is revealed just before the fight.
- A total-health tie at time-out goes to kills or damage dealt (order: Q9).
- Map vote in all modes, ranked included (how often: Q10).

Not resolved: the vision caps a match at 2 to 3 minutes, but 2-minute rounds and first-to-N can make a match longer (Q7).

Suggested flow, from the references:
1. Map vote: three cards, about 5 seconds. [[KT-Pre-Match-Map-Vote]]
2. Show the winning map for about 1 second. [[KT-Map-Vote-Result-Reveal]]
3. Each round: loadout reveal, then a big 3-2-1 countdown with our win rule shown. [[KT-Round-Start-Countdown]]
4. Fight with one top bar (portraits, timer, score), one HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
5. Round banner with a one-line recap (who, how fast, which weapons each side rolled), plus a time-out version. Kill feed with the weapon icon. [[KT-Round-Won-Banner-Kill-Feed]]

Their format, first to 6 points, is one option for Q6. [[KT-Round-Start-Countdown]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps. "All the good stuff."

Decided:
- Ranks come from ELO/MMR: you gain it per win, and set thresholds give set ranks (Q11-Q14).
- One in-game currency: coins (what they buy: Q15). Robux purchases are separate.
- Skins that change a weapon's look (as opposed to wraps) are bought with Robux.
- Each skin belongs to one weapon and shows when you roll it.
- Casual pays XP and coins. Ranked pays XP, coins and ELO.
- A season pass is in (Q22).
- Clans are in (Q23).

Still open: what coins buy (Q15), crates (Q16-Q17), wraps (Q19-Q20), what XP levels up (Q21).

Not resolved: the vision says players "unlock skins", but the designer decided look-changing skins are bought with Robux. Q18 decides whether skins can also be earned (crates or the pass).

Suggestions:
- Daily quests (play, kills, wins) that pay coins. [[KT-Lobby-Quests-Currency]]
- XP per kill with itemised bonuses (kill, headshot, plus our own, such as a weak-roll kill, so a bad roll still pays). [[KT-Kill-Confirm-XP-Popup]]
- An XP bar that shows the next reward. [[KT-Lobby-Quests-Currency]]
- An ELO leaderboard wall in the lobby, showing each player's rank. [[KT-Lobby-Matchmaking-Queue]]
- Show the killer's skin in the kill feed, so skins get seen. [[KT-4v4-Team-Bar-HUD]]

## Game feel
From the vision: flashy, smooth and fast, and it "needs to feel techie".
- "Techie" means movement tech, not a visual look. (Decided)
- Movement: slide, sprint and vault. (Decided) The designer's videos may add more.
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- The visual style is open (Q24). Suggestion, if it goes sci-fi: the glass-and-chevron lobby runway [[KT-Lobby-Mode-Pads-Teleport]], and rooftop layouts restyled with neon trim [[KT-Rooftop-Arena-Skyline-Edge]].

## What makes us different
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]). It re-rolls every round. (Decided)
- No mode lets you pick a fixed owned weapon. (Decided)
- A "techie" feel. (Vision) It means movement tech: slide, sprint, vault. (Decided)
- Suggestion: the roll as a reveal moment before each fight. [[KT-Map-Vote-Result-Reveal]]
- Suggestion: show team total health on the HUD, since the time-out rule uses it. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
- A skins and wraps collection. (Vision) Suggestion: it replaces their Knives tab. [[KT-Lobby-Quests-Currency]]

## What we're NOT doing
The vision says "I'm not sure what I don't want". These cuts are the designer's answers. (Decided)
- No trading, though their nav bar has it. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond the six for now (their lobby has a Zombies leaderboard).
- No fixed owned-weapon picker in any mode.

## Open questions
Answered 2026-11-29: see [[Decisions]]. The numbers below are new; Decisions tags the old ones as "(answer n)".

### Loadout and weapons
1. How is the loadout random but fair? The designer is "not sure yet". a) Same roll for everyone b) Balanced point budget per player c) Mirrored team rolls
2. How many loadout slots (several, not just one knife and one gun), and which types? Example: melee + gun + utility.
3. What are the "other types" of weapons? Pick any: a) Throwables b) Gadgets c) Abilities
4. Does every weapon kill with one headshot, or only some?

### Modes and queue
5. Can parties queue in ranked team modes? In free-for-all? a) Both b) Ranked team modes only c) Neither

### Rounds and match
6. First to how many round wins? a) 3 b) 4 c) 6
7. The vision says "a match should be max 2 to 3 minutes", but 2-minute rounds and first-to-N can run longer. a) It meant per round b) A match also gets a cap c) Shorten rounds or the score
8. Free-for-all, confirm: last player alive wins; at time-out, most damage dealt wins? If two players dealt the same damage at time-out, who wins?
9. Team tiebreak at time-out: a) Kills, then damage b) Damage, then kills
10. Map vote: a) Once per match b) Every round

### Ranks
11. Do players lose ELO/MMR on a loss? a) Yes b) No c) Only above a set rank
12. How many rank tiers, and what are they called?
13. One ELO/MMR for all ranked modes, or one per mode?
14. Ranked free-for-all has one winner. Who gains ELO/MMR? a) Winner only b) By placement

### Crates, skins and wraps
15. What do coins buy?
16. How are skin crates obtained? a) Robux b) Coins c) Both
17. What is in a crate? a) Wraps b) Wraps and skins c) Wraps, skins and coins
18. The vision says players "unlock skins". Can look-changing skins be earned without Robux? a) No, Robux only b) Also from crates c) Also from the pass
19. How are wraps obtained? Pick any: a) Coins b) Crates c) The pass
20. Does a wrap belong to one weapon, like skins, or work on any weapon?

### Progression
21. What does XP level up? a) An account level b) The season pass c) Both
22. Season pass tracks: a) Free b) Paid Robux c) Both
23. What do clans do? Pick any: a) Tag and social group b) Clan leaderboard c) Clan matches

### Look
24. "Techie" now means movement, so what should the game look like? a) Clean sci-fi/neon b) Realistic c) Stylized
