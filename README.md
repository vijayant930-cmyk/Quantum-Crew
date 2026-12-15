# Quantum Crew website

A responsive React/Vite website for Quantum Crew, an independent, student-led
technology collective.

## Architecture

- `src/App.jsx` — HashRouter routes and route-specific metadata.
- `src/index.html` — Vite source entry; the workflow builds this into
  `dist/index.html`.
- `src/components/Layout.jsx` — sticky navigation, mobile menu and footer.
- `src/components/Ui.jsx` — reusable page hero, section heading and reveal
  components.
- `src/data.js` — centralized divisions, projects, events, team and FAQ data.
- `src/pages/` — home, about, divisions, projects, events, team and join pages.
- `src/styles.css` — design system, responsive layout and motion.
- `assets/qc-mark.svg` — existing Quantum Crew mark used by the site.

HashRouter is used so the site works on GitHub Pages without server-side route
rewrites. Vite uses a relative base for both project Pages and custom-domain
hosting.

## Install and run

Requirements: Node.js 18 or newer.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```powershell
npm run build
npm run preview
```

The production output is written to `dist/`.

## GitHub Pages deployment

1. Run `npm run build`.
2. Publish the contents of `dist/` to the repository's GitHub Pages branch or
   configure Pages to deploy from a workflow that uploads `dist/`.
3. For a project URL such as `https://username.github.io/Quantum-Crew/`,
   relative asset paths are enabled by `vite.config.js`.
4. Keep the custom domain configured separately if publishing at
   `https://quantumcrew.in/`.

## Add a project

Add an object to the `projects` array in `src/data.js`. Provide:

- `slug`
- `name`
- `category`
- `status`
- `summary`
- `problem`
- `technologies`
- `team`
- `detail`
- optional `liveUrl`
- optional `githubUrl`

Do not claim official Quantum Crew adoption unless it is formally confirmed.

## Add an event

Add an object to the `events` array in `src/data.js`. Provide the event name,
category, organiser, location, date, deadline, status, status detail and
detail. Leave dates and registration links explicitly unconfirmed until they
have been verified.

## Update team information

Edit the `team` array in `src/data.js`. The current order is:

1. Suryansh
2. Govind
3. Vijayant Singh
4. Sumit Mishra

Roles, biographies and social links should be confirmed before publication.
The proposed future structure is separate from confirmed appointments.

## Connect the membership form backend

The form intentionally does not pretend to store applications. It only reports
success after a configured endpoint accepts the submission.

For Formspree or another JSON-compatible provider:

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_MEMBERSHIP_FORM_ENDPOINT` to the provider endpoint.
3. Restart the development server or rebuild.

If the variable is absent, the form remains usable for validation but displays a
clear "backend not configured" error and does not claim that information was
stored.

Never commit a private credential or secret. Public form endpoints are
configuration values, but provider-specific security rules should still be
reviewed.

## Content honesty

The site deliberately distinguishes confirmed information, founder/team
showcases, planning entries and proposed team structures. Do not add member
counts, achievements, sponsors, partnerships, university affiliation or
event results without evidence.
