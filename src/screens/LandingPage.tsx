import { Atmosphere } from "../components/Atmosphere";
import { BrandMark } from "../components/BrandMark";
import { FlagNotice } from "../components/FlagNotice";
import { InkButton } from "../components/InkButton";
import { t } from "../copy/vi";

export function LandingPage({
  brokenLink,
  onStart,
}: {
  brokenLink: boolean;
  onStart: () => void;
}) {
  return (
    <div className="page landing min-h-screen bg-void text-ink">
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
          <p className="mb-4 font-mono text-[11px] tracking-[0.22em] text-mute uppercase">
            I · HN / HCM · 2026
          </p>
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

      <section
        className="relative z-10 border-t border-line bg-void px-6 py-16 md:px-10"
        aria-label={t("brand.place")}
      >
        <div className="mx-auto max-w-[42rem]">
          <p className="mb-6 font-mono text-[11px] tracking-[0.22em] text-mute uppercase">
            II · Trust
          </p>
          <p className="text-lg leading-relaxed text-ink/90">{t("landing.trust")}</p>
          <div className="my-8 h-px w-16 bg-ember" />
          <p className="text-sm text-mute">{t("brand.place")}</p>
          <p className="mt-4 text-sm leading-relaxed text-mute" aria-label="ví dụ">
            {t("landing.sample")}
          </p>
          <p className="mt-10 max-w-xl text-sm leading-relaxed text-mute/80">
            {t("landing.footer")}
          </p>
        </div>
      </section>
    </div>
  );
}
