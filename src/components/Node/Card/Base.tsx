import { clsx } from "clsx";

import { Icon } from "./Icon";
import type { CardNodeData } from "./types";

import styles from "./card.module.css";

type BaseProps = CardNodeData & {
  selected?: boolean;
  height?: number;
};

export function Base({ selected = false, mode, icon, iconBg, text, height }: BaseProps) {
  const iconElement = (
    <Icon
      icon={icon}
      className={styles.icon}
      style={{ backgroundColor: iconBg ?? "transparent" }}
    />
  );

  return (
    <>
      {mode === "badge" && (
        <div className={styles.badgeContainer}>
          <button className={clsx(styles.badgeButton, { [styles.selected]: selected })}>
            {iconElement}
            <p className={styles.badgeText}>{text}</p>
          </button>
        </div>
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
