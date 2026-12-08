import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-static";
export const dynamicParams = false;

const dir = path.join(process.cwd(), "content/geostamp");

// Set GEOSTAMP_PLAY_URL in Vercel once the app is live; "#" until then.
const playUrl = process.env.GEOSTAMP_PLAY_URL || "#";

export function generateStaticParams() {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".html"))
    .map((f) => ({ page: f === "index.html" ? [] : [f] }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ page?: string[] }> },
) {
  const { page } = await params;
  const file = page?.[0] ?? "index.html";
  const html = readFileSync(path.join(dir, file), "utf8").replaceAll("{{PLAY_STORE_URL}}", playUrl);
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
