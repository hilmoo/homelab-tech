import { clsx } from "clsx";
import React from "react";

import styles from "./ButtonGroup.module.css";

interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
}

export function ButtonGroup({
  orientation = "horizontal",
  className,
  children,
  ...props
}: ButtonGroupProps) {
  return (
    <div className={clsx(styles.buttonGroup, styles[orientation], className)} {...props}>
      {children}
    </div>
  );
}

interface GroupButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
}

export function GroupButton({ className, isActive, children, ...props }: GroupButtonProps) {
  return (
    <button
      type="button"
      className={clsx(styles.button, isActive && styles.active, className)}
      {...props}
    >
      {children}
    </button>
  );
}
