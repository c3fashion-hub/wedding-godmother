// Every "Order" button on the site (and in the free sample PDF) points at
// /preorder or /buy. Before launch they show the coming-soon page; from
// launch they go straight to Amazon. To use the exact Amazon listing,
// change AMAZON_URL to it — nothing else needs touching.
const AMAZON_URL = "https://www.amazon.co.uk/s?k=Whose+Wedding+Is+It+Magali+Dunkwu";
const LAUNCH = Date.parse("2026-12-08T00:00:00Z"); // midnight UK time, Tue 8 Dec 2026

export default async (request) => {
  const url = new URL(request.url);
  const launched = Date.now() >= LAUNCH || url.searchParams.get("launch") === "1";
  if (launched) return Response.redirect(AMAZON_URL, 302);
  if (url.pathname.startsWith("/coming-soon")) return; // show the page as normal
  return Response.redirect(new URL("/coming-soon/", url), 302);
};

export const config = { path: ["/buy", "/preorder", "/coming-soon", "/coming-soon/"] };
