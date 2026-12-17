import CounterUp from "@/components/ui/CounterUp";

export default function ThongKeSoLieu() {
  return (
    <>
      <section
        id="facts"
        className="facts-area dark-bg"
        style={{ margin: "0 2rem 0 0", borderRadius: "0 1rem 1rem 0" }}
      >
        <div className="container">
          <div className="facts-wrapper">
            <div className="row">
              <div className="col-md-3 col-sm-6 ts-facts">
                <div className="ts-facts-img">
                  <span>📌</span>
                </div>
                <div className="ts-facts-content">
                  <h2 className="ts-facts-num">
                    <CounterUp to={16250} className="counterUp fa-fade" />
                  </h2>
                  <h3 className="ts-facts-title">Đăng ký học thử</h3>
                </div>
              </div>
              <div className="col-md-3 col-sm-6 ts-facts mt-5 mt-sm-0">
                <div className="ts-facts-img">
                  <span>🌎</span>
                </div>
                <div className="ts-facts-content">
                  <h2 className="ts-facts-num">
                    <CounterUp to={6730} className="counterUp fa-fade" />
                  </h2>
                  <h3 className="ts-facts-title">Học viên tiếng Anh</h3>
                </div>
              </div>
              <div className="col-md-3 col-sm-6 ts-facts mt-5 mt-md-0">
                <div className="ts-facts-img">
                  <span>🌍</span>
                </div>
                <div className="ts-facts-content">
                  <h2 className="ts-facts-num">
                    <CounterUp to={9140} className="counterUp fa-fade" />
                  </h2>
                  <h3 className="ts-facts-title">Học viên tiếng Đức</h3>
                </div>
              </div>
              <div className="col-md-3 col-sm-6 ts-facts mt-5 mt-md-0">
                <div className="ts-facts-img">
                  <span>🤝</span>
                </div>
                <div className="ts-facts-content">
                  <h2 className="ts-facts-num">
                    <CounterUp to={16} className="counterUp fa-fade" />
                  </h2>
                  <h3 className="ts-facts-title">Đơn vị hợp tác</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
