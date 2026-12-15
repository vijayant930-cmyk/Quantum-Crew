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
- `src/content.js` — optional backend content loader with static fallback.
- `server/server.js` — authenticated JSON backend and content API.
- `server/admin.html` / `server/admin.js` — simple content admin UI.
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

## Simple content backend

The backend stores events, projects and team members in `server/data.json`.
It exposes public read endpoints and session-protected create, update and
delete endpoints.

1. Copy `.env.example` to `.env`.
2. Set a long random `SESSION_SECRET`.
3. Generate password hashes for each founding-member account:

```powershell
npm run hash-password -- "choose-a-strong-password"
```

4. Set `ADMIN_USERS_JSON` to a JSON array containing only the founding
   members' IDs, names and generated password hashes:

```text
ADMIN_USERS_JSON=[{"id":"suryansh","name":"Suryansh","passwordHash":"scrypt$..."}]
```

Keep the password hashes and session secret in the server environment, never
in the frontend or repository.

5. Set `CORS_ORIGIN` to the frontend origin, for example
   `https://quantumcrew.in`.
6. Start the backend:

```powershell
npm run backend
```

The backend listens on `http://localhost:3001` by default. Open
`http://localhost:3001/admin/login` for the dedicated founding-member login.
Successful login redirects to the protected `http://localhost:3001/admin`
dashboard. Unauthenticated dashboard requests redirect back to the login page.

The public website footer includes a direct `FOUNDER LOGIN` link to
`https://quantumcrew.in/admin/login`, so founders can access the login page
without running npm.

## Deploy the backend

The repository includes `render.yaml` for a Node web service that builds the
frontend, serves the static site, and exposes `/api/*`.

Open:

`https://render.com/deploy?repo=https://github.com/vijayant930-cmyk/Quantum-Crew`

Enter `SESSION_SECRET` and `ADMIN_USERS_JSON` when Render asks for them.
Attach `quantumcrew.in` as the custom domain and update DNS to Render.

The example cookie settings are for local HTTP. For a production HTTPS host,
set `COOKIE_SECURE=true` and `COOKIE_SAMESITE=none`.

The admin UI uses an HTTP-only server session and an individual founding-member
login. A member can sign in with the configured ID or optional email address.
The posting forms include event dates/times, registration deadlines, status,
participation status, team leader and team members. Project forms include
project status, timeline, technologies, team leader and team members. Team
forms include a team-leader checkbox and member profile fields.

## Connect the static frontend to the backend

Set `VITE_CONTENT_API_URL` in `.env.local`, for example:

```text
VITE_CONTENT_API_URL=http://localhost:3001
```

Restart Vite after changing it. When the API is configured, project, event and
team pages load the backend collection. If the API is unavailable, the
frontend keeps the static fallback data from `src/data.js`.

For GitHub Pages, deploy the backend to a Node-compatible host and set
`VITE_CONTENT_API_URL` to that host before running `npm run build`. GitHub
Pages itself cannot run the Node backend.

## Content API

Public reads:

- `GET /api/content/projects`
- `GET /api/content/events`
- `GET /api/content/team`

Authenticated writes require a valid founding-member session cookie:

- `POST /api/admin/:collection`
- `PUT /api/admin/:collection/:slug`
- `DELETE /api/admin/:collection/:slug`

The collection must be `projects`, `events`, or `team`.

Authentication endpoints:

- `POST /api/auth/login` with `login` (member ID or email) and `password`
- `GET /api/auth/me`
- `POST /api/auth/logout`

Membership applications:

- `POST /api/applications` — public Join page submission
- `GET /api/admin/applications` — founding-member-only application list

Applications are stored in `server/applications.json`, which is ignored by Git
so applicant data is never committed. The backend creates the file when the
first application is submitted.

## Adding or updating content

Sign in at `/admin/login`, then use the protected `/admin` dashboard. Select
Events, Projects, Team members or Applications. Choose an existing entry or
click New entry. The forms save timestamps automatically:

- `createdAt` is set when an entry is first added.
- `updatedAt` is refreshed whenever an entry is saved.
- Event date, event time, deadline and deadline time are stored separately.
- Team members are entered as comma-separated names.
- Team leader can be selected by entering the member's name.
- The Team members form has a Team leader checkbox.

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

## Deploy the Node backend on Render

The repository includes `render.yaml` for a Node web service that builds the
frontend, serves it from the same domain, and exposes `/api/*`.

1. Open the Render Blueprint deploy URL:
   `https://render.com/deploy?repo=https://github.com/vijayant930-cmyk/Quantum-Crew`
2. Enter `SESSION_SECRET` and `ADMIN_USERS_JSON` when prompted.
3. Add `quantumcrew.in` as a custom domain in Render.
4. Update the domain DNS records to point to Render instead of GitHub Pages.
5. Keep `CORS_ORIGIN=https://quantumcrew.in` and HTTPS cookie settings.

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

## Join form email delivery

The Join page sends applications to `quantum.crew07@gmail.com` through
Web3Forms.

The GitHub Pages workflow sets:

```text
VITE_MEMBERSHIP_FORM_ENDPOINT=https://api.web3forms.com/submit
VITE_WEB3FORMS_ACCESS_KEY=ae43ed31-7f00-4b09-91ad-3e72066eb967
```

The Web3Forms access key is public and works as an alias to the destination
email. The form reports success only after Web3Forms accepts the request.

Never commit a private credential or secret. Public form endpoints are
configuration values, but provider-specific security rules should still be
reviewed.

## Content honesty

The site deliberately distinguishes confirmed information, founder/team
showcases, planning entries and proposed team structures. Do not add member
counts, achievements, sponsors, partnerships, university affiliation or
event results without evidence.
