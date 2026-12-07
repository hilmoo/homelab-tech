import { Panel } from "@xyflow/react";
import { memo } from "react";
import MdiChevronDown from "~icons/mdi/chevron-down";
import MdiGithub from "~icons/mdi/github";

import { ButtonGroup, GroupButton } from "~/components/Panels/ButtonGroup";
import { currentYear, YEARS } from "~/years";

import { Logo } from "./Logo";

import styles from "./TopLeft.module.css";

/** The native popover closes the menu on Escape and on outside clicks. */
function YearDropdown() {
  return (
    <>
      <ButtonGroup>
        <GroupButton className={styles.year} popoverTarget="year-menu" aria-label="Year">
          {currentYear}
          <MdiChevronDown />
        </GroupButton>
      </ButtonGroup>
      <nav id="year-menu" popover="auto" className={styles.menu} aria-label="Years">
        {YEARS.map((year) => (
          <a
            key={year}
            href={`/${year}`}
            className={styles.item}
            aria-current={year === currentYear ? "page" : undefined}
          >
            {year}
          </a>
        ))}
      </nav>
    </>
  );
}

export function TopLeftPanelComponent() {
  return (
    <Panel position="top-left">
      <div className={styles.container}>
        <Logo className={styles.logo} />
        <div className={styles.title}>
          {YEARS.length > 1 ? <YearDropdown /> : currentYear} Homelab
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
