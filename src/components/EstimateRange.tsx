import { useEffect, useState } from "react";
import { t } from "../copy/vi";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

function trieu(vnd: number): string {
  const n = vnd / 1_000_000;
  return n.toLocaleString("vi-VN", {
    maximumFractionDigits: 1,
    minimumFractionDigits: n < 10 ? 1 : 0,
  });
}

export function EstimateRange({ p25, p75 }: { p25: number; p75: number }) {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(reduced ? { p25, p75 } : { p25: 0, p75: 0 });

  useEffect(() => {
    if (reduced) {
      setShown({ p25, p75 });
      return;
    }
    const start = performance.now();
    const duration = 900;
    let raf = 0;
    const tick = (now: number) => {
      const tNorm = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - tNorm, 3);
      setShown({
        p25: Math.round(p25 * eased),
        p75: Math.round(p75 * eased),
      });
      if (tNorm < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [p25, p75, reduced]);

  return (
    <p className="range" aria-live="polite">
      <span className="range-nums">
        {trieu(shown.p25)} — {trieu(shown.p75)}
      </span>
      <span className="unit">{t("result.unit")}</span>
    </p>
  );
}
