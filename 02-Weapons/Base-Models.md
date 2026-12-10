# Base models

The base knife, the base sniper rifle and (since 2026-12-09) base models for the other eight guns,
modelled to replace the greybox Parts with real meshes (the guns: see Guns). All are built by script in Blender, not by hand, so they can be rebuilt from a number change. Nothing
in `src/` was touched: the meshes are sized and named so they drop into the same `CFrame`s the
greybox uses, which is the "no code change" rule from [[Knife-Plan]] → Knife model and
[[Sniper-Plan]] → Sniper model. The swap in PR 26 still needed a few small code changes, because the
import turned the meshes; see Swapping.

Style: clean and stylized to sit with the blocky R15 body, following the Knife Tools map references
(Decided, see [[Decisions]]). What the references actually said, and what was taken from them, is in
[[_Feel]] and the skin notes ([[Skin-Design-Guide]], [[Skins-Breakdown]]). Worth knowing before
designing a knife skin: **none of the 100 skin reference images shows a knife**, and only two show a
bolt-action sniper (086 Dragon Lore, 090 Gungnir), both of which put their whole illustration on the
flat side of the stock. That drove the UV layout below.

## Files

Everything lives in the duel-game repo, not the vault.

```
assets/models/verify_fbx.py          re-imports an exported FBX and checks it (see Verifying)
assets/models/knife/
  build_knife.py                     the build script
  knife.blend                        source: low-poly, high-poly bake cage, materials, UVs, empties
  knife.fbx                          Root, Guard, Blade
  knife_Color.png                    1024, RGB, no alpha
  knife_Normal.png                   1024, RGB (OpenGL tangent space)
  knife_Roughness.png                1024, single-channel BW
  knife_Metalness.png                1024, single-channel BW
  preview_1..5_*.png                 side, other side, spine, hero, grip close-up
  preview_6_uv_layout.png            the UV sheet over the colour map: what a skin paints on
assets/models/sniper/
  build_sniper.py, sniper.blend, sniper.fbx, sniper_{Color,Normal,Roughness,Metalness}.png
  preview_1..6_*.png, preview_7_uv_layout.png
assets/models/gunkit.py              shared build machinery for the eight guns below
assets/models/<gun>/                 assault_rifle, shotgun, pistol, smg, revolver, lmg,
                                     machine_pistol, sawed_off; each holds
  build_<gun>.py, <gun>.blend, <gun>.fbx, <gun>_{Color,Normal,Roughness,Metalness}.png
  preview_1_side_right, 2_side_left, 3_top, 4_hero, 5_*/6_* close-ups, 7_uv_layout
```

Rebuild either one with:

```
blender --background --factory-startup --python build_knife.py -- <out_dir> [--no-render] [--export]
```

Run from the weapon's folder with `-- .`. It always rebuilds the meshes, UVs and the four maps, and
saves the `.blend`; `--export` also writes the FBX, and previews render unless `--no-render` is
given. Blender 5.2 was used. The same pattern as `assets/arms/build_arms.py`.

A build prints a check table and refuses to hide a problem: per part it reports the bounding box
against the greybox `Size`, the origin, triangle count, degenerate faces, signed volume, open edges
and flipped edges, then the UV bounds and coverage, and flags any part that fails. Keep it passing.

## Knife

Replaces `src/shared/Weapons/KnifeModel.model.json`. Weapon space is studs with the Root's centre at
the origin, `+Y` up the blade, `X` the blade's thickness, `Z` its width, the cutting edge at `-Z` and
the spine at `+Z`.

| Mesh | Size (studs) | Origin | Triangles |
|---|---|---|---|
| `Root` | 0.18 x 0.50 x 0.22 | (0, 0, 0) | 596 |
| `Guard` | 0.12 x 0.08 x 0.42 | (0, 0.29, 0) | 172 |
| `Blade` | 0.05 x 0.95 x 0.20 | (0, 0.805, 0) | 432 |

