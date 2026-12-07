import { ViewportPortal } from "@xyflow/react";
import { clsx } from "clsx";

import { Icon } from "./Icon";
import type { CardNodeData } from "./types";

import styles from "./card.module.css";

type BaseProps = CardNodeData & {
  selected?: boolean;
  height?: number;
  /** Absolute position on the canvas, used to place the group label. */
  x: number;
  y: number;
};

export function Base({
  selected = false,
  mode,
  color,
  icon,
  iconBg,
  text,
  height,
  x,
  y,
}: BaseProps) {
  const iconElement = (
    <Icon
      icon={icon}
      className={styles.icon}
      style={{ backgroundColor: iconBg ?? "transparent" }}
    />
  );

  return (
    <>
      {/* Group labels are portalled so that lines pass behind them. Clicks still
          bubble to the node, because React events follow the component tree. */}
      {mode === "badge" && (
        <ViewportPortal>
          <div
            className={clsx(styles.badgeLayer, "nopan")}
            data-color={color}
            style={{ transform: `translate(${x}px, ${y}px)` }}
          >
            <div className={styles.badgeContainer}>
              <button className={clsx(styles.badgeButton, { [styles.selected]: selected })}>
                {iconElement}
                <p className={styles.badgeText}>{text}</p>
              </button>
            </div>
          </div>
        </ViewportPortal>
      )}
      <div
        className={clsx(styles.card, styles[mode], { [styles.selected]: selected })}
        style={mode === "badge" && height ? { height: `${height}px` } : undefined}
      >
        {mode !== "badge" && (
          <>
            {iconElement}
            <p className={styles.text}>{text}</p>
          </>
        )}
      </div>
    </>
  );
}
