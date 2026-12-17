import type { Metadata } from "next";
import type { ReactNode } from "react";

// Thứ tự nạp CSS phải giữ đúng như template VSTEP: quy tắc sau ghi đè quy tắc trước.
// legacy.scss (theme Constra cũ) chỉ còn phục vụ nội dung các trang chưa dựng lại (P2–P3);
// nạp ngay sau Bootstrap nhưng TRƯỚC CSS VSTEP để khung mới luôn thắng.
import "@/styles/vstep/bootstrap.min.css";
import "@/styles/legacy.scss";
import "@/styles/vstep/font-awesome.min.css";
import "@/styles/vstep/animate.css";
import "@/styles/vstep/linea-fonts.css";
import "@/styles/vstep/flaticon.css";
import "@/styles/vstep/rsmenu-main.css";
import "@/styles/vstep/rs-spacing.css";
import "@/styles/vstep/style.css";
import "@/styles/vstep/responsive.css";
import "@/styles/vstep/vietgen-fix.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "toastify-js/src/toastify.css";
import "@/styles/vstep/app.css";
import "@/styles/vstep/ldp.css";
import "@/styles/consult-popup.scss";

import ConsultProvider from "@/components/ConsultProvider";
import FloatingContact from "@/components/layout/FloatingContact";
import Footer from "@/components/layout/Footer";
import OfferCountdown from "@/components/layout/OfferCountdown";
import ScrollReveal from "@/components/layout/ScrollReveal";
import ScrollToTop from "@/components/layout/ScrollToTop";
import SiteHeader from "@/components/layout/SiteHeader";
import { SITE_URL } from "@/lib/config";

const TITLE = "VIETGEN - Hệ thống gia sư trực tuyến hàng đầu";
const DESCRIPTION =
  "VIETGEN - Địa chỉ hàng đầu cho dịch vụ gia sư online 1:1 ngoại ngữ. Với đội ngũ giáo viên chất lượng và phương pháp học tiên tiến, chúng tôi cam kết mang lại trải nghiệm học tập tốt nhất cho học viên. Đăng ký ngay để khám phá sự tiến bộ trong việc học ngoại ngữ với VIETGEN!";
const IMAGE = "/images/social-logo.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "Học tiếng Anh trực tuyến, Học tiếng Đức trực tuyến, Gia sư tiếng Anh cá nhân, Gia sư tiếng Đức cá nhân, Bài học tiếng Anh một kèm một trực tuyến, Bài học tiếng Đức một kèm một trực tuyến, Giảm giá gia sư",
  authors: [{ name: "VIETGEN" }],
  generator: "VIETGEN SEO Optimize Theme",
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  icons: { icon: "/assets/images/vstep/logo-badge.png" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
    siteName: "VIETGEN",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE], site: "@vietgen" },
  other: {
    "theme-name": "VIETGEN",
    "geo.region": "VN",
    "geo.placename": "Hanoi",
    "geo.position": "21.0285;105.8542",
    ICBM: "21.0285, 105.8542",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Montserrat:300,400,400i,500,500i,600,600i,700,700i,800|Open+Sans:400,400i,600,600i,700,700i,800|Nunito:ital,wght@0,200..1000;1,200..1000&display=swap"
        />
      </head>
      <body>
        <div className="body-inner">
          <ConsultProvider>
            <ScrollToTop />
            <ScrollReveal />
            <SiteHeader />
            <div className="main-content">{children}</div>
            <Footer />
            <FloatingContact />
            <OfferCountdown />
          </ConsultProvider>
        </div>
      </body>
    </html>
  );
}
