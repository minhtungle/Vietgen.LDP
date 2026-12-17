import type { MetadataRoute } from "next";
import { BLOG_POSTS_SORTED } from "@/data/blog";
import { COURSES, GROUPS, groupUrl } from "@/data/courses";
import { SITE_URL } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const fixed = [
    "/",
    "/gioi-thieu/ve-chung-toi",
    "/gioi-thieu/doi-ngu-giao-vien",
    "/gioi-thieu/cau-hoi-thuong-gap",
    "/chuong-trinh-hoc",
    "/cam-nhan-hoc-vien",
    "/tin-tuc",
    "/tuyen-dung",
    "/lien-he",
    "/test-trinh-do",
  ];
  const urls = [
    ...fixed,
    ...GROUPS.map(groupUrl),
    ...COURSES.map((c) => c.url),
    ...BLOG_POSTS_SORTED.map((p) => `/tin-tuc/${p.slug}`),
  ];
  return urls.map((u) => ({
    url: SITE_URL + (u === "/" ? "" : u),
    ...(u.startsWith("/tin-tuc/") ? { lastModified: BLOG_POSTS_SORTED.find((p) => u.endsWith(p.slug))?.date } : {}),
  }));
}
