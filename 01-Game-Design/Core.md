DRAFT: waiting on teammate's references and ideas
# Core

Source of truth: [[vision|Vision]]. "(Vision)" marks what the vision says; "(Decided)" marks the designer's later answers. Knife Tools references only fill in details, marked "Suggestion" with a link. Overview: [[Knife-Tools-Breakdown]]. We take their ideas and a similar style to their maps, built with our own models and assets, never their art or names.

## One-sentence pitch
Randomized duels: you load in with a random loadout that "has to be fair" but also "anticipating and fun", in fast, flashy, smooth fights that need to "feel techie". (Vision) Each player rolls their own loadout every round, with a guaranteed knife and paid rerolls; "techie" means movement tech. (Decided)

## Core loop
1. Queue from lobby pads or a menu. (Decided)
2. Load in. (Vision) Map vote once per match, in all modes. (Decided)
3. The loadout is randomized: fair, "anticipating and fun". (Vision) Before every round each player rolls their own slots, can reroll in a roll window, and sees the loadout just before the fight. (Decided)
4. Fight rounds until a side reaches 5 round wins. No match cap. (Decided)
5. Rewards: XP and coins, plus ELO/MMR in ranked. (Decided)
6. Unlocks: skins, skin crates, wraps. (Vision)
7. The player picks: back to the lobby or requeue. (Decided)

Suggestion: a top banner (mode, timer, cancel) and PLAY turning into CANCEL, for pads and menu. [[KT-Lobby-Mode-Pads-Teleport]], [[KT-Lobby-Matchmaking-Queue]]

## Modes
From the vision: 1v1, 2v2, 3v3, 4v4, free-for-all and ranked.
- 1v1 to 4v4 use the team win rule (see Round and match flow). (Vision)
- Free-for-all: the last player standing wins the round. At time-out, most damage dealt wins; a tie is a draw and nobody scores. (Decided) First to 5 round wins like the other modes: to confirm, Q8.
- Ranked: a ranked version of every mode, free-for-all included. Ranked free-for-all placement: round wins, then damage dealt. (Decided)
- Parties can queue in every mode, ranked free-for-all included. (Decided) Suggestion: a "+" invite slot by PLAY. [[KT-Lobby-Matchmaking-Queue]]
- No modes beyond these six for now. (Decided)
- Suggestion: bigger map variants for 4v4 and free-for-all. [[KT-Blockout-Arena-Cover-Layout]]

## Weapons at launch
- Vision: "a lot". About 10-15 at launch. (Decided)
- Four slots: a guaranteed knife slot, plus primary, secondary and gadget/utility. The pool has knives, guns and gadgets/utility. (Decided) Rolled knife or one standard knife: Q1. Launch gadgets: Q2.
- Rolls and rerolls (Decided):
  - Each player rolls their own slots before every round.
  - A roll window before each round, in standard (casual) and ranked, lets players reroll. Length: Q3.
  - Rerolls are a cheap impulse buy, paid per reroll (a repeatable developer product), in all modes, ranked included. Limit: Q4. Platform rule: see Progression.
  - VIP (a game pass) gives a free reroll. How often: Q5.
  - A reroll rerolls all slots (the knife too: Q1).
- The designer wants some pay-to-win ("in a way all games are like that") and chose paid rerolls in ranked. (Decided) The vision says the loadout "has to be fair".
- Only headshots kill in one shot, and every weapon's headshot does (the answer was "yes prob all"). (Decided)
- Stats live in config modules. The server validates every hit. [[Decisions]]
- Weapon feel notes: [[_Feel]].
- Suggestion: one low, near-centre framing for every weapon, with a dot crosshair, big enough to show skins and wraps. [[KT-Knife-Viewmodel-Rooftop-Lane]], [[KT-Knife-Viewmodel-Rooftop-Duel]], [[KT-Knife-Viewmodel-4v4-Arena]]
- Suggestion: bigger hit feedback for headshot kills. [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: mix covered rooms and long sightlines, so no single range owns the map. [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]]

## Round and match flow
From the vision:
- A match is "max 2 to 3 minutes".
- Rounds "work how all the other games do": eliminate the whole other team, or have the most total team health when time runs out.

Decided:
- Each round starts with a roll window (length: Q3), then has a hard 2-minute max. The health time-out uses this timer.
- A match is first to 5 round wins, with no match cap, so the vision's "2 to 3 minutes" is read as the round length.
- Team time-out: the highest team total health wins. If tied, damage dealt decides. Kills are not used. Equal health and equal damage: drawn round, nobody scores.
- Map vote once per match, in all modes, ranked included.

Match length: a 5-4 team match is 9 rounds, up to about 18 minutes of round time plus votes, roll windows and countdowns.

Suggested flow, from the references:
1. Map vote, once per match: three cards, about 5 seconds. [[KT-Pre-Match-Map-Vote]]
2. Show the winning map for about 1 second. [[KT-Map-Vote-Result-Reveal]]
3. Each round: reveal the loadout (knife, primary, secondary, gadget/utility) with a reroll button during the roll window, then a big 3-2-1 countdown with our win rule shown. [[KT-Round-Start-Countdown]]
4. Fight with one top bar (portraits, timer, score), one HP bar and team total health. [[KT-Duel-HUD-Timer-Scoreboard]], [[KT-4v4-Team-Bar-HUD]]
5. Round banner with a one-line recap (who, how fast, what each side rolled), plus a time-out version. Kill feed with weapon icons. [[KT-Round-Won-Banner-Kill-Feed]]

