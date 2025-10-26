import {
  defineEventHandler,
  getRequestURL,
  getMethod,
  getRequestHeaders,
  getRequestWebStream,
} from "h3";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "./root";
import { validateRequiredEnv } from "../env";

// Validate environment variables on startup
try {
  validateRequiredEnv();
} catch (error) {
  console.error("Environment validation failed:", error);
  // Don't throw here to allow graceful degradation
}

export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const method = getMethod(event);
  const headers = getRequestHeaders(event);
  const body = method === "GET" || method === "HEAD" ? undefined : getRequestWebStream(event);
  const request = new Request(url, { method, headers: headers as any, body });

  return fetchRequestHandler({
    endpoint: "/trpc",
    req: request,
    router: appRouter,
    createContext() {
      return {};
    },
    onError({ error, path }) {
      console.error(`tRPC error on '${path}':`, error);
    },
  });
});
