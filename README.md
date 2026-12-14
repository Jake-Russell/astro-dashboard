# Star Grade

Star Grade helps you assess stargazing conditions for a location using the
weather forecast, moon phase, and sun cycle.

Production site: [star-grade.vercel.app](https://star-grade.vercel.app)

## Requirements

- Node.js `24.19.0` (see `.nvmrc`)
- npm
- An OpenWeather API key with access to the One Call API

## Local development

Install dependencies and create a local environment file:

```bash
npm ci
cp .env.example .env
```

Set `OPEN_WEATHER_MAP_APP_ID` in `.env` to your OpenWeather API key. Keep this
key server-side; do not expose it through a `NEXT_PUBLIC_` variable or commit
the `.env` file.

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Application routes

- `/` — stargazing dashboard
- `/api/weather?lat=<latitude>&lon=<longitude>` — weather and astronomy data
  from OpenWeather
- `/api/location/search?location=<query>` — location search via Nominatim
- `/api/location/reverse?lat=<latitude>&lon=<longitude>` — reverse geocoding
  via Nominatim
- `/robots.txt` and `/sitemap.xml` — crawler metadata for the production URL

The location APIs call the public Nominatim service. Vercel-side rate limiting
is configured outside this repository; keep those rules enabled for the API
routes and observe the
[Nominatim usage policy](https://operations.osmfoundation.org/policies/nominatim/).

## Validation

```bash
npm run lint
npm run test:coverage
npm run build
```

The test command includes the Storybook browser tests and requires the
Playwright Chromium browser. In a fresh local environment, install it with:

```bash
npx playwright install chromium
```

Pull requests run lint, tests with coverage thresholds, dependency audit,
Storybook build, and production build in GitHub Actions.

## Deployment

The application is deployed on Vercel. Configure
`OPEN_WEATHER_MAP_APP_ID` in the Vercel project's environment variables for
each environment that needs to serve weather requests (Production, Preview,
and Development as appropriate). Deployments require Node.js `24.19.0` or
newer.

The canonical URL used by page metadata, `robots.txt`, and `sitemap.xml` is
`https://star-grade.vercel.app`. If the production domain changes, update the
`siteUrl` in `app/layout.tsx`, `app/robots.ts`, and `app/sitemap.ts` together.
Verify the production deployment, API routes, environment variable, and
Vercel-side rate limiting after changing deployment settings.
