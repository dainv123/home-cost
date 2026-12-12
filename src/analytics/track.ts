export type AnalyticsEvent =
  | "landing_view"
  | "landing_cta_click"
  | "context_submit"
  | "inspect_item_answer"
  | "inspect_group_complete"
  | "assessment_complete"
  | "result_view"
  | "result_share_copy"
  | "quote_compare_submit"
  | "decision_action_submit"
  | "assessment_edit_reopen";

type Props = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    __hcEvents?: { name: AnalyticsEvent; props: Props; t: number }[];
  }
}

function clientId(): string {
  try {
    const key = "hc_cid";
    let id = localStorage.getItem(key);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "anon";
  }
}

/** First-party queue only — no third-party SDK (UX Assumption). */
export function track(name: AnalyticsEvent, props: Props = {}): void {
  const row = { name, props: { ...props, client_id: clientId() }, t: Date.now() };
  if (typeof window !== "undefined") {
    window.__hcEvents = window.__hcEvents || [];
    window.__hcEvents.push(row);
  }
  if (typeof console !== "undefined") {
    console.info("[analytics]", name, row.props);
  }
}
