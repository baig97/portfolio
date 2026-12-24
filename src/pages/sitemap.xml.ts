import { getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { getWork } from "@/lib/work";
export const GET: APIRoute = async ({site}) => {
  const paths = ["/", "/ecommerce-search-engineering/", "/work/", "/devlogs/", ...(await getCollection("devlog")).map(({id}) => "/devlogs/" + encodeURIComponent(id) + "/"), ...(await getWork()).map(({data}) => "/work/" + encodeURIComponent(data.slug) + "/")];
  const entries = paths.map(path => "<url><loc>" + new URL(path,site).href.replaceAll("&","&amp;") + "</loc></url>");
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries.join("") + "</urlset>", {headers:{"Content-Type":"application/xml"}});
};
