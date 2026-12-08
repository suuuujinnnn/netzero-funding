"use client";
import { useCallback, useRef, type ReactNode } from "react";
import { ProjectNavigation } from "./project-navigation";
import { ProjectHero } from "./project-hero";
import type { FundingState } from "./funding-data";
import { HistoryPanel } from "./history-panel";
import { FUNDING_TARGET } from "./funding-data";
import { OutcomePanel } from "./outcome-panel";
import type { ProjectTab } from "../project-tabs";

export function LiveProject({
  initialTab,
  heroImage,
  header,
  homeContent,
  panels,
}: {
  initialTab: ProjectTab;
  heroImage: ReactNode;
  header: ReactNode;
  homeContent: ReactNode;
  panels: {
    overview: ReactNode;
    effects: ReactNode;
    plan: ReactNode;
    partners: ReactNode;
  };
}) {
  const state: FundingState = {
    data: { amount: FUNDING_TARGET, count: 80, names: [] },
    status: "ready",
    checkedAt: null,
  };
  const goalReached = true;
  const celebrated = useRef(false);
  const playConfetti = useCallback((node: HTMLDivElement | null) => {
    if (!node || celebrated.current) return;
    celebrated.current = true;
    if (window.matchMedia("(max-width: 760px)").matches) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );
      node
        .closest(".garden-hero")
        ?.querySelector(".garden-join")
        ?.scrollIntoView({
          behavior: reducedMotion.matches ? "instant" : "smooth",
          block: "center",
        });
    }
    node.dataset.play = "true";
  }, []);
  return (
    <ProjectNavigation
      initialTab={initialTab}
      header={header}
      home={
        <>
          <div className="formal-classroom-hero">
            <ProjectHero
              state={state}
              image={heroImage}
              goalReached={goalReached}
              playConfetti={playConfetti}
            />
          </div>
          {homeContent}
        </>
      }
      panels={{
        ...panels,
        history: <HistoryPanel state={state} />,
        donate: <OutcomePanel />,
      }}
    />
  );
}
