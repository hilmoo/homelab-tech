import { Handle, Position, type HandleProps } from "@xyflow/react";
import { clsx } from "clsx";
import MdiCheckboxBlankCircle from "~icons/mdi/checkbox-blank-circle";
import MdiCheckboxBlankCircleOutline from "~icons/mdi/checkbox-blank-circle-outline";

import styles from "./handle.module.css";

interface CustomHandleProps extends Omit<HandleProps, "type"> {
  position: Position;
  type: "source" | "target";
}

function CustomHandle({ position, type, id, style, className, ...props }: CustomHandleProps) {
  const Icon = type === "source" ? MdiCheckboxBlankCircle : MdiCheckboxBlankCircleOutline;

  return (
    <Handle
      id={id}
      type={type}
      position={position}
      isConnectable={false}
      style={style}
      className={clsx(styles.handler, styles[`handle-${position}`], className)}
      {...props}
    >
      <Icon className={styles.handlericon} />
    </Handle>
  );
}

export function CustomHandleGroup({
  position,
  hasSource,
  hasTarget,
}: {
  position: Position;
  hasSource?: boolean;
  hasTarget?: boolean;
}) {
  if (!hasSource && !hasTarget) return null;

  if (hasSource && hasTarget) {
    const isVertical = position === Position.Top || position === Position.Bottom;
    const targetStyle = isVertical ? { left: "35%" } : { top: "35%" };
    const sourceStyle = isVertical ? { left: "65%" } : { top: "65%" };

    return (
      <>
        <CustomHandle type="target" position={position} id={`t-${position}`} style={targetStyle} />
        <CustomHandle type="source" position={position} id={`s-${position}`} style={sourceStyle} />
      </>
    );
  }

  return (
    <CustomHandle
      type={hasSource ? "source" : "target"}
      position={position}
      id={`${hasSource ? "s" : "t"}-${position}`}
    />
  );
}