## Progression and unlocks
From the vision: players unlock skins, grind for ranks, get skin crates and wraps. "All the good stuff."

Decided:
- Ranks come from ELO/MMR: gained on a win, lost on a loss. Set thresholds give set ranks. 7 tiers; names later.
- Each ranked mode has its own ELO/MMR. Ranked free-for-all pays by placement.
- Casual pays XP and coins. Ranked pays XP, coins and ELO/MMR.
- XP levels up an account level. Account levels give cosmetic looks (which kinds: Q11).
- Coins are the one in-game currency: earned in play and also sold for Robux. They buy wraps.
- Skin crates are bought with Robux and contain wraps.
- Wraps come from coins and crates. Some fit one weapon; universal wraps fit any weapon.
- Skins change a weapon's look. Each belongs to one weapon and shows when you roll it. Skins are bought with Robux and come from the season pass, not crates.
- The season pass has a free track and a paid Robux track, advanced by XP and matches played. Both tracks have skins; the free track has only 1.
- Clans give a tag, a social group and a clan leaderboard.

- Platform rule (Roblox): anything random paid for with Robux, directly, indirectly or via Robux-bought currency, must show every outcome with numerical odds summing to 100% before purchase; rerolls count. Odds boosters must state their effect in numbers before purchase, and the shown odds must update while one is active. If PolicyService:GetPolicyInfoForPlayerAsync returns ArePaidRandomItemsRestricted = true, use one of the policy's options (hide the feature, block the purchase, or offer a free earnable path or direct purchase). Covered here: the Robux crates, the paid reroll, anything random bought with coins (sold for Robux), and likely VIP's free reroll (VIP is bought with Robux). Restricted players get the reroll and crates hidden (Decided), so restricted VIP players lose the free reroll (Q6). https://create.roblox.com/docs/production/monetization/paid-random-items

Recommendation (pending designer OK), for what else coins buy (Q10): cosmetics, and rerolls only if Q7 says yes; not weapons in your roll pool or better odds. Rerolls stay the paid edge.

Suggestions:
- Daily quests (play, kills, wins) that pay coins. [[KT-Lobby-Quests-Currency]]
- XP per kill with itemised bonuses (headshot, plus our own, such as a weak-roll kill). [[KT-Kill-Confirm-XP-Popup]]
- An XP bar that shows the next reward. [[KT-Lobby-Quests-Currency]]
- An ELO leaderboard wall in the lobby. [[KT-Lobby-Matchmaking-Queue]]
- The killer's skin in the kill feed, so skins get seen. [[KT-4v4-Team-Bar-HUD]]

## Game feel
From the vision: flashy, smooth and fast, and it "needs to feel techie".
- "Techie" means movement tech, not a visual look. (Decided)
- Movement: slide, sprint and vault. (Decided) The designer's videos may add more.
- Visual style: like the Knife Tools map references, built with our own models and assets, never their art or names. (Decided) [[KT-Rooftop-Arena-Central-Tower]], [[KT-Rooftop-Arena-Skyline-Edge]], [[KT-Rooftop-Covered-Interior-Room]], [[KT-Rooftop-Sightline-Raised-Platform]], [[KT-Blockout-Arena-Cover-Layout]] The designer may still add references from other games (round 2, see [[Decisions]]).
- Suggestion: layered kill feedback (hit flash, damage number, "Eliminated" banner, XP lines). [[KT-Kill-Confirm-Hit-Feedback]]
- Suggestion: compact arenas around one landmark, so players meet in seconds. [[KT-Rooftop-Arena-Central-Tower]]
- Suggestion: the glass-and-chevron lobby runway [[KT-Lobby-Mode-Pads-Teleport]] and rooftop skyline arenas [[KT-Rooftop-Arena-Skyline-Edge]] as layout and mood references.

## What makes us different
- The randomized loadout "makes it different". (Vision) The references are knife-only ([[Knife-Tools-Breakdown]]). Here each player rolls their own slots every round, with a guaranteed knife and no fixed owned weapon. (Decided)
- A "techie" feel (Vision), meaning movement tech. (Decided)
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
Answered 2026-11-29 and 2026-11-30 (rounds 1-3): see [[Decisions]].
The numbers below are new.

### Loadout
1. Knife slot (round 1 said no fixed owned weapon): a) A knife rolled from a pool of knives, rerolled with the other slots b) A rolled knife that a reroll keeps c) One standard knife for everyone
2. Which gadgets/utility items are at launch (e.g. grenade, smoke, flash)?

### Rerolls
3. How long is the roll window before each round (seconds)?
4. How many paid rerolls per round? a) Unlimited within the window b) A set limit
5. VIP free reroll: how often? a) One per round b) One per match c) One per day
6. VIP's free reroll is likely covered by the paid random items rules (VIP is bought with Robux). You chose to hide the reroll from restricted players, so restricted VIP players won't get it. a) Fine, say so in VIP's description b) Give them something else instead
7. Can rerolls also be bought with coins, or only Robux? (A coin reroll is covered by the same rules either way, since coins are sold for Robux.)

### Modes
8. Free-for-all: confirm it's first to 5 round wins, each round won by the last player standing. a) Yes b) One last-one-standing round per match

### Ranks
9. Names for the 7 rank tiers (can wait).

### Coins, levels and the pass
10. What else do coins buy beyond wraps? Claude's recommendation (Progression) is pending your OK.
11. Account levels give cosmetic looks. Which kinds? Pick any: a) Skins b) Wraps c) Titles or banners
12. Which skin goes on the pass's free track (can wait)?
