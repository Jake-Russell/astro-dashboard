import type { MetadataRoute } from "next";

// TODO: Update URL once confirmed
const siteUrl = "https://star-grade.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: siteUrl,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
    ];
}
