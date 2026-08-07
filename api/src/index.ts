import { DurableObject } from "cloudflare:workers";

export class MyDurableObject extends DurableObject {}

const AFFILIATE_ID = "17387320008";

interface Env {
  DB: D1Database;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: corsHeaders,
      });
    }

    const url = new URL(request.url);

    // Kiểm tra D1
    if (url.pathname === "/") {
      const result = await env.DB.prepare(
        "SELECT name FROM sqlite_master WHERE type='table'"
      ).all();

      return Response.json(result.results, {
        headers: corsHeaders,
      });
    }

    // Chuyển link
    if (url.pathname === "/convert") {
      const original = url.searchParams.get("url");

      if (!original) {
        return Response.json(
          {
            success: false,
            message: "Thiếu link Shopee",
          },
          {
            headers: corsHeaders,
          }
        );
      }

      const affiliateLink =
        `https://s.shopee.vn/an_redir?affiliate_id=${AFFILIATE_ID}` +
        `&origin_link=${encodeURIComponent(original)}`;

      await env.DB.prepare(`
        INSERT INTO links (original_link, affiliate_link)
        VALUES (?, ?)
      `)
        .bind(original, affiliateLink)
        .run();

      return Response.json(
        {
          success: true,
          original,
          affiliateLink,
        },
        {
          headers: corsHeaders,
        }
      );
    }

    return new Response("Not Found", {
      status: 404,
      headers: corsHeaders,
    });
  },
};