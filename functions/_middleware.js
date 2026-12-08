// Password gate. APP_PASSWORD is a Pages secret. The cookie stores an HMAC, never the password.
const COOKIE = "rd_auth";
const YEAR = 60 * 60 * 24 * 365;

async function token(password) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("rust-desk-v1"));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function same(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const page = (message, status) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#140e1c"><meta name="robots" content="noindex"><title>Rust desk</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; min-height: 100dvh; display: grid; place-items: center; background: #140e1c; color: #f4ecfb; font: 16px/1.5 "Segoe UI", system-ui, sans-serif; }
  form { display: grid; gap: 16px; width: min(340px, 88vw); }
  .mark { display: flex; align-items: flex-end; gap: 10px; }
  .crab { margin: 0; color: #c9a6f5; font: 11px/1.05 ui-monospace, monospace; white-space: pre; }
  h1 { margin: 0; font: 28px/1 Georgia, "Iowan Old Style", serif; }
  p.lead { margin: 0; color: #c4b3d4; }
  label { display: grid; gap: 6px; font-size: 14px; color: #c4b3d4; }
  input { font: inherit; padding: 14px 16px; border-radius: 12px; border: 1px solid #3e2d54; background: #0d0914; color: #f4ecfb; }
  input:focus-visible { outline: 2px solid #c9a6f5; outline-offset: 2px; }
  button { font: inherit; font-weight: 650; min-height: 48px; border: 0; border-radius: 999px; background: #c9a6f5; color: #140e1c; cursor: pointer; }
  .err { margin: 0; color: #e08b9a; font-size: 14px; min-height: 21px; }
</style></head><body>
<form method="post" action="/__login">
  <div class="mark"><pre class="crab">(\\(\\
(-.-)
o_(")(")</pre><h1>Rust desk</h1></div>
  <p class="lead">A private study desk. The password stays in Cloudflare.</p>
  <label>Password<input type="password" name="password" autocomplete="current-password" autofocus required></label>
  <p class="err" role="alert">${message}</p>
  <button type="submit">Enter</button>
</form></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );

export async function onRequest({ request, env, next }) {
  const password = env.APP_PASSWORD;
  // No secret means a public site. A password is optional and lives only in Cloudflare.
  if (!password) return next();
  const expected = await token(password);
  const url = new URL(request.url);

  if (url.pathname === "/__login" && request.method === "POST") {
    const given = String((await request.formData()).get("password") ?? "");
    if (!same(await token(given), expected)) return page("Wrong password.", 401);
    const secure = url.protocol === "https:" ? "; Secure" : "";
    return new Response(null, {
      status: 303,
      headers: {
        Location: "/",
        "Set-Cookie": `${COOKIE}=${expected}; Max-Age=${YEAR}; Path=/; HttpOnly; SameSite=Lax${secure}`,
      },
    });
  }

  const cookie = (request.headers.get("Cookie") ?? "").split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) ?? "";
  if (same(cookie, expected)) return next();
  return page("", 401);
}
