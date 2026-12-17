import Link from "next/link";
import type { Teacher } from "@/data/teachers";

const LANG_LABEL = { anh: "Tiếng Anh", duc: "Tiếng Đức" } as const;

/**
 * Thẻ giáo viên: ảnh + tên/chứng chỉ luôn hiện bên dưới (template chỉ hiện khi rê chuột nên mobile không thấy).
 * Rê chuột (hoặc chạm trên điện thoại) vào ảnh sẽ hiện thêm tiểu sử; trang đội ngũ đã in sẵn tiểu sử nên không cần.
 */
export default function TeamCard({ teacher: t, withBio = false }: { teacher: Teacher; withBio?: boolean }) {
  const lines = t.bio.map((l) => l.replace(/^[–-]\s*/, "").trim()).filter(Boolean);
  return (
    <div className="ldp-team">
      <div className="team-item">
        <img src={t.image} alt={t.name} loading="lazy" />
        {!withBio && (
          <div className="ldp-team-hover">
            <div className="tags">
              <span className="cert">{t.certificate}</span>
              {t.languages.map((l) => (
                <span className="lang" key={l}>{LANG_LABEL[l]}</span>
              ))}
            </div>
            <h4>{t.name}</h4>
            <ul>
              {lines.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
            <Link href="/gioi-thieu/doi-ngu-giao-vien" className="more">
              Xem hồ sơ <i className="fa fa-angle-right" />
            </Link>
          </div>
        )}
      </div>
      <div className="ldp-cap">
        <h4>{t.name}</h4>
        <span>{t.certificate}</span>
        {withBio && (
          <p>
            {t.bio.map((line, i) => (
              <span key={i} style={{ display: "block", color: "inherit", fontWeight: 400, fontSize: "inherit" }}>
                {line}
              </span>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
