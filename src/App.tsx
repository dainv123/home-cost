import { useEffect, useState } from "react";
import { track } from "./analytics/track";
import { estimate } from "./engine/estimate";
import {
  answeredPct,
  contextReady,
  emptyAnswers,
  isCompleter,
  onHouseTypeChange,
  type Answers,
} from "./engine/formRules";
import type { HouseType } from "./data/catalog";
import { DISTRICTS, isSupportedCity } from "./data/locations";
import { decodeShare } from "./engine/share";
import { DocumentHead } from "./seo/DocumentHead";
import { ContextPage } from "./screens/ContextPage";
import { InspectPage } from "./screens/InspectPage";
import { LandingPage } from "./screens/LandingPage";
import { ResultPage } from "./screens/ResultPage";

type Screen = "landing" | "context" | "inspect" | "result" | "loading";

type Draft = {
  screen: Screen;
  answers: Answers;
  groupIndex: number;
  contextAttempted: boolean;
};

const DRAFT_KEY = "hc_draft_v1";

function readQ(): string | null {
  const q = new URLSearchParams(window.location.search).get("q");
  return q && q.length > 0 ? q : null;
}

/** Drop removed proxy cities / stale districts so old drafts do not break. */
function sanitizeAnswers(answers: Answers): Answers {
  let next = { ...answers };
  if (next.city && !isSupportedCity(next.city)) {
    next = { ...next, city: "", districtId: "" };
  }
  if (isSupportedCity(next.city) && next.districtId) {
    const ok = DISTRICTS[next.city].some((d) => d.id === next.districtId);
    if (!ok) next = { ...next, districtId: "" };
  }
  return next;
}

function loadDraft(): Draft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const draft = JSON.parse(raw) as Draft;
    return { ...draft, answers: sanitizeAnswers(draft.answers) };
  } catch {
    return null;
  }
}

function saveDraft(draft: Draft) {
  try {
    if (draft.screen === "landing") {
      sessionStorage.removeItem(DRAFT_KEY);
      return;
    }
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* ignore */
  }
}

export function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [brokenLink, setBrokenLink] = useState(false);
  const [contextAttempted, setContextAttempted] = useState(false);
  const [groupIndex, setGroupIndex] = useState(0);
  const [completeTracked, setCompleteTracked] = useState(false);
  const [online, setOnline] = useState(
    typeof navigator === "undefined" ? true : navigator.onLine,
  );
  const [resumeOffer, setResumeOffer] = useState<Draft | null>(null);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  useEffect(() => {
    const q = readQ();
    if (q) {
      const decoded = decodeShare(q);
      if (decoded) {
        setAnswers(decoded);
        setScreen("result");
        return;
      }
      setBrokenLink(true);
      setScreen("landing");
      window.history.replaceState({}, "", window.location.pathname);
      return;
    }
    const draft = loadDraft();
    if (draft && draft.screen !== "landing" && draft.screen !== "loading") {
      setResumeOffer(draft);
    }
  }, []);

  useEffect(() => {
    if (screen === "loading") return;
    saveDraft({ screen, answers, groupIndex, contextAttempted });
  }, [screen, answers, groupIndex, contextAttempted]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen, groupIndex]);

  useEffect(() => {
    if (screen !== "result") return;
    if (!isCompleter(answers)) return;
    const result = estimate(answers);
    if (!completeTracked) {
      track("assessment_complete", {
        itemCount: Object.keys(answers.severityByItemId).length,
        pct: answeredPct(answers),
        city: answers.city,
      });
      setCompleteTracked(true);
    }
    track("result_view", {
      confidence: result.confidence,
      low: result.p25Vnd,
      high: result.p75Vnd,
    });
  }, [screen, answers, completeTracked]);

  function handleChange(next: Answers) {
    let merged = next;
    if (
      next.houseType !== answers.houseType &&
      (next.houseType === "apartment" || next.houseType === "townhouse")
    ) {
      merged = onHouseTypeChange(answers, next.houseType as HouseType);
      merged = {
        ...merged,
        ...next,
        severityByItemId: { ...merged.severityByItemId, ...next.severityByItemId },
        alleyUnder3m:
          next.houseType === "apartment" ? false : next.access === "alley" || next.alleyUnder3m,
      };
      merged = onHouseTypeChange(merged, next.houseType as HouseType);
    }
    setAnswers(merged);
  }

  function startFresh() {
    setBrokenLink(false);
    setContextAttempted(false);
    setGroupIndex(0);
    setCompleteTracked(false);
    setAnswers(emptyAnswers());
    setResumeOffer(null);
    sessionStorage.removeItem(DRAFT_KEY);
    setScreen("context");
  }

  function resumeDraft(draft: Draft) {
    setAnswers(draft.answers);
    setGroupIndex(draft.groupIndex);
    setContextAttempted(draft.contextAttempted);
    setResumeOffer(null);
    setScreen(draft.screen === "loading" ? "inspect" : draft.screen);
  }

  const body =
    screen === "landing" ? (
      <LandingPage
        brokenLink={brokenLink}
        resumeOffer={!!resumeOffer}
        onResume={() => resumeOffer && resumeDraft(resumeOffer)}
        onDiscardResume={() => {
          setResumeOffer(null);
          sessionStorage.removeItem(DRAFT_KEY);
        }}
        onStart={startFresh}
      />
    ) : screen === "context" ? (
      <ContextPage
        answers={answers}
        attempted={contextAttempted}
        onBack={() => setScreen("landing")}
        onChange={handleChange}
        onContinue={() => {
          setContextAttempted(true);
          if (!contextReady(answers)) {
            document.getElementById("city-group")?.focus();
            return;
          }
          setGroupIndex(0);
          setScreen("inspect");
        }}
      />
    ) : screen === "inspect" ? (
      <InspectPage
        answers={answers}
        groupIndex={groupIndex}
        onBack={() => setScreen("context")}
        onChange={setAnswers}
        onGroupIndex={setGroupIndex}
        onFinish={() => {
          setScreen("loading");
          window.setTimeout(() => setScreen("result"), 280);
        }}
      />
    ) : screen === "loading" ? (
      <div className="loading-panel" role="status" aria-live="polite">
        <p className="brand">Đang tính khoảng…</p>
        <p className="muted">Dựa trên checklist bạn vừa chọn.</p>
      </div>
    ) : (
      <ResultPage
        answers={answers}
        onEdit={() => {
          track("assessment_edit_reopen");
          setScreen("inspect");
        }}
        onFresh={() => {
          setAnswers(emptyAnswers());
          setCompleteTracked(false);
          setGroupIndex(0);
          setContextAttempted(false);
          sessionStorage.removeItem(DRAFT_KEY);
          window.history.replaceState({}, "", window.location.pathname);
          setScreen("landing");
        }}
      />
    );

  // Share links (?q=) and on-screen results carry personal checklist state — never index.
  const robotsMode = readQ() || screen === "result" ? "noindex" : "index";

  return (
    <div className="app-shell">
      <DocumentHead mode={robotsMode} />
      {!online ? (
        <div className="banner banner-offline" role="status" style={{ marginBottom: 12 }}>
          Bạn đang offline. Vẫn tính được trên máy này; chia sẻ link cần mạng.
        </div>
      ) : null}
      {body}
    </div>
  );
}
