# Guns plan: pistol, assault rifle, shotgun

Three new guns so the roll means something. Written 2026-12-07 by cafinnell's Claude, before building, on `friend/guns`. Sources: [[vision|Vision]], [[Core]], [[_Feel]], [[Sniper-Plan]], [[Roll-Plan]], the RIVALS references ([[RV-Duel-HUD-Loadout-Hotbar]], [[RV-Weapon-Loadout-Customize-Screen]], [[RV-Wildcat-Wrap-Viewmodel-Warehouse]], [[RV-Dockyard-Barn-Catwalk-Interior]]) and the code on `main` (4be5961).

**Marks:** **Decided** means a [[Decisions]] or [[Core]] line. **Recommended** means this plan's pick, waiting for Jaketa12's OK (the open questions at the bottom). Every number is a config value, a starting point to tune in play-tests.

## What the roll gives after this
- **Gun1 (primary)** rolls from **Sniper, Assault Rifle, Shotgun**, a third each. A reroll gives one of the other two, half each (Decided, [[Roll-Plan]] answer 3: never the same gun back).
- **Gun2 (secondary)** rolls from **Pistol**, the only secondary for now, so every loadout has it. A reroll leaves it.
- The knife stays in its own slot, never rolled (Decided). So a loadout is knife + one of three primaries + pistol.
- Core plans about 5 primaries and 4 secondaries, so this is 3 of 5 and 1 of 4.

