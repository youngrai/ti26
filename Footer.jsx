import { siteInfo } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <a href="#home" aria-label="Kembali ke atas — TI26">
            <img
              src={siteInfo.logo}
              alt="Logo TI26"
              className="footer__logo"
              width="35"
              height="30"
              loading="lazy"
            />
          </a>

          <div className="footer__meta">
            <span>{siteInfo.fullName}</span>
            <span>{siteInfo.institution}.</span>
          </div>

          <p className="footer__copy">{siteInfo.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
