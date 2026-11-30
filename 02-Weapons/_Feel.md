# Weapon feel

How the knife and gun should feel. The repo brief says knife/gun; the vision names no weapons, only that there will be a lot. Numbers go in `src/shared/Weapons`; this note is the why.

## Knife
- The vision wants the whole game flashy, smooth, fast and techie; the knife should carry that.
- The vision's loadout is randomized at load-in but fair, so a knife in the pool gets rolled like anything else and no knife is "yours".
- Sits low, just right of centre, both arms in view, crosshair clear: [[KT-Knife-Viewmodel-Rooftop-Duel]].
- Big enough to show its skin or wrap: [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Our own knife models and techie arms, not their ring-handle knife or plain blocky arms: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Duel]].

## Gun
- No reference shows a gun; Knife Tools is knife-only.
- Flashy, smooth, fast and techie like the rest of the game (vision); the vision itself never mentions guns.
- If guns are in the pool, they come from the same randomized, fair roll at load-in as everything else.
- Same low framing and dot crosshair as the knife, so a knife-to-gun roll feels smooth: [[KT-Knife-Viewmodel-4v4-Arena]], [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Open: recoil, fire feel, reload, aim-down-sights or not.

## Shared (recoil, hit feedback, sound, camera)
- Flashy, smooth, fast and techie. (vision)
- The vision's time-out rule (most total team health wins) makes every hit count, so every hit should read, not just kills.
- One viewmodel framing and a dot crosshair for every weapon: [[KT-Knife-Viewmodel-Rooftop-Lane]].
- Layered kill-confirm: red hit flash, damage number with weapon icon, "Eliminated" banner, itemised XP: [[KT-Kill-Confirm-Hit-Feedback]].
- A sound cue per XP line; glow and animate it instead of plain white text: [[KT-Kill-Confirm-XP-Popup]].
- Big coloured round-end banner; kill feed and recap show the rolled weapon: [[KT-Round-Won-Banner-Kill-Feed]].
- Big centre 3-2-1, then straight into combat with the same spawn framing: [[KT-Round-Start-Countdown]].
- Camera bob and movement can't be judged from stills: [[KT-Knife-Viewmodel-Rooftop-Lane]].

## Open questions
- One-hit kills or real damage? The 999 in [[KT-Kill-Confirm-Hit-Feedback]] hints at one-hit kills, which would turn the most-total-health time-out into "most players alive" (Q11 in [[Core]]).
- What does "techie" mean: movement tech, a tech look (neon trim, scan lines, glowing hit effects), or both? (Q25 in [[Core]])
- Movement feel waits on the designer's video references.
- How much gun recoil and camera kick before it stops feeling smooth?
- How are knife and gun rolled fairly: one of each, or any mix?
