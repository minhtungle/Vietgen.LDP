import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Không tìm thấy trang" />
      <section id="main-container" className="main-container">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="error-page text-center">
                <div className="error-code">
                  <h2>
                    <strong>404</strong>
                  </h2>
                </div>
                <div className="error-message">
                  <h3>Rất tiếc, không tìm thấy trang này!</h3>
                </div>
                <div className="error-body">
                  Bạn hãy quay lại trang chủ bằng nút bên dưới <br />
                  <Link href="/" className="btn btn-primary">
                    Về trang chủ
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
