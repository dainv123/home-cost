import type { ReactNode } from "react";
import { t } from "../copy/vi";

export function PageFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={["page", className].filter(Boolean).join(" ")}>
      <a className="skip" href="#main">
        {t("skip")}
      </a>
      {children}
    </div>
  );
}
