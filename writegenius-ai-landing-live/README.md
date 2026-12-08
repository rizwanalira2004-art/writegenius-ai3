# WriteGenius AI — Landing Page (live AI version)

Single-page landing page for WriteGenius AI with a **live AI writing demo**.
The demo sends the typed idea to Google Gemini (model `gemini-3.5-flash-lite`)
and types the real generated content into the page — Blog, Social and Email
tabs each return their own format about that idea.

> **Note:** This is a Standard-package practice project (learning simulation).
> No real order or payment is attached to it. Testimonials on the page are
> clearly labelled as demo/fictitious content.

## Run it (live AI)

Needs Node 18+ — no `npm install` required.

1. Get a free Gemini API key at Google AI Studio:
   `aistudio.google.com` → left menu → **API Keys** → **Create API key**.
2. Start the server with your key:
   ```bash
   GEMINI_API_KEY=your-key node server.js
   ```
   (Windows PowerShell: `$env:GEMINI_API_KEY="your-key"; node server.js`)
3. Open `http://localhost:3000`

Your key stays on the server. It is never sent to the browser and never
appears in the page files. If the key is missing, expired, or the free
quota is spent, the demo shows a short note and falls back to the
built-in sample drafts — the page never breaks.

## Run it (template demo only)

Just open `index.html` in a browser, or serve the folder with any static
host. Without the server the demo uses the built-in topic-aware samples.

## What is inside

- `index.html` — the full landing page (9 sections: nav, hero, AI demo,
  features, how it works, pricing, testimonials, FAQ, signup, footer)
- `css/style.css` + `css/fonts/` — styles and self-hosted Inter font
- `js/script.js` — tabs, typewriter demo, FAQ, signup validation, mobile menu
- `server.js` — tiny Node server: serves the page + `/api/generate`
  (Gemini proxy). No dependencies.
- `.env.example` — where to put your key (copy to `.env`, never share it)
- `screenshots/` — desktop and mobile screenshots of the page

## Brand

- **Colours:** primary purple `#6558E8`, indigo `#4338CA`, white `#FFFFFF`,
  light grey `#F8FAFC`, dark navy `#172033`, grey `#64748B`, cyan accent `#22D3EE`
- **Font:** Inter (self-hosted variable font in `css/fonts/` — no external requests)
- **Logo:** purple rounded-square with a white sparkle (inline SVG)

## Notes

- Testimonials are labelled "Demo testimonial" (fictitious, as per the brief).
- The signup form is demo-only: it validates the email and shows a success
  message, but creates no account and sends nothing anywhere.
- Free-tier Gemini quota applies (per-minute and per-day limits). If the
  demo says the AI is busy, wait a minute and try again.
- Static hosting alone (GitHub Pages, Netlify Drop) serves the template demo
  only — live AI needs `server.js` running with a key.
