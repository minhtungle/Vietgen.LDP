"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useConsult } from "@/components/ConsultProvider";
import { CONTACT, NAV_ITEMS, type NavItem } from "@/data/site";

const MOBILE_BREAKPOINT = 992;

function isActive(item: NavItem, pathname: string): boolean {
  if (item.to === "/") return pathname === "/";
  if (item.children) {
    // Mục cha: sáng khi đang ở bất kỳ trang con nào (cùng tiền tố thư mục).
    const root = "/" + item.to.split("/")[1];
    return pathname === root || pathname.startsWith(root + "/");
  }
  return pathname === item.to || pathname.startsWith(item.to + "/");
}

/** Thanh menu chính theo template VSTEP (rs-header). Menu con: hover trên desktop, chạm trên mobile. */
export default function SiteHeader() {
  const pathname = usePathname();
  const { show } = useConsult();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  const [sticky, setSticky] = useState(false);

  // Đổi trang thì đóng hết menu đang mở.
  useEffect(() => {
    setMobileOpen(false);
    setOpenKeys([]);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Khóa cuộn nền khi menu mobile mở.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const toggle = (key: string) =>
    setOpenKeys((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]));

  const renderItem = (item: NavItem, key: string, level: number) => {
    const hasChildren = Boolean(item.children?.length);
    const classes = [
      hasChildren ? "menu-item-has-children" : "",
      openKeys.includes(key) ? "vg-submenu-open" : "",
      item.highlight ? "vg-nav-highlight" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <li key={key} className={classes || undefined}>
        <Link
          href={item.to}
          className={level === 0 && isActive(item, pathname) ? "vg-active" : undefined}
          onClick={(e) => {
            // Mobile: chạm mục có menu con thì mở menu con thay vì chuyển trang.
            if (hasChildren && window.innerWidth < MOBILE_BREAKPOINT) {
              e.preventDefault();
              toggle(key);
            }
          }}
        >
          {item.label}
        </Link>
        {hasChildren && (
          <ul className="sub-menu">
            {item.children!.map((c) => renderItem(c, `${key}/${c.label}`, level + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div className="full-width-header header-style1 home1-modifiy">
      <header id="rs-header" className="rs-header">
        <div className="topbar-area dark-parimary-bg">
          <div className="container">
            <div className="row y-middle">
              <div className="col-md-7">
                <ul className="topbar-contact">
                  <li>
                    <i className="flaticon-email" />
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </li>
                  <li>
                    <i className="flaticon-location" />
                    {CONTACT.locations}
                  </li>
                </ul>
              </div>
              <div className="col-md-5 text-end">
                <ul className="topbar-right">
                  <li className="login-register">
                    <i className="fa fa-phone" />
                    Hotline: <a href={`tel:${CONTACT.phoneRaw}`}>{CONTACT.phone}</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Khi header chuyển sang fixed nó rời khỏi luồng; khối này giữ chỗ để nội dung không nhảy. */}
        {sticky && <div className="vg-sticky-spacer" aria-hidden="true" />}
        <div className={`menu-area menu-sticky${sticky ? " sticky" : ""}`}>
          <div className="container">
            <div className="row y-middle">
              <div className="col-lg-2 col-6">
                <div className="logo-cat-wrap">
                  <div className="logo-part">
                    <Link href="/">
                      <img src="/assets/images/vstep/logo-horizontal.png" alt="VIETGEN" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-8 col-6 text-end">
                <div className="rs-menu-area">
                  <div className="main-menu">
                    <div className="mobile-menu">
                      <button
                        type="button"
                        className="rs-menu-toggle"
                        aria-label="Mở menu"
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((v) => !v)}
                      >
                        <i className={`fa ${mobileOpen ? "fa-times" : "fa-bars"}`} />
                      </button>
                    </div>
                    <nav className={`rs-menu${mobileOpen ? " rs-menu-open" : ""}`}>
                      <ul className="nav-menu">
                        {NAV_ITEMS.map((item) => renderItem(item, item.label, 0))}
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>

              <div className="col-lg-2 text-end relative d-none d-lg-block">
                <button type="button" className="vg-header-cta" onClick={() => show()}>
                  <span className="vg-header-cta-text">Đăng Ký Ngay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
