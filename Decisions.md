# Decisions

Log decisions that would be costly to reverse. Newest on top.
Format: `## YYYY-MM-DD — Decision` then why, and who decided.

## 2026-11-29 — Rounds and matches
- A match is several rounds: first to a set score of round wins. The score is open. (Q12)
- Each round has a hard max timer, not a target length. (Q14)
- The round timer is 2 minutes. (Q15)
- The health time-out uses the per-round timer, not a match cap. (Q16)
- A total-health tie at time-out is broken by kills or damage dealt. Which comes first is open. (Q17)
- Free-for-all winner, reading: the last player alive wins; if the round timer runs out, the player who dealt the most damage wins. Needs confirmation (the answer was "last alive with damage dealt"). (Q3)
- Unresolved: the [[vision|Vision]] says "A match should be max 2 to 3 minutes". 2-minute rounds with first-to-N means a match can run longer than that. Not settled yet.
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Loadouts and weapons
- The weapon pool has knives, guns and other weapon types. Which other types is open. (Q8)
- About 10-15 weapons at launch. (Q9)
- A loadout has several slots. How many, and which types, is open. (Q10)
- Only headshots can kill in one shot. (Q11)
- The loadout re-rolls every round. (Q13)
- The rolled loadout is revealed just before the fight. (Q7)
- Still open: how the roll stays fair. The designer is not sure yet. (Q6)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Modes and queue
- Players queue from lobby pads and from a menu. (Q1)
- After a match the player picks: back to the lobby or requeue. (Q2)
- Ranked exists for every mode: 1v1, 2v2, 3v3, 4v4 and free-for-all. (Q4)
- Parties can queue in all team modes. (Q5)
- Map vote in all modes, ranked included. (Q18)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Progression and monetization
- Ranks come from ELO/MMR: you gain ELO/MMR per win, and set ELO/MMR thresholds give set ranks. (Q19)
- Casual matches pay XP and coins; ranked matches pay XP, coins and ELO. (Q23)
- One in-game currency: coins. Robux purchases are separate. (Q21)
- Skins that change a weapon's look (as opposed to wraps) are bought with Robux. How crates and wraps are obtained is open. (Q20)
- Each skin belongs to one weapon and shows when you roll that weapon. (Q24)
- There is a season pass. Free and paid tracks are open. (Q22)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Movement and feel
- "Techie" means movement tech, not a visual look. (Q25)
- Movement includes slide, sprint and vault. The designer's videos may add more. (Q26)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Scope (what's in and out)
- No trading. (Q27)
- Clans are in. (Q28)
- No modes beyond the six for now. (Q29)
- No mode lets players pick a fixed owned weapon. (Q30)
- Why: designer's answers to the Core.md open questions.
- Decided by: Jaketa12 (designer)

## 2026-11-29 — Project foundations
- Scripts live in `src/` and sync to Studio with Rojo. Studio MCP is for play-testing, inspecting and building only.
- All Luau uses `--!strict`.
- Server is authoritative: it validates every hit (range, line of sight, fire rate, cooldown).
- Weapon stats live in config modules in `src/shared/Weapons`.
- Work on `name/feature` branches; never commit to `main`.
