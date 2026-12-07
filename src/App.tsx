import { Background, ReactFlow, useNodesState } from "@xyflow/react";
import { useCallback, useMemo } from "react";

import { AnimateSmoothStep } from "./components/Edge/animate";
import { NodeTypes } from "./components/Node";
import type { CardNodeType } from "./components/Node/Card/types";
import { BotLeftPanel } from "./components/Panels/BotLeft";
import BotRightPanel from "./components/Panels/BotRight";
import { TopLeftPanel } from "./components/Panels/TopLeft";
import { useTheme } from "./components/theme/hook";
import { useAppState } from "./hooks/global";
import type { YearData } from "./years";

import styles from "./App.module.css";

const isDevelopment = import.meta.env.DEV;

const edgeTypes = {
  animatesmoothstep: AnimateSmoothStep,
};

function App({ year }: { year: YearData }) {
  const [nodes, , onNodesChange] = useNodesState<CardNodeType>(year.nodes);
  const { theme } = useTheme();
  const { animateEdges, setSelectedCardId } = useAppState();

  const edgesWithAnimation = useMemo(
    () =>
      year.edges.map((edge) => ({
        ...edge,
        data: { ...edge.data, isHighlighted: animateEdges },
      })),
    [year, animateEdges],
  );

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: CardNodeType) => {
      setSelectedCardId(node.data.infoId ?? null);
    },
    [setSelectedCardId],
  );

  const onPaneClick = useCallback(() => {
    setSelectedCardId(null);
  }, [setSelectedCardId]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edgesWithAnimation}
      edgeTypes={edgeTypes}
      onNodesChange={onNodesChange}
      onNodeClick={onNodeClick}
      onPaneClick={onPaneClick}
      forceColorMode={theme}
      fitView
      nodesDraggable={isDevelopment}
      nodesConnectable={false}
      elementsSelectable={isDevelopment}
      edgesFocusable={isDevelopment}
      nodeTypes={NodeTypes}
      maxZoom={5}
      minZoom={0.1}
      // proOptions={{ hideAttribution: true }}
    >
      <Background className={styles.background} />
      <BotLeftPanel />
      <BotRightPanel info={year.info} />
      <TopLeftPanel />
    </ReactFlow>
  );
}

export default App;
