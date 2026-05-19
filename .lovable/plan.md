I found the likely deployment break: the current `netlify.toml` publishes only `dist/client` as a static SPA and adds an `/index.html` fallback, but this project is a TanStack Start SSR app. That means Netlify is not being given the server function output needed to render the app, so the deployed site can appear blank or fail on routes.

Plan:

1. Add Netlify’s TanStack Start deployment adapter
   - Install `@netlify/vite-plugin-tanstack-start`.
   - Register it in `vite.config.ts` through the existing Lovable Vite config wrapper, without duplicating the built-in TanStack/React/Tailwind plugins.
   - Keep the existing custom SSR error wrapper entry (`tanstackStart.server.entry = "server"`).

2. Correct the Netlify config
   - Keep build command as the normal Vite build.
   - Keep publish directory aligned with the Netlify TanStack Start adapter output.
   - Remove the static SPA redirect fallback because it is wrong for TanStack Start SSR and can mask server-rendered routes.
   - Preserve safe static asset cache headers.

3. Preserve SSR error visibility
   - Keep `src/server.ts`, `src/lib/error-capture.ts`, and `src/lib/error-page.ts` wired so production SSR errors render a fallback page and log useful details instead of a blank screen.

4. Fix the CSS import warning that can affect production builds
   - Move/normalize stylesheet imports so all `@import` rules are valid at the top of `src/styles.css`.

5. Verify locally
   - Run the appropriate validation after changes so the Netlify build path is checked before you push again.

After approval, I’ll implement only these deployment fixes.