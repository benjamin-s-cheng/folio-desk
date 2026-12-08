# folio-desk

Next.js page over a few shop notes. The ask route ranks heading chunks and quotes the best sentence. No model call.

```
npm install
npm run dev
npm test
```

`npm test` needs Node 22 or newer. It strips the TypeScript in place and does not boot Next.

Ask "when was the basil potted" on the page, or `POST /api/ask` with `{ "question": "cone 6" }`.
