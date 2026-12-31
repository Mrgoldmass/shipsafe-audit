# ShipSafe Audit

Local security checks for vibe-coded Next.js, Supabase, and Stripe apps.

- Landing page: [https://mrgoldmass.github.io/shipsafe-audit/](https://mrgoldmass.github.io/shipsafe-audit/)
- Free open-source scanner: [`cli/shipsafe-lite.mjs`](cli/shipsafe-lite.mjs)
- Full ShipSafe Audit kit: [https://mrgoldmass.github.io/shipsafe-audit/](https://mrgoldmass.github.io/shipsafe-audit/)
- Buy the $29 Pro Kit on Gumroad: [https://sirawit11.gumroad.com/l/shipsafe-audit](https://sirawit11.gumroad.com/l/shipsafe-audit)

## ShipSafe Lite (free, 8 checks)

ShipSafe Lite is a zero-dependency Node 18+ CLI. It runs locally, never uploads your code, and reports common mistakes that show up often in Lovable, Bolt, Cursor, v0, Next.js, and Supabase apps.

It checks for:

1. Hardcoded OpenAI keys (`sk-`, `sk-proj-`, and similar)
2. Hardcoded Stripe secret keys (`sk_live_`, `sk_test_`, `rk_live_`, `rk_test_`)
3. Secrets exposed through public client prefixes (`VITE_`, `NEXT_PUBLIC_`, `REACT_APP_`)
4. Supabase RLS policies with `USING (true)`
5. Row Level Security explicitly disabled
6. Wildcard CORS (`Access-Control-Allow-Origin: *`)
7. `dangerouslySetInnerHTML`
8. Dynamic `eval()`

Scanned extensions: `.js`, `.mjs`, `.ts`, `.tsx`, `.jsx`, `.sql`, `.env`, and files whose names start with `.env`. Directories skipped: `node_modules`, `.git`, `.next`, `dist`, `build`.

### Usage

```bash
node cli/shipsafe-lite.mjs <path>
```

Examples:

```bash
node cli/shipsafe-lite.mjs .
node cli/shipsafe-lite.mjs ./my-app
```

Requires Node.js 18 or newer. No `npm install`. No config file.

### Privacy

ShipSafe Lite runs locally, never uploads your code. It reads files from the path you pass in, prints findings to the terminal, and makes **no network requests**. It does not upload source code, environment files, or scan results.

The free leak checker on the landing page also runs in the browser. Paste stays in the tab.

## Full ShipSafe Audit kit

ShipSafe Lite is the free preview. The full kit adds 32 scanner rules, HTML/JSON/Markdown reports, Supabase RLS SQL starter templates to adapt, Next.js security middleware, a Stripe webhook starter template, and a 30-item workbook with a launch checklist sign-off page.

Details and the sample report: [https://mrgoldmass.github.io/shipsafe-audit/](https://mrgoldmass.github.io/shipsafe-audit/)

Buy the $29 Pro Kit: [https://sirawit11.gumroad.com/l/shipsafe-audit](https://sirawit11.gumroad.com/l/shipsafe-audit)

The scanner runs locally, never uploads your code. These are fast, repeatable pattern checks (they catch common mistakes, not every logic bug). ShipSafe does not guarantee that an app is fully secure.

A clean scan result means: No matches found for these 32 rules. This is not a security guarantee.

14-day refund: if a file is missing, the scanner doesn't run on Node 18+, or the kit doesn't match this page, reply to your Gumroad receipt email within 14 days for a full refund.

Support: reply to your Gumroad receipt email, or message us from the Gumroad product page.

## Site

Static files live in [`site/`](site/):

- `site/index.html` — landing page and in-browser leak checker
- `site/sample-report.html` — sample audit report
- `site/favicon.svg`

GitHub Pages deploys `site/` from `.github/workflows/pages.yml` on push to `main`.

## License

MIT. See [LICENSE](LICENSE).
