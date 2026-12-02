# Sniper plan

**Status:** draft by Claude on 2026-12-02, not approved yet. No code. Building starts only after the knife PR (the loadout layer, the `Weapon` remote and the hit test), PR #2 (rounds), PR #3 (arms) and `jake/match-hud` (crosshair and hotbar) are all merged into `main`. Task: [[Tasks]] → Sniper plan (@Jaketa12, Claude). Pattern: [[Knife-Plan]].

Marks: **Decided** means it's in [[Decisions]] or [[Core]] already. **Recommended** means Claude's pick, pending Jaketa12's OK. **reading:** means a reading to confirm. Numbers from other games are from memory, not checked against patch notes.

The sniper is a scoped, bolt-action, hitscan primary. It fills gun slot 1 when the roll gives it to you. Its job is long sightlines: the zoom makes a small head hittable far away. It is not the only one-shot weapon, because every weapon kills with one headshot (Decided).

## What makes it fair (the short version)
- A body hit never kills, because only headshots kill in one shot (Decided). Recommended body damage: 80.
- Every shot unscopes you, and the bolt takes 1.25 s.
- The scope glints at the player it points at, the tracer shows where the shot came from, and the shot is loud across the map.
- No sprint while scoped, and scoped walking is slow.
- Smoke is "an out against a long gun" (Decided), and every perch needs a counter: a flank, a broken sightline, cover below ([[RV-Dockyard-Rooftop-Sniper-Overlook]]).
- The server checks every shot: origin, line of sight, fire rate, ammo, scope state, and the victim's position when the shooter saw them.

## Before any code (after the merges)
1. Run `git pull` in `vault/` and re-read Handoff, Tasks and Decisions. Pull `main` and cut `jake/sniper` from it.
2. Read the merged knife code. Every name below that comes from [[Knife-Plan]] (`Loadout.isOut`, `KnifeService`, `LoadoutController`, the `Weapon` remote, the hit test) may have changed.
3. Check the open questions at the bottom are answered, at least 1, 2, 3 and 8.
4. Ask cafinnell for the three movement and arms hooks below (CameraController, MovementController, Viewmodel). They're his files. If he'd rather add them himself, wait for that.
5. Check whether Roblox's Server Authority mode (an early-access beta in 2025, with client prediction) is out and offers hit rewind. If it does, read it before building the rewind below. Claude isn't sure of its status.

## What the player gets
- **Slot:** the sniper sits in gun slot 1 (primary), key **1**. The knife stays on **Q** (Decided, [[Knife-Plan]]).
- **Fire:** left click or R2, the same buttons as the knife swing. One press, one shot.
- **Scope:** hold right click or L2. Right click was kept free for guns (Decided 2026-12-01). Release to unscope. Recommended: hold by default, a toggle setting later.
- **Reload:** R, or X on a controller. It also reloads by itself when the magazine runs out.
- **Damage:** a headshot kills (Decided). A body hit does 80 (Recommended), so two body hits kill, and one body hit plus one knife hit (35) kills.
- **Bolt:** 1.25 s between shots. Each shot unscopes you. If you still hold scope, it scopes back in when the bolt finishes.
- **Equip:** 0.75 s before you can fire after switching to it. Switching to the knife takes the knife's own 0.4 s.
- **Not in this version:** a second zoom level, bullet drop, wallbangs, damage falloff, shell casings, near-miss whizz, kill cam.

## Scope
All Recommended.
- **Zoom:** one level, about 4×. The camera's vertical FOV goes from 80 (`Config.Movement.Camera.BaseFov`) to 24.
  - The formula: `fov = 2 × atan(tan(80° / 2) / zoom)`. 2× is 45.5, 2.5× is 37.1, 3× is 31.3, 4× is 23.7, 6× is 15.9.
  - Why 4×: the head hitbox is 1.4 studs across. At 1080p it's about 9 px at 100 studs and 4.5 px at 200 studs without zoom. At 4× that becomes 36 px and 18 px.
  - It also makes close range hard. A target sliding past at 40 studs/s, 20 studs away, crosses the scoped view about five times a second.
- **Scope-in time:** 0.3 s. The FOV eases to 24 over that time while the rifle rises.
  - When it finishes, the viewmodel hides and the scope overlay shows (0.05 s fade). The overlay showing is the cue that you're accurate.
  - Competitive shooters sit at roughly 0.2 to 0.4 s for this. Heavier snipers in Call of Duty sit around 0.4 to 0.6 s.
- **Unscope:** instant. The FOV goes back through the camera spring, the overlay hides, and the viewmodel shows.
- **Unscopes you:** every shot, a reload, a weapon switch, a vault or mantle, death, the round ending, a menu opening (`MenuOpen`), and `inputBlocked()`.
- **Accuracy:**
  - Fully scoped (the overlay is up): no spread. The shot goes exactly through the reticle's centre.
  - Anything else, including a quickscope fired before 0.3 s: spread inside a 4° cone, even across the circle. That's a 0.7-stud circle at 10 studs, 1.4 at 20 and 2.1 at 30. A noscope still lands body hits up close.
  - The spread is the same on the client and the server. See "Spread" below.
