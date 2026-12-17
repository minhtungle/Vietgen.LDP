import type { Teacher } from "@/data/teachers";

/** Thẻ giáo viên: ảnh + tên/chứng chỉ luôn hiện bên dưới (template chỉ hiện khi rê chuột nên mobile không thấy). */
export default function TeamCard({ teacher: t, withBio = false }: { teacher: Teacher; withBio?: boolean }) {
  return (
    <div className="ldp-team">
      <div className="team-item">
        <img src={t.image} alt={t.name} loading="lazy" />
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
