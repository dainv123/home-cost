import { t } from "../copy/vi";

type BrandMarkProps = {
  size?: "hero" | "compact";
};

export function BrandMark({ size = "hero" }: BrandMarkProps) {
  const Tag = size === "hero" ? "p" : "span";
  return (
    <Tag className={size === "compact" ? "brand-mark compact" : "brand-mark"}>
      <span className="brand-star" aria-hidden="true">
        ✦
      </span>
      {t("brand")}
    </Tag>
  );
}
