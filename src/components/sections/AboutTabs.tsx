"use client";

import { useState } from "react";
import Tabs from "@/components/ui/Tabs";
import { TIMELINE } from "@/data/timeline";

const ICONS: Record<string, string> = { vision: "fa fa-eye", mission: "fa fa-flag", values: "fa fa-diamond", history: "fa fa-history" };

/** Khối tab Tầm nhìn / Sứ mệnh / Giá trị cốt lõi / Hành trình (danh sách tab ở cột trái, nội dung ở cột phải). */
export default function AboutTabs() {
  const [active, setActive] = useState("vision");

  const tabs = [
    {
      id: "vision", label: "Tầm nhìn", icon: ICONS.vision,
      content: (
        <div className="sec-title mb-25">
          <h2 className="title">Tầm nhìn</h2>
          <div className="desc">
            Bằng khát vọng tiên phong cùng chiến lược đầu tư bền vững, VIETGEN định hướng phát triển thành một tập đoàn đa sản phẩm giáo dục cho người Việt trên toàn cầu và trong nước. Không ngừng đổi mới, sáng tạo để kiến tạo hệ sinh thái các sản phẩm giáo dục chất lượng. Quyết tâm trở thành thương hiệu giảng dạy đáng tin của mọi thế hệ.
          </div>
        </div>
      ),
    },
    {
      id: "mission", label: "Sứ mệnh", icon: ICONS.mission,
      content: (
        <div className="sec-title mb-25">
          <h2 className="title">Sứ mệnh</h2>
          <div className="desc">Đồng hành cùng người Việt trên khắp thế giới chinh phục ngoại ngữ – Giáo dục không biên giới.</div>
        </div>
      ),
    },
    {
      id: "values", label: "Giá trị cốt lõi", icon: ICONS.values,
      content: (
        <div className="sec-title mb-25">
          <h2 className="title">Giá trị cốt lõi</h2>
          <div className="desc">
            <strong>VIET (VietNam):</strong> tự hào lan tỏa nét đẹp giá trị, tinh thần của người Việt; luôn sáng tạo, chăm chỉ, vượt khó, tương trợ giúp đỡ đồng bào trong và ngoài nước.<br />
            <strong>G (Global):</strong> hướng tới sống và làm việc đạt tiêu chuẩn công dân toàn cầu.<br />
            <strong>E (Education):</strong> luôn học hỏi thêm những điều mới để nâng cao giá trị bản thân theo thời gian.<br />
            <strong>N (Net):</strong> xóa nhòa khoảng cách địa lý trong học tập, xây dựng mạng lưới dạy ngôn ngữ cho cộng đồng người Việt toàn cầu.
          </div>
        </div>
      ),
    },
    {
      id: "history", label: "Hành trình", icon: ICONS.history,
      content: (
        <div className="sec-title mb-25">
          <h2 className="title">Hành trình</h2>
          <div className="desc">
            {TIMELINE.map((t, i) => (
              <p key={t.year} style={{ marginBottom: i < TIMELINE.length - 1 ? 16 : 0 }}>
                <strong>{t.year}:</strong> {t.text}
              </p>
            ))}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="rs-about style1 ldp-history pt-100 pb-100 md-pt-70 md-pb-70">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 padding-0 md-pl-15 md-pr-15 md-mb-30">
            <div className="img-part"><img src="/images/team/meeting_2.jpg" alt="" loading="lazy" /></div>
            <Tabs
              tabs={tabs}
              content={false}
              activeId={active}
              onChange={setActive}
              navClassName="nav nav-tabs histort-part"
              itemClassName="nav-item tab-btns single-history"
            />
          </div>
          <div className="col-lg-5 offset-lg-1">
            <Tabs tabs={tabs} nav={false} activeId={active} contentClassName="tab-content tabs-content" />
          </div>
        </div>
      </div>
    </div>
  );
}