**1,200 triangles** against the skin guide's knife cap of 3,000 (target 2,400). Each bounding box is
exactly the greybox `Size` and each origin exactly the greybox centre, so the parts take the same
`CFrame`s and `Knife.GripOffset` / `WorldGripOffset` still hold.

Shape: a drop-point blade, full-width ricasso, straight spine with a shoulder chamfer, the belly
eased into the point over fourteen section rings. Fourteen-sided grip with two finger swells, a flat
pommel band and a chamfered butt; the two broad sides stay flat for paint. Squared eight-point guard
with its ends cut nearly square, blockier than the grip on purpose. Every hard edge carries one
narrow chamfer so it catches a highlight in engine.

Materials (four, all baked into one sheet): `Knife_Grip`, `Knife_Guard` (also the pommel band),
`Knife_Blade`, `Knife_Edge`. The sharpened bevel is its own region so a skin can treat the edge
separately. The blade is brushed, not mirror chrome: roughness 0.42 with fine lengthwise streaks
baked into the colour and roughness maps, because Roblox has no anisotropic shading, so the grain has
to live in the texture.

## Sniper

Replaces `src/shared/Weapons/SniperModel.model.json` (merged in PR 16). Weapon space is studs with
the Root's centre (the pistol grip) at the origin, `+Y` up, and **the muzzle pointing along `-Z`**.
The rifle runs from the butt at `z +1.45` to the muzzle at `z -3.05`: 4.5 studs.

| Mesh | Size (studs) | Origin | Triangles |
|---|---|---|---|
| `Root` | 0.18 x 0.54 x 0.28 | (0, 0, 0) | 508 |
| `Receiver` | 0.28 x 0.32 x 1.05 | (0, 0.43, -0.225) | 560 |
| `Stock` | 0.22 x 0.48 x 1.15 | (0, 0.33, 0.875) | 352 |
| `Handguard` | 0.24 x 0.26 x 1.15 | (0, 0.42, -1.325) | 660 |
| `Barrel` | 0.12 x 0.12 x 2.30 | (0, 0.48, -1.900) | 308 |
| `Scope` | 0.22 x 0.22 x 1.20 | (0, 0.70, -0.300) | 668 |
| `Bolt` | 0.30 x 0.10 x 0.10 | (0.29, 0.50, 0.150) | 236 |
| `Magazine` | 0.16 x 0.36 x 0.36 | (0, 0.12, -0.450) | 172 |

**3,464 triangles** against the primary cap of 8,000 (target 6,500).

Shape: a thumbhole stock with a raised cheek riser, the shape both AWP references hang their art on.
Raked pistol grip with three finger grooves pinched into the sweep. Receiver with a trigger window
and a magazine well cut into its underside, so the magazine reads as seated. The trigger window opens
out both sides with the receiver's bottom skin left as a guard strap beneath it, and a raked trigger
blade sits inside, in the accent metal so it reads against the dark body. Handguard with four vent
slots per side. Stepped barrel narrowing past the handguard into a crowned, recessed muzzle. A
sixteen-sided scope with a bell at each end, two mount rings, elevation and windage turrets, and a
dark tinted glass lens at both ends. Bolt handle as a thin arm into a ball knob. Barrel and bolt are
brushed like the knife blade.

Materials (six): `Sniper_Body` (receiver, handguard), `Sniper_Stock` (stock, grip), `Sniper_Metal`
(barrel, bolt), `Sniper_Dark` (scope body, magazine), `Sniper_Lens` (both scope glass faces: near
black with a blue cast, roughness 0.05, so it reads as tinted glass by catching one sharp highlight),
`Sniper_Accent` (bolt knob, muzzle crown, trigger).

All the detail is inside the greybox boxes, and the trigger is part of the `Receiver` mesh, not a
ninth part, so the names and part count are unchanged.

The muzzle plane is the front face of the barrel, and `Muzzle` sits flush with it. Skins must keep to
that: nothing in front of it (skin guide rule on the base muzzle plane).

