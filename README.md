# hookrelay-dashboard

A dashboard for [hookrelay](https://github.com/welsondutra/hookrelay), a webhook delivery service.
See what is being delivered, register endpoints and redeliver what failed.

## Stack

- Next.js (App Router) and TypeScript
- styled-components
- Vitest

## Getting started

```bash
cp .env.example .env.local   # point HOOKRELAY_API_URL at a running hookrelay
npm install
npm run dev
```

The dashboard reads from the hookrelay API on the server, so the browser never talks to it directly.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

## Screens

- **Overview:** what failed, delivery counts, the success rate and which endpoint is struggling.
- **Endpoints:** register a URL (the signing secret is shown once), pause, resume or delete.
- **Deliveries:** every delivery with its attempt ladder, filterable by status, with a redeliver action for failures.
- **Send event:** post a test event and see how many endpoints it was queued for.

## Roadmap

- [x] App shell with navigation
- [x] Overview with delivery counts and failures
- [x] Endpoints list and registration
- [x] Deliveries list with status filter
- [x] Redeliver failed deliveries
- [x] Send a test event
- [ ] Filter deliveries by endpoint
- [ ] Delivery detail with the full attempt history
- [ ] Auto refresh while deliveries are pending

## License

MIT
