import { useViewportStore } from "@xyflow/react";

import styles from "./DevTools.module.css";

export default function ViewportLogger() {
  const viewport = useViewportStore(
    (s) =>
      `x: ${s.transform[0].toFixed(2)}, y: ${s.transform[1].toFixed(
        2,
      )}, zoom: ${s.transform[2].toFixed(2)}`,
  );

  return <div className={styles.panel}>{viewport}</div>;
}
