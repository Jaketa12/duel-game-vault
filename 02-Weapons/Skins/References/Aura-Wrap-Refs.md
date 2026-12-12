# Aura wrap references (Jaketa12, 2026-12-12)
Six frames from a video someone posted of a Roblox game's sniper wrap screen, sent by Jaketa12 as the look they want for **higher-end wraps: a bold themed design plus an aura around the gun**. They're photos of a screen, so they're blurry. They're another game's work: we take the ideas, never the designs or names.

| | Picture | Theme | Design on the gun | Aura around it |
|---|---|---|---|---|
| 1 | ![[aura-ref-1.png]] | Tiger | Orange and cream tiger stripes, a tiger face on the stock, claw-shaped stock | Big orange claw-slash streaks above and below, a few sparks |
| 2 | ![[aura-ref-2.png]] | Neon | Flat acid-yellow body, black scope and accents, a few bold stripes | Crackling yellow lightning and sparkles all around, small floating cubes |
| 3 | ![[aura-ref-3.png]] | Bee / honey | Gold and black stripes, a honeycomb panel, wing shapes on the stock | Glowing orange hexagons and two little bees |
| 4 | ![[aura-ref-4.png]] | Racing | White body, red stripes, a black-and-white checkered panel | Red speed lines and checkered flag streaks |
| 5 | ![[aura-ref-5.png]] | Koi | Red, orange and cream koi scales and waves | A jade water ring around the gun, a koi leaping over it, a water splash |
| 6 | ![[aura-ref-6.png]] | Glacier | Ice blue and white, crystal shards on the stock and barrel | Floating ice crystals and pale cyan swooshes |

## What they teach
- **One clear theme per wrap,** readable from across the screen: a creature, a material or a sport. The colours stay in one family with one accent.
- **The aura repeats the theme** (claw slashes for the tiger, hexagons for the bee, ice for the glacier). It sits around the gun, not on it.
- **The art is a showcase render:** the gun at a 3/4 angle on a dark card, with the aura around it. Blender can render exactly this for our shop and Loadout cards.
- **Some of them reshape the gun** (the tiger's claw stock, the glacier's crystals, the bee's wings). Under our rules that part is a **skin**, not a wrap ([[Decisions]] 2026-12-12): a wrap keeps the base model.

## How we build them
Codex CLI agents on Astra 6.3, in Blender ([[Skin-Design-Guide]] → Wrap pipeline):
- **The wrap texture,** baked to the gun's four maps.
- **A showcase render** with the aura, for the card.
- **In game, the aura is light:** Roblox particles or beams on the gun, kept faint in first person so it never blocks your view (the guide's fair-play rules).

Tags: #wrap #reference #aura
Related: [[Skin-Design-Guide]], [[Decisions]]
