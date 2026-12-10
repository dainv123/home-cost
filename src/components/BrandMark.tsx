import { t } from "../copy/vi";

type BrandMarkProps = {
  size?: "hero" | "compact";
};

export function BrandMark({ size = "hero" }: BrandMarkProps) {
  const Tag = size === "hero" ? "p" : "span";
  return (
    <Tag className={size === "compact" ? "brand-mark compact" : "brand-mark"}>
      <img
        className="brand-logo"
        src="/favicon.svg"
        width={size === "hero" ? 48 : 28}
        height={size === "hero" ? 48 : 28}
        alt=""
        aria-hidden="true"
      />
      <span className="brand-name">{t("brand")}</span>
    </Tag>
  );
}
