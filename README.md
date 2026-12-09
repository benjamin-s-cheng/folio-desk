# folio-desk

Next.js page over a few shop notes. The ask route ranks heading chunks and quotes the best sentence. No model call.

```
npm install
npm run dev
npm test
```

`npm test` needs Node 22 or newer. It strips the TypeScript in place and does not boot Next.

Ask "when was the basil potted" on the page, or `POST /api/ask` with `{ "question": "cone 6" }`.

## Framework modules

Next.js route handlers live in `app/api/desk`. Each resource validates a save with the shared refusal policy and can list the seeded rows. The handlers are App Router routes, so `npm run dev` serves them.
