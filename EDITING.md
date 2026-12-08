# Editing whywagle.fyi

All the homepage text is in **one file: `src/data/site.ts`**.
Edit it, save (commit), and the live site updates in about a minute.

## From the browser (phone or laptop)
1. Open https://github.com/yashwagle07/whywagle-portfolio/blob/main/src/data/site.ts
2. Click the pencil icon (Edit this file).
3. Change the text between the quotes.
4. Click **Commit changes…**, write a short note (e.g. "Add new book"), then **Commit changes**.
5. Wait about a minute and refresh whywagle.fyi.

## What lives where in `site.ts`
| Section on the page | Edit this |
|---|---|
| "Product and Business Generalist" | `role` in `site` |
| Intro line + jugaad definition | `intro`, `definition` |
| Currently → Experimenting | `experimenting` |
| Currently → Reading | `reading` |
| Work | `work` |
| Research | `research` |
| Writing | `writing` |
| Ideas | `ideas` |
| About | `about`, `languages` |
| "Updated …" in the footer | `updated` in `site` |

## Copy-paste templates
```ts
// Reading: add at the top of the list
{ title: 'Book title', by: 'Author' },
{ title: 'Article title', by: 'Author, Source', href: 'https://link' },

// Ideas: newest at the top
{ date: 'Jan 2027', text: 'Your idea here.' },

// Writing
{ title: 'Post title', href: 'https://medium.com/...', date: '2027' },

// Experimenting (tag is optional)
{ title: 'Short name', note: 'one line about it', tag: 'write-up soon' },
```

## Rules that keep it from breaking
- Text goes between quotes: `'like this'`.
- An apostrophe inside the text? Use double quotes outside: `"I'm Yash"`.
- Every item in a list ends with a comma: `},`
- `*word*` becomes italic.

## Links
- **Make a whole title a link:** add `href: 'https://...',` to the item. This works in reading, work, experimenting, writing and research.
  ```ts
  { title: 'A stalled product, shipped', href: 'https://www.worthmed.com/', note: '...', skills: '...' },
  ```
- **Link a few words inside a sentence:** use `[these words](https://...)`. This works in intro, definition, about, languages, ideas, and the notes.
  ```ts
  'Born and raised in [Mumbai](https://en.wikipedia.org/wiki/Mumbai).'
  ```
- To remove an item, delete its whole `{ ... },` line(s).

## If something goes wrong
- Vercel only publishes builds that succeed. If you make a typo, the old site stays up.
  - GitHub shows a red ✗ next to your commit. Click it to see the error.
  - Fix the typo with another edit.
- To undo a change: on GitHub, open the file → **History** → pick the previous version → copy its text back.

## CV
Replace `public/Yash_Wagle_CV.pdf` with a new PDF of the same name:
GitHub → `public` folder → **Add file → Upload files**.

## Changing the cover text
The cover text is in `src/components/Cover.astro`, in the `lines` list at the top.
Each line is spread edge to edge, so keep lines around 8–11 characters long.
