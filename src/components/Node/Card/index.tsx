import { type NodeProps, Position } from "@xyflow/react";
import { memo } from "react";

import { Base } from "./Base";
import { CustomHandleGroup } from "./Handle";
import type { CardNodeType } from "./types";

function Card({
  data,
  selected,
  height,
  positionAbsoluteX,
  positionAbsoluteY,
}: NodeProps<CardNodeType>) {
  return (
    <div data-color={data.color}>
      <Base
        {...data}
        selected={selected}
        height={height}
        x={positionAbsoluteX}
        y={positionAbsoluteY}
      />

      {Object.values(Position).map((position) => (
        <CustomHandleGroup
          key={position}
          position={position}
          hasSource={data.handles[position]?.source}
          hasTarget={data.handles[position]?.target}
        />
      ))}
    </div>
  );
}

export default memo(Card);