## Rules all three share
Decided rules from [[Core]] and [[Sniper-Plan]], applied to every gun:
- **Headshots:** a headshot kills (the victim's MaxHealth), and a body hit never kills in one shot (Decided). The shotgun's headshot is defined under "Shotgun".
- **Max health** 100, no regen. Time-out goes to the higher team health (Decided).
- **Hitscan**, no bullet drop, no wallbangs, no leg zone, no damage falloff (as Sniper Q29 and Q30). Every CanCollide part stops a shot, except `ShotPassable` glass.
- **Ammo:** a magazine with unlimited reserve. A full refill at the end of the reload, which starts by itself when the magazine is empty after the last shot. A reload press while the gun is firing, pumping or being drawn waits, then the reload starts. A switch forgets the press (PR 227). A switch cancels a reload, unless the server has 0.1 s (`Tolerance`) or less of it left: then the magazine fills first. Going to the gadget cancels it too, and the server ends its own when the gun comes back (PR 211). A full magazine at every spawn, roll and reroll (as Sniper Q5).
- **Keys:** fire is left click or R2, reload is R or X (as the sniper). Right click or L2, held, aims the assault rifle, SMG and LMG ([[Decisions]] 2026-12-10, which replaced Q4) and does nothing for the other guns here. If it's already held when you take one of those three out, the gun aims once it's drawn (PR 236). The phone's Aim button is a toggle and turns off on a switch.
- **Equip:** every switch waits the gun's `EquipTime` before it can fire (Decided 2026-12-01 for every switch).
- **Spread:** picked by the server for every shot from its own random numbers, so a cheat can't know it in advance (as Sniper Q4). The client draws its own tracer and impact from the server's reply.
- **Movement:** no slowdown, no movement or air spread. You can fire while sprinting, sliding, jumping and vaulting ([[_Feel]]: "must handle well while sliding, sprinting and vaulting"; as Sniper Q18).
- **Recoil:** a visual camera kick per shot that recovers, never moving the aim (as Sniper Q13). The spread is the gun's real recoil.

## The three guns
TTK is the fastest body kill with every shot landing. For comparison, the knife kills with three body hits (35 each) in 1.0 s, the sniper with two (50 each) in 1.25 s, and both kill with one headshot.

| | Pistol | Assault Rifle | Shotgun |
|---|---|---|---|
| Slot | Gun2 (secondary) | Gun1 (primary) | Gun1 (primary) |
| Role tag | Sidearm: fast to draw, finishes a hurt opponent | All-rounder: owns mid range | Close range: one pump, one kill at the head |
| Fire | Semi: one shot per click | Auto: hold to fire | Pump: one shot per click |
| Body damage | 25 (4 hits) | 20 (5 hits) | 12 a pellet, 8 pellets (96 at most, never a kill) |
| Head | kills | kills | kills when 3 or more pellets hit the head |
| Shot to shot | 0.25 s (240 a minute) | 0.125 s (480 a minute) | 0.85 s (pump included) |
| Body TTK | 0.75 s | 0.5 s | 0.85 s (two shots) |
| Spread | 0.6° first shot, +0.7° a shot, up to 2.5° | 1.25° first shot, +0.4° a shot, up to 4.5° | fixed 8-pellet pattern, 4° wide |
| Spread recovery | after 0.3 s without firing, 8° a second | after 0.15 s, 10° a second | none |
| Range | 500 studs | 600 studs | 60 studs |
| Magazine | 12 | 30 | 5 |
| Reload | 1.5 s | 2.2 s | 2.4 s (whole tube, Q8) |
| Equip | 0.35 s | 0.6 s | 0.6 s |
| Kick | 1.5° | 0.6° | 4° |

### Pistol
- **Role:** the secondary everyone has. It's quick to draw (0.35 s, quicker than the knife's 0.4) and accurate on the first shot, so it finishes what the primary started: a sniper body hit (50) plus two pistol hits kills, about 0.6 s after the snipe.
- **Spread:** 0.6° on a fresh first shot is a 0.5-stud circle at 50 studs, so a careful head tap lands. Each shot adds 0.7°, and only the part of a gap past 0.3 s comes back (8° a second). So taps 0.4 s apart stay accurate, and spamming at the 0.25 s cap gets nothing back and reaches 2.5° in 3 shots. (Changed in review: with the first draft's 0.15 s, more came back between shots at the cap than each shot added, so spamming never bloomed.)
- **Against the knife:** wins in the open (0.75 s TTK against 1.0 s, from range). Up close a sliding knife is hard to track, and a knife headshot ends it.
- **Against the sniper:** loses at long range. Wins once the sniper misses up close, during the 1.25 s bolt.

### Assault Rifle
- **Role:** the primary that's good everywhere and best at mid range (20 to 80 studs). Hold to fire.
- **Bloom:** 1.25° first shot, +0.4° a shot while you hold, up to 4.5° after about 8 shots. Let go for 0.15 s and it comes back at 10° a second, so short bursts beat a long spray at range.
- **Fastest body TTK** in the pool (0.5 s), paid for by needing five hits in a row and losing accuracy as you hold.
- **Against the knife:** wins anywhere the knife has to cross open ground. The knife wins round corners, from cover and with a slide-in headshot.
- **Against the sniper:** wins at mid range and when the sniper misses. Loses at long range, where a burst spreads 2 to 4 studs wide and the scoped sniper doesn't spread.

### Shotgun
- **Role:** the close-range primary. Two body shots kill within about 10 studs, and a head-high shot kills within about 20.
- **Pellets:** 8 in a fixed pattern around the aim: one in the centre, three at 1.75° (an upward triangle), four at 4° (the diagonals). Fixed rather than random, so a shot at the same spot always does the same thing ([[vision|Vision]]: the loadout "has to be fair"). The pattern turns with your view.
- **Damage:** each pellet does 12 to the body, 96 if all eight hit, so a body shot never kills (Decided rule). If **3 or more pellets** hit the head, the shot kills. Fewer head pellets count as body pellets (12 each), so a stray pellet can't turn a body shot into a kill. With the inner ring at 1.75°, four pellets fit in the 0.7-radius head out to about 23 studs: that's the one-shot range for a good aim.
- **Range:** pellets stop at 60 studs. The pattern already thins out past about 25 studs (most pellets miss a body), so 60 is a hard cap, not a falloff.
- **Against the knife:** the knife's worst matchup at close range, but a missed pump leaves 0.85 s, enough for a knife swing.
- **Against the sniper:** can't hurt past 60 studs, so it needs cover and movement to get close. Then it wins.

### Matchups at a glance
- **Long sightlines (over 100 studs):** sniper > rifle > pistol > shotgun (can't reach).
- **Mid range (20 to 80):** rifle > pistol ≈ scoped sniper (one-shot head, slow) > shotgun.
- **Close (under 15):** shotgun > rifle > pistol > knife, but the knife and every gun kill with one headshot.
- No range belongs to one gun alone, as [[Core]] suggests for maps (covered rooms plus long sightlines).

## How the server checks a shot (shared with the sniper)
The sniper's checks, moved out of `SniperService` into a shared server module, `Weapons/GunShot`, used by the sniper and the new guns. Nothing in how the sniper plays changes.
- **0 to 2:** the attacker is the sender's live character, the gun is out and past its equip delay (`Loadout.isOut`), and `Origin`, `Aim` and `ShotTime` are real values. The client sends no `Scoped` for these guns.
- **3 and 4:** a round in the magazine, not reloading, and the gun's `Cycle` on a schedule (a miss uses it too). Then the magazine goes down by one.
- **5, the origin:** within `OriginSlack + speed × (age + 0.05)` of the server's eye, capped at `OriginMax`, or on the server's observed movement path (`GunShot.movingEye`), which is instant up to `OriginMax`. Past `OriginMax` the shot waits up to `OriginCatchUp` for the server's eye to come within `OriginMax` (`GunShot.capLead`), then pulls the origin back to `OriginMax` if it still isn't (PR 170). Then root to eye and eye to origin must be clear. If only eye to origin is blocked, as just round a tight corner, the shot waits until `OriginCatchUp` after it arrived for the server's eye to see the origin from within the allowance it had on arrival, and is refused if it never does (PR 200). Since PR 194 an origin past the allowance and off the path is no longer swapped for the server's eye: the shot, every pellet of it, is traced from it (`Context.Claimed`), still within `OriginMax` and with a clear line.
- **6, spread:** the server turns the aim to a random point in the gun's current cone (pistol and rifle), or lays the shotgun's pattern around it.
- **7 to 9, the ray:** the world ray up to the gun's range (characters left out, `ShotPassable` glass passed), every other character's fixed hitbox (in a match only its own fighters', since a fighter's shot passes through anyone else, PR 220) at its rewound positions (the lag rewind: `MovementGuard.positionAt` for players (their slide too when a player shoots them, PR 199), the dummy trail for dummies, `PlayerInterpDelay` for a player shooting a player, `InterpDelay` for the rest, `RewindSlack`, `RewindMax`), and the back-check from the hit to the origin. The shotgun's pellets are all tested against the same rewound moment of each victim: the step closest to when the shooter saw it at which any pellet hits (`GunShot.traceAll`). From a claimed origin (PR 194), each pellet's hit counts only once the server's eye sees the point that was hit, or comes within `OriginSlack` of the origin, up to `OriginCatchUp` after the shot arrived (`confirm` in `GunShot`). Falloff for these shots is measured from the server's eye.
- **10, damage:** `RoundService.canDamage(attacker, victim)`, then `TakeDamage` straight after with nothing that yields in between, then `creditHit` with the gun's id and whether it was a headshot. The shotgun adds up its pellets first and deals one `TakeDamage` per victim.
- **11, the message:** a `Shot` message to everyone within `FxRadius`, now with the gun's id (`Weapon`), so each client controller only draws its own gun's shots. The shotgun's message lists every pellet's end point.

The lag numbers (`OriginSlack` 0.75, `OriginMax` 3, `OriginCatchUp` 0.3, `InterpDelay` 0.15, `PlayerInterpDelay` 0.04, `RewindSlack` 0.065, `RewindMax` 0.3, `RewindSteps` 9, all in `Weapons/Shots`) are the sniper's, shared. They're still to be checked on a live server (Tasks → Sniper follow-ups).

**Server state per character and gun:** the bolt schedule (`NextAt`), the magazine, the reload's end, and the spread heat. The bolt keeps counting while the gun is away, so a quick switch never skips it (as Sniper Q10).

## How it plugs in
- **Config:** `src/shared/Weapons/Pistol.luau`, `AssaultRifle.luau` and `Shotgun.luau`, one per gun (weapon stats go in config modules, CLAUDE.md). Each has a `DisplayName` for the roll panel ("Assault Rifle").
- **Server:** one `GunService` for all three, driven by their configs, registered with `Loadout` like the sniper. `SniperService` keeps its scope and uses `GunShot` for the rest.
- **Client:** one `GunController` for all three: fire (held for the rifle), reload, the first-person gun on the arms, kick and effects. The tracer, muzzle flash and impact move out of `SniperController` into a shared `ShotEffects`.
- **Roll:** `Weapons/Roll` `Pools.Gun1 = { "Sniper", "AssaultRifle", "Shotgun" }`, `Pools.Gun2 = { "Pistol" }`. The roll panel shows display names.
- **Hotbar and kill feed:** the rifle uses the existing `WeaponRifle` silhouette, the pistol `WeaponPistol`. New flat silhouettes in the same style for the **shotgun** and the **sniper** (the sniper borrows the rifle's today, which would make two primaries look alike), uploaded to the Soft Sky Studio group (Decided 2026-12-07).
- **Third person:** each gun's model in the right hand while it's out, and CharacterPoser's two-handed rifle hold for all three.
- **First person:** the sniper's arm clips (equip, fire, bolt as the pump, reload), sped up to each gun's times, with the left hand on the gun's `GripL` by code. Gun clips of their own come later (Q9).
- **Models:** greybox `PistolModel`, `AssaultRifleModel` and `ShotgunModel` (`.model.json`) with the base model's names: `Root` (grip and pivot, +Y up, -Z the muzzle), `GripL` and `Muzzle`. OpenCode models them later as `.rbxm` files of the same name, with no code change ([[Base-Models]]).
- **Sounds:** Pro Sound Effects stand-ins from the licensed Roblox library ([[Sound-Plan]] rule), not listened to yet: the Galil take for the rifle, a pistol and a shotgun shot and the pistol magazine for reloads.
- **Studio aid:** `Loadout.DevGuns` gives the pistol in Gun2 too, so it can be tried at the lobby range.

## Play-test (Untitled Experience, cafinnell's test place)
- A match against the Studio dummy: the roll shows the three primaries over several rolls and rerolls, and the pistol every time.
- Each gun in first and third person: equip, fire, auto fire for the rifle, the shotgun's pattern on a wall, reload by key and by itself, a switch cancelling a reload, dry fire, the hotbar's magazine count.
- Damage on the dummy: pistol 4 body hits kill, rifle 5, shotgun 2 close shots, a headshot kills with each, the shotgun's head rule near and far, nothing past the range.
- The server dropping a shot faster than the cycle, an empty magazine and a bad origin.
- No script errors. The sniper still works as before.

## As built (2026-12-07, `friend/guns`, PR 28: https://github.com/Jaketa12/duel-game/pull/28)
Built with every recommended answer above; the questions stay open for Jaketa12.
- **Files:**
  - Config: `src/shared/Weapons/Guns.luau` (shared keys, `ById`, `displayName`), `Pistol.luau`, `AssaultRifle.luau`, `Shotgun.luau`. The lag numbers moved from `Weapons/Sniper` to `Weapons/Shots` (same values).
  - Server: `src/server/Weapons/GunShot.luau` (the sniper's steps 5 to 11, moved out of `SniperService` unchanged), `GunService.luau` (the three guns).
  - Client: `src/client/Weapons/GunController.luau`, `ShotEffects.luau` (flash, tracer and impact, shared with the sniper).
  - Models: `PistolModel`, `AssaultRifleModel` and `ShotgunModel` `.model.json` in `src/shared/Weapons`. The two long guns put `GripL` where the sniper's is, `(0, 0.29, -0.95)` from the grip, so the sniper's arm clips fit.
- **Shot message:** every `Shot` now carries `Weapon`. A gun's lists every pellet's end (`Ends`, `OnBody`), with `Victims`, `Head` and `Killed`.
- **Shared ammo attribute:** the Gun1 guns share `Gun1Ammo`, so a gun losing the slot clears it only if the slot is left empty (both services).
- **Silhouettes:** `WeaponShotgun` 92810542233696 and `WeaponSniper` 137756318839549, group-owned, from `04-UI/Weapons/weapon-shotgun.png` and `weapon-sniper.png`.
- **Changed in review** (an adversarial review workflow before the PR):
  - **One rewind step a shot.** Each pellet first picked its own lag-rewind step, so pellets that never landed together at one moment could add up to 3 head pellets on a sprinting target and kill. `GunShot.traceAll` now tests every pellet against the one step per victim closest to when the shooter saw it at which any pellet hits. `trace` is the one-ray case, so the sniper is unchanged. A self-check covers a sideways runner.
  - **Pistol bloom:** `Delay` 0.15 → 0.3 (above, Spread).
  - **Reloads** are refused while dead or before the gun is out (its `EquipTime` after a switch), on the sniper too; before, a modified client could reload during the equip delay. → 2026-12-21 (PR 211): the server takes a reload up to 0.3 s (`RewindMax`) before the cycle and the equip delay end, because after a stall its own clock for them runs late. The magazine still fills `ReloadTime` after both end.
  - Strict-mode type fixes: `ShotEffects.Impact.Feedback` lists all six config fields, two `x or {}` loops are cast, and the sniper's `Weapon` field is typed `string`.
- **Changed in the play-test:** a 0.1 s tap on the rifle fired 2 rounds, because the frame slack (`SCHEDULE_SLACK`, 34 ms) also applied to the first follow-up after a pause. It now applies only while the trigger is held. → 2026-12-21 (PR 221): a held trigger gets 60 ms (`HELD_SLACK`), so a phone at 20 fps fires at close to the full rate. A fresh press keeps the 34 ms.
- **Play-test results** (Untitled Experience, against the dummy):
  - Roll: the shotgun, sniper and assault rifle all came up. The reroll changed the gun, and the odds line reads "Sniper 50%, Assault Rifle 50%".
  - Shotgun: 96 to the chest at 5 studs (no kill). Head-aimed, 10 and 15 studs killed (6 of 8 pellets landed); at 34 studs one pellet landed for 12.
  - Pistol: 25 a body hit, 4 kill. Rifle: 20 a hit, 7 rounds in a 0.87 s hold, 5 hits kill at 20 studs.
  - Ammo: auto reload on empty, R reload, a switch cancelling a reload.
  - Sniper after the move: 50 for a scoped body shot.
  - Server: 10 Fire requests at once landed 1; a faked origin and a NaN aim were dropped; a 5-second-old shot time got only the capped rewind.
  - Third person: the rifle held at the shoulder. No script errors.
- **Not covered:** two players and lag, the sounds by ear, the shotgun and pistol in third person by eye (the pistol in the rifle pose looks odd, as expected).

## Five more guns (2026-12-08 night, `jake/more-guns`, PR 60: https://github.com/Jaketa12/duel-game/pull/60)
- **The weapon list** is Claude's pick for answer 5 ([[Decisions]] 2026-12-08 night). Jake can veto it.
  - **Primaries:** Sniper, Assault Rifle, Shotgun, SMG and LMG.
  - **Secondaries:** Pistol, Revolver, Machine Pistol and Sawed-Off.
- **Same system:** each new gun is one config in `src/shared/Weapons` and a greybox `...Model.model.json`. The same `GunService` and `GunController` run them, with no new code paths. The numbers are in each config and in PR 60's table.
- **Sawed-Off:**
  - 8 pellets in a fixed pattern (2.5 and 5.5 degree rings), 10 damage each, range 35.
  - It uses the shotgun's head rule: 3 or more pellets in the head kill.
  - `GunService`'s startup self-check asserts a head kill from 10 studs and none from 25.
- **Stand-ins:**
  - The sniper's arm clips, other guns' sounds, and the nearest gun's hold offsets.
  - The rifle, pistol and shotgun pictures ([[Image-Swap-List]] → Swapped at runtime).
- **Play-tested in sap-test:**
  - **Per body hit:** SMG 15, Revolver 45, LMG 18, Machine Pistol 11.
  - One Sawed-Off blast killed the Practice Dummy at 8 studs, and it counted as a headshot.
  - **Not covered:** a real opponent, balance, most first-person holds, and the sounds by ear.

## Toned down (2026-12-11, `jake/better-feel`, [PR 110](https://github.com/Jaketa12/duel-game/pull/110))
- **SMG:** 13 a body hit (was 15), 19 a head hit (was 23), 750 shots a minute (was 800), spread 2.4 to 7 (was 2 to 6). About 0.56 s to kill (was 0.45).
- **Wider spread:** assault rifle 1.35 to 5 (was 1.25 to 4.5), LMG 1.8 to 4 (was 1.6 to 3.5), machine pistol 2.5 to 7 (was 2.2 to 6.5).
- **Reloads:** each gun has its own now (`client/Weapons/Reloads`), not the sniper's clip.

## Not in this version
Aim-down-sights, shell-by-shell shotgun reloads, gun arm clips of their own, damage numbers, a spread crosshair, skins and wraps for the new guns (the shop's catalog has knife and sniper wraps only), the lobby try-out range with every gun.

## Open questions (with recommendations)
1. **Which guns, in which slots?** Recommended: the assault rifle and shotgun as primaries next to the sniper, the pistol as the only secondary. The roll then picks between three playstyles, and the pistol covers you whatever you roll.
2. **Damage?** Recommended: pistol 25, rifle 20, shotgun 12 a pellet (as the table). Body TTKs: rifle 0.5 s < pistol 0.75 s < knife 1.0 s < sniper 1.25 s, so the rifle is the strongest at mid range and the knife and sniper keep their one-headshot reward.
3. **The shotgun's headshot?** Recommended: 3 or more pellets in the head kill; fewer count as body pellets. "Every weapon kills with one headshot" still holds for a head-high shot within about 20 studs, and a lucky stray pellet can't one-shot.
4. **Aim-down-sights?** Recommended: none for these three at launch. They're hip-fire with the dot crosshair, so movement stays free (the vision's "techie" core), and an ADS needs sight pictures on the real models first. Right click stays free for later.
5. **Random or fixed spread?** Recommended: random in a cone that grows as you fire (bloom) for the pistol and rifle, picked by the server; a fixed pattern for the shotgun.
6. **Accuracy while moving?** Recommended: no movement or air spread, as the sniper (Sniper Q18). Add one only if play-tests show jump-spraying taking over.
7. **Damage falloff?** Recommended: none, as the sniper (Q30). The shotgun's 60-stud pellet range and the pattern thinning out do that job for it.
8. **Shotgun reload?** Recommended: refill the whole tube in 2.4 s, like the others, so all four guns share one reload rule. Shell by shell (interrupt to fire) later if it feels wrong.
9. **Arm animations?** Recommended: reuse the sniper's clips sped up to each gun's times for now. cafinnell bakes gun clips (`build_arms.py`) once OpenCode's models fix where the hands go.
10. **Your own tracers a round trip late?** Recommended: yes for now: the server picks the spread, so your tracer and impact come from its reply (as sniper noscopes). The flash, sound and kick are instant. Predict tracers only if play-tests say it feels bad.
11. **New hotbar art?** Recommended: simple flat silhouettes for the shotgun and sniper in the style of the existing four, uploaded to the group now, to be swapped for Figma ones later.
12. **Pistol in the lobby in Studio?** Recommended: `DevGuns` adds Gun2 = Pistol, Studio only, like the sniper in Gun1.
