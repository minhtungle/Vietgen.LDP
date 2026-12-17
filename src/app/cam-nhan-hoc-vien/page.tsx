import PageHeader from "@/components/PageHeader";
import ShuffleGallery from "@/components/ui/ShuffleGallery";

export default function CamNhanHocVienPage() {
  return (
    <>
      <PageHeader title="Cảm nhận học viên" />
      <section id="main-container" className="main-container">
        <div className="container">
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
