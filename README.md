# stream-api-server

Small server with dummy data streams. Created as a sandbox for getting hands-on with the [Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API) — both on the server (producing a `ReadableStream` that emits chunks on a delay) and on the client (consuming the response body chunk-by-chunk and rendering each piece as it arrives, instead of waiting for the whole payload).

The goal is to *feel* the difference between buffered and streamed responses: click a button, watch items show up one at a time, poke at the code, break things, fix them. Two endpoints back this — `/api/analytics` proxies a real upstream response, and `/api/stream` synthesizes 20 chunks paced 200 ms apart so the streaming effect is obvious in the browser.

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.13. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
