import { useState } from "react";

import { GroupButton } from "~/components/Panels/ButtonGroup";
import { useAppState } from "~/hooks/global";

import NodeInspector from "./NodeInspector";

export function DevTools() {
  const { viewPort, setViewPort } = useAppState();
  const [nodeInspectorActive, setNodeInspectorActive] = useState(true);

  if (import.meta.env.PROD) {
    return null;
  }
  return (
    <>
      <GroupButton
        onClick={() => setViewPort(!viewPort)}
        title="Viewport Logger"
        isActive={viewPort}
      >
        V
      </GroupButton>
      <GroupButton
        onClick={() => setNodeInspectorActive((v) => !v)}
        title="Node Inspector"
        isActive={nodeInspectorActive}
      >
        I
      </GroupButton>
      {nodeInspectorActive && <NodeInspector />}
    </>
  );
}
