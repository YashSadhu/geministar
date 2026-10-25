<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules

- The app is the original single-file client build served verbatim from
  `public/app.html` (logic kept as-is); `src/routes/index.tsx` only redirects
  `/` to it. Do not port the app into route components or split its inline
  script/CSS — UI changes go directly into `public/app.html`.
  Why: preserves the uploaded app's logic byte-for-byte with zero rewrite risk.
