export default function PageHeader({ title }: { title: string }) {
  return (
    <div id="banner-area" className="banner-area" style={{ backgroundImage: "url(/images/banner/banner1.png)" }}>
      <div className="banner-text">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="banner-heading">
                <h1 className="banner-title">{title}</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
