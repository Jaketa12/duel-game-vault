# Arms (first-person viewmodel)

> Status: in review, [PR #3](https://github.com/Jaketa12/duel-game/pull/3) (`friend/arms`, stacked on `friend/rounds`). Not merged yet.

In first person you see your own blocky avatar arms, wearing your shirt and skin colour, held up in a loose guard. As in RIVALS, they're your avatar's arms, not a separate model. Only you see them, because they're parented to your camera; other players see your normal R15 character.

The rest pose and the punches are keyframed in Blender. Everything that moves with your movement stays in code: sway, bob, sprint, slide, air, jump and land kicks, and vault ([[Movement#Arms (first-person viewmodel)]]).

## How they're made
- **Copied from your character:** your `RightUpperArm`, `RightLowerArm`, `RightHand` and the left ones are copied, with their joints and attachments left out.
- **Resized:** each copy is `Viewmodel.ArmThickness` thick. It's long enough to overlap at the shoulder, elbow and wrist the way the parts overlap on your character.
- **The shirt:** the copies go in a model with a copy of your Shirt and a display-only Humanoid. The Humanoid is what wraps the shirt around R15 parts.
  - Only the classic Shirt is copied. Layered clothing (a 3D jacket or hoodie) isn't, so in a layered jacket you see the Shirt underneath in first person, or bare arms if there isn't one. Accepted for now; other players still see the jacket.
- **When they're copied:**
  - They wait until the server has given you the uniform blocky body. `CharacterSpawner` sets the `UniformBody` attribute (`Config.Avatar.BodyReadyAttribute`) on the character as soon as the body is final (right after the swap; with PR 9's default body, after its avatar rules and face too), before the spawn's last steps (rigid joints, the movement-check grace), so a failure in those can't hold the arms back. If the attribute never comes, the arms copy whatever is there after 5 s (`BODY_WAIT`).
  - They're copied again whenever your character, its arm parts, their colour or the shirt change. This covers respawns and an outfit loading late.
- **Fallback:** a missing arm part becomes a plain block in its colour, or in `SkinColor`.
- **Animations**, keyframed on a two-bone IK rig and baked to frames:
  - `PunchRight`: 0.37 s, and the hit lands at 0.17 s
  - `PunchLeft`: the same, mirrored
  - the other arm guards slightly during each punch

## For the knife (and anything held)
`src/client/Movement/Viewmodel.luau`:

| Call | What it does |
|---|---|
| `Viewmodel.play(name, speed?)` | Plays a baked clip, easing over from whatever was playing (`Viewmodel.ClipBlendTime`). Returns false, and plays nothing, if there's no clip with that name or the arms are hidden, so a clip asked for while dead is never saved for the next life. |
| `Viewmodel.punch()` | Punches right, then left, and so on. Every life (so every round) starts with the right. A punch while the arms are hidden does nothing and doesn't swap the fist. The placeholder punch (left click in a fight) calls this. |
| `Viewmodel.isShown()` | Whether the arms are on screen. False while dead, and at the start of each life until the server has given you your body (or 5 s pass). With PR 12 (the lobby camera, in review) it's also false in the third-person lobby: the arms show only for a match's fighters, once the camera has zoomed in to the head. A held item hides itself while this is false. |
| `Viewmodel.onShown(listener)` | Runs `listener` each time the arms appear: every new life once the body is ready, and whenever they show again after being hidden. A held item plays its equip clip here, not when `isShown()` turns true: on a quick round respawn the arms can hide and show again in one frame, so a later step never reads false. It runs in the arms' render step, after they're placed, so `getGrip()` and `play()` work inside it. A listener added while the arms are already showing isn't called for that showing. |
| `Viewmodel.getClipTiming(name)` | The clip's length and the time until it lands, so a swing sound or hit check can line up. |
| `Viewmodel.getGrip()` | The `RightGripAttachment` at the end of the right hand, placed and turned like a character's. A tool lines up the same way it would in a character's hand: `handle.CFrame = grip.WorldCFrame * tool.Grip:Inverse()`. Look it up again each time you need it, because the arms are rebuilt when your character or shirt changes. Nil while the arms are hidden: the old attachment stays where the hand was when you died. |

`getGrip()` and `isShown()` are updated in the arms' render step (Camera+2), so read them from a step bound after that, or a held item lags a frame behind the hand.

New attacks, such as knife slashes, are new clips baked in `build_arms.py`, then rebuilt and regenerated. There's nothing to upload. The script only makes punches today, so the first new clip also needs:
- a length per clip (`CLIP_LENGTH` is shared by every clip now)
- its own key lists (`PUNCH_KEYS` and `GUARD_KEYS` are the punch's)
- wrist yaw and roll keys, if the swing turns the hand (only wrist pitch is keyed now)
- an entry in `CLIPS`: its start frame and the hand that strikes

`HitTime` is when the striking hand is furthest from rest, which fits a punch. A slash may make contact at another moment, so check it in the bake output.

## Tuning (`Config/Movement.luau`, `Viewmodel`)
| Value | Default | What it does |
|---|---|---|
| ArmThickness | 0.5 | studs; how thick the arms are. Keep `ARM_THICKNESS` in `build_arms.py` the same so the previews match. |
| SkinColor | skin | colour for any arm part your character doesn't have |
| Offset | (0, 0, 0) | nudges both arms from their modelled rest; X moves them apart (mirrored) |
| VaultPlant | offset (0.12, -0.02, -0.45), angles (-55, 0, 0) | left arm reaching to plant on a vault, turned around the forearm |
| VaultSwing | offset (0.1, -0.4, 0.3), angles (-30, 0, 20) | right arm swinging back on a vault |
| ClipBlendTime | 0.06 | seconds a new clip takes to ease over from the last one |

`SleeveColor`, `SleeveMaterial`, `RightArmOffset`, `LeftArmOffset` and `VaultReach` are gone. The arms wear your shirt now, and the rest pose comes from Blender.

## Changing the pose or animations
Everything is in `assets/arms/`. You need Blender (5.x) and Python with numpy.

1. Edit `build_arms.py`. The tunables are at the top: wrist positions, arm lengths, punch keyframes and thickness.
2. Build. This writes `arms_bake.json`, `ViewmodelArms.blend` and preview renders into `out/`. The previews show the blocky arms from the game camera, laid out exactly as in the game.
   `blender --background --factory-startup --python build_arms.py -- out`
   Add `--no-render` to skip the previews. `out/` (and `arms_out/`, the folder you get with no name) is gitignored.
   - The `.blend` isn't committed: the script builds it from scratch every time, and Blender saves your local folder paths into it.
3. Copy `out/arms_bake.json` over the one in `assets/arms/`, then regenerate the Luau:
   `python make_luau.py arms_bake.json ../../src/client/Movement/ViewmodelArms`
   Never edit `ViewmodelArms/Rig.luau` or `Clips.luau` by hand.

## History
- 2026-12-01: The first version used realistic Blender-modelled sleeves and fists. The play-test showed they didn't match the game's blocky look, so they became your own blocky avatar arms, as in RIVALS. The realistic meshes uploaded for testing on cafinnell's account are no longer used.
