# Brand

Our server shows MyRemotely, not Cap. The fork stays close to upstream, so no file of Cap holds our name. `bun brand/apply.ts` puts it on the tree inside `apps/web/Dockerfile`, before the build.

| File | Holds |
| --- | --- |
| `brand.ts` | The name of the product, addresses and links. **Change the name here only.** |
| `words.ts` | The rules: "Cap" is the product or one video. Code, imports and URLs stay. |
| `theme.css` | The design tokens of the web app (`src/styles/globals.css` in `my-remotely/web-app`) on the `gray` and `blue` scales of Cap, light and dark. It goes to the end of `globals.css`. |
| `patches.ts` | Places where a word is not enough. A patch that finds no text stops the build. |
| `overlay/` | Files that replace files of Cap: marks, icons, and the fonts of the web app (SIL OFL). |
| `assets/` | The source SVG of the marks, from `my-remotely/web-app`. |

```sh
bun brand/apply.ts --check       # what changes, no write
bun test ./brand/words.test.ts
```

Not renamed, on purpose:

- the licence, the copyright notice and the "Source code" link (AGPL-3.0, sections 5 and 13);
- contracts, billing and compliance claims of Cap Software, Inc.: they are not ours, and our server does not open them;
- the API, the CLI and the desktop app.
