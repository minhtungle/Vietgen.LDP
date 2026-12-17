import { Fragment } from "react";
import { FACEBOOK_URL } from "@/lib/config";

const SOCIALS = [
  { title: "Facebook", icon: "fab fa-facebook-f" },
  { title: "Twitter", icon: "fab fa-twitter" },
  { title: "Instagram", icon: "fab fa-instagram" },
];

export default function TopBar() {
  return (
    <div id="top-bar" className="top-bar">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-8">
            <ul className="top-info text-center text-md-left">
              <li>
                <i className="fas fa-map-marker-alt"></i>{" "}
                <p className="info-text">Công ty cổ phần Viet Global Education Net</p>
              </li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-4 top-social text-center text-md-right">
            <ul className="list-unstyled">
              <li>
                {SOCIALS.map((s, i) => (
                  <Fragment key={s.title}>
                    {i > 0 && " "}
                    <a title={s.title} href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                      <span className="social-icon">
                        <i className={s.icon}></i>
                      </span>
                    </a>
                  </Fragment>
                ))}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
