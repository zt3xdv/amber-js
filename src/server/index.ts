import { serve } from "bun";
import index from "../index.html";

export function startServer() {
  return serve({
    routes: {
      "/*": index,
    },
    development:
      process.env.NODE_ENV !== "production" && {
        hmr: true,
        console: true,
      },
  });
}