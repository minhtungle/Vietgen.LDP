import type { Metadata } from "next";
import Newsletter from "@/components/blocks/Newsletter";
import PageHeader from "@/components/PageHeader";
import BlogExplorer from "@/components/sections/BlogExplorer";
import BlogSidebar, { BLOG_CATEGORIES } from "@/components/sections/BlogSidebar";
import { BLOG_POSTS_SORTED } from "@/data/blog";

export const metadata: Metadata = {
  title: "Tin tức",
  description: "Bài viết về học tiếng Anh, tiếng Đức, CELPIP và ôn thi quốc tịch từ VIETGEN.",
  alternates: { canonical: "/tin-tuc" },
};

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Tin Tức" />
      <div className="rs-inner-blog pt-100 pb-100 md-pt-70 md-pb-70">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-12 order-last"><BlogSidebar /></div>
            <div className="col-lg-8 pr-50 md-pr-15">
              <BlogExplorer posts={BLOG_POSTS_SORTED} categories={BLOG_CATEGORIES} />
            </div>
          </div>
        </div>
      </div>
      <Newsletter />
    </>
  );
}