## Guns

Every gun that was still greybox now has a base model too (PR on `jake/base-gun-models`, 2026-12-09
overnight, asked for by Jaketa12): the three from PR 28 and the five from PR 60. Same rules as the
knife and sniper: built by script, each mesh's bounding box exactly its greybox `Size`, each origin
exactly its greybox centre, part names unchanged, one shared UV sheet and texture set per gun,
watertight with outward normals. Same weapon space as the sniper: `Root` (the grip) at the origin,
`+Y` up, the muzzle along `-Z`. **In the game since `jake/gun-models` (2026-12-09).** See "The eight guns in the game" under Swapping.

The machinery lives once in `assets/models/gunkit.py` (lifted from `build_sniper.py`: sweep helpers,
booleans, the bake, the check table, previews, export). Each `build_<gun>.py` holds only its greybox
table, materials and shapes, about 150 to 200 lines. The knife and sniper scripts were left alone.
`gunkit` adds `prof()` (sweep a section through rings given as absolute weapon-space boxes), `grip()`
(the sniper's raked three-groove grip, scaled to any greybox) and `trigger_blade()`.

Shared look, so the set reads as one family: flat-sided slabs with one narrow chamfer on every hard
edge, dark gunmetal bodies, tan polymer furniture where the greybox had tan, walnut-brown wood where it
had brown, brushed steel barrels, and one bright accent metal for triggers, muzzle devices, sight tops
and hammers. Every receiver has a trigger window open on both sides with its bottom skin left as the
guard strap, as on the sniper.

| Gun | Parts | Triangles | File dimensions (studs) |
|---|---|---|---|
| Assault Rifle | Root, Receiver, Stock, Handguard, Barrel, Magazine, RearSight, FrontSight | 2,760 | 0.26 x 3.20 x 0.98 |
| Shotgun | Root, Receiver, Stock, Barrel, Tube, Pump, Bead | 3,232 | 0.28 x 3.60 x 0.89 |
| Pistol | Root, Frame, Slide, TriggerGuard, Magazine | 2,038 | 0.20 x 0.85 x 0.83 |
| SMG | Root, Receiver, Stock, Handguard, Barrel, Magazine, RearSight, FrontSight | 2,606 | 0.24 x 1.92 x 0.99 |
| Revolver | Root, Frame, Barrel, TriggerGuard, Cylinder | 2,124 | 0.26 x 1.00 x 0.79 |
| LMG | Root, Receiver, Stock, Handguard, Barrel, Magazine, RearSight, FrontSight | 2,880 | 0.36 x 3.88 x 1.02 |
| Machine Pistol | Root, Frame, Slide, TriggerGuard, Magazine, Stub | 2,522 | 0.20 x 0.86 x 1.14 |
| Sawed-Off | Root, Receiver, Stock, Barrel, Forend, Barrel2 | 2,048 | 0.28 x 1.69 x 0.80 |

All well under the skin guide's 8,000 primary cap. Attachments (`GripR`, `GripL`, `Muzzle`) are
empties in each `.blend` at the greybox positions; add them in Studio as for the sniper.

- **Assault Rifle.** Fixed stock with a lightening hole and a dark butt pad, receiver with ejection port
  and magazine well, three vents a side in the handguard, curved magazine, peep rear sight, post front
  sight, flash hider with a recessed bore.
- **Shotgun.** Pump action: sporting stock with a recoil pad, wooden pump with six ribs, magazine tube with
  a cap nut, loading port under the receiver, bead on a banded muzzle.
- **Pistol.** Slide with the sight posts cut from its top (a notched rear sight, a narrow front post with
  accent tops), five rear serrations a side, ejection port, two rail slots under the dust cover, trigger
  inside a hollow guard loop.
- **SMG.** Skeleton stock, short vented handguard, long stick magazine, charging-handle slot on the left,
  compensator.
- **Revolver.** Six-flute cylinder (round bands at both ends hold the box), frame with a cradle for the
  cylinder and a hammer spur, tapered barrel with a forcing-cone collar and a front blade, wooden grip.
- **LMG.** Receiver with a raised feed cover, ventilated shroud, heavy barrel with a two-waist flash hider,
  belt box (the `Magazine`) with a lid line and a bright latch, leaf rear sight.
- **Machine Pistol.** The pistol's frame and guard with a deeper slide, an extended magazine and the `Stub`
  as a ported compensator.
- **Sawed-Off.** Side-by-side break action: twin hammers, cut-down butt, wooden beavertail forend, two
  barrels with recessed bores.

Greybox quirks kept as they are, because the meshes must fill the same boxes:
- Revolver: `TriggerGuard` sits 0.05 below `Frame` (guard top y 0.17, frame bottom 0.22), so the guard
  and trigger float a little under the frame.
- Machine Pistol: `Muzzle` is on the slide's front face and the `Stub` compensator sits in front of it,
  against the skin guide's base muzzle plane rule. Moving `Muzzle` to the stub's front (z -0.66) is a
  one-line greybox change if wanted.
- Sawed-Off: `Muzzle` is on `Barrel` at x +0.07, which is between the two barrels.

Traps found building these (the check table caught all three):
- **Pack margin has to be a fraction.** `pack_islands` scales its margin by default, which left about 2 px
  between some islands, so the pump's wood colour bled onto the shotgun's tube. `margin_method="FRACTION"`
  gives a real 8 px gap; coverage drops from about 62% to 50-59%.
- **A row of holes in one face opens the mesh.** The EXACT boolean stores the holes as one keyhole ngon
  whose bridge edges run along the row, and triangulating it left 22 open edges on the pistol's slide.
  Run such cuts out through an edge so the face becomes a comb (the serrations and the LMG's vents do).
- **"Changed nothing" can't go by face count alone.** Hollowing the trigger guard happened to keep 10
  faces; the check now compares volume as well.

## Gadgets

The four grenades ([PR 93](https://github.com/Jaketa12/duel-game/pull/93), 2026-12-10). **To import again:** the first import used out-of-date FBX files, whose UVs didn't match the textures. Run `verify_fbx.py` on an FBX before importing it: it checks this now.

- **Files:** `assets/models/{frag,smoke,flashbang,impulse}`, laid out like the guns. Each `build_<id>.py` uses `assets/models/gadgetkit.py` (the shared fuze, lever and pin) on top of `gunkit.py`.
- **Parts:** `Root`, `Band`, `Lever`, `Pin`, with `Core` and `ThrowPoint` attachments on `Root`. Upright along the model's up axis, about 0.8 to 0.9 studs tall.
- **Band colour:** yellow frag, lime smoke, white flashbang, magenta impulse ([[Skin-Design-Guide]] rule 14).
- **In the game:** `GadgetService` looks for `ReplicatedStorage.Weapons.<Id>Model` (`FragModel`, `SmokeModel`, `FlashbangModel`, `ImpulseModel`), so each goes in `src/shared/Weapons/<Id>Model.rbxm`. It's welded, centred, to an invisible ball that does the bouncing. Without the model, the plain ball shows. Which way the import faces doesn't matter.

## UVs and the texture set

Both weapons follow the skin guide's "Base model and UV rules", because every future wrap and skin is
painted onto these same UVs:

- **One UV map per weapon, shared across all its meshes.** The knife's three meshes and the sniper's
  eight each share one 0-to-1 layout and one texture set. So one SurfaceAppearance set covers a whole
  weapon, and a skin repaints it from one 1024 sheet.
- **Every island inside 0 to 1, none overlapping.** No mirroring: a mirrored island would flip text
  and logos, and references 066, 070 and 074 rely on readable text on the flat faces. Verified each
  build (knife 0.0032 to 0.9968, sniper 0.0056 to 0.9945).
- **Near-uniform texel density**, from `average_islands_scale` before packing. Because density is
  uniform, the physically largest faces get the largest islands on their own: the two blade faces on
  the knife, the stock and receiver flanks on the sniper. Those are exactly the faces the references
  put their art on.
- **Islands squared to U and V.** An earlier pack put the blade islands on a diagonal; grids, text and
  stencils break on a rotated island, so `align_rotation` squares every island before a final
  cardinal repack.
- **A `PartMask` colour attribute** on every mesh, one hue per part, so a wrap can target the stock,
  barrel, scope and so on. It lives in the `.blend` only and is deliberately not exported.
- Coverage: knife 61.6%, sniper 61.1%. Bake margin 16 px with `EXTEND`, which is what killed a seam
  artifact along the knife's clip.

The four maps are baked from flat per-material values, so they are clean and stylized rather than
grimy, with the brushed streaks the one exception. The normal map is baked from a separate high-poly
with wider bevels and inset grooves, so it carries real shading detail instead of being flat blue.

Texture sizes and channels follow the guide and Roblox's spec: all 1024, colour and normal as RGB
8-bit, roughness and metalness as single-channel BW 8-bit. **None of the eight PNGs has an alpha
channel**, checked at the PNG header, so nothing can render see-through whatever `AlphaMode` is set
to.

## Importing into Roblox

Per weapon, once:

1. **File → Import 3D**, pick `knife.fbx` or `sniper.fbx`.
2. **File Geometry → Scale Unit = Stud.** The FBX is exported with Blender's unit system set to
   `None` and `Apply Scalings = FBX Unit Scale`, which is Roblox's documented path, so one Blender
   unit is one stud and nothing needs resizing. Check **File Dimensions**: about
   `0.18 x 1.53 x 0.42` for the knife and `0.60 x 4.50 x 0.72` for the sniper.
3. **File Transform → World Forward = Back, World Up = Top.** Not Front: these FBX files have their
   front at `+Z`, and Front turned both weapons 180° about Y in the first import (see Swapping). Back
   imports them unturned (confirmed on the Assault Rifle, 2026-12-09), but check that the knife's edge is at
   `-Z` and the muzzle points along `-Z` after importing.
4. **Merge Meshes OFF.** The parts must stay separate: the services find them by name, and `Bolt` and
   `Magazine` are meant to move later.
5. **Make Double Sided OFF.** Both are watertight with outward normals, so double-siding would only
   cost triangles.
6. **Use Imported Pivot ON**, so each origin stays at its greybox centre.

7. **Creator:** pick the **Soft Sky Studio group** on each row of the Import Queue. The importer
   uploads the meshes and textures to whatever creator the row has. Your group role needs the
   permission to upload development items, and Studio only refreshes the list in a new window. The
   first import ran with Creator = Me; PR 27 re-imported to the group.

You get a Model of MeshParts named exactly as the tables above.

Then on every MeshPart, matching the greybox and [[Knife-Plan]]: `CanCollide`, `CanQuery` and
`CanTouch` **off**, `Massless` **on**, `CollisionFidelity` **Box**, `RenderFidelity` **Automatic**.
Set the Model's `PrimaryPart` to `Root`.

**A script can't change `CollisionFidelity` on an existing MeshPart.** Set it in the Properties
panel, or remake the part with `AssetService:CreateMeshPartAsync(Content.fromUri(meshId),
{ CollisionFidelity = Enum.CollisionFidelity.Box, RenderFidelity = Enum.RenderFidelity.Automatic })`
and copy the properties and children across. The second way is what the first import used.

### SurfaceAppearance

Upload the four PNGs as images. Add **one SurfaceAppearance to each MeshPart** of that weapon, and
give them all the **same four asset IDs** — the meshes share one UV layout, which is the point.

The 3D importer does most of this for you: the FBX links its four PNGs, so it uploads them and
creates a SurfaceAppearance on each MeshPart. **It also adds an empty SurfaceAppearance for each
extra material a part uses.** For example, `Blade` uses `Knife_Blade` and `Knife_Edge`, so it got
two. Delete the empty ones so each MeshPart has exactly one, with all four maps.

| SurfaceAppearance property | Knife | Sniper |
|---|---|---|
| `ColorMap` | `knife_Color.png` | `sniper_Color.png` |
| `NormalMap` | `knife_Normal.png` | `sniper_Normal.png` |
| `RoughnessMap` | `knife_Roughness.png` | `sniper_Roughness.png` |
| `MetalnessMap` | `knife_Metalness.png` | `sniper_Metalness.png` |

**`AlphaMode` → leave it at `Overlay`.** That is the default and the value the skin guide assumes.
`Enum.AlphaMode` is `Overlay` (0), `Transparency` (1), `TintMask` (2) and `Opaque` (3, still behind
a beta flag). Since the colour maps carry no alpha channel, Roblox treats every pixel as opaque and
`Overlay` behaves exactly like `Opaque`; `MeshPart.Color` never shows through. **Do not set
`Transparency`** — that mode reads the alpha channel and is meant for lace and foliage; on a map
with no alpha it is at best pointless and it is what makes a part look hollow.

`EnvironmentSpecularScale` is a `Lighting` property, not a SurfaceAppearance one. Keep it near 1
(it is 1 now), or metal surfaces lose their reflections and the metalness maps barely show.

### Attachments

The importer does not create these; add them by hand in Studio, which the skin guide calls the safe
route (whether the importer's `_Att` suffix works is unconfirmed). They are in both `.blend` files as
empties if you want to check a position. Values are in the parent part's local space, straight from
the greybox JSON.

Knife:

| Attachment | Parent | Position |
|---|---|---|
| `BladeBase` | `Blade` | (0, -0.475, 0) |
| `BladeTip` | `Blade` | (0, 0.475, 0) |

Sniper:

| Attachment | Parent | Position |
|---|---|---|
| `GripR` | `Root` | (0, 0, 0) |
| `Core` | `Receiver` | (0.14, 0, 0) |
| `GripL` | `Handguard` | (0, -0.13, 0.375) |
| `RailBack` | `Handguard` | (0, 0.13, 0.375) |
| `RailFront` | `Handguard` | (0, 0.13, -0.50) |
| `Muzzle` | `Barrel` | (0, 0, -1.15) |
| `ScopeFront` | `Scope` | (0, 0, -0.60) |
| `MagazineAttach` | `Magazine` | (0, -0.18, 0) |

`SniperController` looks attachments up by name anywhere inside the model, so they only have to exist
and be correctly placed.

These positions are for parts at the greybox orientation. In the current `.rbxm` files every part is
turned 180° about Y (see Swapping), so each attachment's local position is `(-x, y, -z)` of the table,
turned the same way. That puts each attachment in the same place in the world as the greybox.

### Swapping the greybox for the mesh

**The eight guns in the game** (`jake/gun-models`, 2026-12-09):
- **The import:** Jaketa12 imported the eight FBX files into sap-test with Creator = Soft Sky Studio. The imports are kept there in `ServerStorage.GunImports`.
- **Facing:** the Assault Rifle came in facing forward (World Forward = Back). The other seven came in turned 180°, so they use the sniper's scheme below: each part is turned back at its greybox position, and `Root.PivotOffset` is the half turn. The code already handled this through the pivot, so no code changed.
- **The build:** a Studio script built each `<Gun>Model.rbxm` from the imports. It remade each part with `CreateMeshPartAsync` (CollisionFidelity Box), set the greybox Size and CFrame, copied one SurfaceAppearance (the importer left a second, empty one on some parts) and the greybox attachments, then exported with `SerializationService`. The mesh and texture ids live in the `.rbxm` files.
- **Checks:** every part Size matches its greybox, and every attachment sits within 0.00001 studs of its greybox place in Root-pivot space.
- **Play-tested in sap-test:** all eight in third person (lobby) and in first person (a match against the dummy), plus a real Machine Pistol burst that the server accepted.


**Done in PR 26** (`friend/weapon-models`, 2026-12-06):
https://github.com/Jaketa12/duel-game/pull/26. `src/shared/Weapons/KnifeModel.rbxm` and
`SniperModel.rbxm` replace the two `.model.json` files. Both services clone
`ReplicatedStorage.Weapons.<name>` and find `Root` by name, as before.

**The import turned both weapons 180° about Y** (World Forward = Front, step 3). We kept those meshes
instead of re-importing:
- Each part sits at its greybox position, turned back by 180° about Y.
- `Root.PivotOffset` is that same half turn, so the model's pivot is the greybox frame.

That needed three code changes:
- `KnifeService.attach` and `SniperService.attach` weld the grip with `C1 = handle.PivotOffset`.
- `SniperController`'s `rootSpace` measures from `root:GetPivot()`, not `root.CFrame`.
- Anything new that places a weapon must go through its pivot (`Model:PivotTo`, `GetPivot`), not
  `Root.CFrame`.

**Rojo's live sync drops the `.rbxm`'s `PrimaryPart`.** A `rojo build` keeps it. So every script that
uses a weapon's pivot sets `PrimaryPart = Root` itself: both services and both controllers.

**Re-tuned in first person:**
- `Knife.GripOffset` gets a half turn about the blade, because the cutting edge faced the camera.
  `WorldGripOffset` was already right.
- `Sniper.TuckProbe` is re-measured on the mesh rifle: `(0.74, -0.47, -4.58)`.
- The sniper's `GripOffset`, `WorldGripOffset` and `HoldOffset` didn't need changes. With the
  pivot as the greybox frame, the hands land on `GripL` and `GripR` within about 0.07 studs.

**Play-tested** in Untitled Experience: the lobby (third person), a match against the dummy (first
person) and scoped (fire, tuck). Results are in the PR.

**Assets.** All belong to the **Soft Sky Studio group (878818473)** since PR 27 (2026-12-07). They were
re-imported with Studio's Importer, Creator = Soft Sky Studio, from the same FBX files and textures. The
MCP's Open Cloud token can't create group assets, so uploads go through the Importer. PR 26's first
import (Creator = Me, on cafinnell's account) is no longer used.

| Knife part | Mesh id |
|---|---|
| `Root` | 104664598759737 |
| `Guard` | 94814474819302 |
| `Blade` | 79226603595547 |

| Sniper part | Mesh id |
|---|---|
| `Root` | 89496737841129 |
| `Receiver` | 91222993701022 |
| `Stock` | 131689027520254 |
| `Handguard` | 74145973991856 |
| `Barrel` | 129230330929662 |
| `Scope` | 88234003163114 |
| `Bolt` | 102187521907919 |
| `Magazine` | 83310072841780 |

| SurfaceAppearance | Knife | Sniper |
|---|---|---|
| `ColorMap` | 126673088590040 | 91605307842881 |
| `NormalMap` | 73467225716209 | 110743426403265 |
| `RoughnessMap` | 126609617093236 | 129280509750074 |
| `MetalnessMap` | 125423344399381 | 120049203541374 |
| Texture pack (Roblox makes it from the four maps) | 96089868545592 | 71752445192181 |

To swap a template's assets without rebuilding it:
1. For each part, make a MeshPart from the new id with
   `AssetService:CreateMeshPartAsync(Content.fromUri(id), { CollisionFidelity = Box })`.
2. Call `part:ApplyMesh(newMeshPart)`. That keeps the part's size, CFrame, PivotOffset and children.
3. Set the four `*MapContent` properties on its SurfaceAppearance.
4. Compare old and new: `rojo build` each `.rbxm` to `.rbxmx`, then diff the XML.

To export a Model as `.rbxm` from a script (the MCP can't save files):
- `SerializationService:SerializeInstancesAsync({ model })` returns a buffer.
- Base64-encode the buffer and decode it on disk.

One trap when re-importing after a fix: a MeshPart keeps the mesh asset it was created with, so
re-importing a corrected FBX makes a *new* asset and the old MeshParts keep the old geometry. Delete
the old MeshParts and re-add the SurfaceAppearances rather than expecting them to update.

## Verifying

```
blender --background --factory-startup --python assets/models/verify_fbx.py -- assets/models/knife/knife.fbx
```

Re-imports the exported FBX into an empty scene and reports, per mesh: signed volume, open edges,
flipped edges, duplicate faces, triangles, UV maps and materials. It prints `ALL OK` or
`!! PROBLEMS FOUND`. Both weapons currently pass.

This exists because of a real bug. The knife's grip imported **see-through and hollow**: the sweep
helper winds its sections clockwise in Blender's XY plane, so `Root`'s faces were built inside-out.
Only `Root` was affected, because `Guard` and `Blade` sweep along a different axis and so come out
with the opposite handedness. Cycles shades backfaces regardless, so **no render could ever have
caught it** — only a backface-culling renderer like Roblox shows it. Both build scripts now
recalculate normals and flip on negative signed volume before anything else.

The test for this matters. Comparing a face normal against the mesh centroid is wrong: it gives false
positives on concave shapes and tubes, and it reported 68 bad faces on the thumbhole stock and 48 on
the barrel, all of which were fine. The correct test is that the two faces of every edge traverse it
in opposite directions; that plus a positive signed volume proves consistent outward winding.

Other traps worth remembering, all caught by the check table rather than by eye:

- **A lone widest ring loses the bounding box.** The chamfer cuts a convex edge, so the widest point
  of a part has to be a flat *band* of two rings, not one. It cost the knife's pommel 0.0015 studs
  and the barrel 0.0026.
- **A tube needs a vertex on both axes.** `tube_section` only reaches its full height if the side
  count is a multiple of 4; the bolt was a 10-gon and topped out at `sin 72` = 0.951 of its diameter,
  so it could never have been right. There is an assert for this now.
- **Keep the bevel's angle limit off a tube's facet angle.** At exactly 30 degrees on a 12-gon, some
  longitudinal edges chamfered and others did not, shrinking the barrel asymmetrically. It is 40
  degrees now, which skips tube facets and still chamfers boxy corners.
- **One cutter mesh can only hold disjoint boxes.** Two overlapping shells make the cutter
  self-intersecting and the EXACT solver returned garbage: it emptied the receiver completely, which
  only surfaced later as "No faces found in the object Receiver" during the bake, and the stock's
  cuts silently did nothing for the same reason. Cuts are applied one at a time, and a boolean that
  empties a mesh or changes nothing now raises.
- **Detail has to be visible from where the player looks.** The trigger recess was first cut only
  into the receiver's underside, which left solid walls either side of it, so a trigger inside would
  have been hidden from every angle but straight up. The window is now cut wider than the receiver
  so it opens out both sides, with the bottom skin left as a guard strap.

## Open

- A later re-import, after a model fix, goes to the group too and means swapping the new ids into the
  two `.rbxm` files (Assets above shows how). If those parts come in unturned (World Forward = Back),
  the `PivotOffset` code still works, because the offset is then identity.
- No emissive mask. The skin guide proposes one as an optional fifth map for Epic tier; the base
  weapons have no glow, so there is nothing to put in it yet.
- `Bolt` and `Magazine` are separate meshes, ready for the Motor6D the skin guide describes, but no
  moving-part rig exists.
- Where the base `.blend` files should live long-term is the skin guide's Q14, and whether Git LFS is
  wanted for them is open. They are in `assets/models/<weapon>/` for now, beside the build script.
- The skin guide's template table has no `ScopeFront`, and the sniper greybox has no `MagazineAttach`
  on `Magazine` even though the guide puts one there. Both are included here; the guide should catch
  up.
- Renders of the eight gun models could later replace the `Theme.Images.Weapon*` pictures.
