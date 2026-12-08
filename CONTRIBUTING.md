# How to add content

You can edit these files on GitHub: open the file, press the pencil icon, then save.
Every text needs all three languages: `si`, `ta` and `en`.

Rules for these files:

- Put text inside "double quotes".
- Put a comma between items, but not after the last one.

## Add a picture

Put an SVG or PNG file in `public/images/icons/`. Use only pictures you are allowed to use.
In the content file, write the path like this: `/images/icons/cat.svg`.

## Add or change a number item

Open `content/numbers.json`. There is one item for each number from 1 to 10:

    { "id": "one", "value": 1, "si": "එක", "ta": "ஒன்று", "en": "One",
      "object": { "si": "අලියා", "ta": "யானை", "en": "Elephant" },
      "image": "/images/icons/elephant.svg", "sample": true }

To count something else, change `object` and `image`. To add another round, copy an item,
paste it at the end after a comma, and give it a new `id`. `value` must be from 1 to 10.

## Add a routine

1. Open `content/routines.json`.
2. Copy one whole routine, from its `{` to its matching `}`.
3. Paste it after the last routine and put a comma between them.
4. Give it a new `id` using small English letters, for example `"mealtime"`.
5. Change the title, picture and steps. Each step in a routine needs its own `id`.

## Add a parent tip

1. Open `content/parent-tips.json`.
2. Copy one tip and paste it after the last one, with a comma between them.
3. Change `id`, `image`, `title` and `body`.

## Check your change

When your text is real (not a sample), delete `"sample": true`.
Run `npm run build`, or let Vercel build it. If something is wrong, the build stops and the
message names the file and the field to fix. Your live site stays as it was.
