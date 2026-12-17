import ShuffleGallery from "@/components/ui/ShuffleGallery";

export default function CamNhanHocVien() {
  return (
    <>
      <section id="project-area" className="project-area solid-bg">
        <div className="container">
          <div className="row text-center">
            <div className="col-lg-12">
              <h2 className="section-title">Học viên tại VIETGEN</h2>
              <h3 className="section-sub-title">Chia sẻ cảm nhận sau khóa học</h3>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <ShuffleGallery
                filters={[
                  { value: "all", label: "Tất cả" },
                  { value: "giaotiep", label: "Giao tiếp" },
                  { value: "ielts", label: "IELTS" },
                  { value: "celpip", label: "CELPIP" },
                  { value: "telc", label: "TELC/GOETHE" },
                ]}
                items={[
                  { src: "/images/feedback/tienganh/img_1.png", groups: ["celpip"], title: "5 🌟" },
                  { src: "/images/feedback/tienganh/img_2.png", groups: ["ielts"], title: "5 🌟" },
                  {
                    src: "/images/feedback/tienganh/img_3.png",
                    groups: ["telc", "giaotiep"],
                    title: "4 🌟",
                  },
                  { src: "/images/feedback/tienganh/img_4.png", groups: ["telc"], title: "5 🌟" },
                  { src: "/images/feedback/tienganh/img_5.png", groups: ["telc"], title: "4 🌟" },
                  {
                    src: "/images/feedback/tienganh/img_6.png",
                    groups: ["celpip", "ielts"],
                    title: "5 🌟",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
