# Vault text that waits for merges (L13)
Written 2026-12-21 by cafinnell's Claude against main plus all 90 open PRs, and checked by a second agent against that code. 73 edits. Each one **applies after its PRs merge**, not before.

**To apply:** in the vault, run `node 00-Inbox/pending-text.js` with the numbers of every merged PR, for example `node 00-Inbox/pending-text.js 196 197 210`. It changes only the lines whose PRs are all in the list, leaves the rest in `pending-text.json`, and says so if a line has changed since. Delete the three files when nothing is left.

| Applies after | Note | Text it replaces (start) |
|---|---|---|
| PR 196 merges | [[Knife-Plan]] | 4. **Eye:** `root.Position + Vector3.yAxis * EyeHeight`. |
| PR 196 merges | [[Knife-Plan]] | - **Attacker position:** range is measured from the attacker's server root. |
| PR 196 merges | [[Knife-Plan]] | - **Lag:** there's no lag compensation (see "Later"), so a high-ping attacker may miss fast sliders. |
| PR 196 merges | [[Knife-Plan]] | if it's needed, it uses the sniper's rewind (`MovementGuard.positionAt`) instead of `samplesOf` ([[Sniper-Plan |
| PR 197 merges | [[Gadgets-Plan]] | PR 194 doesn't change throws: off the path they still leave at once from the server's eye. |
| PR 197 merges | [[Gadgets-Plan]] | After a wait the server ball starts where it would be had it left when the throw arrived, if its arc over that |
| PR 197 merges | [[Decisions]] | so an honest slide throw stays on the arc its thrower drew. |
| PR 199 merges | [[Guns-Plan]] | `MovementGuard.positionAt` for players, the dummy trail for dummies |
| PR 199 merges | [[Sniper-Plan]] | A player's facing is rewound with the position (PR 177); the slide lean still isn't. |
| PR 199 merges | [[Sniper-Plan]] | `MovementGuard.positionAt(player, clockTime): (Vector3?, Vector3?)`, the position and the flat facing (PR 177) |
| PR 199 merges | [[Sniper-Plan]] | - **Not rewound:** the head's `SlideHeadBack` uses the victim's MoveState now. A step |
| PR 199 merges | [[Sniper-Plan]] | and the head's slide offset. (Dummies |
| PR 200 merges | [[Gadgets-Plan]] | The line from the eye to the origin must be clear (`HitTest.open`). |
| PR 200 merges | [[Guns-Plan]] | Then root to eye and eye to origin must be clear. |
| PR 200 merges | [[Sniper-Plan]] | Only past `OriginMax` does a shot wait, up to `OriginCatchUp` (0.3 s), for the server's eye to come within `Or |
| PR 200 merges | [[Sniper-Plan]] | The server runs these steps in order, with no yields: |
| PR 200 merges | [[Sniper-Plan]] | so the origin can't sit through a ceiling or a wall. |
| PR 200 merges | [[Decisions]] | If it doesn't, the origin is pulled back to `OriginMax` along the line from the eye, not dropped. |
| PR 201 merges | [[Gadgets-Plan]] | so it replicates to everyone by itself. |
| PR 201 merges | [[Gadgets-Plan]] | The push is strongest at the centre and does no damage. |
| PR 201 merges | [[Relay]] | - **Rule for later gadgets:** an impulse grenade or launcher must keep the rise under about 9.7 from a 7-tall  |
| PR 201 merges | [[Relay]] | 7. **Gadgets:** keep an impulse launcher's rise under about 9.7 from a 7-tall top and 8.7 from the pad (see [[ |
| PR 196 and 210 merges | [[Rounds]] | - Range and line of sight start at the root plus an eye height (world up), never the Head part. |
| PR 196 and 210 merges | [[Rounds]] | The client waits exactly `Cooldown`. |
| PR 196 and 210 merges | [[Knife-Plan]] | Nothing yields between that check and `Humanoid:TakeDamage`, so the round can't change in between. |
| PR 196 and 210 merges | [[Knife-Plan]] | The client sends only its look direction. It never sends a target, a position, a time, damage or a headshot fl |
| PR 196 and 210 merges | [[Knife-Plan]] |    - A miss uses up the cooldown too. |
| PR 210 merges | [[Knife-Plan]] | 7. **Line of sight:** three raycasts, all of which must be clear. They exclude the attacker and the victim and |
| PR 196 and 210 merges | [[Knife-Plan]] |    - hit point → eye catches an eye or target hidden inside a wall, since a ray that starts inside a part does |
| PR 196 and 210 merges | [[Knife-Plan]] |    - head: `Humanoid.MaxHealth` |
| PR 196 and 210 merges | [[Knife-Plan]] | \| Cooldown / Tolerance \| 0.5 s / 0.1 s \| swing rate, and the jitter allowance for the cooldown and equip de |
| PR 196 and 210 merges | [[Knife-Plan]] | - **Backstab facing:** the backstab uses the victim's root yaw |
| PR 196 and 210 merges | [[Knife-Plan]] | On every accepted swing (hit or miss), the server sends `{ Type = "Swing", Attacker, Victim?, Head?, Killed? } |
| PR 211 merges | [[Guns-Plan]] | A switch cancels a reload. |
| PR 211 merges | [[Guns-Plan]] | before, a modified client could reload during the equip delay. |
| PR 211 merges | [[Sniper-Plan]] | the server refuses it during the bolt. A reload within `Tolerance` of its end counts as done. |
| PR 211 merges | [[Sniper-Plan]] | **Scope-on is refused** during the equip delay, the bolt, a reload, while Frozen and while dead. |
| PR 211 merges | [[Sniper-Plan]] | Loadout only routes actions to the weapon that's out. |
| PR 211 merges | [[Sniper-Plan]] | To = hit point, Victim?, Head?, Killed? }` on the `Weapon` remote, to every player within `FxRadius`. `From` i |
| PR 211 merges | [[Sniper-Plan]] | is accepted only while the sniper is out, the character isn't `Frozen` (`MoveState.FrozenAttribute`), it isn't |
| PR 211 merges | [[Sniper-Plan]] | Only an unscoped or quickscoped shot's tracer waits for `Shot.To`. |
| PR 211 merges | [[Sniper-Plan]] | A switch cancels it. An empty click plays dry fire. |
| PR 211 merges | [[Sniper-Plan]] | \| Tolerance \| 0.1 s \| jitter allowance for the bolt, equip and scope timing \| |
| PR 211 merges | [[Sniper-Plan]] | the attacker gets the hit marker, plus (if not scoped) the tracer from their first-person `Muzzle` to `To` and |
| PR 211 merges | [[Decisions]] | Scope-on is refused during the equip delay, bolt, reload, Frozen or death; a reload within `Tolerance` of its  |
| PR 211 merges | [[Decisions]] | The server refuses it during the bolt and a switch cancels it on both sides. |
| PR 212 merges | [[Rounds]] |    2. *Roll:* the loadout window, 15 s (Decided). |
| PR 212 merges | [[Roll-Plan]] | gives every player the sniper and pistol in the lobby. In a match, the roll sets the guns. |
| PR 213 merges | [[Gadgets-Plan]] | A kill-feed icon is needed (art). |
| PR 214 merges | [[Launch-Test-Plan]] | \| A1 \| Only if `ENFORCE` goes on: honest play at real ping, then a teleport \| |
| PR 214 merges | [[Launch-Test-Plan]] | While it's off, nobody is put back or kicked, whatever `Config/Movement` → `Kick = true` says. |
| PR 199 and 214 merges | [[Movement]] | It never trusts what the client says it is doing (the MoveState attribute is only for poses). Every check work |
| PR 214 merges | [[Movement]] | \| Guard.LogStrikes \| true \| print every strike in Studio's output \| |
| PR 214 merges | [[Movement]] | Teleporting yourself from the command bar during a play-test gets you put back, which is how you can tell the  |
| PR 214 merges | [[Roadmap]] | two server costs left for cafinnell (see [[Tasks]]). |
| PR 214 merges | [[Sniper-Plan]] | When a grace ends, the guard puts the anchor back as a sample dated to the grace's start (except after a launc |
| PR 214 merges | [[Sniper-Plan]] | at most 7 steps × 2 shapes per character, plain math. Well under a millisecond even with 200 players. |
| PR 214 merges | [[Sniper-Plan]] | no MovementGuard strikes in honest play |
| PR 214 merges | [[Sniper-Plan]] | So `positionAt` skips the seeded sample and returns nil for any time before the grace ended, instead of drawin |
| PR 215 merges | [[Decisions-for-Jake-2026-12-19]] | about 20 of Roblox's 100 SKUs, each logged after the balance change |
| PR 215 merges | [[Roadmap]] | economy events for coins and tokens, and a 5-step new-player onboarding funnel |
| PR 219 merges | [[Roadmap]] | `HitFeedback` applies Master × Effects since PR 16; only Music is unread. |
| PR 219 merges | [[Sniper-Plan]] | Nothing creates that group or reads PR #6's Effects slider yet ([[Tasks]]: settings "effects ... volume"). So  |
| PR 196 and 210 and 220 merges | [[Rounds]] |    - Anyone else inside is sent to the lobby. |
| PR 220 merges | [[Guns-Plan]] | every other character's fixed hitbox at its rewound positions |
| PR 220 merges | [[Sniper-Plan]] | the sniper hit-tests every other character first so a non-target blocks the shot, then gates the nearest hit ( |
| PR 220 merges | [[Sniper-Plan]] | so a non-target in the way blocks the shot (Q28). |
| PR 220 merges | [[Sniper-Plan]] | Teammates are decided when `canDamage` covers team modes. |
| PR 220 merges | [[Decisions]] | Q28 Every other character's hitbox stops a shot, even one `canDamage` refuses. Teammates are decided when `can |
| PR 221 merges | [[Guns-Plan]] | It now applies only while the trigger is held. |
| PR 227 merges | [[Guns-Plan]] | which starts by itself when the magazine is empty after the last shot. |
| PR 227 merges | [[Sniper-Plan]] | It starts by itself after the bolt when the magazine is empty. |
| PR 236 merges | [[Guns-Plan]] | Right click and L2 do nothing for these three (no aim-down-sights, Q4). |
