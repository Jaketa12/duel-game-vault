# Sniper plan

**Status:** draft by Claude on 2026-12-02, not approved. No code. Building starts only after the knife PR (the loadout layer, the `Weapon` remote and the hit test), PR #2 (rounds), PR #3 (arms), PR #6 (menus: settings and `MenuOpen`) and `jake/match-hud` (crosshair and hotbar) are all merged into `main`. Task: [[Tasks]] → Sniper plan (@Jaketa12, Claude). Pattern: [[Knife-Plan]].

**Marks:** **Decided** means it's recorded in [[Decisions]] or [[Core]]. **Recommended** means Claude's pick, pending Jaketa12's OK; every one is also listed under "Open questions". **reading:** means a reading to confirm. Numbers from other games are from memory, not checked against patch notes. Line numbers and names from other branches are from the heads on 2026-12-02 (`friend/rounds` c78b994, `friend/arms` 3ad9a74, `jake/menus` 289aa36) and will move.

The sniper is a scoped, bolt-action, hitscan gun. Recommended: a primary, in gun slot 1 (no weapon list exists yet; the only trace is the skin guide's "Meridian Tube" concept, tagged "weapon list pending"). Its job is long sightlines: the zoom makes a small head hittable far away. It isn't the only one-shot weapon, because every weapon kills with one headshot (Decided).

What keeps it fair:
- A body hit never kills, because only headshots kill in one shot (Decided). Recommended body damage: 80.
- Every shot unscopes you, and the bolt takes 1.25 s (Recommended).
- The scope glints at the player it points at, everyone sees the tracer, and the shot is heard across the map (Recommended).
- Smoke is "an out against a long gun" (Decided, [[Core]]). A counter for every perch (a flank, a broken sightline, cover below) is a suggestion only ([[RV-Dockyard-Rooftop-Sniper-Overlook]]). Anything 9 studs or higher can't be reached (Decided 2026-12-02), so those spots are never perches.
- The server checks every shot (Decided: the server validates every hit).

## Before any code (after the merges)
1. Run `git pull` in `vault/` and re-read Handoff, Tasks and Decisions. Pull `main` and cut `jake/sniper` from it.
2. Read the merged knife code. Every name here that comes from [[Knife-Plan]] (`Loadout.isOut`, `Loadout.setGun`, `KnifeService`, `LoadoutController`, the `Weapon` remote, the hit test) may have changed.
3. Get answers to the open questions below, at least 1, 2, 3, 4, 8 and 17. Record them in [[Decisions]].
4. Ask cafinnell for the three hooks below: `CameraController.setZoom`, `MovementController.setScoped` and `Viewmodel.setHidden` plus the rifle hold and clips. They're his files. If he'd rather add them himself, wait for that.
5. Check whether Roblox's Server Authority mode (an early-access beta in 2025) is out and offers hit rewind. If it does, read it before building "Lag rewind". Claude isn't sure of its status.

## What the player gets
- **Slot:** the sniper sits in gun slot 1, key **1** ("keys 1 and 2: primary and secondary", Decided 2026-12-01). The knife stays on **Q** / **D-pad up** (Decided).
- **Fire:** left click or R2, the same buttons as the knife swing. One press, one shot.
- **Scope:** hold right click or L2. Right click was kept free for guns (Decided 2026-12-01). Release to unscope.
- **Reload:** R, or X on a controller. It also reloads by itself when the magazine runs out.
- **Damage:** a headshot kills (Decided). A body hit does 80, so two body hits kill, and one body hit plus one knife hit (35) kills.
- **Bolt:** 1.25 s between shots. Each shot unscopes you. If you still hold scope, it scopes back in when the bolt finishes.
- **Equip:** every switch plays the equip move and sound, then `EquipTime` (Decided for every weapon). Recommended: 0.75 s for the sniper.
- **Not in this version:** a second zoom level, bullet drop, wallbangs, damage falloff, leg damage, shell casings, near-miss whizz, kill cam.

## Slots, equipping and how the sniper plugs in
It follows the weapon module contract in [[Knife-Plan]] → "Slots, equipping and how guns plug in". Nothing in the knife changes.
- **Config:** `src/shared/Weapons/Sniper.luau`. Register the sniper in both loadout modules' weapon tables.
- **Filling the slot:** `Loadout.setGun(model, "Gun1", "Sniper")`, added in this PR (the knife plan left it for the first gun).
  - The roll doesn't exist yet (`RollTime = 0`). Until it does, `Loadout.DevGuns = { Gun1 = "Sniper" }` fills slot 1 on every spawn, in Studio only.
  - The lobby target dummy can be shot through `DevGuns`, using `canDamage`'s `TrainingDummy` case.
- **On spawn:** the first filled gun slot comes out (knife plan), so the sniper comes out, with a full magazine and unscoped.
- **Client:** `SniperController` has `equip()` and `unequip()`, and listens for fire, scope and reload only while the sniper is out. `unequip()` unscopes and cancels a reload.
- **Server:** `SniperService` has `attach(model)` (the world rifle) and `onAction(character, action, ...)`. Loadout only routes actions to the weapon that's out.
- **Remote:** the knife's one `Weapon` RemoteEvent. New actions: `("Scope", on)`, `("Fire", origin, aim, scoped, shotTime)` and `("Reload")`. Server → client: `{ Type = "Shot", ... }` (step 12 below).
- **Slot ids:** the Hotbar and the knife plan use `Gun1` / `Gun2`; the Loadout screen's `FakeData.SlotId` uses `Primary` / `Secondary`. Recommended: `Gun1` is the primary and `Gun2` the secondary, and the Loadout screen maps them.
- **Hotbar:** the match HUD calls the existing `Hotbar` component's `setSlot("Gun1", { weapon = "Sniper", image = Theme.Images.WeaponSniper, ammo = n })`.
  - The ammo is a server-set `Gun1Ammo` attribute on the character. The Hotbar shows only the magazine number, which fits an unlimited reserve.
  - `Theme.Images` has no sniper silhouette (only grenade, knife, pistol and rifle), and `Weapon.Kind` has no `Sniper`. Add `WeaponSniper` from a Figma "Weapon/Sniper" frame like the others. Until then the slot shows `WeaponRifle`.
- **Controller buttons for gun slots** were left "picked when guns exist" (knife plan). Recommended: D-pad left for slot 1 and D-pad right for slot 2, in `Loadout.luau`. A, B and L3 are movement, and X is reload.

## canDamage gates every hit
- Same rule as the knife (approved with the knife plan; [[Rounds]] → For weapons): every possible victim passes `RoundService.canDamage(attackerCharacter, victimCharacter)` right before `Humanoid:TakeDamage`, with nothing that yields in between.
- **Startup:** `Main.server` calls `SniperService.start(RoundService.canDamage)` next to `KnifeService.start`. Until then the gate denies everything. SniperService never requires RoundService.
- **Nothing new in `canDamage`.** It covers 1v1 fights and the lobby target dummy. Team modes and free-for-all aren't in it yet (see "Known limits").
- **Final check:** after building, `TakeDamage` appears only in `KnifeService` and `SniperService`.

## How the server checks a shot
**What the client sends, and why it's more than a direction.** [[Rounds]] says "the client sends only a look direction". A sniper can't work that way (Recommended change, open question 17):
- **Origin:** the server's copy of a moving shooter is behind them. A sliding shooter at 50 studs/s with 100 ms of lag is about 2.5 studs back on the server. A ray from there, parallel to the aim, misses a 0.7-radius head at any range. So the client sends its camera position, and the server checks it.
- **Shot time:** the shooter aims at where they saw the victim, which is in the past. So the client sends `workspace:GetServerTimeNow()` at the moment it fired, and the server clamps it.
- **Scoped:** which accuracy the client used. The server only accepts `true` if its own timing agrees.
- Never a victim, a hit point, damage or a headshot flag.

The server runs these steps in order, with no yields:

0. **Attacker:** the sender's `player.Character` (never a model from the client), alive, with a HumanoidRootPart. Otherwise drop.
1. **Count the shot:** add one to this character's fire count, even if a later step drops it. The spread uses the count.
2. **Sniper out:** `Loadout.isOut(attacker, "Sniper")`: it's the slot that's out and its equip delay has passed. Otherwise drop.
3. **Inputs:** `origin` is a finite Vector3. `aim` is finite with length 0.9 to 1.1, then normalised (the knife's `readDirection`). `scoped` is a boolean. `shotTime` is a finite number. Otherwise drop.
4. **Ammo:** not reloading, and the magazine isn't empty. Otherwise drop.
5. **Bolt, on a schedule** (the knife's rule): drop if `now < nextAt − Tolerance`, otherwise `nextAt = max(now, nextAt) + Cycle`. A miss uses the bolt too. The magazine goes down by one. The table is weak-keyed by model.
6. **Origin and the server's eye:**
   - The server's eye is `root.Position + Vector3.yAxis * EyeHeight`. A world-up offset, never `root.CFrame * offset`, and never the Head part.
   - The origin must be within `OriginTolerance` (3 studs) of that eye.
   - Line of sight starts at the server's own eye: root → eye and eye → origin must both be clear, so the origin can't sit through a ceiling or a wall.
7. **Accuracy:** scoped only if the client says so and the server agrees: it has the shooter scoped, and `now − ScopedSince ≥ ScopeInTime − Tolerance`. Otherwise the spread for this shot's count is applied to `aim` ("Spread" below). Then the server unscopes the shooter (every shot unscopes).
8. **World ray:** `workspace:Raycast(origin, direction * MaxRange, params)`.
   - `FilterType = Exclude`, with every character and dummy in the list. Characters are tested as fixed hitboxes in step 9, so hats and held weapons never block or catch shots.
   - `RespectCanCollide = true`, so walls, crates and the arena barrier stop it. Decorations with CanCollide off don't.
   - It gives `worldDistance`, or `MaxRange` (the range limit) when it hits nothing.
9. **Hitboxes, rewound:** the knife's fixed head sphere and body capsule (Decided: a fixed-size head hitbox), at the rewound positions from "Lag rewind".
   - Every character is tested, not only the ones `canDamage` allows, so a non-target in the way blocks the shot.
   - The nearest entry along the ray, closer than `worldDistance`, is the hit. Head or body is whichever the ray enters first (the knife's rule).
   - No near-miss allowance: the body capsule is `TorsoRadius` (1.0), not the knife's `BodyRadius`. At range a near-miss allowance acts like aim assist.
10. **Back-check:** a clear ray from the hit point back to the origin. It catches an origin hidden inside a wall, since a ray that starts inside a part doesn't detect it.
11. **Gate and damage:** `canDamage(attacker, victim)`, then straight away `TakeDamage(Humanoid.MaxHealth)` for a head or `TakeDamage(BodyDamage)` for a body. Damage only comes from config and is never negative, since a negative TakeDamage heals.
12. **Tell clients:** `{ Type = "Shot", Attacker, From = origin, To = hit point, Victim?, Head?, Killed? }` on the `Weapon` remote, to every player within `FxRadius`. Every field is set by the server.

**Scope requests:** `("Scope", true)` is accepted only while the sniper is out, not reloading, and the bolt is done (`now ≥ nextAt − Tolerance`). It sets `ScopedSince = now` and a server `Scoped` attribute on the character, which other clients use for the glint. `("Scope", false)` always clears both.

**Rate limit:** Equip, Scope, Fire and Reload together are capped at `MaxActionsPerSecond` (20) per player, like `RoundRequest`'s budget.

## Spread (noscopes)
Recommended. The spread can't be left to the client: a cheat would just send a perfect direction. Spread picked only on the server would put the shooter's own tracer in the wrong place.
- **A shared seed:** the server sets a random integer `SpreadSeed` attribute on each new character.
- **A shared count:** the client counts every Fire it sends, and the server counts every Fire it receives for that character (step 1). RemoteEvents from one client arrive in order, so the counts match.
- **One shared function:** `src/shared/Weapons/Spread.luau`, `Spread.apply(aim, seed, count, coneDegrees)`. It builds `Random.new(seed + count)` and picks an even point inside the cone, so the client and the server get the same direction.
- **The client sends the aim before spread**, and the server applies it. A cheat can't remove it. It could predict it and aim around it, but that needs an aimbot, which nothing server-side stops anyway.
- The module carries one small `assert` self-check: the same inputs give the same direction, and it stays inside the cone.

## Lag rewind
Recommended (open question 11). Without it, a 100 ms player shooting a target sprinting at 26 studs/s aims 2.6 studs behind where the server has them, and 4 to 5 studs behind a slider. A 0.7-radius head is unhittable. The knife got away without rewind thanks to short range and a generous hitbox.
- **Positions:** `MovementGuard` already keeps every player's root samples for 3.5 s, but they're private (`Track.Samples`). Add one read-only call: `MovementGuard.positionAt(player, clockTime): Vector3?`, interpolating between the two samples around that time. Nil when there's no track.
- **Which moment:** `age = workspace:GetServerTimeNow() − shotTime`, clamped to 0 .. `RewindMax`. Then `seenAt = os.clock() − age − InterpDelay`. The samples use `os.clock()`, so the server converts through the age.
- **The test:** each victim's head and body at roots from `seenAt − RewindSlack` to `seenAt + RewindSlack`, in 7 steps. A head entry at any step is a headshot; otherwise a body entry is a body hit. A `ponytail:` comment there says it's generous to the shooter by up to 2 × `RewindSlack`, to narrow if play-tests show hits behind targets.
- **Not rewound:** the head's `SlideHeadBack` uses the victim's MoveState now, and dummies (no track) are tested where they are.
- **Numbers:** `RewindMax` 0.3 s caps how long after reaching cover a victim can be hit. `InterpDelay` and `RewindSlack` (0.05 s each) are guesses, because Roblox doesn't document how far behind it draws other players. Measure them in the lag play-test.
- **Cost:** at most 7 steps × 2 shapes per character, plain math. Well under a millisecond even with 200 players.
- **Never move real character parts back** on the server. Each client owns its character's physics.
- **The knife should use the same call.** Its "Later → Lag rewind" window depends on what `Player:GetNetworkPing()` returns (round trip or one way, Claude isn't sure). The shot-time approach needs neither.

## Scope
All Recommended. ADS for guns is still open ([[_Feel]]); the only trace is PR #6's "ADS sensitivity" setting.
- **Zoom:** one level, about 4×. The vertical FOV goes from 80 (`Camera.BaseFov`) to `ZoomFov` 24, from `fov = 2 × atan(tan(40°) / zoom)`.
  - Why 4×: the head hitbox is 1.4 studs across. At 1080p that's about 9 px at 100 studs without zoom, and 36 px at 4×. Arena1v1 is 100 × 60, so its longest sightline is about 117 studs.
  - `ZoomFov` is fixed and ignores PR #6's FOV setting (70 to 100), so everyone's scoped view is the same (skin guide rule 8 asks the same of skins: same zoom, no wider view).
- **Scope-in time:** 0.3 s. The FOV eases to 24 while the rifle rises. When it finishes, the viewmodel hides and the overlay shows (0.05 s fade). The overlay showing is the cue that you're accurate. Competitive shooters sit at roughly 0.2 to 0.4 s.
- **Unscope:** instant. The FOV returns through the camera spring, the overlay hides and the viewmodel shows.
- **What unscopes you:** every shot, a reload, a switch, a vault or mantle, death, `Frozen`, the round ending, `MenuOpen` and `MovementInput.blocked()`.
- **Accuracy:** fully scoped, no spread: the shot goes through the reticle's centre. Anything else, a quickscope before 0.3 s included, spreads inside `UnscopedSpread` (4°): a 1.4-stud circle at 20 studs. A noscope still lands body hits up close.
- **Sensitivity:** mouse turning while scoped is scaled by `ScopedSensitivity` (0.25, one over the zoom) times PR #6's `AdsSensitivity` setting (the `SettingAdsSensitivity` player attribute, 0.1 to 1.1, default 0.8; nothing reads it yet).
  - Through `UserInputService.MouseDeltaSensitivity`, restored on every unscope. Claude is fairly sure the default camera honours it; check it in the play-test. If the Mouse sensitivity setting later uses the same property, both go through one place.
  - It doesn't touch gamepad or touch turning. Later, with platforms (Core Q11).
- **The camera owns the FOV.** `CameraController` writes `camera.FieldOfView` from its spring every frame, so a tween would be overwritten. New call (cafinnell's file): `CameraController.setZoom(fov: number?)`. With a number, the spring targets it, and the sprint and slide FOV kicks, bob, breathing sway, strafe roll and vault pitch fade to zero. With nil, everything comes back. The shot follows `getBaseCFrame()`, so any bob left on the scoped camera would put the reticle off the aim.
- **Overlay:** `SniperController` draws a ScreenGui at DisplayOrder 15, under RoundHud (20) and the hit marker (21).
  - Black with a round hole about 90% of the screen height, thin black crosshair lines and a centre dot. No mil-dots, since there's no bullet drop.
  - One uploaded image (a ring with a transparent centre) plus black Frames on the sides for wide screens. It goes in Figma first, like the other UI art.
  - The UI rule "Clear centre: only the dot crosshair and the hit marker go there" (UI-Plan) needs a written exception for the scope (open question 18).
  - While scoped, the client sets a local `Scoped` attribute on the LocalPlayer, and the match HUD hides its dot crosshair. The HP bar, timer, score, kill feed and hit marker stay.

## Damage and headshots
- **Headshot:** `Humanoid.MaxHealth`, not a setting (Decided: every weapon kills with one headshot).
- **Body:** 80 (Recommended). Max HP is 100 in practice (`RoundService` `DEFAULT_MAX_HEALTH`), but no decision fixes it. With 100, the rule "only headshots kill in one shot" sets the limits:
  - under 100, so a body hit never kills
  - 50 or more, so two body hits kill
  - 65 or more, so a body hit plus a knife hit (35) kills
  - For comparison: Counter-Strike's scout does about 88, its AWP about 115 (a body kill). Ours is a scout type, not an AWP type.
- **The time-out:** more health wins when time runs out, and there's no regen (Decided). One body hit is an 80-health lead, so a sniper who lands one and hides can win the time-out. Watch it in play-tests (open question 2).
- **No leg zone, no falloff, no wallbangs.** 80 at any range up to `MaxRange`. Every CanCollide part stops a shot; accessories don't.

## Fire rate, bolt and ammo
All Recommended.
- **Bolt:** 1.25 s shot to shot (the scout is about 1.25 s, the AWP about 1.46 s).
  - A scoped follow-up takes 1.55 s (1.25 + 0.3), because each shot unscopes you.
  - The fastest two-body-hit kill is 1.25 s. The knife's three body hits take 1.0 s.
- **Magazine:** 5 rounds, unlimited reserve. Core Q12 (limited reserve or not) is open. Rounds last 2 minutes and start with a full magazine, so a limited reserve adds HUD and pickups for little gain.
- **Reload:** 2.5 s, refilling the whole magazine at the end. It starts by itself after the bolt when the magazine is empty. A switch cancels it. An empty click plays dry fire.
- **No quickswap trick:** the bolt keeps counting while the sniper is away. Switching to the knife and back never skips it.
- **The server is the truth** for the magazine, the bolt and the reload. The client predicts them so they feel instant.

## Arms contract (first person)
From PR #3: `Viewmodel.play(name, speed?)`, `Viewmodel.getClipTiming(name)` and `Viewmodel.getGrip()` (the right hand's `RightGripAttachment`; look it up each time, since the arms are rebuilt). New clips are keyframed in `assets/arms/build_arms.py` and regenerated, never edited by hand ([[Arms]]). Ask cafinnell for:
- **Two hands:** a rifle hold with the left hand at the model's `GripL`. Today the arms have one right-hand grip and play one clip at a time, so the hold needs a looping idle clip or a pose layer. If neither can be done, stop and ask before writing code.
- **Clips:** `SniperEquip` (matching `EquipTime`), `SniperFire`, `SniperBolt` (matching `Cycle`), `SniperReload` (matching `ReloadTime`) and `SniperScopeIn` (0.3 s).
- **Hiding:** `Viewmodel.setHidden(on)`. The arms have only an internal hide for death today, and `update` shows them every frame. The rifle hides with them.
- **Known PR #3 issue:** a clip played while the arms are hidden is dropped (`Viewmodel.isShown()`, Handoff). Unscoping must replay the hold, or the arms come back empty-handed.
- **The rifle:** a clone of `SniperModel` under the camera, at `grip * GripOffset` every frame right after the arms update (the knife's rule; the arms step is `RenderPriority.Camera + 2`). No welds.
- **Framing:** low and right of centre, the centre clear ([[_Feel]]: "A scoped long gun sits low right and leaves the centre clear").

## Third person
- **World rifle:** `SniperService.attach(model)` puts a `SniperModel` clone on `RightHand.RightGripAttachment`, visible only while `Equipped` is `Sniper`. It re-attaches when CharacterSpawner swaps the body parts (the knife's code path).
- **Hold pose:** a CharacterPoser layer with both arms on the rifle while it's out. The slide, vault and mantle poses leave both arms alone while it plays. If PR #3 brings third-person animations, use those.
- **Glint (Recommended):** while a character's server `Scoped` attribute is true, other clients draw a small star at the rifle's `ScopeFront` attachment: a 32 px BillboardGui, sized in pixels, with `AlwaysOnTop` off so walls hide it. Only for viewers more than 40 studs away and within 20° of the shooter's aim. It comes from the server's scope state, so a cheat that hides its glint also loses scoped accuracy.
- **MovementGuard:** add any third-person sniper animation ids to its movement set, so `playingEmote` doesn't switch off the head and limb check (the knife plan's rule). The sniper moves no character, so it needs no `MovementGuard.exempt`. Any later knockback calls it right after the move.

## Movement
- **Aim:** `CameraController.getBaseCFrame()` (no bob, roll or vault pitch, the knife's rule). The origin is that CFrame's position.
- **While scoped (Recommended):**
  - Scoping stops a sprint, and you can't start one. Scoped walking is `ScopedWalkSpeed` 12 (walk 18, sprint 26).
  - You can't start a slide, because a slide needs 21 studs/s. A slide already going keeps its speed.
  - Jumping is allowed. A vault or mantle unscopes you.
  - `MovementController` hard-codes its speed targets in three places, so it needs one hook (cafinnell's file): `MovementController.setScoped(on)`, which caps walking and blocks sprint at the sprint decision.
  - The server doesn't enforce the scoped speed: MovementGuard only caps top speed, and MoveState is cosmetic (see "Known limits").
- **Scoped accuracy in every state:** walking, sliding, in the air (open question 5). [[_Feel]] says guns "must handle well while sliding, sprinting and vaulting". Add an air spread only if play-tests show air snipes taking over.
- **Blocking:** no fire or scope while `Frozen`, dead, `MenuOpen` or `MovementInput.blocked()`.
- **Recoil:** a 3° camera kick that recovers in 0.25 s, through CameraController's kick springs. It must recover before the bolt finishes, since the aim follows the camera. Recoil is still open in [[_Feel]].

## Feedback
Hit feedback moves into `src/client/Weapons/HitFeedback.luau` now, as the knife plan said it would for the first gun.
- **Muzzle flash:** a burst from the `Muzzle` attachment (`ParticleEmitter:Emit`, about 8 particles) and a PointLight for 2 frames, Shadows off, colour and range from config. The same on every skin (skin guide rule 17, pending).
- **Tracer:** a thin glowing line from the muzzle to the hit point, width 0.1, gone in 0.15 s. Everyone sees it, because showing where a shot came from is part of the counterplay. A pooled anchored Neon Part (CanCollide, CanQuery and CanTouch off) faded with TweenService, not a Trail (Trails streak on a moving viewmodel, skin guide rule 7). Your own tracer is skipped while scoped, since the rifle is hidden.
- **Impact:** a dust burst on the world, sparks on a player. No bullet holes.
- **Hit marker:** the knife's four bars, white on a body hit, red on a kill, bigger on a headshot kill. Only when the server confirms, drawn over the scope overlay.
- **Getting hit:** the knife's red edge flash and hurt sound.
- **On `Shot`:** the attacker gets the hit marker (no second tracer); the victim gets the flash; anyone else gets the tracer from the shooter's third-person `Muzzle`, the 3D shot sound and the impact; `Killed` plays the bigger burst for everyone, like the knife.
- **Skins:** the sight picture stays the base sniper's: the same overlay, the same zoom, no laser (skin guide rule 8, pending). The skin template needs a `ScopeFront` attachment for the glint. Concept 11, Meridian Tube, already plans a skin for this weapon.

**Sounds** (ids from the Creator Store at build time, in config; Roblox has no built-in gunshots):
- Your own shots play through `SoundService:PlayLocalSound`, full volume and centred.
- Everyone else's are a positional Sound at the muzzle with `RollOffMode = InverseTapered` and `RollOffMaxDistance` 1000, so you can tell where a sniper is.
- The list: fire (first and third person), bolt, reload, dry fire, scope in and out (local only; the glint is the tell), body hit, headshot, kill, hurt.
- All in an Effects SoundGroup, so the Audio settings slider works. A skin keeps the same timing and loudness (skin guide rule 16, pending).

## Sniper model
- `src/shared/Weapons/SniperModel.model.json`: a greybox Model using the skin template's names: `Root` (grip and pivot), `GripR`, `GripL`, `Muzzle` (effects only; the server's ray never starts there), `Bolt`, `Magazine`, `RailBack`, `RailFront`, `Core`, and the new `ScopeFront`.
- Every part has CanCollide, CanQuery and CanTouch off and is Massless.
- A real mesh later replaces it with a `.rbxm` of the same name, with no code change (the knife's rule). Primary triangle cap: 8,000 (skin guide).

## Config
All values are starting values to tune against the dummy. All Recommended except head damage.

**`src/shared/Weapons/Sniper.luau`**, read by the client and the server:

| Key | Start | What it does |
|---|---|---|
| Slot | Gun1 | primary |
| FireButtons / FireKeys | MouseButton1 / ButtonR2 | fire |
| ScopeButtons / ScopeKeys | MouseButton2 / ButtonL2 | hold to scope |
| ReloadKeys | R, ButtonX | reload |
| EquipTime | 0.75 s | delay after a switch before you can fire; matches `SniperEquip` |
| ZoomFov | 24 | about 4× from FOV 80; ignores the FOV setting |
| ScopeInTime | 0.3 s | until fully scoped and accurate |
| ScopedSensitivity | 0.25 | mouse scale while scoped, times `AdsSensitivity` |
| ScopedWalkSpeed | 12 | walk speed while scoped; no sprint |
| UnscopedSpread | 4° | cone half-angle when not fully scoped |
| BodyDamage | 80 | under 100, so a body hit never kills |
| Head damage | MaxHealth | Decided, not a setting |
| MaxRange | 1000 studs | ray length; no falloff |
| Cycle | 1.25 s | bolt, shot to shot |
| Tolerance | 0.1 s | jitter allowance for the bolt, equip and scope timing |
| Magazine | 5 | rounds; reserve unlimited |
| ReloadTime | 2.5 s | full refill |
| OriginTolerance | 3 studs | how far the sent origin may be from the server's eye |
| InterpDelay / RewindSlack / RewindMax | 0.05 s / 0.05 s / 0.3 s | lag rewind; measure the first two |
| RecoilPitch / RecoilRecover | 3° / 0.25 s | camera kick |
| Tracer | width 0.1, 0.15 s, colour | |
| Glint | 40 studs, 20°, 32 px | when and how others see it |
| FxRadius | 1000 studs | who gets shot effects |
| GripOffset | tune | first-person rifle in the hand |
| Animations | Equip, Fire, Bolt, Reload, ScopeIn | for the arms hook |
| Sounds | ids | listed under Sounds |

**`src/shared/Weapons/Hitbox.luau`** (new): `HeadHeight`, `HeadRadius`, `SlideHeadBack`, `TorsoRadius`, `BodyDown` and `EyeHeight` move here from `Knife.luau`, because two weapons now read them. The knife's `BodyRadius` stays in `Knife.luau`.

**`src/shared/Weapons/Loadout.luau`** gains `DevGuns` (Studio only), the gun-slot controller buttons (DPadLeft, DPadRight) and `MaxActionsPerSecond` (20).

## Files
- **New:**
  - `src/shared/Weapons/Sniper.luau` (config)
  - `src/shared/Weapons/Hitbox.luau` (shared hitbox config)
  - `src/shared/Weapons/Spread.luau` (seeded spread, with its self-check)
  - `src/shared/Weapons/SniperModel.model.json` (greybox)
  - `src/server/Weapons/SniperService.luau` (checks, damage, scope state, ammo, world rifle)
  - `src/server/Weapons/HitTest.luau` (ray against the head sphere and body capsule, with rewind; moved out of `KnifeService`)
  - `src/client/Weapons/SniperController.luau` (input, scope, overlay, prediction, effects)
  - `src/client/Weapons/HitFeedback.luau` (moved out of `KnifeController`)
- **Changed:**
  - Loadout, server and client (registration, `setGun`, `DevGuns`, gun-slot buttons, rate limit)
  - KnifeService and KnifeController (use `HitTest` and `HitFeedback`)
  - CameraController (`setZoom`), MovementController (`setScoped`), Viewmodel and `build_arms.py` (`setHidden`, rifle hold, clips): cafinnell's files, ask first
  - MovementGuard (`positionAt`, sniper animation ids)
  - CharacterPoser (rifle hold layer)
  - the match HUD (crosshair hides on `Scoped`; slot 1 ammo from `Gun1Ammo`)
  - Theme (`WeaponSniper`, scope overlay image), `Weapon.Kind` and the Loadout screen's `WEAPON_SIZE`
  - Main.server (+1 line)
- Every new Luau file starts with `--!strict`.

## Play-test (sap-test only)
- **Setup:**
  - Only in Jaketa12's test place, sap-test. Never in Randomized Duels or any other open place, subagents included. Ask before running anything in Studio, and tell the user before sending input.
  - `Loadout.DevGuns = { Gun1 = "Sniper" }`. Temporary changes go in `src/` through Rojo and are reverted before committing. Synced scripts are never changed through the MCP.
  - The place needs `Workspace.PrototypeMap.Arena1v1`, plus a sightline of 100 studs or more with a thin wall and a gap in it.
- **Scope:**
  - Hold right click: the FOV goes to 24 in 0.3 s, then the overlay shows and the arms hide. Release: back to 80 at once, arms back with the rifle.
  - The same mouse sweep turns about a quarter as far while scoped. Turning is normal again after death, a round end, a menu opening and a switch while scoped.
  - Sprinting into a scope gives no FOV kick, and the reticle doesn't bob.
  - Sprint stops, walking is 12, a slide keeps going, a vault unscopes.
- **Accuracy:** scoped shots at 300 studs land on the dot. Unscoped shots at a wall 20 studs away land within a 1.4-stud circle. A quickscope just before 0.3 s spreads. Your own tracer ends where the server says the shot hit (log the gap).
- **Target dummy:** a body hit does 80; two kill; a headshot kills; a body hit plus a knife hit kills; a thin wall blocks; a shot through the gap hits; a shot past 1000 studs misses.
- **Fire, bolt, ammo:** spamming fire gives one shot per 1.25 s, and each shot unscopes. Holding scope re-scopes after the bolt. Five shots, then a 2.5 s reload starts by itself; a switch cancels it; an empty click plays dry fire. Switching to the knife and back doesn't skip the bolt.
- **Lag** (Studio → Test → 2 players, Incoming Replication Lag 0.1 s):
  - Headshots on the head you see land on a player sliding across. Shots clearly behind them miss.
  - With a temporary ±0.3 s window, log how much older than the shot time the matching sample was. Set `InterpDelay` and `RewindSlack` from that.
  - Log the gap between the sent origin and the server's eye while sliding, and any honest shots the eye → origin ray drops while peeking corners. Set `OriginTolerance` above the largest honest gap.
- **Cheats** (a client script firing the remote): an origin 10 studs off or inside a wall, bad values (NaN, huge, a string, missing), firing faster than the bolt, with an empty magazine or while reloading: all dropped. `scoped = true` without scoping spreads. A `shotTime` far in the past is clamped to 0.3 s. Scope spam is capped.
- **Two players:** the other player sees the tracer from the rifle, hears the shot from the right place, and sees the glint only when scoped at from beyond 40 studs. The victim gets the red flash.
- **Round:** no damage during the countdown, after the round ends, or from a dead shooter. A full magazine every round.
- **Feedback:** the hit marker draws over the overlay. Nothing covers the countdown, the banner or the HP bar.
- **Clean up:** no console errors, no MovementGuard strikes in honest play, `TakeDamage` only in the two weapon services.

## Finish
1. Revert the temporary test changes.
2. Commit on `jake/sniper`, push, and open the PR against `main`. The description ends with the attribution line.
3. In `vault/` (git pull first):
   - **Handoff.md:** what was built, the PR link, what the play-test covered and didn't.
   - **Tasks.md:** the sniper task to Done.
   - **Rounds.md → For weapons:** "the client sends only a look direction" becomes "the knife sends only a look direction; guns also send a checked origin, scope flag and shot time".
   - **Movement.md:** the controls table gets right click / L2 (scope), R / X (reload) and D-pad left / right (gun slots).
   - **This plan** becomes the sniper's how-it-works note.

   Then commit and push the vault.

## Known limits
- **Aimbots and triggerbots:** the checks stop impossible shots, not perfect ones.
- **Backtracking:** a cheat can claim any shot time within `RewindMax`, so it can shoot where a target was up to 0.3 s ago. An honest victim can be hit up to about 0.3 s after reaching cover.
- **Scoped speed** is client-side only. Later, the server could deny scoped accuracy when MovementGuard's samples show the shooter faster than `ScopedWalkSpeed`.
- **Spread** can be predicted from the seed. Only an aimbot gains from that.
- **Not rewound:** dummies and the head's slide offset.
- **Glass:** every CanCollide part stops shots, so a see-through pane still blocks. Maps avoid glass until a `ShotPassable` tag exists.
- **Modes:** `canDamage` covers 1v1 only, so the sniper can't hurt anyone in team modes or free-for-all until it's extended.
- **From the knife plan:** MovementGuard's short-blink and raised-root holes apply to the origin check too.

## Later
- A second zoom level, toggle scope.
- Gamepad and touch scoping and aim assist, once platforms are decided (Core Q11).
- A damage-direction indicator, near-miss whizz, shell casings.
- `ShotPassable` for glass, and a server check of scoped speed.
- A lobby try-out range with the whole pool (Core suggestion), so a rolled sniper is never your first time holding one.
- Loadout pairing rules (for example, a sniper roll with a close-range secondary), once the roll exists.
- Sniper skins (Meridian Tube, skin guide concept 11).

## Open questions
1. **Is the sniper in the launch pool, and as a primary?** Core says about 5 primaries but names none. Recommended: yes, a primary in gun slot 1, because the skin guide already assumes it and long sightlines need a long gun. reading: asking for this plan means yes.
2. **Body damage?** With 100 HP, the Decided rules allow 50 to 99. Recommended: 80, because two body hits or a body hit plus a knife hit kill, and it stays short of one-shot. Drop to 70 if play-tests show one-hit time-out wins. Also confirm 100 HP as the max, since nothing records it.
3. **Does every shot unscope you?** Recommended: yes, because it slows scoped follow-ups to 1.55 s and gives the target a moment. Holding scope re-scopes by itself.
4. **Noscopes: spread or not?** Recommended: a 4° cone when not fully scoped, exact when fully scoped, seeded so the server enforces it. No spread at all would make the scope optional up close, and spread only on the client is trivial to cheat.
5. **Does moving or jumping make scoped shots less accurate?** Recommended: no, because guns "must handle well while sliding, sprinting and vaulting" ([[_Feel]]). Add an air spread only if play-tests show it's too strong.
6. **Can you scope during a slide?** Recommended: yes, the slide keeps its speed, because slide-scoping is the flashy, techie play the vision asks for. Scoping still stops sprint and caps walking at 12.
7. **How many zoom levels?** Recommended: one, about 4× (FOV 24), because the arenas are compact (about 117 studs at most) and one level is less to learn and tune.
8. **Ammo (Core Q12)?** Recommended: 5-round magazine, unlimited reserve, 2.5 s reload, full every round, because rounds are 2 minutes and a reserve adds HUD and pickups for little gain.
9. **Glint?** Recommended: yes, past 40 studs and within 20° of the aim, from the server's scope state, because it warns the target and a cheat can't hide it without losing accuracy.
10. **Should everyone see the tracer?** Recommended: yes, for 0.15 s, because it shows where the shot came from, which is the counter to a hidden sniper.
11. **Lag rewind, and how far?** Recommended: yes, at most 0.3 s, built with this PR rather than left for "Later", because without it a moving head can't be hit at range. 0.3 s favours the shooter up to about 250 ms ping and caps how long after cover a victim can be hit.
12. **A leg zone with less damage?** Recommended: no, because all weapons then share the knife's head sphere and body capsule, and a non-target in the way blocks the shot.
13. **Hold or toggle scope?** Recommended: hold by default, a toggle in Settings later, because hold is the common default and needs no extra state.
14. **Scoped sensitivity?** Recommended: 0.25 (one over the zoom) times PR #6's `AdsSensitivity`, and change that setting's default from 0.8 to 1.0, because at 0.8 the default scoped turn would feel slower than the unscoped one.
15. **Can the opponent hear you scope in?** Recommended: no, because the glint is already the warning.
16. **Who makes the camera, movement and arms hooks?** They're cafinnell's files (`setZoom`, `setScoped`, `setHidden`, the rifle hold and five clips in `build_arms.py`). Recommended: ask him to add them before the sniper PR starts, because they touch code he owns and reviews.
17. **Should the client send an origin and a shot time?** That changes the [[Rounds]] line "the client sends only a look direction". Recommended: yes for guns, both checked as above, because a long-range shot can't be fair without them. The knife keeps sending only a direction.
18. **Can the scope overlay break the "clear centre" HUD rule?** Recommended: yes, a written exception in UI-Plan for the scope only, because a scope that doesn't fill the view isn't a scope. The HP bar, timer and hit marker stay visible.
19. **Hitscan or a travelling bullet?** Recommended: hitscan, because the arenas are short, there's no bullet drop to learn, and a travelling bullet would need its own lag handling.
20. **Controller buttons for gun slots?** Recommended: D-pad left for slot 1 and D-pad right for slot 2, because the knife is already on D-pad up and A, B, L3 and X are taken.
