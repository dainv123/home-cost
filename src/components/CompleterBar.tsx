import { t } from "../copy/vi";
import { InkButton } from "./InkButton";

export function CompleterBar({
  remaining,
  onSubmit,
}: {
  remaining: number;
  onSubmit: () => void;
}) {
  const text =
    remaining === 0 ? t("checklist.remainingZero") : t("checklist.remaining", { n: remaining });
  return (
    <div className="completer" data-ready={remaining === 0 ? "true" : "false"}>
      <p className="completer-status" aria-live="polite">
        {text}
      </p>
      <InkButton
        type="button"
        onClick={onSubmit}
        aria-label={remaining === 0 ? t("checklist.cta") : t("checklist.ctaBlocked")}
      >
        {remaining === 0 ? t("checklist.cta") : t("checklist.ctaBlocked")}
      </InkButton>
    </div>
  );
}
