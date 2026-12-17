import Link from "next/link";

const GROUPS = [
  {
    title: "Tiếng Anh",
    items: [
      { key: "tienganh_giao_tiep", href: "/chuong-trinh-hoc/tieng-anh/giao-tiep", label: "Giao tiếp" },
      { key: "tienganh_ielts", href: "/chuong-trinh-hoc/tieng-anh/ielts", label: "IELTS" },
      { key: "tienganh_celpip", href: "/chuong-trinh-hoc/tieng-anh/celpip", label: "CELPIP" },
      { key: "tienganh_quoc_tich", href: "/chuong-trinh-hoc/tieng-anh/quoc-tich", label: "Ôn thi/Quốc tịch" },
    ],
  },
  {
    title: "Tiếng Đức",
    items: [
      { key: "tiengduc_giao_tiep", href: "/chuong-trinh-hoc/tieng-duc/giao-tiep", label: "Giao tiếp" },
      { key: "tiengduc_chung_chi", href: "/chuong-trinh-hoc/tieng-duc/chung-chi", label: "Chứng chỉ" },
      { key: "tiengduc_quoc_tich", href: "/chuong-trinh-hoc/tieng-duc/quoc-tich", label: "Ôn thi/Quốc tịch" },
    ],
  },
];

export default function ChuongTrinhHocSidebar({ active }: { active: string }) {
  return (
    <div className="sidebar sidebar-left">
      {GROUPS.map((g) => (
        <div className="widget" key={g.title}>
          <h3 className="widget-title">{g.title}</h3>
          <ul className="nav service-menu">
            {g.items.map((it) => (
              <li key={it.key} className={it.key === active ? "active" : undefined}>
                <Link href={it.href}>{it.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