- **Sensitivity:** while scoped, mouse turning is scaled by 0.25 (= tan(12°) / tan(40°), one over the zoom), so a mouse movement covers the same share of the screen.
  - Through `UserInputService.MouseDeltaSensitivity`, set back to 1 on every unscope. Claude is fairly sure the default camera honours it. Check it in the play-test.
  - It doesn't touch gamepad or touch turning. Those need the PlayerModule's own sensitivity. Later, with platforms (Core Q11).
  - A "Scoped sensitivity" setting (a `Setting<Name>` attribute, like the others) multiplies it later.
- **The camera owns the FOV.** `CameraController` writes `camera.FieldOfView` every frame from its spring, so a tween on the camera would be overwritten. It needs one new call (cafinnell's file):
  - `CameraController.setZoom(fov: number?)`: with a number, the spring targets it, and the sprint and slide FOV kicks, bob, breathing sway, strafe roll and vault pitch go to zero. With nil, everything goes back.
  - The calm-down matters. The shot follows `getBaseCFrame()` (no bob or pitch), so any bob or vault pitch left on the scoped camera would put the reticle somewhere other than the aim.
- **Overlay** (`SniperController`, a ScreenGui at DisplayOrder 15, under the round HUD and the hit marker):
  - A black screen with a round hole, the hole about 90% of the screen height.
  - Thin black crosshair lines and a centre dot. No mil-dots, since there's no bullet drop.
  - The hole: one uploaded image (a white ring with a transparent centre), plus black Frames on both sides for wide screens. It goes in Figma first, like the other UI art.
  - While scoped, the in-match crosshair hides. Contract: the client sets a `Scoped` attribute on the LocalPlayer (local only), and the match HUD hides its crosshair while it's true. The HP bar, timer, score, kill feed and hit marker stay.
- **Movement while scoped:**
  - Scoping stops a sprint, and you can't start one while scoped. Scoped walking is 12 studs/s (walk is 18, sprint 26).
  - You can't start a slide while scoped, because a slide needs 21 studs/s. A slide already going keeps its speed if you scope during it.
  - Jumping is allowed. A vault or mantle unscopes you, because the arms plant.
  - This needs one hook in `MovementController` (cafinnell's file): `MovementController.setScoped(on)`, which caps walking at `ScopedWalkSpeed` and blocks sprint.
  - The server doesn't enforce the scoped speed (see "Known limits").

## Damage and headshots
- **Headshot:** `Humanoid.MaxHealth`, so it always kills (Decided: every weapon kills with one headshot).
- **Body:** 80 (Recommended). The Decided rule "only headshots kill in one shot" sets the limits:
  - under 100, so a body hit can't kill
  - 50 or more, so two body hits kill
  - 65 or more, so one body hit and one knife hit (35) kill
  - 80 sits in the middle. For comparison: Counter-Strike's scout (SSG 08) does about 88, and Apex's Sentinel about 70.
- **The time-out:** the round goes to more health when time runs out (Decided). One body hit is an 80-health lead, so a sniper who lands one hit and hides can win the time-out. Every gun can do that, but the sniper does it from furthest away. Watch it in play-tests (open question 2).
- **No leg zone.** The hitbox is the knife's: a head sphere and a body capsule (Recommended; open question 12).
- **No falloff.** 80 at any range, up to `MaxRange` (1000 studs).
- **No wallbangs.** Every part with CanCollide on stops a shot. Accessories (CanCollide off) don't.
- Damage only ever comes from config and is never negative, since a negative TakeDamage heals.

## Fire rate, bolt and ammo
All Recommended.
- **Bolt:** 1.25 s from one shot to the next (Counter-Strike's scout is about 1.25 s, its AWP about 1.46 s, Valorant's Operator about 1.67 s).
  - A scoped follow-up takes 1.25 + 0.3 = 1.55 s, because each shot unscopes you.
  - The fastest two-body-hit kill is 1.25 s, unscoped. The knife's three body hits take 1.0 s.
- **Magazine:** 5 rounds, unlimited reserve. Core Q12 (limited reserve or not) is still open. Rounds last 2 minutes and every round starts with a full magazine, so limited reserve adds HUD and pickups for little gain.
- **Reload:** 2.5 s (Counter-Strike's AWP and Valorant's Operator take about 3.7 s; this game is faster). It refills the whole magazine at the end.
  - Switching weapons cancels it. You reload again next time.
  - It starts by itself after the bolt when the magazine is empty. An empty click plays a dry-fire sound.
- **No quickswap trick:** the bolt keeps counting while the sniper is put away. Switching to the knife and back never skips it.
- **The server is the truth** for the magazine, the bolt and the reload. The client predicts them so they feel instant.

## Slots: how the sniper plugs in
It follows the weapon module contract in [[Knife-Plan]] → "Slots, equipping and how guns plug in". Nothing in the knife changes.
- **Config:** `src/shared/Weapons/Sniper.luau`. Register it in both loadout modules' weapon tables.
- **Filling the slot:** `Loadout.setGun(model, "Gun1", "Sniper")`, added with this PR (the knife plan left it for the first gun).
  - The roll doesn't exist yet. Until it does, `Loadout.DevGuns = { Gun1 = "Sniper" }` fills slot 1 on every spawn, in Studio only.
  - Lobby players have empty gun slots, so the sniper only reaches the lobby target dummy through `DevGuns`.
- **On spawn:** the first filled gun slot comes out (knife plan), so the sniper comes out. It spawns with a full magazine, unscoped.
- **Client:** `SniperController` has `equip()` and `unequip()`, and listens for fire, scope and reload only while the sniper is out. `unequip()` unscopes and cancels a reload.
- **Server:** `SniperService` has `attach(model)` (the world model) and `onAction(character, action, ...)`. Loadout only routes actions to the weapon that's out.
- **Remote:** the knife's one `Weapon` RemoteEvent. New actions:
  - `("Scope", on: boolean)`
  - `("Fire", origin: Vector3, aim: Vector3, scoped: boolean, shotTime: number)`
  - `("Reload")`
  - Server → client: `{ Type = "Shot", ... }`, below.
- **Hotbar:** slot 1 shows the sniper silhouette, with the magazine count big and no reserve number (unlimited).
  - The ammo is a server-set `Gun1Ammo` attribute on the character, which the HUD reads.
  - `Theme.Images` has no sniper silhouette yet (only grenade, knife, pistol and rifle). Add `WeaponSniper` from a Figma "Weapon/Sniper" frame, the same way as the others. Until then the slot shows `WeaponRifle`.

## canDamage gates every hit
- Same rule as the knife (Decided, [[Rounds]] → For weapons): every possible victim passes `RoundService.canDamage(attackerCharacter, victimCharacter)` right before `Humanoid:TakeDamage`, with nothing that yields in between.
- **Startup:** `Main.server` calls `SniperService.start(RoundService.canDamage)` next to `KnifeService.start`. Until then the gate denies everything.
- The lobby target dummy works through the gate's `TrainingDummy` case. Nothing new in `canDamage`.
- **Final check:** after building, `TakeDamage` appears only in `KnifeService` and `SniperService`.

## How the server checks a shot
**What the client sends, and why it's more than a direction.** The knife sends only a look direction, and [[Rounds]] says "the client sends only a look direction". A sniper can't work that way (Recommended change):
- **Origin:** the server's copy of a moving shooter is behind them. A sliding shooter at 50 studs/s with 100 ms of lag is about 2.5 studs back on the server. A ray from there, parallel to the aim, misses a head (0.7 radius) by 2.5 studs at any range. So the client sends its camera position, and the server checks it.
- **Shot time:** the shooter aims at where they saw the victim, which is in the past. So the client sends `workspace:GetServerTimeNow()` at the moment it fired, and the server clamps it.
- **Scoped:** which accuracy the client used, so the client's tracer and the server agree. The server only accepts `true` if its own timing agrees.
- Never a victim, a hit point, damage or a headshot flag.

The server runs these steps in order, with no yields:

0. **Attacker:** the sender's `player.Character`, alive, with a HumanoidRootPart. Otherwise drop.
1. **Count the shot:** add one to this character's fire count, even if the shot is dropped below. The spread uses the count.
2. **Sniper out:** `Loadout.isOut(attacker, "Sniper")`, so it's out and its equip delay has passed. Otherwise drop.
3. **Inputs:** `origin` is a finite Vector3. `aim` is finite, length 0.9 to 1.1, then normalised (the knife's `readDirection`). `scoped` is a boolean. `shotTime` is a finite number.
4. **Not reloading,** and the magazine isn't empty. Otherwise drop.
5. **Bolt, on a schedule** (the knife's rule): drop if `now < nextAt − Tolerance`, otherwise `nextAt = max(now, nextAt) + Cycle`. A miss uses the bolt too. The magazine goes down by one.
6. **Origin:**
   - Within `OriginTolerance` (3 studs) of the server's eye, `root.Position + Vector3.yAxis * EyeHeight`. A world-up offset, never `root.CFrame * offset`, and never the Head part.
   - A clear ray from the root to the origin, so it can't sit through a ceiling or a wall.
7. **Accuracy:** scoped only if the client says so and the server agrees: the shooter is scoped, and `now − ScopedSince ≥ ScopeInTime − Tolerance`. Otherwise the spread for this shot's count is applied to `aim` ("Spread" below). Only then does the server unscope the shooter (every shot unscopes).
8. **World ray:** `workspace:Raycast(origin, direction * MaxRange, params)`.
   - `params.FilterType = Exclude`, with every character and dummy model in the list. Characters are tested with fixed hitboxes in step 9, so hats and held weapons never block or catch shots.
   - `params.RespectCanCollide = true`, so walls, crates and the arena barrier stop it and decorations with CanCollide off don't.
   - It gives `worldDistance` (or `MaxRange` when it hits nothing).
9. **Hitboxes, rewound** (the knife's fixed head sphere and body capsule, see "Lag" below):
   - Every character model is tested, not only the ones `canDamage` allows, so a teammate in the way blocks the shot.
   - The nearest entry along the ray, closer than `worldDistance`, is the hit. Head or body is whichever the ray enters first (the knife's rule).
   - No near-miss allowance for the sniper: the body capsule is `TorsoRadius` (1.0), not the knife's generous `BodyRadius`. At range a near-miss allowance would act like aim assist.
10. **Back-check:** a clear ray from the hit point back to the origin. It catches an origin hidden inside a wall, since a ray that starts inside a part doesn't detect it.
11. **Gate and damage:** if the hit model passes `canDamage`, `TakeDamage(MaxHealth)` for a head, `TakeDamage(BodyDamage)` for a body.
12. **Tell clients:** `{ Type = "Shot", Attacker, From = origin, To = hit point, Victim?, Head?, Killed? }` on the `Weapon` remote, to every player within `FxRadius` (1000 studs). Every field is set by the server. See "Replication".

**Scope requests:** `("Scope", true)` is accepted only while the sniper is out, not reloading, and `now ≥ nextAt − Tolerance` (the bolt is done). It sets `ScopedSince = now` and a server `Scoped` attribute on the character, which other clients use for the glint. `("Scope", false)` always clears both.

**Rate limit:** Equip, Scope, Fire and Reload together are capped at 20 a second per player (the knife plan caps Equip at 10).

## Spread
Recommended. The spread can't be left to the client: a cheat would just send a perfect direction. A random spread picked only on the server would put the shooter's own tracer in the wrong place for an RTT.
- **A shared seed:** the server sets a random integer `SpreadSeed` attribute on each new character.
- **A shared count:** the client counts every Fire it sends, and the server counts every Fire it receives for that character (step 1). RemoteEvents from one client arrive reliably and in order, so the counts match.
- **One shared function:** `src/shared/Weapons/Spread.luau`, `Spread.apply(aim, seed, count, coneDegrees)`. It builds a `Random.new(seed + count)` and picks an even point inside the cone. The client and the server get the same direction.
- **The client sends the aim before spread**, and the server applies the spread itself. Removing the spread is impossible. A cheat could predict it and aim around it, but that's an aimbot, which nothing server-side stops anyway.
- The module carries one small `assert` self-check: same inputs give the same direction, and it stays inside the cone.

## Lag: rewind
Recommended. Without it, a 100 ms player shooting a target sprinting at 26 studs/s aims 2.6 studs behind where the server has them, and 4 to 5 studs behind a slider. A 0.7-radius head is unhittable. The knife got away without rewind thanks to short range and a generous hitbox. The sniper can't.
- **Where positions come from:** `MovementGuard` already keeps every player's root position for 3.5 s. It records a sample on each Heartbeat when the replicated root moved, and every 0.1 s while standing (`Track.Samples`, `os.clock()` times). Add one read-only call (in `MovementGuard.luau`):
  - `MovementGuard.positionAt(player, clockTime): Vector3?`, interpolating between the two samples around that time. Nil when there's no track.
- **Which moment:** `age = workspace:GetServerTimeNow() − shotTime`, clamped to 0 .. `RewindMax`. Then `seenAt = os.clock() − age − InterpDelay`. The shot time is in server time, and MovementGuard's samples are in `os.clock()`, so the server converts through the age.
- **The test:** the victim's head and body are tested at roots from `seenAt − RewindSlack` to `seenAt + RewindSlack`, every 1/60 s (7 steps at 0.05 s). A head entry at any step makes it a headshot; otherwise a body entry at any step is a body hit. `ponytail:` comment there: generous to the shooter by up to 2 × `RewindSlack`; narrow it if play-tests show shots landing behind targets.
- **The slide:** the head's `SlideHeadBack` offset uses the victim's MoveState now, not at `seenAt`. That's only wrong for a moment at a slide's start and end.
- **Dummies** have no MovementGuard track, so they're tested where they are now.
- **The numbers:**
  - `RewindMax` 0.3 s. A player above about 250 ms gets less help, and a victim can't be shot more than 0.3 s after reaching cover. The Source engine allows up to 1 s by default (`sv_maxunlag`, from memory). Many games cap lower to protect the victim.
  - `InterpDelay` 0.05 s and `RewindSlack` 0.05 s are guesses. Roblox doesn't document how far behind it draws other players. Measure both in the lag play-test (below) and set them from that.
- **Cost:** the samples are already stored. A shot does at most 7 steps × 2 shapes × the characters on the server, all plain math. That's well under a millisecond even with 200 players.
- **Never move real character parts back** to test them on the server. Each player's client owns their character's physics, so moving those parts on the server fights replication.
- **The knife should use the same function.** The knife plan's "Later → Lag rewind" window (`now − min(ping + 0.05, 0.2)` to `now − ping/2`) leaves out how far behind Roblox draws other players. It also depends on whether `Player:GetNetworkPing()` returns a round trip or one way, which Claude isn't sure of. The shot-time approach needs neither.

## Replication
- **The shooter's own client predicts everything at once:** muzzle flash, sound, recoil, the bolt clip, and a tracer to its own ray's hit point (with the same spread). The hit marker waits for the server, like the knife.
- **On `Shot`:**
  - **I'm the attacker:** no second tracer. With a Victim, the hit marker and hit sound (a sharper one on a headshot).
  - **I'm the victim:** the red edge flash and hurt sound (the knife's).
  - **Anyone else:** a tracer from the shooter's third-person `Muzzle` attachment to `To`, the 3D shot sound at the shooter, and an impact burst at `To` (sparks on a player, dust on the world).
  - **Killed:** everyone plays the bigger burst and kill sound at the victim, like the knife.
- **Reliable, on the same remote.** One sniper shot every 1.25 s is tiny traffic, even at 200 players. An `UnreliableRemoteEvent` could carry the cosmetic part later if traffic ever matters. It can drop messages, so never the hit or kill.

## Arms contract (first person)
From PR #3: `Viewmodel.play(name, speed?)`, `Viewmodel.getClipTiming(name)`, `Viewmodel.getGrip()` (the right hand's `RightGripAttachment`). New clips are keyframed in `build_arms.py` and rebuilt ([[Arms]]). Ask cafinnell for:
- **Two hands:** a rifle hold, with the left hand under the barrel at the model's `GripL` while the sniper is out. Today the arms have one right-hand grip and play one clip at a time, so a held pose needs either an idle hold clip that loops or a pose layer. If this can't be done, stop and ask before writing code.
- **Clips:** `SniperEquip` (0.75 s, matching `EquipTime`), `SniperFire` (a short kick), `SniperBolt` (matching `Cycle`), `SniperReload` (matching `ReloadTime`) and `SniperScopeIn` (the rifle rising to the eye over 0.3 s).
- **Hiding:** `Viewmodel.setHidden(on)`. The arms have no hide call today, only the internal one for death. The rifle model hides with them. While scoped, nothing of the viewmodel shows.
- **The rifle:** a clone of `SniperModel` under the camera, placed at `grip * GripOffset` every frame right after the arms update (the knife's rule). No welds.
- **Viewmodel position:** low and right of centre, the centre clear. That's the shared framing ([[_Feel]]) and how RIVALS holds its sniper ([[RV-Dockyard-Rooftop-Sniper-Overlook]]).
- **Known PR #3 issue:** a clip played while the arms are hidden is dropped (`Viewmodel.isShown()`, Handoff 2026-12-02). Unscoping must replay the hold pose, or the arms come back empty-handed.

## Third person
- **World rifle:** `SniperService.attach(model)` puts a `SniperModel` clone on `RightHand.RightGripAttachment`, visible only while `Equipped` is `Sniper`. It re-attaches when CharacterSpawner swaps the body parts (the knife's rules, same code path).
- **Hold pose:** a CharacterPoser layer with both arms forward on the rifle while it's out. The slide, vault and mantle poses leave both arms alone while it plays (the knife's swing does that for the right arm only). If PR #3 brings third-person animations, use those.
- **Glint:**
  - While a character's server `Scoped` attribute is true, each other client draws a small bright star at the rifle's `ScopeFront` attachment: a BillboardGui, 32 px, sized in pixels so it doesn't shrink with distance, with `AlwaysOnTop` off so walls still hide it.
  - Shown only to a viewer more than 40 studs away and within 20° of the shooter's aim (the head's facing). That's when it's a warning, not noise.
  - It comes from the server's scope state, and scoped accuracy needs that same state. A cheat that hides its glint also loses its accuracy.
- **MovementGuard:** add any third-person sniper animation ids to its movement set, so `playingEmote` doesn't switch off the head and limb check (the knife plan's rule).

## Movement
- **Aim:** `CameraController.getBaseCFrame()`: the look without bob, roll or vault pitch (the knife's rule). The origin is that CFrame's position.
- **Accuracy:** scoped shots are exact in every movement state: walking, sliding, in the air (Recommended, open question 5). The [[_Feel]] note says every weapon must feel good while sliding, sprinting and vaulting, and slide-scoping is the "flashy, techie" kind of play. If the play-test shows slide or air snipes taking over, add an air spread then, not now.
- **Blocking:** no fire or scope while `Frozen`, dead, or `MovementInput.blocked()` (menu open, text box focused, GUI selected).
- **Recoil:** a 3° camera kick up that recovers over 0.25 s, through CameraController's existing kick springs. The aim follows the camera, so recoil must recover before the bolt finishes.

## Feedback and effects
Hit feedback moves into a shared `src/client/Weapons/HitFeedback.luau` now, as the knife plan said it would when the first gun arrived. The marker, red flash and bursts move out of `KnifeController`.
- **Muzzle flash:** a burst from the `Muzzle` attachment (`ParticleEmitter:Emit`, about 8 particles) and a PointLight on for 2 frames, Shadows off, colour and range from config. The same on every skin (skin guide rule 17).
- **Tracer:** a thin glowing line from the muzzle to the hit point. Width 0.1, gone in 0.15 s. Everyone sees it, because showing where a shot came from is part of the counterplay.
  - Built as a pooled anchored Neon Part (CanCollide, CanQuery and CanTouch off), stretched between the two points and faded with TweenService.
  - Not a Trail: Trails leave segments in world space and streak across the screen on a moving viewmodel (skin guide rule 7).
- **Impact:** a small dust burst on the world, sparks on a player. No bullet holes in this version.
- **Hit marker:** the knife's four bars, white on a body hit, red on a kill, bigger on a headshot kill. It draws over the scope overlay.
- **Glint:** see "Third person".
- **Skins:** whatever a skin adds, the sight picture stays the base sniper's: the same overlay, the same zoom, no clearer or wider view, no laser (skin guide rule 8). The skin template needs a `ScopeFront` attachment added for the glint, so it sits in the same spot on every skin. The Meridian Tube concept (skin guide, concept 11) already plans a skin for this weapon.

## Sounds
- **Your own shots:** non-positional, through `SoundService:PlayLocalSound`, so they're full volume and centred.
- **Everyone else's:** a positional Sound at the shooter's muzzle with `RollOffMode = InverseTapered` and `RollOffMaxDistance` 1000, so a sniper is heard across the map and you can tell where it is.
- **The list:** fire (first person and third person), bolt, reload, dry fire, scope in and scope out (local only: the opponent doesn't hear you scope; the glint is the tell), body hit, headshot (a distinct sharp one), kill, hurt.
- **Volume:** all of them go in an Effects SoundGroup, so the Audio settings page's effects slider works.
- Roblox's built-in sounds have no gunshots. Free sounds get picked from the Creator Store at build time, with their ids in the config.
- A skin may swap sounds only with the same timing and loudness (skin guide rule 16). The Meridian Tube idea is a brass click on the bolt, same timing.

## Sniper model
- `src/shared/Weapons/SniperModel.model.json`: a greybox Model using the skin template's names (skin guide → Skin template):
  - `Root` (the grip and pivot), `GripR`, `GripL`
  - `Muzzle` (effects only; the server's ray starts at the eye, never at the muzzle)
  - `Bolt` and `Magazine` as separate parts, with `MagazineAttach`
  - `RailBack`, `RailFront`, `Core`, and the new `ScopeFront`
- Every part has CanCollide, CanQuery and CanTouch off and is Massless.
- A real mesh later replaces the file with a `.rbxm` of the same name, with no code change (the knife's rule). Primary triangle cap: 8,000 (skin guide).

## Config
All values are starting values to tune against the dummy.

**`src/shared/Weapons/Sniper.luau`**, read by both the client and the server:

| Key | Start | What it does |
|---|---|---|
| Slot | Gun1 | primary |
| FireButtons / FireKeys | MouseButton1 / ButtonR2 | fire |
| ScopeButtons / ScopeKeys | MouseButton2 / ButtonL2 | hold to scope |
| ReloadKeys | R, ButtonX | reload |
| EquipTime | 0.75 s | delay after a switch before you can fire |
| ZoomFov | 24 | about 4× from FOV 80 |
| ScopeInTime | 0.3 s | until fully scoped and accurate |
| ScopedSensitivity | 0.25 | mouse scale while scoped (one over the zoom) |
| ScopedWalkSpeed | 12 | walk speed while scoped; no sprint |
| UnscopedSpread | 4° | cone half-angle when not fully scoped |
| BodyDamage | 80 | under 100, so a body hit never kills |
| Head damage | MaxHealth | Decided, not a setting |
| MaxRange | 1000 studs | ray length; no falloff |
| Cycle | 1.25 s | bolt, shot to shot |
| Tolerance | 0.1 s | jitter allowance for the bolt, equip and scope timing |
| Magazine | 5 | rounds; reserve unlimited (Core Q12) |
| ReloadTime | 2.5 s | full refill |
| OriginTolerance | 3 studs | how far the sent origin may be from the server's eye |
| InterpDelay | 0.05 s | how far behind Roblox draws other players; measure it |
| RewindSlack | 0.05 s | each side of the rewound moment |
| RewindMax | 0.3 s | the most the server rewinds |
| RecoilPitch / RecoilRecover | 3° / 0.25 s | camera kick |
| Tracer | width 0.1, 0.15 s, colour | |
| Glint | 40 studs, 20°, 32 px | when and how others see it |
| FxRadius | 1000 studs | who gets shot effects |
| GripOffset | tune | first-person rifle in the hand |
| Animations | Equip, Fire, Bolt, Reload, ScopeIn | for the arms hook |
| Sounds | ids | listed under Sounds |

**`src/shared/Weapons/Hitbox.luau`** (new): `HeadHeight`, `HeadRadius`, `SlideHeadBack`, `TorsoRadius`, `BodyDown` and `EyeHeight` move here from `Knife.luau`, because two weapons now read them. The knife's `BodyRadius` (its near-miss allowance) stays in `Knife.luau`.

**`src/shared/Weapons/Loadout.luau`** gains `DevGuns` (Studio only) and `MaxActionsPerSecond` 20.

## Files
- **New:**
  - `src/shared/Weapons/Sniper.luau` (config)
  - `src/shared/Weapons/Hitbox.luau` (shared hitbox config)
  - `src/shared/Weapons/Spread.luau` (shared seeded spread, with its self-check)
  - `src/shared/Weapons/SniperModel.model.json` (greybox)
  - `src/server/Weapons/SniperService.luau` (checks, damage, scope state, ammo, world rifle)
  - `src/server/Weapons/HitTest.luau` (ray against the head sphere and body capsule, with rewind; moved out of `KnifeService`)
  - `src/client/Weapons/SniperController.luau` (input, scope, overlay, prediction, effects)
  - `src/client/Weapons/HitFeedback.luau` (moved out of `KnifeController`)
- **Changed:**
  - Loadout, server and client (registration, `setGun`, `DevGuns`, the rate limit)
  - KnifeService and KnifeController (use `HitTest` and `HitFeedback`)
  - CameraController (`setZoom`), MovementController (`setScoped`), Viewmodel (`setHidden`, rifle hold, clips in `build_arms.py`): cafinnell's files, ask first
  - MovementGuard (`positionAt`, sniper animation ids)
  - CharacterPoser (rifle hold layer)
  - the match HUD (crosshair hides on `Scoped`; slot 1 ammo from `Gun1Ammo`)
  - Theme (`WeaponSniper`, and the scope overlay image)
  - Main.server (+1 line)
- Every new Luau file starts with `--!strict`.

## Play-test (sap-test only)
- **Setup:**
  - Only in Jaketa12's test place, sap-test. Never in Randomized Duels or any other open place, subagents included. Ask before running anything in Studio.
  - `Loadout.DevGuns = { Gun1 = "Sniper" }`. Temporary changes go in `src/` through Rojo and are reverted before committing.
  - The place needs `Workspace.PrototypeMap.Arena1v1`, plus a long sightline (100 studs or more) with a thin wall and a gap in it.
- **Scope:**
  - Hold right click: the FOV goes to 24 in 0.3 s, then the overlay shows and the arms hide. Release: back to 80 at once, arms back.
  - The same mouse sweep turns about a quarter as far while scoped, and turning is back to normal after unscoping. Check `MouseDeltaSensitivity` is 1 again after death, a round end, a menu opening and a switch while scoped.
  - Sprinting while scoped doesn't fight the zoom (no FOV kick), and the reticle doesn't bob.
  - Sprint stops, walking is 12, scoping mid-slide keeps the slide, a vault unscopes.
- **Accuracy:**
  - Scoped shots at 300 studs land on the reticle's dot.
  - Unscoped shots at a wall 20 studs away land within a 1.4-stud circle.
  - A quickscope just before 0.3 s spreads.
  - Your own tracer ends where the server says the shot hit (log the gap).
- **Target dummy:** a body hit does 80; two kill; a headshot kills; body plus knife kills; a thin wall blocks; a shot through the gap hits; a shot past 1000 studs misses.
- **Fire, bolt, ammo:**
  - Spamming fire gives one shot per 1.25 s, and each shot unscopes. Holding scope re-scopes after the bolt.
  - Five shots, then the reload starts by itself. Reload takes 2.5 s; switching cancels it; an empty click plays dry fire.
  - Switching to the knife and back doesn't skip the bolt.
- **Lag** (Studio → Test → 2 players, with Incoming Replication Lag at 0.1 s in Studio's network settings):
  - Headshots on the head you see land on a player sliding across at 40 studs/s. Shots clearly behind them miss.
  - With a temporary wide window (±0.3 s), log for many hits how much older than the shot time the matching sample was. Set `InterpDelay` to the typical value and `RewindSlack` to cover how much it varies.
  - Log the gap between the sent origin and the server's eye while sliding. Set `OriginTolerance` above the largest honest gap.
- **Cheats** (a client script firing the remote directly):
  - an origin 10 studs off, or inside a wall: dropped
  - bad values (NaN, huge, a string, missing): dropped
  - `scoped = true` without scoping: the shot spreads
  - `shotTime` far in the past: clamped to 0.3 s
  - firing faster than the bolt, firing with an empty magazine, firing while reloading: dropped
  - Scope spam is capped
- **Two players:** the other player sees the tracer from the rifle, hears the shot from the right place at a distance, and sees the glint only when scoped at from further than 40 studs. The victim gets the red flash.
- **Round:** no damage during the countdown, after the round ends, or from a dead shooter. A full magazine every round.
- **Feedback:** the hit marker draws over the scope overlay. Nothing covers the countdown, the banner or the HP bar.
- **Clean up:** no console errors, no MovementGuard strikes in honest play, `TakeDamage` only in the two weapon services.

## Finish
1. Revert the temporary test changes.
2. Commit on `jake/sniper`, push, and open the PR against `main`. The description ends with the attribution line.
3. In `vault/` (git pull first):
   - **Handoff.md:** what was built, the PR link, what the play-test covered and didn't.
   - **Tasks.md:** the sniper task to Done.
   - **Rounds.md → For weapons:** "the client sends only a look direction" becomes "the knife sends only a look direction; guns also send a checked origin, scope flag and shot time".
   - **Movement.md:** the controls table gets right click / L2 (scope) and R / X (reload).
   - **This plan** becomes the sniper's how-it-works note.

## Known limits
- **Aimbots and triggerbots:** no server check stops a cheat that aims for you. The checks stop impossible shots, not perfect ones.
- **Backtracking:** a cheat can claim any shot time within `RewindMax`, so it can shoot where a target was up to 0.3 s ago. That cap is the ceiling.
- **Shot behind cover:** an honest victim can still be hit up to about 0.3 s after reaching cover. That's the cost of fair shots for the shooter.
- **Scoped speed** is client-side only. A cheat can walk fast while scoped. Later, the server could deny scoped accuracy when MovementGuard's samples show the shooter faster than the scoped speed.
- **Spread** can be predicted from the seed, so a cheat could aim around it. Only an aimbot gains from that.
- **Dummies** aren't rewound, and the head's slide offset isn't rewound.
- **Glass:** every CanCollide part stops shots, so a pane you can see through still blocks. Maps avoid glass until there's a `ShotPassable` tag the ray skips.
- **From the knife plan:** MovementGuard's short-blink and raised-root holes apply to the origin check too.

## Later
- A second zoom level, toggle scope and a scoped-sensitivity setting.
- Gamepad and touch scoping and aim assist, once platforms are decided (Core Q11).
- A damage-direction indicator, near-miss whizz, shell casings.
- `ShotPassable` for glass.
- A server check of scoped speed.
- The lobby try-out range with the whole pool (Core suggestion), so a rolled sniper is never your first time holding one.
- Sniper skins (Meridian Tube, skin guide concept 11).

## Numbers from other games
From memory, not checked against patch notes. They show the usual ranges, nothing more.

| Game, gun | Body | Head | Shot to shot | Zoom | Magazine, reload |
|---|---|---|---|---|---|
| Counter-Strike 2, AWP | about 115 (kills unarmoured) | ×4 | about 1.46 s | two levels | 5, about 3.7 s |
| Counter-Strike 2, SSG 08 | about 88 (doesn't kill) | ×4 | about 1.25 s | two levels | 10 |
| Valorant, Operator | 150 (kills) | 255 | about 1.67 s | 2.5× and 5× | 5, about 3.7 s |
| Valorant, Marshal | 101 (kills 100 HP, not with shields) | 202 | about 0.67 s | about 3.5× | 5 |
| Apex Legends, Sentinel | about 70 | more | about 1.6 s | optics vary | small |

What it means here: with 100 HP and "only headshots kill in one shot" (Decided), ours is a scout-type sniper, not an AWP-type. Its edge is the zoom and the 80 body damage, not a one-shot body hit.

## Open questions (with recommendations)
1. **Is the sniper in the launch pool, as a primary?** Core lists about 5 primaries but doesn't name them. Recommendation: yes, a primary in gun slot 1. reading: asking for this plan means yes.
2. **Body damage?** The Decided rule allows 50 to 99. Recommendation: 80. If play-tests show snipers winning time-outs off one hit, drop it to 70.
3. **Does every shot unscope you?** Recommendation: yes, as in Counter-Strike. It slows scoped follow-ups to 1.55 s and gives the target a moment, and holding scope re-scopes by itself.
4. **Noscopes: spread or not?** Recommendation: a 4° cone when not fully scoped, exact when fully scoped, with the seeded spread so the server enforces it. Alternative: no spread but no crosshair, which a cheat overlay beats. Not recommended.
5. **Does moving or jumping make scoped shots less accurate?** Recommendation: no, not at launch. It fits "every weapon feels good while sliding". Counter-Strike's scout is famously accurate at the top of a jump. Add an air spread only if play-tests show it's too strong.
6. **Can you scope during a slide?** Recommendation: yes. Scoping stops sprint and caps walking at 12, but a slide already going keeps its speed.
7. **How many zoom levels?** Recommendation: one, about 4× (FOV 24). Compact arenas don't need more, and one level is less to learn and tune.
8. **Ammo (Core Q12)?** Recommendation: 5-round magazine, unlimited reserve, 2.5 s reload, full every round.
9. **Glint?** Recommendation: yes, past 40 studs and within 20° of the scope's aim, from the server's scope state.
10. **Should everyone see the tracer?** Recommendation: yes, for 0.15 s. It shows where the shot came from.
11. **How far may the server rewind for lag?** Recommendation: 0.3 s at most. It favours the shooter up to about 250 ms ping and caps how long after cover a victim can be hit.
12. **A leg zone with less damage?** Recommendation: no. Keep the knife's head sphere and body capsule, so all weapons share one hitbox.
13. **Hold or toggle scope?** Recommendation: hold by default, a toggle in Settings later.
14. **Scoped sensitivity?** Recommendation: scale by the zoom (0.25) automatically, and add a setting later.
15. **Can the opponent hear you scope in?** Recommendation: no. The glint is the warning.
16. **Who makes the two-handed arms and the sniper clips?** They live in cafinnell's `build_arms.py`. Recommendation: ask him to add the rifle hold, `GripL` and the five clips before the sniper PR starts.
17. **Should the client send an origin and a shot time?** That changes the [[Rounds]] line "the client sends only a look direction". Recommendation: yes for guns, both checked as above, because a long-range shot can't be fair without them. The knife keeps sending only a direction.
