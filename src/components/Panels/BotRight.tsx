import { Panel } from "@xyflow/react";

import { useAppState } from "~/hooks/global";
import type { YearData } from "~/years";

import ViewportLogger from "./DevTools/ViewportLogger";
import { InfoCard } from "./Info";

export default function BotRightPanel({ info }: { info: YearData["info"] }) {
  const { viewPort, selectedCardId } = useAppState();
  const currentInfo = selectedCardId ? info[selectedCardId] : null;

  return (
    <Panel position="bottom-right" className="info-panel">
      {viewPort && <ViewportLogger />}
      {currentInfo && <InfoCard {...currentInfo} />}
    </Panel>
  );
}
