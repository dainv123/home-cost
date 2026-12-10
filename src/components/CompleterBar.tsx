import { t } from "../copy/vi";
import { InkButton } from "./InkButton";

export function CompleterBar({
  remaining,
  progress,
  onSubmit,
}: {
  remaining: number;
  progress: number;
  onSubmit: () => void;
}) {
  const ready = remaining === 0;
  const text = ready ? t("checklist.remainingZero") : t("checklist.remaining", { n: remaining });

  return (
    <div className="completer" data-ready={ready ? "true" : "false"}>
      <div className="completer-copy">
        <p className="completer-status" aria-live="polite">
          {text}
        </p>
        <p className="completer-pct muted">{t("checklist.progressPct", { pct: progress })}</p>
      </div>
      <InkButton
        type="button"
        onClick={onSubmit}
        aria-label={ready ? t("checklist.cta") : t("checklist.ctaBlocked")}
      >
        {ready ? t("checklist.cta") : t("checklist.ctaBlocked")}
      </InkButton>
    </div>
  );
}
