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
import { decodeShare } from "./engine/share";
import { ContextPage } from "./screens/ContextPage";
import { InspectPage } from "./screens/InspectPage";
import { LandingPage } from "./screens/LandingPage";
import { ResultPage } from "./screens/ResultPage";
import type { HouseType } from "./data/catalog";

type Screen = "landing" | "context" | "inspect" | "result";

function readQ(): string | null {
  const q = new URLSearchParams(window.location.search).get("q");
  return q && q.length > 0 ? q : null;
}

export function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [brokenLink, setBrokenLink] = useState(false);
  const [contextAttempted, setContextAttempted] = useState(false);
  const [groupIndex, setGroupIndex] = useState(0);
  const [completeTracked, setCompleteTracked] = useState(false);

  useEffect(() => {
    const q = readQ();
    if (!q) return;
    const decoded = decodeShare(q);
    if (decoded) {
      setAnswers(decoded);
      setScreen("result");
      return;
    }
    setBrokenLink(true);
    setScreen("landing");
    window.history.replaceState({}, "", window.location.pathname);
  }, []);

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
    if (next.houseType !== answers.houseType && (next.houseType === "apartment" || next.houseType === "townhouse")) {
      merged = onHouseTypeChange(answers, next.houseType as HouseType);
      merged = {
        ...merged,
        areaM2: next.areaM2,
        note: next.note,
        city: next.city,
        alleyUnder3m: next.houseType === "apartment" ? false : next.alleyUnder3m,
        severityByItemId: { ...merged.severityByItemId, ...next.severityByItemId },
      };
      merged = onHouseTypeChange(merged, next.houseType as HouseType);
    }
    setAnswers(merged);
  }

  const body =
    screen === "landing" ? (
      <LandingPage
        brokenLink={brokenLink}
        onStart={() => {
          setBrokenLink(false);
          setContextAttempted(false);
          setGroupIndex(0);
          setCompleteTracked(false);
          setAnswers(emptyAnswers());
          setScreen("context");
        }}
      />
    ) : screen === "context" ? (
      <ContextPage
        answers={answers}
        attempted={contextAttempted}
        onBack={() => setScreen("landing")}
        onChange={handleChange}
        onContinue={() => {
          setContextAttempted(true);
          if (!contextReady(answers)) return;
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
          setScreen("result");
          if (isCompleter(answers)) {
            const url = new URL(window.location.href);
            // keep path clean until share
            window.history.replaceState({}, "", url.pathname);
          }
        }}
      />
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
          window.history.replaceState({}, "", window.location.pathname);
          setScreen("landing");
        }}
      />
    );

  return <div className="app-shell">{body}</div>;
}
