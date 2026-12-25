import { portfolio } from "@/data/portfolio";
import Arrow from "@/components/Arrow";

/** Same deep green and hairline bar as the hero, so the page closes the way it opens. */
export default function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="shell">
        <p className="site-footer__no">05 — Contact</p>
        <h2 className="site-footer__title">Open to new roles and collaborations.</h2>
        <a className="site-footer__mail" href={`mailto:${portfolio.email}`}>
          {portfolio.email}<Arrow />
        </a>
        <div className="site-footer__bar">
          <p className="site-footer__links">
            <a href={portfolio.social.linkedin} target="_blank" rel="noreferrer">LinkedIn<Arrow /></a>
            <a href={portfolio.social.github} target="_blank" rel="noreferrer">GitHub<Arrow /></a>
            <a href={portfolio.cv} target="_blank" rel="noreferrer">CV<Arrow /></a>
          </p>
          <p className="site-footer__note">© 2026 {portfolio.name}</p>
        </div>
      </div>
    </footer>
  );
}
