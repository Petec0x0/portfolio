import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { getPosts } from "./netlify/functions/lib/medium.js";

// In development, serve /api/medium from the same code the Netlify Function uses.
const mediumDevApi = {
  name: "medium-dev-api",
  configureServer(server) {
    server.middlewares.use("/api/medium", async (_req, res) => {
      res.setHeader("Content-Type", "application/json");
      try {
        res.end(JSON.stringify({ posts: await getPosts() }));
      } catch (err) {
        res.statusCode = 502;
        res.end(JSON.stringify({ posts: [], error: String(err) }));
      }
    });
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), mediumDevApi],
});
