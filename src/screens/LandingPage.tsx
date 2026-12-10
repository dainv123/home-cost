import { Atmosphere } from "../components/Atmosphere";
import { BrandMark } from "../components/BrandMark";
import { FlagNotice } from "../components/FlagNotice";
import { InkButton } from "../components/InkButton";
import { Reveal } from "../components/Reveal";
import { t } from "../copy/vi";

export function LandingPage({
  brokenLink,
  onStart,
}: {
  brokenLink: boolean;
  onStart: () => void;
}) {
  return (
    <div className="page landing">
      <a className="skip" href="#main">
        {t("skip")}
      </a>

      {brokenLink ? (
        <div className="landing-banner">
          <FlagNotice tone="warn" title={t("share.linkBroken")} body="" />
        </div>
      ) : null}

      <section className="hero" aria-label={t("brand")}>
        <Atmosphere />
        <p className="hero-ghost" aria-hidden="true">
          point of light
        </p>
        <div className="hero-inner">
          <p className="meta-chip">I · First light · HN / HCM · 2026</p>
          <BrandMark size="hero" />
          <h1 id="main" className="display" tabIndex={-1}>
            Biết khoảng chi phí sửa{" "}
            <em className="display-em">trước đặt cọc.</em>
          </h1>
          <p className="lede">{t("landing.subhead")}</p>
          <div className="cta-row">
            <InkButton type="button" onClick={onStart}>
              {t("landing.cta")}
            </InkButton>
            <p className="cta-note">Không email · Không SĐT · Không báo giá thợ</p>
          </div>
        </div>
        <p className="hero-coord">COALSACK · RA 21h 05m · DEC −30°</p>
      </section>

      <section className="trust-band" aria-label={t("brand.place")}>
        <Reveal className="trust-inner">
          <p className="meta-chip">II · Trust passport</p>
          <p className="trust-lead">{t("landing.trust")}</p>
          <div className="ember-rule" />
          <p className="muted">{t("brand.place")}</p>
          <p className="muted sample" aria-label="ví dụ">
            {t("landing.sample")}
          </p>
          <p className="footer-copy">{t("landing.footer")}</p>
        </Reveal>
      </section>
    </div>
  );
}
