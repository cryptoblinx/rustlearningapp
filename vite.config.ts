import react from "@vitejs/plugin-react";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig, loadEnv, type Plugin } from "vite";

function loadDevVars(root: string) {
  const file = path.join(root, ".dev.vars");
  if (!existsSync(file)) return {};
  const out: Record<string, string> = {};
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    out[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

function pagesFunctionsDev(): Plugin {
  let env: Record<string, unknown> = {};
  const kv = new Map<string, string>();
  const devKv = {
    get: async (key: string) => kv.get(key) ?? null,
    put: async (key: string, value: string) => {
      kv.set(key, value);
    },
  };
  return {
    name: "pages-functions-dev",
    apply: "serve",
    configResolved(config) {
      env = { ...loadEnv(config.mode, config.root, ""), ...loadDevVars(config.root), SYNC: devKv };
    },
    configureServer(server) {
      server.middlewares.use("/api", async (req, res, next) => {
        const name = req.url?.split("?")[0]?.replace(/^\//, "") ?? "";
        const method = req.method ?? "GET";
        if (!/^[a-z]+$/.test(name)) {
          next();
          return;
        }
        try {
          const mod = (await server.ssrLoadModule(`/functions/api/${name}.js`)) as Record<
            string,
            ((args: { request: Request; env: Record<string, unknown> }) => Promise<Response>) | undefined
          >;
          const verb = method[0] + method.slice(1).toLowerCase();
          const handler = mod[`onRequest${verb}`];
          if (!handler) {
            next();
            return;
          }
          const chunks: Buffer[] = [];
          for await (const chunk of req) chunks.push(chunk as Buffer);
          const request = new Request(`http://localhost/api/${name}`, {
            method,
            headers: { "content-type": req.headers["content-type"] ?? "application/json" },
            body: method === "GET" || method === "HEAD" ? undefined : Buffer.concat(chunks),
          });
          const response = await handler({ request, env });
          res.statusCode = response.status;
          response.headers.forEach((value, key) => {
            res.setHeader(key, value);
          });
          if (response.body) {
            const reader = response.body.getReader();
            while (true) {
              const step = await reader.read();
              if (step.done) break;
              res.write(step.value);
            }
          }
          res.end();
        } catch (error) {
          next(error);
        }
      });
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), pagesFunctionsDev()],
});
