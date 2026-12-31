---
name: mashq-rasmi
description: Make a Telegram drill post for the Pro Football channel as ONE clear flat diagram image, book style, with numbered passes (1, 2, 3…) and a numbered step-by-step explanation in Uzbek and Russian underneath, plus the scheduling SQL. Use when the user asks for a drill picture or post ("mashq tayyorlang", "Telegram uchun mashq", "kitobdan mashq oling", "rasm va tushuntirish").
---

# Mashq rasmi: one picture, everything explained in order

The user (a football coach, writes in Uzbek, has ADHD) wants drill posts that are understood at a glance.
They rejected: busy 3D renders (players too small), one picture with every arrow of a long drill, and
splitting one drill into several stage pictures. What they approved is **one flat picture per drill**:

- flat green pitch, white lines, mini-goals drawn as brackets;
- players as big circles (r=30 px) with their number inside: own team orange, opponents black;
- ball moves as white dashed arrows, runs red, shots yellow dotted;
- a yellow numbered badge (1, 2, 3…) on every ball action, in the order it happens;
- a faded dashed circle where a player ends a run (as the books draw it);
- under the pitch, one line per number: bold `<em>` lead ("Yuqoriga: 6 → 9.") then a short Uzbek sentence,
  and the Russian line in grey below; a last red "!" line for the scoring rule or the opponents' task.

Message the user in short Uzbek, one small step at a time.

## 1. Pick the drill

- Prefer drills with a clear sequence of 3–5 ball actions (combinations, third-man, up-back-through,
  overlaps, building out). Not trivial ones, and not drills where all players move at once.
- From a PDF the user sends: `pdftotext -layout` for the text, `pdftoppm -r 110 -f N -l N -jpeg` to look at
  the diagram page. Re-draw the idea in our own words and credit the book; never copy its text.
- From the app library: scenes live in `src/book/*.ts` (`BOOK_SCENES`), names and texts in `src/library*.ts`.

## 2. Write the scene (new drills only)

Add `scenes/<id>.js` next to this file. It pushes onto the bundled globals; see `scenes/pop-19.js`:

```js
PF.BOOK_SCENES['<id>'] = { steps: 5, field: [...], players: [...], balls: [[owner, owner, ..., [x, y, 1]]] }
PF.LIBRARY.push({ id: '<id>', cat: 'tact', age: 'U14+', players: '8', min: 15, source: 'pop433',
  name: { uz: '...', ru: '...' } })
```

- Coordinates: pitch 200 × 110 units, 1 unit ≈ 0.21 m, attack to the right. Field items and player/ball
  formats are the `Item`, `Player`, `BallStep` types in `src/book/scene.ts` (`['area',x,y,w,h]`,
  `['mini',x,y,'l'|'r'|'u'|'d']`, `['line',x1,y1,x2,y2,dashed]`). A player's `p` is one position per step
  (the last repeats); a curved run is a list of waypoints. Ball `[x,y,1]` = shot to that point.
- Lay players out so **no two pass lines run side by side or cross a player**: the "back" pass and the
  "through" pass must leave the receiver in clearly different directions. Render, look, move players, repeat.
- Add the step texts to `scenes/steps.json` under the same id: one `{uz, ru}` per ball action in order, plus
  `{n:"!", uz, ru}` for the rule. Keep each Uzbek line to about one row (the panel auto-shrinks, but short wins).
- New `source` keys need a name in the `SRC` map in `render/flat.html`.

## 3. Render and look

```bash
bash .claude/skills/mashq-rasmi/render/build.sh      # work folder /tmp/mashq-rasmi (override with WORK=)
cd /tmp/mashq-rasmi && node shot.cjs <id>             # → /tmp/mashq-rasmi/out/<id>.jpg
```

Open the JPG and check: badges not on top of players, every number matches its text line, nothing cut off,
title fits. Send it to the user with SendUserFile and ask «shu to'g'rimi?» before the next step.

## 4. Telegram post (after the user says yes)

1. Branch from main, copy the image to `public/tg/cards/book/<id>.jpg`, commit, push, open a PR with
   `gh api` (REST). **Merge only after the user writes «ha».**
2. SQL for Supabase → SQL Editor (the user cannot copy from a file on the phone: put it in a copy-button
   artifact page with a big orange button and the SQL in a textarea):

```sql
insert into public.tg_posts (text, media_url, media_type, button, send_at)
select $p$**<uz name>**
<ru name>

🇺🇿 <one line what it trains>:
1️⃣ ... 2️⃣ ... (same order as the picture)
✅ <rule>

🇷🇺 ... (same structure)

👥 <players> · <age> · <min> daq/мин
📖 <book>$p$, 'https://pro-football.pages.dev/tg/cards/book/<id>.jpg', 'photo', false, timestamptz '<date> 12:00:00+05'
where not exists (select 1 from public.tg_posts where media_url = 'https://pro-football.pages.dev/tg/cards/book/<id>.jpg');
```

- Posts are added unapproved; the bot shows each to the user 24 h before `send_at` and it goes out only after
  they tap ✅. Never set `approved = true`.
- Pick a free day at least two days ahead; ask the user or look at what is already scheduled.
- Caption limit is 1024 characters; longer text is sent as a separate message after the photo.
