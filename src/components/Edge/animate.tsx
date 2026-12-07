import { type Edge, type EdgeProps, BaseEdge, getSmoothStepPath } from "@xyflow/react";

import type { ColorTheme } from "../Node/theme";

import styles from "./animate.module.css";

const PARTICLE_COUNT = 5;
const ANIMATE_DURATION = 6;

type AnimateSmoothStepEdge = Edge<{ isHighlighted: boolean; color: ColorTheme }, "animatedNode">;

export function AnimateSmoothStep({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}: EdgeProps<AnimateSmoothStepEdge>) {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  const color = data?.color ?? "gray";

  return (
    <>
      <BaseEdge id={id} path={edgePath} className={styles.stroke} data-color={color} />
      {data?.isHighlighted &&
        [...Array(PARTICLE_COUNT)].map((_, i) => (
          <ellipse
            key={`particle-${i}-${ANIMATE_DURATION}`}
            rx="5"
            ry="1.2"
            data-color={color}
            className={styles.elipse}
          >
            <animateMotion
              begin={`${i * (ANIMATE_DURATION / PARTICLE_COUNT)}s`}
              dur={`${ANIMATE_DURATION}s`}
              repeatCount="indefinite"
              rotate="auto"
              path={edgePath}
              calcMode="spline"
              keySplines="0.42, 0, 0.58, 1.0"
            />
          </ellipse>
        ))}
    </>
  );
}
