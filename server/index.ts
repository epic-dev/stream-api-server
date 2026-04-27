import { getAnalyticsData, getStreamBigData } from "./route-handlers";
import index from "../public/index.html";

const server = Bun.serve({
  port: 8080,
  routes: {
    "/": index,
    '/api/analytics': getAnalyticsData,
    '/api/stream': getStreamBigData,
  },
  development: true,
  fetch(req) {
    return new Response("404", { status: 404 });
  },
});

console.log(`Listening on ${server.url}`);