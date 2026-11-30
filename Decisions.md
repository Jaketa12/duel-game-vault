# Decisions

Log decisions that would be costly to reverse. Newest on top.
Format: `## YYYY-MM-DD — Decision` then why, and who decided.
On the 2026-11-29 entries, "(answer n)" is the designer's answer number in the original 30-question list (Core.md at commit dd298b8), not the current open questions. "Core Qn" points to a current open question in [[Core]].

## 2026-11-29 — Rounds and matches
- A match is several rounds: first to a set score of round wins. The score is open (Core Q6). (answer 12)
- Each round has a hard max timer, not a target length. (answer 14)
- The round timer is 2 minutes. (answer 15)
- The health time-out is triggered by the per-round timer (answer 16). Whether a match also has a cap is open (Core Q7).
- A total-health tie at time-out is broken by kills or damage dealt. Which comes first is open (Core Q9). (answer 17)
- Free-for-all winner, reading: the last player alive wins; if the round timer runs out, the player who dealt the most damage wins. Needs confirmation (the answer was "last alive with damage dealt"), and a damage tie has no rule yet (Core Q8). (answer 3)
- Unresolved: the [[vision|Vision]] says "A match should be max 2 to 3 minutes". 2-minute rounds with first-to-N means a match can run longer than that. Not settled yet. Open: Core Q7.
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Loadouts and weapons
- The weapon pool has knives, guns and other weapon types. Which other types is open (Core Q3). (answer 8)
- About 10-15 weapons at launch. (answer 9)
- A loadout has several slots. How many, and which types, is open (Core Q2). (answer 10)
- Only headshots can kill in one shot. Whether every weapon's headshot does is open (Core Q4). (answer 11)
- The loadout re-rolls every round. (answer 13)
- The rolled loadout is revealed just before the fight. (answer 7)
- Still open: how the roll stays fair. The designer is not sure yet (Core Q1). (answer 6)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Modes and queue
- Players queue from lobby pads and from a menu. (answer 1)
- After a match the player picks: back to the lobby or requeue. (answer 2)
- Ranked exists for every mode: 1v1, 2v2, 3v3, 4v4 and free-for-all. (answer 4)
- Parties can queue in all team modes. Ranked team modes and free-for-all are open (Core Q5). (answer 5)
- Map vote in all modes, ranked included. How often (once per match or every round) is open (Core Q10). (answer 18)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Progression and monetization
- Ranks come from ELO/MMR: you gain ELO/MMR per win, and set ELO/MMR thresholds give set ranks. ELO loss, tiers, one ELO or one per mode, and ranked free-for-all gains are open (Core Q11-Q14). (answer 19)
- Casual matches pay XP and coins; ranked matches pay XP, coins and ELO. What XP levels up is open (Core Q21). (answer 23)
- One in-game currency: coins. Robux purchases are separate. What coins buy is open (Core Q15). (answer 21)
- Skins that change a weapon's look (as opposed to wraps) are bought with Robux. How crates and wraps are obtained is open (Core Q16-Q20). The [[vision|Vision]] says players "unlock skins"; whether look-changing skins can also be earned is open (Core Q18). (answer 20)
- Each skin belongs to one weapon and shows when you roll that weapon. (answer 24)
- There is a season pass. Free and paid tracks are open (Core Q22). (answer 22)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Movement and feel
- "Techie" means movement tech, not a visual look. The visual style is open (Core Q24). (answer 25)
- Movement includes slide, sprint and vault. The designer's videos may add more. (answer 26)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Scope (what's in and out)
- No trading. (answer 27)
- Clans are in. What clans do is open (Core Q23). (answer 28)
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
