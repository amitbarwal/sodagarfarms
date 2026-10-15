export default function robots() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sodagarfarms.com";
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
