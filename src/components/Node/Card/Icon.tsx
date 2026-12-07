import type { CSSProperties } from "react";

import { useTheme } from "~/components/theme/hook";

import type { CardNodeData } from "./types";

type IconProps = {
  icon: CardNodeData["icon"];
  className?: string;
  style?: CSSProperties;
};

export function Icon({ icon, ...props }: IconProps) {
  const { theme } = useTheme();

  // SVG files render as images so their internal ids and styles cannot collide.
  if (icon.type === "file") {
    return <img src={icon[theme]} alt="" draggable={false} {...props} />;
  }

  // Iconify icons are inlined so that they follow the text color.
  return (
    <svg
      viewBox={icon.viewBox}
      width="1em"
      height="1em"
      dangerouslySetInnerHTML={{ __html: icon.body }}
      {...props}
    />
  );
}
