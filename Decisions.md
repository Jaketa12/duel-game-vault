# Decisions

Log decisions that would be costly to reverse. Newest on top.
Format: `## YYYY-MM-DD — Decision` then why, and who decided.
"(answer n)" = round 1 (Core.md at commit dd298b8); "(round 2, answer n)" = round 2 (Core.md at commit c6dda2e). Open questions live in [[Core]] and aren't numbered here. "→ decided 2026-11-30" on a 2026-11-29 item means a round 2 answer settled it; "reading:" marks a reading of an answer that still needs the designer's confirmation.

## 2026-11-30 — Rounds and matches
- A match is first to 5 round wins. (round 2, answer 6)
- Rounds are 2 minutes, and a match is first to 5 rounds. (round 2, answer 7)
- reading: the [[vision|Vision]]'s "A match should be max 2 to 3 minutes" is taken as the round length, and a match has no separate cap. Needs confirming. In team modes a 5-4 match is 9 rounds: up to 18 minutes of round time, plus votes, reveals and countdowns. Free-for-all with N players can run up to 4N+1 rounds before anyone reaches 5 wins, and drawn rounds that score nobody add more. Open: whether free-for-all needs its own target or a cap. (round 2, answer 7)
- Free-for-all: the last player alive wins; at time-out, the player who dealt the most damage wins. The designer didn't object to this reading, so it is confirmed. (round 2, answer 8)
- Free-for-all: a damage tie at time-out is a draw. (round 2, answer 8)
- Team time-out: the team with the highest total health wins; if tied, damage dealt decides. Kills are not used. This replaces round 1's "kills or damage dealt" (answer 17). (round 2, answer 9)
- Open: a team time-out with equal total health and equal damage dealt has no rule yet. (round 2, answer 9)
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Loadouts and rerolls
- Loadout slots: primary, secondary and gadget/utility. (round 2, answer 2)
- The "other types" of weapons are gadgets/utility. (round 2, answer 3)
- Before each round, each slot (primary, secondary, gadget/utility) is rolled. (round 2, answer 1)
- Open: whether each player rolls their own slots or the whole match shares one roll. (round 2, answer 1)
- Players can buy a cheap reroll as an impulse buy. (round 2, answer 1)
- Open: the answer says "dev pass". Roblox calls a one-time purchase a game pass and a repeatable one a developer product; which one is meant needs confirming. (round 2, answer 1)
- Open: whether the paid reroll is allowed in ranked (fairness). (round 2, answer 1)
- The paid reroll falls under Roblox's paid random items rules: see the Platform rule (Roblox) bullet in the 2026-11-30 Monetization and cosmetics entry.
- reading: probably every weapon kills with one headshot (the answer "proball" is read as "probably all"). Needs confirming. (round 2, answer 4)
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Modes and queue
- Parties can queue in ranked team modes and in free-for-all. (round 2, answer 5)
- Open: whether that includes ranked free-for-all, where a party can team up on solo players. (round 2, answer 5)
- The map vote happens once per match. (round 2, answer 10)
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Ranks
- Players lose ELO/MMR on a loss. (round 2, answer 11)
- Probably 6-7 rank tiers. Names are not decided. (round 2, answer 12)
- Each mode has its own ELO/MMR. (round 2, answer 13)
- Ranked free-for-all gives ELO/MMR by placement. (round 2, answer 14)
- Clans give a tag and social group, and a clan leaderboard. No clan matches. (round 2, answer 23)
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-30 — Monetization and cosmetics
- Skin crates are bought with Robux. (round 2, answer 16)
- Crates contain wraps. (round 2, answer 17)
- Look-changing skins are bought with Robux and also come from the season pass, not from crates. (round 2, answer 18)
- Open: which pass track gives skins (free, paid or both). This decides whether skins can be earned without Robux; the [[vision|Vision]] says "Players unlock skins". (round 2, answer 18)
- Wraps come from coins and from crates. (round 2, answer 19)
- There are per-weapon wraps, and also universal wraps that work on any weapon. (round 2, answer 20)
- XP levels up an account level. (round 2, answer 21)
- Open: what advances the season pass, and what account levels give. (round 2, answer 21)
- The season pass has a free track and a paid Robux track. (round 2, answer 22)
- Open: what coins buy beyond wraps. The designer is unsure whether every weapon should be rollable by everyone, or players buy weapons into their roll pool or better odds, and asked for Claude's view. (round 2, answer 15)
- Recommended, not decided (Claude's recommendation, pending the designer's OK): every weapon can be rolled by every player. Coins buy cosmetics only: wraps, and anything else cosmetic. Don't sell weapons into your roll pool or better odds, for coins or Robux. Either one would break the [[vision|Vision]]'s "it has to be fair" and make ranked pay-to-win. Buying better odds with Robux would also be a "probability modifier item" under Roblox's paid random items rules: its effect must be explained in numbers before purchase, and the shown odds updated while it is active. (round 2, answer 15)
- Platform rule (Roblox): anything random bought directly or indirectly with Robux, or with in-game currency bought with Robux, must show every possible outcome with numerical odds summing to 100% before purchase. Re-roll purchases are explicitly covered. Odds-boosting items ("probability modifier items") must explain their effect in numbers before purchase, and the shown odds must update while they are active. For players whose PolicyService `GetPolicyInfoForPlayerAsync` returns `ArePaidRandomItemsRestricted = true`, the game must use one of the policy's options, such as hiding or removing the feature, blocking the purchase, or offering a free earnable path or direct purchase instead. So the Robux skin crates and the paid loadout reroll both need odds shown and restricted players handled. This is Roblox policy, not a design choice. Source: https://create.roblox.com/docs/production/monetization/paid-random-items
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer), except the coin recommendation (Claude, pending the designer's OK) and the platform rule (Roblox policy).

## 2026-11-30 — Look
- reading: the visual style is like the Knife Tools reference screenshots for now, and the designer will add references from other games. Needs confirming: "the examples" could mean those screenshots or the question's options (sci-fi/neon, realistic, stylized). If it means the screenshots, the rule below would become something like "a similar style, built with our own models and assets, never their art or names". (round 2, answer 24)
- Either way, we build our own models and assets. We take ideas from Knife Tools, never their art, names or exact look.
- Why: designer's answers to the Core.md open questions (round 2).
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Rounds and matches
- A match is several rounds: first to a set score of round wins. The score is open (open in [[Core]]). (answer 12) → decided 2026-11-30
- Each round has a hard max timer, not a target length. (answer 14)
- The round timer is 2 minutes. (answer 15)
- The health time-out is triggered by the per-round timer (answer 16). Whether a match also has a cap is open (open in [[Core]]). → answered 2026-11-30 as a reading (no cap); needs confirming
- A total-health tie at time-out is broken by kills or damage dealt. Which comes first is open (open in [[Core]]). (answer 17) → replaced 2026-11-30: if tied, damage dealt decides; kills are not used
- Free-for-all winner, reading: the last player alive wins; if the round timer runs out, the player who dealt the most damage wins. Needs confirmation (the answer was "last alive with damage dealt"), and a damage tie has no rule yet (open in [[Core]]). (answer 3) → decided 2026-11-30
- Unresolved: the [[vision|Vision]] says "A match should be max 2 to 3 minutes". 2-minute rounds with first-to-N means a match can run longer than that. Not settled yet (open in [[Core]]). → answered 2026-11-30 as a reading (it means per round); needs confirming
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Loadouts and weapons
- The weapon pool has knives, guns and other weapon types. Which other types is open (open in [[Core]]). (answer 8) → decided 2026-11-30
- About 10-15 weapons at launch. (answer 9)
- A loadout has several slots. How many, and which types, is open (open in [[Core]]). (answer 10) → decided 2026-11-30
- Only headshots can kill in one shot. Whether every weapon's headshot does is open (open in [[Core]]). (answer 11) → answered 2026-11-30 as a reading (probably all); needs confirming
- The loadout re-rolls every round. (answer 13)
- The rolled loadout is revealed just before the fight. (answer 7)
- Still open: how the roll stays fair. The designer is not sure yet (open in [[Core]]). (answer 6) → partly decided 2026-11-30 (each slot is rolled before each round; own or shared roll still open)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Modes and queue
- Players queue from lobby pads and from a menu. (answer 1)
- After a match the player picks: back to the lobby or requeue. (answer 2)
- Ranked exists for every mode: 1v1, 2v2, 3v3, 4v4 and free-for-all. (answer 4)
- Parties can queue in all team modes. Ranked team modes and free-for-all are open (open in [[Core]]). (answer 5) → decided 2026-11-30 (whether that includes ranked free-for-all still open)
- Map vote in all modes, ranked included. How often (once per match or every round) is open (open in [[Core]]). (answer 18) → decided 2026-11-30
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Progression and monetization
- Ranks come from ELO/MMR: you gain ELO/MMR per win, and set ELO/MMR thresholds give set ranks. ELO loss, tiers, one ELO or one per mode, and ranked free-for-all gains are open (open in [[Core]]). (answer 19) → decided 2026-11-30 (tier count probably 6-7; names still open)
- Casual matches pay XP and coins; ranked matches pay XP, coins and ELO. What XP levels up is open (open in [[Core]]). (answer 23) → decided 2026-11-30
- One in-game currency: coins. Robux purchases are separate. What coins buy is open (open in [[Core]]). (answer 21) → partly decided 2026-11-30 (coins buy wraps; the rest is open, Claude's recommendation pending)
- Skins that change a weapon's look (as opposed to wraps) are bought with Robux. How crates and wraps are obtained is open (open in [[Core]]). The [[vision|Vision]] says players "unlock skins"; whether look-changing skins can also be earned is open (open in [[Core]]). (answer 20) → decided 2026-11-30 (which pass track gives skins still open)
- Each skin belongs to one weapon and shows when you roll that weapon. (answer 24)
- There is a season pass. Free and paid tracks are open (open in [[Core]]). (answer 22) → decided 2026-11-30
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Movement and feel
- "Techie" means movement tech, not a visual look. The visual style is open (open in [[Core]]). (answer 25) → answered 2026-11-30 as a reading; needs confirming
- Movement includes slide, sprint and vault. The designer's videos may add more. (answer 26)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Scope (what's in and out)
- No trading. (answer 27)
- Clans are in. What clans do is open (open in [[Core]]). (answer 28) → decided 2026-11-30
- No modes beyond the six for now. (answer 29)
- No mode lets players pick a fixed owned weapon. (answer 30)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Project foundations
- Scripts live in `src/` and sync to Studio with Rojo. Studio MCP is for play-testing, inspecting and building only.
- All Luau uses `--!strict`.
- Server is authoritative: it validates every hit (range, line of sight, fire rate, cooldown).
- Weapon stats live in config modules in `src/shared/Weapons`.
- Work on `name/feature` branches; never commit to `main`.
