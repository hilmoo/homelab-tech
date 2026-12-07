import {
  Panel,
  useReactFlow,
  useOptionsStore,
  useReactFlowStoreApi,
  useViewportStore,
} from "@xyflow/react";
import { memo } from "react";
import LineMdMoonSimple from "~icons/line-md/moon-simple";
import LineMdSunny from "~icons/line-md/sunny";
import MaterialSymbolsPlayArrowRounded from "~icons/material-symbols/play-arrow-rounded";
import MaterialSymbolsStopRounded from "~icons/material-symbols/stop-rounded";
import MdiFitToScreen from "~icons/mdi/fit-to-screen";
import MdiLockOutline from "~icons/mdi/lock-outline";
import MdiUnlockedOutline from "~icons/mdi/unlocked-outline";
import MdiZoomInOutline from "~icons/mdi/zoom-in-outline";
import MdiZoomOutOutline from "~icons/mdi/zoom-out-outline";

import { ButtonGroup, GroupButton } from "~/components/Panels/ButtonGroup";
import { useAppState } from "~/hooks/global";

import { useTheme } from "../theme/hook";
import { DevTools } from "./DevTools";

function BotLeftPanelComponent() {
  const { optionsStore } = useReactFlowStoreApi();
  const isInteractive = useOptionsStore((s) => s.nodesDraggable || s.nodesConnectable);
  const minZoom = useOptionsStore((s) => s.minZoom);
  const maxZoom = useOptionsStore((s) => s.maxZoom);
  const minZoomReached = useViewportStore((s) => s.transform[2] <= minZoom);
  const maxZoomReached = useViewportStore((s) => s.transform[2] >= maxZoom);
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  function onToggleInteractivity() {
    optionsStore.setState({
      nodesDraggable: !isInteractive,
      nodesConnectable: !isInteractive,
    });
  }

  const { theme, setTheme } = useTheme();

  function toggleTheme() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  const { animateEdges, setAnimateEdges } = useAppState();

  function toggleEdgeAnimation() {
    setAnimateEdges(!animateEdges);
  }

  return (
    <Panel position="bottom-left">
      <ButtonGroup orientation="vertical">
        <DevTools />

        <GroupButton onClick={toggleTheme} title="Toggle theme">
          {theme === "dark" ? <LineMdMoonSimple /> : <LineMdSunny />}
        </GroupButton>

        <GroupButton onClick={() => void zoomIn()} disabled={maxZoomReached} title="Zoom in">
          <MdiZoomInOutline />
        </GroupButton>

        <GroupButton onClick={() => void zoomOut()} disabled={minZoomReached} title="Zoom out">
          <MdiZoomOutOutline />
        </GroupButton>

        <GroupButton onClick={() => void fitView()} title="Fit view">
          <MdiFitToScreen />
        </GroupButton>

        <GroupButton
          onClick={toggleEdgeAnimation}
          title="Toggle edge animation"
          isActive={animateEdges}
        >
          {animateEdges ? <MaterialSymbolsStopRounded /> : <MaterialSymbolsPlayArrowRounded />}
        </GroupButton>

        <GroupButton
          onClick={onToggleInteractivity}
          title="Toggle interactivity"
          isActive={!isInteractive}
        >
          {!isInteractive ? <MdiLockOutline /> : <MdiUnlockedOutline />}
        </GroupButton>
      </ButtonGroup>
    </Panel>
  );
}

export const BotLeftPanel = memo(BotLeftPanelComponent);
