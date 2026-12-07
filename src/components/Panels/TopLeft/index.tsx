import { Panel } from "@xyflow/react";
import { memo } from "react";
import MdiGithub from "~icons/mdi/github";

import { currentYear, YEARS } from "~/years";

import { Logo } from "./Logo";

import styles from "./TopLeft.module.css";

export function TopLeftPanelComponent() {
  return (
    <Panel position="top-left">
      <div className={styles.container}>
        <Logo className={styles.logo} />
        <div className={styles.title}>
          {YEARS.length > 1 ? (
            <select
              className={styles.year}
              aria-label="Year"
              value={currentYear}
              onChange={(event) => location.assign(`/${event.target.value}`)}
            >
              {YEARS.map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>
          ) : (
            currentYear
          )}{" "}
          Homelab
        </div>
        <div className={styles["vertical-line"]} />
        <a href={"https://github.com/hilmoo/homelab-tech"} target="_blank" className={styles.git}>
          <MdiGithub className={styles.git} />
        </a>
      </div>
    </Panel>
  );
}

export const TopLeftPanel = memo(TopLeftPanelComponent);
