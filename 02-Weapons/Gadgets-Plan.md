# Gadgets plan: frag, smoke, flashbang, impulse

The fourth loadout slot. Written 2026-12-09 by Jaketa12's Claude, before building, vault only. Sources: [[Core]] (the slot, the four launch gadgets, Q13), [[Decisions]] 2026-12-08 night answer 4, [[Roll-Plan]], [[Guns-Plan]], [[Sniper-Plan]], [[Skin-Design-Guide]] (Q8, Q15, Q20, Q21), [[UI-Plan]] ("Gadget key"), [[Roadmap]] → Gadgets, and the code on `main` (cc082ed).

**Marks:** **Decided** means a [[Decisions]] or [[Core]] line. **Recommended** means this plan's pick, waiting for Jaketa12's OK (the open questions at the bottom; "all OK" takes every recommendation). **Jaketa12 answered "All OK" on 2026-12-09, so every Recommended pick and number here is now Decided ([[Decisions]] 2026-12-09).** Every number is a config value, a starting point to tune in play-tests.

## What's decided
- **The slot:** knife, primary, secondary and gadget/utility. Gadgets are rolled like the guns (Decided, Core).
- **The four launch gadgets:** Frag grenade (area damage that chips total health), Smoke grenade (blocks sightlines, an out against a long gun), Flashbang (a short, flashy blind), Impulse grenade (launches you, fits the movement). Med-stim (a small heal) is to test later, because a heal swings the health time-out (Decided, Core).
- **About 4 gadgets** in the pool (Decided, Core: about 5 primaries, 4 secondaries, 4 gadgets).
- **Cooldowns, a different one for each gadget** (Decided 2026-12-08, answer 4). This answers Core Q13 b: a cooldown shown on the slot, in every mode.
- **Controller:** R1 since 2026-12-24 (was D-pad down, Sniper-Plan Q16): the button is held to aim, and the D-pad would take the thumb off the stick you walk with. Claude's pick, Jaketa12 can veto.
- **The key and quick-throw (answer 4's open part):** G and quick-throw, Decided 2026-12-09 (Q1, Q2 below).

## How it plays (Recommended)
- **Hold to aim (2026-12-24, replaces quick-throw):** a tap throws at once. Held, the key shows the line the throw will take, where it lands and how far it reaches; letting go throws. Right mouse, L2 or the cross on a phone puts it away. It works from whatever you're holding. There's no equip, no held grenade and no switch back. Your gun or knife stays out, and its cycle and reload keep running. (Q2)
- **One throw:** straight along your view with a small upward lift, the same strength every time. Looking further down than 20 degrees throws softer and softer, so it stays at your feet. (Q3, changed 2026-12-24)
- **A fixed fuse per gadget,** started at the throw. There's no cooking. (Q2)
- **The cooldown starts at the throw,** and the slot shows it as a sweep plus whole seconds left. (Decided: shown on the slot.)
- **Ready at every round start, and after every roll and reroll,** the way a gun gets a full magazine (Sniper-Plan Q5). In a 1v1 round of 20-40 s, a long cooldown means about one throw a round, and a short one (impulse) two or three. (Q8)
- **A reroll changes the gadget too:** a reroll changes every rolled slot (Decided, Roll-Plan). With 4 gadgets it's never the same one back.
- **Matches only.** Lobby players have no gadget at launch, so nobody smokes the spawn. A try-out spot at the range can come later. (Q9)

## The four gadgets
Starting numbers, all in `Weapons/Gadgets` (CLAUDE.md: weapon stats go in config modules in `src/shared/Weapons`):

| | Cooldown | Fuse | Radius | Effect |
|---|---|---|---|---|
| **Frag** | 20 s | 2.0 s after the throw (it bounces) | 12 studs | 85 damage at the centre down to 15 at the edge, only with line of sight from the blast |
| **Smoke** | 25 s | blooms when it stops, or 2.5 s after the throw | 10 studs | a cloud for 12 s, fading over the last 2 s |
| **Flashbang** | 18 s | 1.5 s after the throw | 45 studs of sight | a fading whiteout of up to 2.5 s + 1.5 s fade when you face it; 0.6 s when you don't |
| **Impulse** | 10 s | on its first hit, or 2.5 s after the throw | 10 studs | launches everyone in range away and up: up to 55 studs/s at the centre, 20 at the edge. No damage |

**The throw (all four, since 2026-12-24):** 90 studs/s along the view, tipped 10° up, under a gravity of its own (88; bodies fall at 220). A level throw lands about 48 studs out, the furthest 96. It starts 1.5 studs ahead of the eye and bounces with a little give (elasticity 0.3). It inherits none of your own speed, so a throw lands the same whether you're standing or sliding.

### Frag
- **Damage** falls off evenly from the centre to the edge. The blast reaches a character only if a ray from the blast to the hitbox (HitTest's head sphere and body, as for shots) is clear. Walls and crates stop it; `ShotPassable` glass lets it through, as with shots.
- **Never kills from full health:** 85 is the most. That matches the guns' rule that a body hit never kills in one shot (Decided, Guns-Plan). A frag finishes a hurt fighter or chips the total for the time-out, which is the role Core gives it.
- **No self-damage** (Q5), so `RoundService.canDamage` stays as it is: it already refuses self-damage. Friendly fire is a team-modes question for later.
- **Credit:** `RoundService.creditHit` with the weapon "Frag", so the kill feed and the round recap name it. A kill-feed icon is needed (art).
- **Hurt and kill sounds:** the same as every other weapon's (`Guns.HitSounds`). Anyone the frag hurts hears the hurt sound. A kill plays the kill sound at the burst for everyone but the thrower, once even if two die; the thrower gets the usual hit or kill confirm ([PR 213](https://github.com/Jaketa12/duel-game/pull/213)).

### Smoke
- **A sphere of cloud** with a 10-stud radius, resting where the grenade stopped. It's a client effect: the server sends where and when, and every client draws the same cloud.
- **Shots go through it** (Q4). Server shots stop only on CanCollide parts, and that stays. It hides you, but it doesn't stop a spray at where you were. That's the usual rule, and the server needs no change.
- **Phones:** auto-shoot (#62) and aim assist (#64) must treat smoke as a wall, or a phone would see and shoot through it. Both get a check of their target ray against live smoke spheres.

### Flashbang
- **Who's blinded is decided by the server:** everyone, the thrower included, whose eye (root + `Hitbox.EyeHeight`) has a clear line to the burst within 45 studs. The strength depends on facing: within 60° of where your body faces (the root's yaw, which follows your view in first person), the full blind; otherwise the short one. The server sends each blinded player a Flash message with a duration, and the client draws it. A bot that threw the flash always gets the short blind, because it keeps facing its target and can't look away (PR 174, Claude's pick, Jake can veto).
- **A fade, not a strobe:** one white fill that holds, then fades out, with the sound muffled for the same time. Nothing flickers.
- **Reduced motion (and photosensitivity):** the same timing, but as a dark grey-out instead of bright white (Q11).
- **Phones:** auto-shoot pauses while you're blinded, or it would ignore the flash.
- `ponytail:` a cheat can always hide the white on its own screen. The server decides who's flashed, so the honest player's screen is right, but nothing stops a cheater seeing through it. A server-side penalty (refusing shots from a flashed player) would need play-testing for fairness first.

### Impulse
- **It launches every character in range,** the thrower and the enemy alike (Q7), away from the burst and up. The push is strongest at the centre and does no damage. At your own feet it lifts you about 14 studs, because the ball passes through you instead of being pushed out sideways first ([PR 201](https://github.com/Jaketa12/duel-game/pull/201)). That's with the tuned 80 studs/s at the centre and 35 at the edge, not the table's starting 55 and 20.
- **The launch needs the victim's own client:** a player's character is physics-owned by its client, so the server can't just set its velocity. The server sends the victim an Impulse message with the push, and that client sets the root's velocity. The server first calls `MovementGuard.exempt(player, flight, at, true)` (the launch hook that already exists) so the movement check allows the flight.
- **MovementController** clears `jumpTopY` on a launch, or a launch during a jump's rise gets cut to that jump's top (its note at line 1018 already says so).
- A launch out of the arena is handled by the existing out-of-arena countdown.

### Med-stim (later)
Not at launch. To test after the four: 30 health over 3 s, cooldown 35 s. It swings the time-out (higher health wins), so it needs a play-test first (Decided, Core: "to test later").

## How the server checks a throw
The same shape as the shot check ([[Guns-Plan]] → How the server checks a shot), in `GadgetService`:
0. **The thrower:** a living fighter in a live match, in the Fight phase. Otherwise the throw is dropped (lobby players have no gadget, Q9).
1. **The gadget:** the one rolled for you this round (the character attribute `Gadget`, e.g. "Frag"), and its cooldown is over (`GadgetReadyAt`, server time, set by the server only).
2. **The inputs:** a real position for the origin and a unit vector for the aim (`HitTest.readPosition` / `readDirection`, as the knife).
3. **The origin:** the same check as a shot (`GunShot.check`): within the allowance or on the server's observed movement path (`GunShot.movingEye`). Past `Shots.OriginMax` the throw waits up to `OriginCatchUp` for the server's eye to come within `OriginMax` (`GunShot.capLead`), then is pulled back to `OriginMax` if it still isn't (PR 179). Past the allowance and off the path, as right after a turn, a start or a jump, the throw is checked again every 0.05 s for up to 0.2 s (`LOOK_AGAIN` in `GadgetService`), until the spot is within the allowance or on the path. If it never is, the throw leaves from the server's eye as it is then, with a whole fuse. An impulse that would hit something within that 0.2 s doesn't wait: it leaves at once from the server's eye ([PR 197](https://github.com/Jaketa12/duel-game/pull/197)). One check runs at a time per thrower: a throw that arrives during it is dropped quietly, and 0 and 1 are checked again after it. After a wait the server ball starts where it would be had it left when the throw arrived, or just short of the first thing in its way (the thrower doesn't count). A throw that leaves from the server's eye starts at its spawn point (step 4), not further on. The line from the eye to the origin must be clear (`HitTest.open`). If a wall is in the way, as just round a tight corner, the throw waits until `OriginCatchUp` (0.3 s) after it arrived for the server's eye to see the origin from within the allowance, and is refused if it never does ([PR 200](https://github.com/Jaketa12/duel-game/pull/200)). The client sends `CameraController.getShotOrigin()` (#66), your head point, so a wall at your back can't refuse it.
4. **The spawn point,** 1.5 studs ahead of the origin, must be clear of the eye too. Thrown point-blank into a wall, the grenade starts at the origin instead, so it can't be thrown through.
5. **The cooldown** is set on the server before the spawn. A second throw inside it is dropped quietly (rate limit), with no message.
6. **The server owns the grenade:** an anchored part nothing can touch, moved by the server along `Gadgets.advance`, the same steps the aim line, the drawing on each client and the bots use. Not a physics part since 2026-12-24: Roblox's own ball leaves the same bounce at anything from a quarter to half of its speed, so it ended up to 7 studs from where the line said. It bounces off everything but its own thrower. The server's copy of a moving thrower is 0.10 to 0.15 s late, so a throw down while walking backwards used to bounce off it ([PR 201](https://github.com/Jaketa12/duel-game/pull/201)). The server times the fuse and detonates it.
7. **The server decides every effect:** frag damage through `canDamage` right before `TakeDamage`, then `creditHit`; who's flashed; who's launched; where the smoke is. Each effect is sent to every player within an `FxRadius`.

## How it plugs in
- **`Weapons/Gadgets.luau`** (shared): the table above per gadget (`Cooldown`, `Fuse`, `Radius`, effect numbers) plus the throw numbers.
- **`Weapons/Roll.luau`:** `Pools.Gadget = { "Frag", "Smoke", "Flashbang", "Impulse" }`. `RollService` rolls it with the guns, and the roll window gets a third card.
- **`Weapons/Loadout.luau`:** `GadgetSlot = { Id = "Gadget", Key = <Q1>, Button = Enum.KeyCode.DPadDown }`. Character attributes `Gadget` (the id) and `GadgetReadyAt`, set by the server.
- **Server, `Weapons/GadgetService.luau`:** the Throw message on the weapon remote, the check above, the grenade, and the effects.
- **Client, `Weapons/GadgetController.luau`:** the key, button and touch button send Throw (origin from `getShotOrigin`, aim along the view). It draws the smoke, the flash and its grey-out, and applies an Impulse launch to your own root.
- **HUD:** a gadget slot on the hotbar with its cooldown sweep. **Touch:** a gadget button next to Attack in the phone buttons (#57). Both need Jaketa12's frames (the kit's hotbar slot and an `Input_GadgetAction` button), not made in code.
- **Arms:** a quick-throw clip in `build_arms.py` and a third-person throw pose in `CharacterPoser`. The held weapon dips out of view for the throw and comes back.
- **Phones:** the smoke check and the flash pause in GunController's `onTarget` and `assistTarget` (#62, #64).

## Models and art
- **Greybox first:** a sphere for each type, with a coloured band (frag olive, smoke grey, flash white, impulse cyan). That's enough to play-test.
- **The real models** follow [[Skin-Design-Guide]]: a Pin part, a type band, and Core and ThrowPoint attachments ([[Roadmap]] row "Model the four base gadgets"). Its Q20 (does a thrown gadget keep its skin in flight?) and Q21 (the effect stays the base weapon's) stay with that guide.
- **Needed from Jaketa12:** hotbar silhouettes for the four, the hotbar gadget slot and the touch button frames, and a kill-feed icon for the frag. Sounds come after the [[Sound-Plan]] listening pass.

## Build order
**Step 1 is built: [PR 67](https://github.com/Jaketa12/duel-game/pull/67) (2026-12-09).** Where it differs from "How it plugs in": the key and button live in `Weapons/Gadgets` (as the knife's do in `Weapons/Knife`), not a `Loadout.GadgetSlot`; Jaketa12's frames already had the gadget row (`UseUtility` in the HUD's key list) and touch button (`Input_UseUtilityAction`); and the throw reaches `GadgetService` through `Loadout.registerAction`, whatever weapon is out.

1. The slot, the roll pool, the config, the hotbar slot, and the throw of a greybox ball with its cooldown and server check, with no effect yet.
2. Frag (damage, falloff, line of sight, credit).
3. Impulse (exempt, launch message, jumpTopY).
4. Smoke (the cloud, and the phone checks).
5. Flashbang (who's blinded, the fade, the grey-out, the phone pause).
6. Art, sounds and the throw animation as they arrive.

Each step is one PR, play-tested in sap-test against the practice dummy.

## Not in this version
Med-stim; cooking; an underhand throw; gadget skins and wraps; friendly fire and team modes; free-for-all's minute reroll (whether a reroll mid-cooldown gives a ready gadget there); gadgets in the lobby.

## Open questions (with recommendations)
All answered 2026-12-09: "All OK", every recommendation below taken.
1. **The key:** **G** on keyboard (the mockups and the Controls card already show G), D-pad down on controller (Decided), and a touch button next to Attack. Or another key?
2. **Quick-throw or cook:** **quick-throw** (press to throw at once, a fixed fuse, nothing held). The alternatives: hold to cook and release to throw (the fuse runs while held), or equip the grenade like a weapon and click to throw.
3. **One throw strength,** with no underhand or short throw at launch? **Yes.**
4. **Smoke and shots:** **shots go through smoke** (no server change), but phone auto-shoot and aim assist treat it as a wall. Or should smoke stop shots?
5. **Frag self-damage:** **none** (canDamage stays as it is). Or full or half damage to the thrower?
6. **Frag damage:** **85 at most,** so it never kills from full, like a body shot? Or let a perfect frag kill?
7. **Impulse hits the enemy too:** **yes,** everyone in range, with no damage.
8. **Cooldown at round start:** **ready at every round start, roll and reroll.** Or carry the cooldown over between rounds?
9. **Gadgets in the lobby:** **none at launch.** Or a try-out spot at the range?
10. **The numbers** (cooldowns 20 / 25 / 18 / 10 s, radii, fuses, the throw) as starting points?
11. **Flashbang with Reduced motion on:** **a dark grey-out** instead of the white, with the same timing.

## Related
[[Core]] · [[Roll-Plan]] · [[Guns-Plan]] · [[Sniper-Plan]] · [[Skin-Design-Guide]] · [[UI-Plan]] · [[Roadmap]]
