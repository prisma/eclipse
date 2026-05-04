import appJs from "./app.js" with { type: "text" };
import indexHtml from "./index.html" with { type: "text" };
import logoSvg from "./logo.svg" with { type: "text" };
import stylesCss from "./styles.css" with { type: "text" };

const port = Number(process.env.PORT ?? 3004);

const contentTypes: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
};

const staticFiles: Record<string, { body: string; type: string }> = {
  "/app.js": { body: appJs, type: contentTypes[".js"] },
  "/index.html": { body: indexHtml, type: contentTypes[".html"] },
  "/logo.svg": { body: logoSvg, type: contentTypes[".svg"] },
  "/styles.css": { body: stylesCss, type: contentTypes[".css"] },
};

function contentTypeFor(pathname: string) {
  const extension = pathname.slice(pathname.lastIndexOf("."));
  return contentTypes[extension] ?? "application/octet-stream";
}

Bun.serve({
  port,
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = staticFiles[pathname];

    if (file) {
      return new Response(request.method === "HEAD" ? null : file.body, {
        headers: {
          "Content-Type": file.type,
        },
      });
    }

    const canServeHtml = request.method === "GET" || request.method === "HEAD";
    const hasExtension = pathname.includes(".");

    if (canServeHtml && !hasExtension) {
      return new Response(request.method === "HEAD" ? null : indexHtml, {
        headers: {
          "Content-Type": contentTypes[".html"],
        },
      });
    }

    return new Response("Not found", { status: 404 });
  },
});

console.log(`Eclipse overview is running at http://localhost:${port}`);
