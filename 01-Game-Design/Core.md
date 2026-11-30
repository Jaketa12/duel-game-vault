DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. "(Vision)" marks what the vision says; "(Decided)" marks the designer's later answers. Knife Tools references only fill in details, marked "Suggestion" with a link. Overview: [[Knife-Tools-Breakdown]]. We take ideas, never their art, names or exact look.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) Every loadout slot is rolled before each round, and "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu. (Decided)
2. Load in. (Vision) Map vote once per match, in all modes. (Decided)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) Each slot is rolled before every round and revealed just before the fight. (Decided)
4. Fight rounds until a side reaches 5 round wins. (Decided)
5. Rewards: XP and coins, plus ELO/MMR in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. The player picks: back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL, for both pads and menu. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4 use the team win rule (see Round and match flow). (Vision)
- Free-for-all: last player alive wins. At time-out, most damage dealt wins, and a tie is a draw. (Decided) Whether a drawn round scores anyone: open, Q10.
- Ranked: a ranked version of every mode, free-for-all included. (Decided)
- Parties can queue in every team mode, ranked included, and in free-for-all. (Decided) Whether that includes ranked free-for-all: confirm, Q12. Suggestion: a "+" invite slot by the PLAY button. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch. (Decided)
- Three slots: primary, secondary and gadget/utility. The pool has knives, guns and gadgets/utility. (Decided) Knife slot and launch gadgets: open, Q2 and Q3.
- Each slot is rolled before every round. (Decided) Shared roll or own roll: open, Q1.
- Players can buy a cheap reroll as an impulse buy. (Decided) How it is sold and what it rerolls: open, Q6 and Q7. The platform rule under Progression applies.
- Fairness: a paid reroll in ranked may conflict with the vision's "it has to be fair" (said about the randomized loadout). Not decided: Q5.
- Only headshots can kill in one shot, and probably every weapon does. (Decided; confirm: Q4)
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
- Each round has a hard 2-minute max. The health time-out uses this timer.
- A match is first to 5 round wins.
- Team time-out: the highest team total health wins. If tied, damage dealt decides. Kills are not used. Equal health and equal damage: open, Q11.
- Map vote once per match, in all modes, ranked included.

Match length: the designer answered "2 mins per round first to 5 rounds". Reading: the vision's "2 to 3 minutes" is the round length, with no match cap. In team modes a 5-4 match is 9 rounds: up to 18 minutes of round time, plus votes, reveals and countdowns. Free-for-all with N players can run up to 4N+1 rounds before anyone reaches 5 wins. Drawn rounds that score nobody add more (Q10, Q11). No cap at all, and does free-for-all need its own target or a cap? To confirm: Q9.

