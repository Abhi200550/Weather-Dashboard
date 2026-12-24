# Weather-Dashboard

## How it works

The city list and illustrative weather values live in a data module. The view labels the numbers as sample data. No weather API is called.

Start with [src/data/weather.ts](src/data/weather.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Change cities and confirm the selected city and sample label render.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
