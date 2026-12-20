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

- Products, orders, messages and site settings live in Lovable Cloud tables; storefront reads go through public server functions in src/lib/store.functions.ts — keeps SSR working without a session.
- Theme colours and colour-line options are a single JSON row (site_settings) injected as CSS variables in __root — lets admin restyle the shop without code.
- Admin pages live under src/routes/_authenticated/admin*; the first account to sign up gets the admin role via a database trigger — avoids hardcoded admin credentials.
