import Link from "next/link";

export type Crumb = { label: string; to?: string };

/** Dải tiêu đề đầu trang theo template VSTEP (rs-breadcrumbs), có đường dẫn "Trang chủ › …". */
export default function PageHeader({ title, trail = [] }: { title: string; trail?: Crumb[] }) {
  const items: Crumb[] = [{ label: "Trang chủ", to: "/" }, ...trail, { label: title }];
  return (
    <div className="rs-breadcrumbs img1">
      <div className="breadcrumbs-img">
        <img src="/assets/images/breadcrumbs/2.jpg" alt="" />
      </div>
      <div className="breadcrumbs-text white-color">
        <h1 className="page-title">{title}</h1>
        <ul>
          {items.map((c, i) => (
            <li key={`${c.label}-${i}`}>
              {i < items.length - 1 && c.to ? <Link href={c.to}>{c.label}</Link> : c.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
