"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ConsultTrigger from "@/components/ui/ConsultTrigger";

type ActiveKey =
  "trang_chu" | "gioi_thieu" | "chuong_trinh_hoc" | "cam_nhan_hoc_vien" | "tuyen_dung" | null;

function activeFor(pathname: string): { key: ActiveKey; sub?: string } {
  if (pathname === "/") return { key: "trang_chu" };
  if (pathname.startsWith("/gioi-thieu")) return { key: "gioi_thieu", sub: pathname };
  if (pathname.startsWith("/chuong-trinh-hoc")) return { key: "chuong_trinh_hoc" };
  if (pathname.startsWith("/cam-nhan-hoc-vien")) return { key: "cam_nhan_hoc_vien" };
  if (pathname.startsWith("/tuyen-dung")) return { key: "tuyen_dung" };
  return { key: null };
}

const linkStyle = { fontSize: "14px" } as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const { key, sub } = activeFor(pathname);

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [fixed, setFixed] = useState(false);
  const [navHeight, setNavHeight] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const logoAreaRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // đóng menu khi chuyển trang
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  // thanh menu dính trên cùng khi cuộn
  useEffect(() => {
    const update = () => {
      const topBar = document.querySelector<HTMLElement>(".top-bar")?.offsetHeight ?? 0;
      const logoArea = logoAreaRef.current?.offsetHeight ?? 0;
      setFixed(window.scrollY > topBar + logoArea);
      setNavHeight(navRef.current?.offsetHeight ?? 0);
      setIsMobile(window.innerWidth < 992);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // bấm ra ngoài thì đóng dropdown
  useEffect(() => {
    if (!dropdownOpen) return;
    const close = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".nav-item.dropdown")) setDropdownOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, [dropdownOpen]);

  return (
    <header id="header" className="header-one" style={{ marginBottom: fixed ? navHeight : 0 }}>
      <div className="bg-white">
        <div className="container">
          <div className="logo-area" ref={logoAreaRef}>
            <div className="row align-items-center">
              <div className="logo col-lg-3 text-center text-lg-left mb-3 mb-md-5 mb-lg-0">
                <Link className="d-block" href="/">
                  <img
                    className="logo"
                    loading="lazy"
                    src="/images/header-logo.png"
                    alt="VIETGEN"
                  />
                </Link>
              </div>

              <div className="col-lg-9 header-right">
                <ul className="top-info-box">
                  <li>
                    <div className="info-box">
                      <div className="info-box-content">
                        <p className="info-box-title text-sm-left text-center">Tuyển sinh</p>
                        <p className="info-box-subtitle text-sm-left text-center">
                          tuyensinh@vietgeneducation.edu.vn
                        </p>
                      </div>
                    </div>
                  </li>
                  <li className="last">
                    <div className="info-box last">
                      <div className="info-box-content">
                        <p className="info-box-title text-sm-left text-center">Tuyển dụng</p>
                        <p className="info-box-subtitle text-sm-left text-center">
                          tuyendung@vietgeneducation.edu.vn
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={"site-navigation" + (fixed ? " navbar-fixed" : "")} ref={navRef}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav className="navbar navbar-expand-lg navbar-dark p-0">
                <button
                  className="navbar-toggler"
                  type="button"
                  aria-controls="navbar-collapse"
                  aria-expanded={menuOpen}
                  aria-label="Toggle navigation"
                  onClick={() => setMenuOpen((o) => !o)}
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div
                  id="navbar-collapse"
                  className={"collapse navbar-collapse" + (menuOpen ? " show" : "")}
                  style={isMobile ? { maxHeight: `calc(100vh - ${navHeight}px)` } : undefined}
                >
                  <ul className="nav navbar-nav mr-auto">
                    <li
                      className={"nav-item" + (key === "trang_chu" ? " active" : "")}
                      data-site="trangchu"
                    >
                      <Link href="/" className="nav-link" style={linkStyle}>
                        Trang chủ
                      </Link>
                    </li>

                    <li
                      className={"nav-item dropdown" + (key === "gioi_thieu" ? " active" : "")}
                      data-site="gioi_thieu"
                    >
                      <a
                        className="nav-link dropdown-toggle"
                        role="button"
                        tabIndex={0}
                        aria-expanded={dropdownOpen}
                        style={linkStyle}
                        onClick={() => setDropdownOpen((o) => !o)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setDropdownOpen((o) => !o);
                          }
                        }}
                      >
                        Giới thiệu&ensp;<i className="fa fa-angle-down"></i>
                      </a>
                      <ul className={"dropdown-menu" + (dropdownOpen ? " show" : "")} role="menu">
                        <li className={sub === "/gioi-thieu/ve-chung-toi" ? "active" : undefined}>
                          <Link href="/gioi-thieu/ve-chung-toi">Về chúng tôi</Link>
                        </li>
                        <li
                          className={
                            sub === "/gioi-thieu/cau-hoi-thuong-gap" ? "active" : undefined
                          }
                        >
                          <Link href="/gioi-thieu/cau-hoi-thuong-gap">Câu hỏi thường gặp</Link>
                        </li>
                      </ul>
                    </li>

                    <li
                      className={"nav-item" + (key === "chuong_trinh_hoc" ? " active" : "")}
                      data-site="chuong_trinh_hoc"
                    >
                      <Link
                        href="/chuong-trinh-hoc/tieng-anh/giao-tiep"
                        className="nav-link"
                        style={linkStyle}
                      >
                        <span className="fa-fade" style={{ fontSize: "larger" }}>
                          🎁
                        </span>{" "}
                        Chương trình học
                      </Link>
                    </li>

                    <li
                      className={"nav-item" + (key === "cam_nhan_hoc_vien" ? " active" : "")}
                      data-site="cam_nhan_hoc_vien"
                    >
                      <Link href="/cam-nhan-hoc-vien" className="nav-link" style={linkStyle}>
                        Cảm nhận học viên
                      </Link>
                    </li>

                    <li
                      className={"nav-item" + (key === "tuyen_dung" ? " active" : "")}
                      data-site="tuyen_dung"
                    >
                      <Link href="/tuyen-dung" className="nav-link" style={linkStyle}>
                        Tuyển dụng
                      </Link>
                    </li>
                    <li className="nav-item">
                      <ConsultTrigger className="nav-link text-danger font-weight-bold" style={{ ...linkStyle, cursor: "pointer" }}>
                        Đăng ký tư vấn
                      </ConsultTrigger>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
