import type { MetadataRoute } from "next";

// TODO: Update URL once confirmed
const siteUrl = "https://star-grade.vercel.app";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
