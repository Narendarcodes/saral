import { HttpAgent, type AbstractAgent } from "@ag-ui/client";
import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";

export type { AbstractAgent, Message } from "@ag-ui/client";

// The island talks AG-UI straight to the runtime's per-agent route. CopilotKit's React layer used
// to sit here, but it bundled a chat UI the island never renders (Mermaid, Cytoscape, KaTeX).
export function agentUrl(runtimeUrl: string, agentId: string) {
  return `${runtimeUrl.replace(/\/+$/, "")}/agent/${encodeURIComponent(agentId)}/run`;
}

const AgentContext = createContext<AbstractAgent | null>(null);

export function AgentProvider({
  runtimeUrl,
  agentId,
  headers,
  children,
}: {
  runtimeUrl: string;
  agentId: string;
  headers: Record<string, string>;
  children: ReactNode;
}) {
  // One agent for the page's lifetime; the island resets its thread and messages itself.
  const [agent] = useReducer((current: AbstractAgent) => current, undefined, () =>
    new HttpAgent({ url: agentUrl(runtimeUrl, agentId), agentId, headers }),
  );
  return <AgentContext.Provider value={agent}>{children}</AgentContext.Provider>;
}

/** The page's agent, re-rendering on message, state and run-status changes. */
export function useAgent(): { agent: AbstractAgent; isReady: boolean } {
  const agent = useContext(AgentContext);
  if (!agent) throw new Error("useAgent needs an AgentProvider");
  const [, rerender] = useReducer((count: number) => count + 1, 0);
  useEffect(() => {
    let frame = 0;
    // Streaming emits a change per token; one render per animation frame is enough.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => ((frame = 0), rerender()));
    };
    const { unsubscribe } = agent.subscribe({
      onMessagesChanged: schedule,
      onStateChanged: schedule,
      onRunInitialized: schedule,
      onRunFinalized: schedule,
      onRunFailed: schedule,
    });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      unsubscribe();
    };
  }, [agent]);
  return { agent, isReady: true };
}
