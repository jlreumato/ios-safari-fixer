# Architecture rules

- Keep Transformador storage private and authorize file reads through the storage policy using authenticated ownership or the server-verified admin role; client-side checks must not grant file access.
- Transformador video metadata reads must expose active rows to ordinary readers and all rows only to verified admins; keep administrator write policies separate so read visibility never grants write access.
- Brand colours and the display font come from the tokens in src/index.css (ink, gold, champagne, lilac, paper; `font-display`), not hex values or inline font families — keeps the look consistent and passes the 21st design check.
- Site-wide visual effects (shader backdrop, scroll reveals, pointer glow) live in src/components/fx and are mounted once in App.tsx — one place to tune or disable motion.