Suggested flow, from the references:
1. Map vote, once per match: three cards, about 5 seconds. [[KT-Pre-Match-Map-Vote]]
2. Show the winning map for about 1 second. [[KT-Map-Vote-Result-Reveal]]
3. Each round: reveal the three rolled slots, then a big 3-2-1 countdown with our win rule shown. [[KT-Round-Start-Countdown]]
4. Fight with one top bar (portraits, timer, score), one HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
5. Round banner with a one-line recap (who, how fast, which weapons each side rolled), plus a time-out version. Kill feed with the weapon icon. [[KT-Round-Won-Banner-Kill-Feed]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps. "All the good stuff."

Decided:
- Ranks come from ELO/MMR: gained on a win, lost on a loss. Set thresholds give set ranks. Probably 6-7 tiers; names not decided.
- Each ranked mode has its own ELO/MMR. Ranked free-for-all pays by placement.
- Casual pays XP and coins. Ranked pays XP, coins and ELO/MMR. XP levels up an account level.
- Coins are the one in-game currency, and they buy wraps. Robux purchases are separate.
- Skin crates are bought with Robux and contain wraps.
- Wraps come from coins and crates. Some fit one weapon; universal wraps fit any weapon.
- Skins change a weapon's look. Each belongs to one weapon and shows when you roll it. Skins are bought with Robux and also come from the season pass, not from crates.
- The season pass has a free track and a paid Robux track.
- Clans give a tag, a social group and a clan leaderboard.

The vision says players "unlock skins". Whether a pass skin needs Robux depends on its track: Q17.

- Platform rule (Roblox): anything random paid for with Robux, directly or via Robux-bought currency, must show every outcome with numerical odds summing to 100% before purchase. Rerolls count. Odds boosters ("probability modifier items") must explain their effect in numbers before purchase, and the shown odds must update while one is active. If PolicyService:GetPolicyInfoForPlayerAsync returns ArePaidRandomItemsRestricted = true, use one of the policy's options, such as hiding the feature, blocking the purchase, or offering a free earnable path or direct purchase. This covers the Robux crates and the paid reroll (Q8). https://create.roblox.com/docs/production/monetization/paid-random-items

Recommendation (pending designer OK), for what coins buy beyond wraps (Q15): every weapon can be rolled by every player, and coins buy cosmetics only (wraps and other cosmetics). Don't sell weapons into your roll pool, or better odds, for coins or Robux. Either breaks "it has to be fair" and makes ranked pay-to-win. Robux-bought odds would also be a "probability modifier item" under Roblox's paid random items rules (see the platform rule above).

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
- Visual style: like the Knife Tools screenshots for now; references from other games will be added. (Decided; reading to confirm: Q20) Still our own models and assets, never theirs. This sits close to the rule at the top ("never their art, names or exact look"); if the reading is confirmed, that rule would become something like "a similar style, built with our own models and assets, never their art or names".
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- Suggestion: the glass-and-chevron lobby runway [[KT-Lobby-Mode-Pads-Teleport]] and rooftop skyline arenas [[KT-Rooftop-Arena-Skyline-Edge]] as layout and mood references, rebuilt in our own assets.

## What makes us different
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]). All three slots are rolled every round. (Decided)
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
- No clan matches, and no look-changing skins in crates.

## Open questions
Answered 2026-11-29 and 2026-11-30: see [[Decisions]]. The numbers below are new; Decisions tags earlier ones as "(answer n)" (round 1) and "(round 2, answer n)" (round 2).

### Loadout and weapons
1. Loadout roll: does each player roll their own slots? a) Yes b) One roll for the whole match c) One roll per team
2. Which slot do knives go in? a) Secondary only b) Primary or secondary, set per weapon
3. Which gadgets/utility items are at launch (e.g. grenade, smoke, flash)?
4. Headshot one-shot: you wrote "proball", which we read as "probably all". Does every weapon kill with one headshot?

### Paid reroll
5. Allowed in ranked? a) Casual only (ranked rolls stay unpaid) b) All modes c) All modes, limited per match
6. You wrote "dev pass". Which do you mean? a) Pay per reroll (repeatable developer product) b) One-time game pass (e.g. one reroll per round)
7. Does it reroll all three slots or one slot?
8. For players Roblox restricts from paid random items: a) Hide the reroll and crates b) Free earnable rerolls, and wraps sold directly

### Modes and rounds
9. Match length: confirm there's no match cap. In team modes a 5-4 match is 9 rounds: up to 18 minutes of round time. Free-for-all with N players can run up to 4N+1 rounds before anyone reaches 5 wins, and drawn rounds that score nobody add more (Q10, Q11). Does free-for-all need its own target or a cap?
10. A drawn free-for-all round: a) Nobody scores b) Every tied player scores
11. Team time-out with equal total health and equal damage dealt: a) Drawn round, nobody scores b) Both teams score
12. You said parties can queue in free-for-all. Does that include ranked free-for-all, where a party can team up on solo players? a) Yes b) Casual free-for-all only

### Ranks
13. Rank tiers: 6 or 7, and their names (can wait).
14. Ranked free-for-all placement order: a) Round wins, then damage dealt b) Round wins only

### Coins, skins and the pass
15. Coins buy wraps. Should they buy anything else? Claude's recommendation (Progression) is pending your OK.
16. Are coins earn-only, or sold for Robux? If sold, anything random bought with coins falls under Roblox's paid random items rules.
17. Are look-changing skins on the pass's free track, paid track, or both?
18. What advances the season pass? a) XP b) Challenges c) Matches played
19. What do account levels give?

### Look
20. Visual style: does "like the examples" mean the Knife Tools screenshots for now, not the listed styles (sci-fi/neon, realistic, stylized)? If so, our rule "never their art, names or exact look" would change to something like "a similar style, built with our own models and assets, never their art or names".
