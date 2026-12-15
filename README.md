# ruffles.pw

My portfolio and blog. It is a static [Next.js](https://nextjs.org) site, with posts written in MDX and loaded through [Fumadocs](https://fumadocs.dev).

## Development

You need [Bun](https://bun.sh) and Node 22 or later.

```sh
bun install
bun run dev
```

| Command             | What it does                        |
| ------------------- | ----------------------------------- |
| `bun run build`     | Export the site to `out/`           |
| `bun run typecheck` | Check types                         |
| `bun run lint`      | Lint with oxlint (`lint:fix` fixes) |
| `bun run format`    | Format with oxfmt                   |

## Writing

Posts live in `content/posts` and projects in `content/project`. The file name becomes the URL, and `src/lib/source.ts` defines the front matter.

These components work in any MDX file. Paths are relative to `public/`.

```mdx
<Figure src="/img/photo.png" width={1200} height={800} alt="What it shows" caption="Optional" />
<Clip src="/img/clip.mp4" width={800} height={450} alt="What happens in it" />
<YouTube id="yyp_fsBvE_I" title="Video title" />
```

`Clip` is a silent loop that plays while on screen. It needs a poster image next to it with the same name and a `.webp` extension. Add `controls` for a normal video player.

## Deployment

Pushing to `main` builds the site and publishes `out/` to the `gh-pages` branch. Pull requests run the same checks without deploying.
