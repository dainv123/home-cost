import { Atmosphere } from "../components/Atmosphere";
import { BrandMark } from "../components/BrandMark";
import { FlagNotice } from "../components/FlagNotice";
import { InkButton } from "../components/InkButton";
import { PageFooter } from "../components/PageFooter";
import { SectionRail } from "../components/SectionRail";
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
        <div className="hero-inner">
          <BrandMark size="hero" />
          <h1 id="main" className="display" tabIndex={-1}>
            {t("landing.headline")}
          </h1>
          <p className="lede">{t("landing.subhead")}</p>
          <InkButton type="button" onClick={onStart}>
            {t("landing.cta")}
          </InkButton>
        </div>
      </section>

      <section className="below-fold" aria-label={t("brand.place")}>
        <p className="muted">{t("landing.trust")}</p>
        <SectionRail />
        <p className="muted">{t("brand.place")}</p>
        <p className="muted" aria-label="ví dụ">
          {t("landing.sample")}
        </p>
        <PageFooter text={t("landing.footer")} />
      </section>
    </div>
  );
}
