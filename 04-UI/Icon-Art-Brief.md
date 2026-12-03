# Icon Art Brief
#ui #art
How to make the menu and shop icons in ChatGPT so they all match. The rules they follow are in [[UI-Plan]]; why this style is in [[UI-Breakdown]].

**Status (2026-12-01):** all 33 icons are made and checked (#33, the shop-wraps spray can, was added later).
- **Masters:** the 512 px masters are in `Icons/`.
- **Roblox copies:** the 256 px copies are in `Icons/256/`.
- **Originals:** the ChatGPT originals are in `Icons/raw/`.

New icons follow the same steps.

- **Scope:** menus, shop, rewards and buttons. The fight HUD keeps flat white icons, which read better mid-fight. Weapons get renders of our own models later, not drawn icons.
- **Look:** glossy, chunky 3D cartoon, like the reference shops ([[MD-Shop-Featured-Bundle-Card]], [[MD-Shop-Coin-Packs]]), but our own designs in our colours. Never copy another game's icons ([[Decisions]]).

## How to make them
1. **Open a new ChatGPT chat** and paste the style prompt below once.
2. **Send the test subject** (the coin). Regenerate until the coin is right; it becomes the reference for every other icon.
3. **Send the subjects one at a time,** using just the line from the list. It's one image per message.
4. **If one drifts** (wrong angle, too detailed, text appears), reply: `Match the coin's style exactly: same light, outline, angle and level of detail.` In a new chat, attach the approved coin and say the same.
5. **Save each image as PNG** with the file name from the list, into `vault/04-UI/Icons/raw/`. The vault is in OneDrive, so saving from your phone works. You can also paste them into the Claude chat and Claude saves them.

### Style prompt
```text
You're making icons for the menus and shop of a Roblox first-person knife and gun duel game. Make every icon in this exact style:
- glossy stylized 3D cartoon render, like a polished mobile game shop icon
- chunky, rounded, simple shapes with a bold silhouette that reads instantly at small sizes
- soft studio light from the top left, a bright highlight along top edges, soft shading underneath
- a thin dark navy outline (#0C0F14) around the whole object
- colours: signal orange #FF6A1F and cyan #2DE2E6 as accents, gold #FFC83D for anything golden, gunmetal greys for metal
- slight three-quarter view from above, object centred and filling about 80% of the frame
- transparent background, no ground shadow, no scene, no frame or tile behind it
- no text, letters, numbers or logos anywhere
- square 1024 x 1024 PNG
These are original designs: don't copy any existing game's icons. I'll send one subject per message; reply with one image only.
```

### Test subject
```text
A single thick gold coin standing slightly tilted, with an embossed double slash "//" emblem in the middle (raised, no other marks) and an orange rim.
```
The "//" is the one exception to "no text". It's the mark from our working-title logo (DUEL//GAME), and it makes the coin ours. If ChatGPT can't keep it clean, use a raised chevron instead.

## Icon list
| # | File | Used for | Subject line to send |
|---|---|---|---|
| 1 | `coin.png` | Coins (the currency) | *the test subject above* |
| 2 | `shop-featured.png` | Shop tab: Featured | A glossy five-point star with a small cyan sparkle at one tip |
| 3 | `shop-daily.png` | Shop tab: Daily | A tear-off desk calendar with an orange top binding and a blank page with a big check mark (no numbers) |
| 4 | `shop-crate.png` | Shop tab: Crates; crate cards | A chunky sci-fi loot crate in dark steel with orange edge trim, lid slightly open, cyan light glowing from inside and from a lock on the front |
| 5 | `shop-vip.png` | Shop tab: VIP | A gold crown with three cyan gems |
| 6 | `shop-gift.png` | Gifts and codes | A wrapped gift box in orange paper with a cyan ribbon and bow |
| 7 | `shop-bag.png` | Shop button in the menu | A shopping bag in orange with a cyan handle and a folded top |
| 8 | `coins-small.png` | Coin pack, smallest | A short stack of the gold coins from the test icon |
| 9 | `coins-medium.png` | Coin pack | Three stacks of the same coins, slightly scattered |
| 10 | `coins-large.png` | Coin pack | A cloth sack overflowing with the same coins |
| 11 | `coins-huge.png` | Coin pack, best value | A heavy steel case with orange trim, open and overflowing with the same coins |
| 12 | `menu-trophy.png` | Wins, match rewards | A gold trophy cup with an orange band and cyan handles |
| 13 | `menu-rank.png` | Rank and ELO | A shield-shaped rank badge in silver with cyan chevrons |
| 14 | `menu-news.png` | What's New | A megaphone in orange with a cyan rim, two small sound lines |
| 15 | `menu-settings.png` | Settings | A chunky gear in gunmetal with an orange centre |
| 16 | `menu-party.png` | Party and friends | Two simple blocky character busts side by side, one in orange, one in cyan, no faces |
| 17 | `menu-tasks.png` | Daily tasks | A clipboard with three check boxes, two ticked in cyan |
| 18 | `menu-streak.png` | Win streak | A stylised flame, orange outside, yellow inside, with a cyan core |
| 19 | `menu-pass.png` | Season pass | A thick pass card tilted, orange with a gold star on it |
| 20 | `menu-clan.png` | Clan | A shield with two crossed knives on it |
| 21 | `menu-bell.png` | Alerts | A gold bell with an orange ring |
| 22 | `btn-reroll.png` | Reroll buttons | Two dice tumbling, white with orange pips and a cyan glow trail |
| 23 | `btn-preview.png` | Preview an item | A cartoon eye, white with a cyan iris |
| 24 | `btn-locked.png` | Locked items | A padlock in gunmetal with an orange shackle |
| 25 | `btn-timer.png` | Timers, offers ending | A stopwatch in silver with an orange button and a cyan face |
| 26 | `btn-ready.png` | Ready, done | A thick check mark on a round orange badge |
| 27 | `btn-new.png` | New items | A four-point sparkle burst in cyan with small orange sparkles |
| 28 | `stat-duel.png` | Duel mode, play | Two knives crossed in an X, steel blades with orange handles |
| 29 | `stat-knife.png` | Knife stats, knife skins tab | One combat knife lying at an angle, steel blade with a cyan edge glint and an orange handle |
| 30 | `stat-headshot.png` | Headshots | A round target, orange and white rings, with a cyan crosshair over the centre |
| 31 | `stat-elims.png` | Eliminations | A friendly cartoon skull, white with orange eye sockets |
| 32 | `stat-killfx.png` | Kill effects in the shop | A comic impact burst, orange and yellow, with cyan sparks |
| 33 | `shop-wraps.png` | Shop tab: Wraps | A spray paint can in orange with a cyan nozzle and a small cyan paint splash |

Not in the list on purpose:
- **Robux:** use Roblox's official Robux icon, never a drawn one.
- **Gems:** they'd suggest a second currency, and coins are the only one ([[Core]]).
- **Guns:** these get renders of our own weapon models.

## Rank badges (not made yet)
Asked by Jaketa12 on 2026-12-03: **every rank division gets its own badge image**, so Gold III, Gold II and Gold I are three different images ([[Decisions]] 2026-12-03).
- **How many:** 17 with [[Economy]]'s divisions (Q24, not decided yet). Bronze, Silver, Gold, Platinum and Diamond have three divisions each, and Master and Apex have none: 5 × 3 + 1 + 1. If Master and Apex get three divisions too, it's 21.
- **Files:** `rank-bronze-3.png`, `rank-bronze-2.png`, `rank-bronze-1.png`, and so on up to `rank-diamond-1.png`, then `rank-master.png` and `rank-apex.png`. The number is the division: 3 is the lowest (III) and 1 the highest (I).
- **The division without text:** the style prompt allows no numbers, so the division has to be in the art, for example 1, 2 or 3 chevrons or gems on the badge, with more for a higher division. Each tier gets its own material, colour and shape, so tiers tell apart at a glance and the badge gets grander up the ladder.
- **Size:** they have to read at 40 px, the badge in the lobby HUD's rank chip (`badgeArt` in `LobbyHud.luau`), so the division marks need to be big and few.
- **`menu-rank.png` (#13) stays** as the general rank icon. Today the rank chip shows it next to the fake "GOLD II".
- **When to make them:**
  1. After Q24 is answered: how many divisions, and whether Master and Apex get any.
  2. After the UI art check in sap-test ([[Tasks]] → "Look at the real UI art in sap-test"), so the badges match a style that's been seen in the game.
  3. Before the ranked system is built. It's the first code that shows a real rank, and nothing needs the badges before then.
- **How:** the same steps as the icons, in the same chat as the approved coin (or a new chat with the coin attached). Claude writes the 17 subject lines when it's time.

## After the images are in
Claude checks and finishes each icon:
- **Checks:** transparent background, centred, same style as the coin, no stray text. Any that fail get named for a redo.
- **Masters:** trimmed and padded to a square, saved as 512 px masters in `vault/04-UI/Icons/`.
- **Roblox copies:** 256 px copies in `vault/04-UI/Icons/256/` for Roblox uploads.

Then:
- **Figma:** each icon is an `Art/` component on the Design System page (board 08 Icon Art), and the menu and shop mockups use them.
- **Roblox:** each one is uploaded as an image when the UI is built. Every upload goes through Roblox moderation.
