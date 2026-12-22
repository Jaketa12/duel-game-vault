# Movement

The first movement system, built on branch `friend/movement`. Core says the movement is "slide, sprint and vault" (Decided) and has to "feel techie" (Vision). The picks below were approved on 2026-11-30.

Every number lives in `src/shared/Config/Movement.luau` (in game: `ReplicatedStorage.Config.Movement`). To tune the feel, change values there; no other file needs editing. Units are studs, studs per second and seconds. A default Roblox character walks at 16.

## Approved picks
1. No crouch. The slide lowers your hitbox instead.
2. A slide-jump keeps the slide's speed. Air control is light, and there are no bunny hops.
3. Vault over thin cover up to 4.5 studs tall. Mantle (climb) onto ledges up to 7.5 studs.
4. No wall-run, double jump, dash or ledge hang.
5. No sprint stamina.
6. PC and gamepad controls now. Mobile comes later.
7. No fall damage.
8. ~~The rig stays R6.~~ Changed the same day: everyone is **R15 with the same blocky body**, like RIVALS, so everyone has the same hitbox. See [[#Character body]]. The slide, vault and mantle poses are done in code.

## Controls

| Action | Keyboard | Gamepad |
|---|---|---|
| Move | W A S D or arrow keys | Left stick |
| Jump, vault, mantle | Space | A |
| Sprint | Left Shift (hold) | L3 (left stick click) |
| Slide, or end a slide early | C or Left Ctrl | B |
| Take out the knife | Q | D-pad up |
| Gun slots (slot 1 holds the sniper when you have one) | 1, 2 | D-pad left, D-pad right |
| Swing the knife, fire a gun | Left click | R2 |
| Scope (hold) | Right click | L2 |
| Reload | R | X |
| Debug HUD | F3 | none |

Mobile has no controls yet. The game switches off Roblox's default controls and reads the keys itself (`Config.Keys`), which also hides the default touch buttons.

**Studio play-tests:** don't hold Left Ctrl through a slide. Ctrl+D is Studio's Duplicate shortcut, and Studio keeps keys bound to its shortcuts for itself during a play-test, so D never reaches the game and you can't steer right. Tap Ctrl, or use C. This doesn't happen in the Roblox Player.

## Character body
Everyone spawns as R15 with Roblox's built-in blocky torso, arms and legs and classic proportions, so body hitboxes match: about 5.2 studs tall, HipHeight 2. Players keep their own head, face, skin colour, clothes and accessories (except on the default body, step 3). Because heads stay the player's own, head size can differ between players. Collision uses the inner box (the avatar rules' `CollisionMode = Legacy` is the inner-box setting; there's no separate inner-box option to set), and everyone gets Roblox's standard R15 animations (no animation packs). This is what RIVALS does.

How it works (`src/server/Characters/CharacterSpawner.luau`):
1. `Player:LoadCharacterWithAvatarRulesAsync` spawns the player's own avatar as R15 with the scales fixed, the inner-box collision and the standard animations. It gives R15 even though the place's Avatar Settings say R6.
2. `Humanoid:ApplyDescriptionResetAsync` then swaps the torso, arms and legs for the parts in `Config/Avatar.luau`. Avatar rules can't do this step: a body-part override of 0 means "no override", not "the built-in part".
3. If the load fails, the rig isn't R15, or the swap fails, the character is removed and the spawner tries again: 4 tries, waiting 0.5 s and doubling up to 2 s between them. Nobody ever plays with the wrong body or an R6 rig. If all 4 tries fail (almost always Roblox's avatar service being down), the spawner makes one more try with the **default body** (PR #9): it loads with `CanLoadCharacterAppearance` off, so the avatar service isn't needed, then gets the same parts, scales and avatar rules as everyone (same hitbox), Roblox's classic colours and the built-in smile face (`DefaultBody`), and no clothes or accessories. Nothing shows on the HUD and the round queue doesn't skip them; the next spawn tries their own avatar again. Only if the default body fails too does the player get a `SpawnFailed` attribute, and a lobby spawn starts over 10 s later.

Roblox's automatic spawning is off. The spawner spawns players when they join and 3 s (`Players.RespawnTime`) after they die. **Anything that respawns a player later (the round system) must call `CharacterSpawner.spawn(player)`, not `player:LoadCharacter()`,** or the player comes back with their own avatar's body. `CharacterSpawner.spawn(player, at)` spawns them straight onto a CFrame, and `setRespawnFilter` lets the round system stop the automatic respawn for fighters (see [[Rounds]]). While the server sets a character's `Frozen` attribute (the round countdown), its client ignores movement input.

| Value (`Config/Avatar.luau`) | Default | What it does |
|---|---|---|
| BodyParts.Torso / LeftArm / RightArm / LeftLeg / RightLeg | 0 | body part ids everyone gets; 0 is Roblox's built-in blocky part. Add `Head = 0` to give everyone the same blocky head too (players then lose their own head) |
| Scales.Height / Width / Depth / Head | 1 | body scales, the same for everyone |
| Scales.BodyType / Proportion | 0 | 0 is the classic blocky shape |
| DefaultBody | Bright yellow head and arms, Bright blue torso, Br. yellowish green legs, `rbxasset://textures/face.png` | the default body's look (PR #9). A body loaded with no appearance would otherwise be all black with no face |
| Spawn.Attempts | 4 | tries (load plus body swap) with the player's own avatar before one try with the default body |
| Spawn.RetryDelay / MaxRetryDelay | 0.5 / 2 | seconds before the second try, doubling after each failed try, up to this |
| Spawn.RetryInterval | 10 | after the default body failed too, seconds before a lobby spawn starts over |

Good to know:
- **Avatar Settings** (File → Avatar Settings) are stored per game, not in git, and can't be changed by scripts. Ours still say R6 with outer-box collision. That doesn't matter, because the spawner overrides them. Setting them to R15 Only would only make Studio's previews match.
- **RIVALS** uses "Classic Blocky" parts made by a UGC creator. They are off sale, and RIVALS' torso is now blocked, so we use Roblox's built-in parts (id 0), which can't be taken down.
- **Joints:** in this place R15 bodies are joined by AnimationConstraints (Roblox's avatar joint upgrade), not Motor6Ds. Code that bends joints must handle both, as `CharacterPoser` does.
- **Spawn flash:** for a split second after spawning, other players can see your own avatar's body before it is swapped. This only shows for players whose avatar has a non-blocky body.
- **Hit detection (later):** weapons should ignore accessories (hats, hair), which raycasts hit by default, so they don't make anyone's hitbox bigger. A headshot is a one-shot kill, so headshot checks should use a fixed-size head hitbox (for example an invisible 1.2-stud box welded to the head) rather than the player's own head, or set `Head = 0`.
- **Auto-spawn off:** `default.project.json` sets `Players.CharacterAutoLoads` to false, so Roblox never spawns anyone itself, not even in a Studio play-test before the scripts start.

## Mechanics

### Camera
In a match the camera is locked in first person. In the lobby it's third person with a free mouse ([[Decisions]] 2026-12-02; built in PR 12, merged 2026-12-03). The camera effects below are first person only: in the lobby they're off and the FOV stays at the Field of view setting (default 80, [PR 35](https://github.com/Jaketa12/duel-game/pull/35)). Your view bobs as you walk, faster and bigger the faster you go. It sways a little when you stand still (breathing). It rolls when you strafe, leans into the turn when you steer a slide (level when you slide straight), and pitches down during a vault. It dips when you land from a big fall. FOV goes up by 8 from the Field of view setting when sprinting or flying fast, and by 12 when sliding (80 → 88 / 92 at the default). Everything resets when you respawn, so dying mid-slide doesn't carry the slide FOV or lean into the next life.

All camera and arm motion runs on time and on springs solved exactly for each frame's length, so it looks the same at any frame rate. The bob follows a smooth curve, so steps don't jolt the view.

| Value | Default | What it does |
|---|---|---|
| Camera.BaseFov | 80 | the default field of view; the player's Field of view setting replaces it (PR 35) |
| Camera.SprintFovKick | 8 | added while sprinting |
| Camera.SlideFovKick | 12 | added while sliding |
| Camera.FovSpringFrequency / FovSpringDamping | 3 / 1 | how fast the FOV changes, and whether it overshoots (below 1) |
| Camera.AirFovKickShare | 0.9 | in the air, moving faster than this share of sprint speed also gets the sprint FOV kick |
| Camera.BobAmount / BobSide / BobRoll | 0.1 / 0.05 / 0.5 | up-down studs, side studs, roll degrees per step at walk speed |
| Camera.BobFrequency | 9 | step rhythm at walk speed |
| Camera.BobMinSpeed / BobMinFrequencyScale | 1 / 0.3 | no bob below this speed; the step rhythm never drops below this share of BobFrequency |
| Camera.BobMaxScale | 1.6 | bob stops growing past this many times walk speed |
| Camera.BobBlend | 10 | how fast bob fades in and out |
| Camera.IdleSwayAmount / IdleSwayFrequency / IdleSwaySideShare | 0.02 / 0.25 / 0.5 | breathing sway size, breaths per second, and side sway as a share of it |
| Camera.StrafeTilt / StrafeTiltMaxScale | 2.5 / 1.5 | roll degrees when strafing at walk speed; stops growing past this many times walk speed |
| Camera.SlideTilt / LeanSpringDamping | 6 / 1 | degrees the view leans into a slide turn when steering fully, and how the lean settles |
| Camera.VaultPitch | -4 | pitch degrees during a vault or mantle |
| Camera.TiltSpringFrequency / TiltSpringDamping | 4 / 0.8 | how fast tilts settle; below 1 they overshoot a little |
| Camera.LandDipPerSpeed / LandMinSpeed / LandDipMax | 0.012 / 20 / 0.9 | landing dip per fall speed, smallest fall that dips, biggest dip |
| Camera.LandSpringFrequency / LandSpringDamping | 3.5 / 0.55 | how the dip springs back |

### Arms (first-person viewmodel)
> [PR #3](https://github.com/Jaketa12/duel-game/pull/3) (`friend/arms`, not merged yet) replaces the greybox arms with your own blocky avatar arms, wearing your shirt, plus Blender-keyframed punches. See [[Arms]]. In that PR, `SleeveColor` becomes `ArmThickness`, `RightArmOffset` and `LeftArmOffset` become a rest pose from Blender plus `Offset`, `VaultReach` becomes `VaultPlant` and `VaultSwing`, and `ClipBlendTime` is new. The motion below stays.

Two greybox arms sit in front of the camera. They are animated in code, so nothing needs uploading. They lag behind when you turn, bob with your steps, drop and pump while sprinting, drop and lean into the turn during a slide, lift in the air, kick when you jump or land, and the left hand plants during a vault. Each pose eases in and out over 0.2 s. When the knife and guns exist, they will be held by these arms.

| Value | Default | What it does |
|---|---|---|
| Viewmodel.SleeveColor / SkinColor | dark grey / skin | arm colours |
| Viewmodel.RightArmOffset / LeftArmOffset | (0.62, -0.74, -1.1) / (-0.62, -0.8, -1.15) | resting position relative to the camera |
| Viewmodel.SwayAmount / SwayMax / SwaySpringFrequency / SwaySpringDamping | 0.035 / 0.12 / 5 / 0.7 | lag when turning |
| Viewmodel.SwayRoll | 0.6 | arm roll per radian of sway |
| Viewmodel.BobScale / BobSideShare | 1.4 / 0.5 | arm bob compared with camera bob, and side bob as a share of up-down bob |
| Viewmodel.SprintDrop / SprintTilt / SprintPump | 0.18 / 22 / 12 | sprint: lower, roll, swing per step |
| Viewmodel.SlideTilt | 18 | degrees the arms lean into a slide turn when steering fully |
| Viewmodel.SlideDrop | 0.1 | arms lower while sliding |
| Viewmodel.AirLift | 0.08 | rise in the air |
| Viewmodel.JumpKick / JumpKickPitch | 0.9 / 0.4 | jump kick (arms lag down and tip up) |
| Viewmodel.LandKickPerSpeed / LandKickMax / LandKickPitchShare | 0.025 / 3 / 0.3 | landing kick per fall speed, biggest kick, and how much of it tips the arms down |
| Viewmodel.VaultKick / VaultKickPitch | 0.6 / 0.5 | kick when a vault or mantle starts |
| Viewmodel.KickSpringFrequency / KickSpringDamping | 4 / 0.5 | how kicks spring back |
| Viewmodel.VaultReach | 0.55 | how far the left hand reaches on a vault |
| Viewmodel.StateBlendTime | 0.2 | seconds the arms take to ease from one pose to the next |

### Walk
| Value | Default | What it does |
|---|---|---|
| Walk.Speed | 18 | walking speed |
| Walk.Deceleration | 50 | speed lost per second when you land faster than you can run (after a slide-jump), so you slow down smoothly instead of stopping dead |
| Walk.MaxSlopeAngle | 50 | steeper ground can't be walked up (the 60° ramp) |

### Sprint
Hold Shift while moving forward. In first person, sprinting only works within 50° of where you look, so you can't sprint backwards or sideways. In the third-person lobby (PR 12) any direction works, because your body turns the way you move. There is no stamina.

| Value | Default | What it does |
|---|---|---|
| Sprint.Speed | 26 | sprint speed |
| Sprint.Mode | "Hold" | "Hold": hold the key. "Toggle": press once; it stops when you stop moving. "Auto": always sprint when moving forward |
| Sprint.MaxAngleFromForward | 50 | in first person, sprint only within this angle of where you look |

### Jump
One jump per press: holding Space doesn't keep jumping. A press just before landing still counts. A normal jump carries at most run speed, so chaining jumps (bunny hopping) gains nothing. A jump never lifts the body more than its jump height. Roblox's Humanoid sometimes launches harder than asked: pressed against a wall, a jump rose 7.2-7.95 instead of 5.5 and landed on the 9-stud ledge. The upward speed is now capped at what would still stop at the jump height.

| Value | Default | What it does |
|---|---|---|
| Jump.Height | 5.5 | how high your feet rise |
| Jump.Buffer | 0.1 | a press this long before landing still jumps |
| Jump.RiseSlack | 0.3 | how far past its jump height a jump's body may rise before its upward speed is capped |
| World.Gravity | 220 | Roblox's default is 196.2; higher makes jumps snappier, while jump height stays Jump.Height |

### Air control
Light. In the air you can steer your momentum, but slowly. Holding against it brakes. Letting go of the keys slows you down.

| Value | Default | What it does |
|---|---|---|
| Air.Acceleration | 40 | speed gained per second, up to walk or sprint speed (standing jumps) |
| Air.Drag | 6 | carried speed lost per second, down to walk or sprint speed (keeps slide-jump momentum) |
| Air.NoInputDrag | 12 | speed lost per second with no keys held |
| Air.BrakeDrag | 35 | speed lost per second while holding against your momentum |
| Air.BrakeAngle | 107.5 | holding more than this many degrees away from your momentum brakes it |
| Air.TurnRate | 160 | degrees per second you can turn your momentum |
| Air.FreeTurnBelow | 2 | slower than this, your air direction follows the keys at once (standing jumps) |

### Slide
Press C while sprinting (you must be going at least 21). There's no slide cooldown: on the ground you can always slide (PR #9). After 1.6 s of normal running since your last slide, you burst to 38; any other slide (a chained one, or one on a slide-jump's landing) starts at the speed you have and adds nothing, so chains can't stack speed. A boosted slide then slows down on flat ground: a flat slide lasts about 1 s and covers about 27 studs. Going downhill speeds you up, to a cap of 50. Going uphill slows you faster. Steer by looking while you hold W, or with the keys you hold (W+D bends the slide 45° right, D alone 90°). The slide turns towards where you steer at up to 100° a second, the same both ways, and the view and arms lean into the turn. Let go of the keys to slide straight while you look around. The slide ends when you drop below 14, or when you press C again. Your body (hitbox and camera) drops by 1.4 studs, so you can slide under low gaps. A bigger drop would sink the slide pose's legs into the floor. If something is above you when the slide ends, you keep crawling until there is room to stand; C pressed while crawling ends the slide as soon as there's room, and you can't jump out of a crawl. Other players never count as something above you. A slide that a wall or a player stops (slower than 14 for 0.15 s) ends, or turns into a crawl if there's no room. A crawl that a wall or a player stops (moving slower than 5 for 0.15 s) stands still instead of creeping along the wall or slowly turning (PR #9). It sets off straight where you steer once the way is clear (a player moved on), once you steer more than 40° off the wall (then it slides along it), or when you let go of the keys and press again. If it can't see what stopped it, steer 60° from where it stopped. A slide keeps going for 0.2 s off the ground (a ramp crest or a step down), then turns into a fall that keeps its speed. Pressing C up to 0.2 s before you land starts a slide on landing.

| Value | Default | What it does |
|---|---|---|
| Slide.MinEntrySpeed | 21 | must be this fast to start a slide (sprinting is, walking isn't) |
| Slide.StartSpeed | 38 | a boosted slide (after BoostRunUp) starts at this speed, or your own speed if higher; any other slide starts at your own speed |
| Slide.BoostRunUp | 1.6 | seconds of normal running (on the ground, no faster than walk or sprint speed once a landing's extra speed has eased off) since the last slide started before a slide gets the StartSpeed boost. Air and vault time neither count nor reset it; a new life starts with it ready. Caps the fastest flat chain at about 28.6, sprint + 10% (sim 28.60 at 60 fps, up to 29.8 over 3 s; measured 28.39 in CAF-TEST at 15 fps) (PR #9) |
| Slide.MaxSpeed | 50 | cap, including speed gained downhill |
| Slide.Friction | 23 | speed lost per second on flat ground (was 16: about 1.5 s and 40 studs, now about 1 s and 27) |
| Slide.SlopeAcceleration | 70 | speed gained per second straight down a slope, times sin(slope angle) |
| Slide.ExitSpeed | 14 | the slide ends below this |
| Slide.CrawlSpeed | 10 | speed while stuck low under something |
| Slide.CrawlStopSpeed | 5 | a crawl moving slower than this for BlockedEndTime is pinned and stops. It goes by the root's real movement, not its velocity (the push into a wall shows in the velocity) |
| Slide.CrawlAlongMargin | 10 | degrees past asin(CrawlStopSpeed / CrawlSpeed) = 30° you steer off a wall before a stopped crawl slides along it (40° in all) |
| Slide.CrawlProbeDistance | 0.5 | how far in front of a stopped crawl it casts for the wall or player that stopped it |
| Slide.SteerRate | 100 | degrees per second the slide turns towards where you steer (was 70; raised so the shorter slide can still turn about as far, ~105°) |
| Slide.SteerFullAt | 30 | steering this many degrees away from the slide counts as full steering, for the camera and arm lean |
| Slide.InputBuffer | 0.2 | a slide pressed this long before it can start (before landing, say) starts as soon as it can |
| Slide.AirGrace | 0.2 | seconds a slide keeps going off the ground before it becomes a fall |
| Slide.BlockedEndTime | 0.15 | seconds a slide may move slower than ExitSpeed (blocked) before it ends |
| Slide.LowerBy | 1.4 | how far the body drops |
| Slide.LowerSpeed | 14 | how fast it drops and rises |
| Slide.MinHipHeight | 0.2 | the slide never lowers HipHeight below this |
| Body.StandHeight / Width / Depth / StepAllowance | 5.3 / 1.8 / 0.8 / 1 | the room needed to stand: checked before a slide ends, before a jump out of a slide and where a vault or mantle lands. The footprint turns with the body and sits just inside it, so a wall you touch doesn't count |
| Body.GroundProbeDepth | 1.5 | how far below the feet the ground (and its slope) is looked for |

### Slide-jump
Jump during a slide and you keep the slide's speed (up to 42) in the air, and go higher than a normal jump: the top of a slide-jump is 18% above a normal jump's. Every jump also makes up the height your body is still lowered by: the 1.4 studs in a slide, and whatever is left while you rise back after one. Before this, a slide-jump peaked lower than a normal jump. Light air control and drag then slowly bring you back to run speed. Landing slows you down smoothly. Slide → jump → land → slide again is the fastest way to move. Only the first slide after a 1.6 s run-up is boosted, so the best flat chain (run-up, boosted slide, slide-jump, landing slide, slide-jump, run-up again) averages about 28.6 studs/s, 10% over sprinting (PR #9; it was about 34 with the old 0.6 s cooldown; measured 28.39 in CAF-TEST at 15 fps). A jump in the first 0.1 s of a slide waits until the slide has lasted 0.1 s, so pressing C and Space together can't give a slide-jump without a slide.

| Value | Default | What it does |
|---|---|---|
| SlideJump.SpeedCarry | 1 | fraction of slide speed kept when you jump |
| SlideJump.MaxCarrySpeed | 42 | cap on the carried speed |
| SlideJump.HeightMultiplier | 1.18 | a slide-jump peaks this many times as high as a normal jump |
| SlideJump.MinSlideTime | 0.1 | seconds of real sliding before a jump can leave a slide; an earlier press waits |

### Vault and mantle
Run at cover and press Space while moving forward:
- **Vault:** thin cover (up to 4 studs thick) from 1.25 to 4.5 studs tall. You go up and over and land on the other side, keeping your speed (at least 22).
- **Mantle:** a ledge up to 7.5 studs tall, or cover too thick to vault. You climb up onto it and come out at 12.
- **Air mantle:** press Space in the air (or hold it while falling) near a ledge, and you climb it if it's within 2.5 studs above your feet. It never climbs higher than 7.5 above the ground you last stood on, so 7.5 is the highest ledge you can climb either way. A plain jump can still land on any ledge your body clears, because the legs don't collide. A normal jump reaches 7.5, and a slide-jump about 8.7, so it lands on the 8-stud test ledge but not the 9. Whether that's OK needs a decision ([[Decisions]]).

Anything under 1.25 studs you just walk or jump over, on the ground or in the air. A vault needs ground within 10 studs below the far side and room to stand where you land. Before a vault or mantle starts, its whole path is checked clear, so you can't pass through fences, bars or other players. Out of a slide, a vault or mantle needs room to stand.

| Value | Default | What it does |
|---|---|---|
| Vault.CheckDistance | 2.5 | how far ahead cover is detected |
| Vault.MinHeight | 1.25 | lower obstacles are just stepped or jumped over |
| Vault.MaxVaultHeight | 4.5 | thin cover up to this height is vaulted |
| Vault.MaxThickness | 4 | thicker cover is mantled instead |
| Vault.MaxAngleFromLook | 72.5 | in first person, you only vault or mantle while moving within this angle of where you look |
| Vault.MaxMantleHeight | 7.5 | highest ledge you can climb, from the ground or the air, measured from the ground you last stood on |
| Vault.AirMantleReach / AirMinHeight | 2.5 / 0.3 | in the air, a ledge must be between these heights above your feet |
| Vault.ProbeFromShare | 0.6 | the wall check starts this share of the lowest climbable height above the feet |
| Vault.Clearance | 0.6 | how far your feet clear the top on a vault |
| Vault.MantleClearance | 0.25 | how far your feet rise above a ledge before stepping onto it |
| Vault.OverHeight | 2.5 | room needed above cover for the body to pass over it |
| Vault.PathSteps | 8 | straight pieces the path is checked in before a vault or mantle starts |
| Vault.MaxDrop | 10 | a vault needs ground within this distance below the far side |
| Vault.LandingGap | 1.5 | how far past the far edge you land |
| Vault.MantleInset | 1.2 | how far onto a ledge you end up |
| Vault.VaultDuration / VaultPeakAt | 0.36 / 0.45 | vault time, and the share of it spent rising |
| Vault.MantleBaseDuration / MantlePerStud / MantleRiseAt | 0.18 / 0.04 / 0.7 | mantle time, plus time per stud of height, and the share spent rising |
| Vault.SpeedKeep | 1 | fraction of entry speed kept through a vault |
| Vault.ExitSpeed | 22 | minimum speed coming out of a vault |
| Vault.MantleExitSpeed | 12 | speed after climbing a ledge |
| Vault.Cooldown | 0.2 | seconds before the next vault |

### Third-person poses (what other players see)
Roblox's standard R15 animations still play idle, walk, run, jump and fall. While sliding, vaulting or mantling, code bends each character's joints into a pose: leaning back with a leg out for the slide, a side vault with one hand planted (the body turned 25°, no roll or tip, so the head stays on its hitbox), and both arms up for the mantle. Each player's client reports its state to the server, which puts it on their character so everyone's clients can pose it. This is only cosmetic; the server never trusts it.

While a pose is on, it drives the whole body. Body joints the pose doesn't list go to their rest pose, because Roblox's run animation keeps playing underneath a slide (sped up to the slide's speed). Before this, it showed through the elbows and hands, which flapped on other players' screens. Poses ease in and out (smoothstep), and Roblox animating far-away characters less often doesn't make them jitter.

| Value | Default | What it does |
|---|---|---|
| ThirdPerson.PoseBlendTime | 0.15 | seconds characters take to ease into and out of a pose |
| ThirdPerson.TrackFadeIn / TrackFadeOut | 0.15 / 0.2 | fade times for uploaded slide, vault and mantle animations |
| ThirdPerson.TrackFadeMaxShare | 0.3 | a short move (a vault) fades in for at most this share of its length |
| ThirdPerson.StateSendInterval / MaxStateReportsPerSecond | 0.05 / 30 | how often a client sends its state, and the most reports a second the server accepts |
| Animations.Slide / Vault / Mantle | "" | optional uploaded animation ids; empty uses the code pose |

To swap a code pose for a keyframed animation later:
1. Insert an R15 rig: Avatar tab → Rig Builder → R15 → Block Rig.
2. Animate it in the Animation Editor (Avatar tab). Set the priority to Action and turn Looping on for the slide.
3. In the Animation Editor's ⋯ menu, choose Publish to Roblox. Then copy the asset id.
4. Paste it into Config, for example `Slide = "rbxassetid://1234567890"`.

A vault or mantle animation must keep the head upright over the root, as the code poses do. The server's head hitbox moves only for the slide, and a client can hold Vault or Mantle all round, so a tipped or rolled torso would draw the head off its hitbox (PR 169).

The animation must be owned by whoever owns the game, or it won't play. The game belongs to a group, so it has to be published to the group by a member allowed to create animations there.

**AI-generated starting points:** the Studio MCP's `generate_animation` made R15 slide, vault and mantle clips on 2026-11-30. They sit in the place at `ServerStorage.RBX_ASSISTANT_ANIMGEN` (KeyframeSequences named slide, vault and mantle, plus the rig they were made on), and are saved with the place when you save or publish it. They aren't usable as they are:
- They are raw takes 4 to 6 s long, looping. Each needs trimming to the one move (the vault itself is roughly 2.0 to 3.8 s into its clip).
- Root motion (the body travelling) must be removed, because the code already moves the character.
- Uploading them failed: Claude's account isn't allowed to create animations for the group. A group member with that permission must publish them (step 3).

### Debug HUD (F3)
A panel in the top-left shows:
- FPS
- state (Idle, Walk, Sprint, Slide, Air, Vault, Mantle)
- horizontal and vertical speed
- whether you're on the ground
- WalkSpeed
- the slide boost (ready, or the run-up seconds it still needs)
- how hard you're steering a slide (-1 full left to +1 full right)
- the sprint mode
- how many times the server corrected you, and why

### Fixes from the Relay play-test (PR 33)
Four bugs found testing [[Relay]] (→ Code issues found), fixed in [PR 33](https://github.com/Jaketa12/duel-game/pull/33) on `friend/movement-fixes` (ready to merge):
- **Slide-only gaps stop walking.** Walking or sprinting into a gap only a slide fits (like a 3.5 slot) stops at its face like a wall, or slides along it if you move diagonally. Slides still pass under. A body already under something moves as before, so nothing can trap it. The look-ahead checks every footprint out to this frame's move, so it holds at low frame rates.
- **A slide-jump into a wall** no longer throws you backward. Slide speed is only carried into a jump when the body isn't moving back against the slide.
- **The vault holds its path.** `holdVaultPath` puts the root back on the planned vault path after physics each frame, so a long frame can't overshoot into a roof.
- **The UpperTorso doesn't collide while alive** (`Rig.PassThroughGroup`), so the sprint lean can't catch on a taller part behind a low wall. It collides again on death, so the body lies on the floor whole.
- **Still open:** a slide-jump at a glancing angle along a wall carries slide speed sideways.

## Server checks (anti speed hack, teleport, fly and noclip)
Each client moves its own character, so the server checks the result. It never trusts what the client says it is doing (the MoveState attribute is only for poses and the head's lean in a slide). Every check works from where the character's parts really are (`src/server/Movement/MovementGuard.luau`). While `ENFORCE` in that file is false (as now), none of the checks below run ([PR 214](https://github.com/Jaketa12/duel-game/pull/214)). The server only keeps where each player was, which way they faced and whether they were sliding, for the gun lag rewind and for checking where a shot, stab or throw came from. Nobody is put back, and Studio prints no strikes, so a quiet Output proves nothing.

Every frame:
- **teleport:** movement beyond the top speed (the 50 slide cap, ×1.15 for lag = 57.5), sideways plus upward (falling is free), is added up and paid back at that speed. Past 12 studs of it you're put back at once. The server sees a client's teleport smoothed over about 0.08-0.15 s, so in a Studio play-test a blink is put back from about 17-20 studs, not 12.
- **short teleports** (PR 122, waiting to merge after PR 81): every client sends its root's velocity with its position, and an honest root moves as that velocity says (physics does, and vaults and mantles set it to their path). Each time the root moves, the server allows the fastest velocity sent in the last 0.3 s ×1.15 for the time since it last moved (up to 3 s), plus 2 studs/s for at most 0.3 s of that. Only the last 0.3 s counts, so stopping earns no allowance for a teleport after it. Movement beyond it adds up, movement under it pays it back, and standing still pays it back at 2 studs/s. Past 4 studs you're put back at once. Not judged in a seat, during a grace, or on the first move after one. Play-tested: a teleport of 6+ studs from standing, 5+ while sprinting, or 7+ after a sprint and a short stop (7 of 8 tries) is put back, while slides, vaults, mantles, stairs and 3G or 200 ms jitter stay at 2.7 studs or less. A client that fakes its velocity too is still held to the top-speed budget above.
- **walls:** the root's path from its last clear spot is swept against the world. A short detour off a wall forgives cutting a corner between samples.

Every 0.25 s, each of these gives a strike:
- **sustained:** averaging more than 34 over 3 s (a chain of slides and slide-jumps can't), with up to 16 more allowed while going downhill
- **flying:** in the air without falling for more than 1 s. If there's no ground under the root's centre, it's looked for under the root's footprint plus 0.25 on each side (the Humanoid stands on a ledge until its root centre is about 0.7 past the edge), so standing on a ledge edge isn't flying.
- **rising:** higher above the last ground than any jump plus climb
- **sunk:** the root nearer the floor than a full slide lowers it (Humanoid.HipHeight doesn't replicate to the server, so the server measures the root's height above the floor instead of clamping it). The floor is the lowest one under the root's centre and corners, so a stair edge reads high. With the centre past a ledge edge, it's the highest floor under the footprint, followed along its slope to under the centre, so lower ground beyond the edge can't hide a sunk body. Water never counts as low.
- **low:** lowered with room to stand, slower than a slide (Slide.ExitSpeed / Leeway, about 12.2), for longer than MaxLowTime, with time given back going downhill. Since PR #9 slides can follow each other with no break, so low time at slide speed is given back as when standing. That means a hacked client could hold a slide-height hitbox at 12.2+ studs/s; an honest one can already stay low at about 23-25 by tapping C (open question for Jaketa12 on PR #9)
- **crouching:** lowered, with room to stand and nearly still, for more than 0.5 s
- **walls:** still blocked after 0.2 s (moved through, or stuck in, a wall)
- **body:** the head more than 3 studs, or another body part more than 4.5 studs, from the root (skipped while an emote plays)
- **tilt:** the root leaning more than 30° from upright

Three strikes within 4 s puts you back where you last were fine, and your F3 HUD shows why. "Fine" means standing on the ground, clear of walls, with nothing to pay back, at a spot the 3 s average has already measured. So right after a put-back, the spot doesn't follow a speed hacker while the average is still blind. When the server moves a living character (a round reset), it must call `MovementGuard.exempt(player, seconds, at)` **right after** moving it, passing where it put the character. For a launch (an impulse grenade), pass `seconds` that cover the whole flight and `launch = true`: `exempt(player, seconds, at, true)`. The spawner already calls it after each body swap, anchored where the body spawned (taken before the swap, so moving during the swap counts). Every new character also gets 2 s with no checks. When a grace ends, the character is judged from where it started, so a teleport during a grace is still caught, and the 3 s average starts from that spot at the grace's start, so a grace can't hide a speed hack. After a launch it doesn't, because the flight would count; then the sustained check starts again 1.5 s after the grace. Positions the client reports during a grace never count: it can still report where it was before the server moved it. A launch's flight is still sampled for the gun lag rewind and `recentVelocity` (PR 173), and the checks skip it. While `ENFORCE` is true, teleporting yourself from the command bar during a play-test gets you put back, which is how you can tell the check works. While it's false, nothing happens.

| Value | Default | What it does |
|---|---|---|
| Guard.CheckInterval | 0.25 | seconds between strike checks |
| Guard.Leeway | 1.15 | multiplier on every speed limit, for lag |
| Guard.ExcessDistance | 12 | studs of movement beyond the top speed before an instant put-back |
| Guard.BlinkDistance / BlinkSlack | 4 / 2 | (PR 122) studs of movement beyond the sent velocity before an instant put-back, and studs/s allowed above it for jitter (and paid back standing still) |
| Guard.BlinkWindow / BlinkMaxGap / BlinkCarry | 0.3 / 3 / 0.25 | (PR 122) seconds of the latest sent velocities whose fastest sets the allowance, the longest gap between moves judged, and how long unused allowance is kept for a catch-up |
| Guard.SustainedWindow / SustainedMaxSpeed | 3 / 30 | seconds and average speed for the sustained check (was 34; PR #9). The best flat chain's 3 s window is up to about 29.8 (29.70 measured), so the room for lag comes from Leeway: flat ground allows 34.5 |
| Guard.DescentAllowance / MaxDescentBonus | 1.5 / 20 | extra sustained speed per stud/s of descent, and its cap (Slide.MaxSpeed - SustainedMaxSpeed; was 16) |
| Guard.SampleInterval / MinWindowCoverage | 0.1 / 0.5 | position samples while standing still; the sustained check waits for this share of its window |
| Guard.GroundCheckDistance | 4 | ground this close below the feet counts as standing |
| Guard.MaxHoverTime / HoverFallSpeed | 1 / 4 | seconds in the air not falling faster than this before it counts as flying |
| Guard.RiseLeeway | 3 | extra height allowed above the highest jump plus climb |
| Guard.LowMargin / SinkLeeway / MaxSinkTime | 0.5 / 0.4 / 0.25 | how low counts as lowered, how much lower than a slide is never legit, and for how long |
| Guard.MaxLowTime / LowRefundPerStud / LowRecoverRate | 2.4 / 0.1 / 3 | seconds lowered with room to stand and slower than a slide, time given back per stud descended, and per second standing or lowered at slide speed |
| Guard.LowMinSpeed / MaxSlowLowTime | 8 / 0.5 | lowered and slower than this, with room to stand, counts as crouching, for at most this long |
| Guard.RoomSlack | 0.2 | studs added to the body in the server's room-to-stand check |
| Guard.MaxClipTime / ClipDetour / ClipGapTime / ClipDetourSteps | 0.2 / 2 / 0.1 / 3 | the wall check: time allowed blocked, detour size, and side detours after a gap in samples |
| Guard.MaxHeadDistance / MaxPartDistance / MaxTilt | 3 / 4.5 / 30 | body-part distances from the root, and tilt from upright |
| Guard.StrikeLimit / StrikeWindow | 3 / 4 | strikes within that many seconds before you're put back |
| Guard.SpawnGrace / CorrectionGrace | 2 / 1 | seconds with no checks after spawning and after being put back |
| Guard.LogStrikes | true | print every strike in Studio's output, only while `ENFORCE` is true ([PR 214](https://github.com/Jaketa12/duel-game/pull/214)) |

Known limits: a blink through a narrow obstacle right after standing still can pass if it's short. That's 12 studs in theory, and about 17-19 in a Studio play-test because of the smoothing above. With PR 122 it's about 5 from standing and 3-5 while running. Blinking in small steps still gains about 2 studs a second, and in the 1 s after a put-back only the top-speed budget judges. A stall's catch-up passes only if the server keeps the last velocity it got during the stall (assumed, not seen in Studio); if not, it's put back as an excused stall. short bursts up to 57.5 pass, and a client that ignores put-backs still gets about 70 studs per correction cycle (follow-up: kick or log after repeated put-backs).

## Prototype map
`Workspace.PrototypeMap` (grey grid parts with numbers and signs) has:
- **SpeedPad**, west of spawn: lines every 10 studs from a red start line, to time speeds.
- **Ramps**, north: 15°, 30°, 45° and 60° ramps, each rising 10 studs. 60° is too steep to walk up; slide down the others to feel slope speed.
- **JumpVaultCourse**, east:
  - jump boxes 1 to 8 studs tall (running at one and pressing Space mantles it; to test plain jump height, stand still next to it and jump)
  - vault walls 2 to 6 tall (4.5 is the highest vault)
  - wide covers
  - ledges 3 to 9 tall (7.5 is the highest mantle, from the ground or the air; 8 and 9 can't be climbed)
  - stairs with 0.5 to 2 stud steps
- **Corridor**, south: 200 studs long, with numbers every 10. A yellow beam at the 150 mark leaves 3.5 studs of clearance, low enough that you can only slide under it.
- **Arena1v1**, far south: a symmetrical 100 × 60 arena with a centre platform, low walls, crates and tall cover. Red and blue spawn pads sit at each end.

The map isn't synced by Rojo. Save it to the repo at `assets/maps/prototype.rbxm`: right-click PrototypeMap → Save to File.

## What to try (judging the feel)
Press F3 to watch speed and state while you test.
1. **SpeedPad (west):** walk, then sprint along the 10-stud lines. Does 18 feel too slow, and 26 fast enough? Is the FOV kick and arm pump too much?
2. **Slide:** sprint, then press C. A flat slide lasts about 1 s and covers about 27 studs. Steer it both ways: hold W and look, or hold A or D. The view and arms should lean into the turn. Press C again to stop early. Too long or too short? Too much or too little steering? (Slide.Friction, Slide.StartSpeed, Slide.SteerRate)
3. **Slide-jump:** slide, then press Space. It should go a bit higher than a normal jump. Land and slide again right away; chaining these is the fastest way to move. Does it feel techie, or too strong? (SlideJump, Air.Drag)
4. **Ramps (north):** slide down the 15°, 30° and 45° ramps and feel the speed build. Try walking up the 60° ramp (you can't).
5. **JumpVaultCourse (east):**
   - Run at the walls and press Space. 2 to 4.5 vault; 5 and 6 do nothing.
   - On the ledges, Space climbs 3 to 7.5.
   - 8 and 9 can't be climbed, even with a slide-jump and Space held.
   - Is the vault quick enough? (Vault.VaultDuration)
6. **Corridor (south):** sprint and slide under the yellow beam at 150. You can't walk under it.
7. **Arena (far south):** move through it like a duel. Slide between cover, vault the low walls, climb the crates.
8. **In the air:** jump while sprinting and steer. Is the control too light or too floaty? (Air.TurnRate, World.Gravity)

## Code
| File | What it does |
|---|---|
| `src/shared/Config/Movement.luau` | every tunable value |
| `src/shared/Config/Avatar.luau` | the body everyone spawns with |
| `src/server/Characters/CharacterSpawner.luau` | spawns and respawns players with that body |
| `src/shared/Movement/MoveState.luau` | the state names |
| `src/shared/Movement/Ledge.luau` | finds vaultable cover and climbable ledges |
| `src/shared/Movement/Rig.luau` | R15 body measurements and the vault pass-through collision group |
| `src/shared/Movement/Room.luau` | the room-to-stand check, shared by the client and the server |
| `src/shared/Movement/Remotes.luau` | the two RemoteEvents |
| `src/shared/Util/Spring.luau` | the spring used by the camera and arms (solved exactly, so frame-rate independent) |
| `src/shared/Util/Blend.luau` | eased 0-to-1 blends for arm and third-person poses |
| `src/client/Movement/MovementInput.luau` | reads keys and gamepad (blocked while typing or in menus), switches off the default controls |
| `src/client/Movement/MovementController.luau` | states, slide, jump, air control, vault and mantle |
| `src/client/Movement/CameraController.luau` | first-person camera, bob, tilt and FOV |
| `src/client/Movement/Viewmodel.luau` | first-person arms |
| `src/client/Movement/CharacterPoser.luau` | third-person slide, vault and mantle poses |
| `src/client/Movement/DebugHud.luau` | the F3 HUD |
| `src/server/Movement/MovementGuard.luau` | server speed and fly checks |
| `src/server/Movement/StateRelay.luau` | passes each player's state to everyone, for poses |
