import MdiGit from "~icons/mdi/git";
import MdiInternet from "~icons/mdi/internet";

import type { Info } from "../../../../build/types.ts";

import styles from "./Info.module.css";

export function InfoCard({ title, description, story, details, repo, website }: Info) {
  return (
    <div className={styles.container}>
      <div>
        <div className={styles.header}>
          <p className={styles.title}>{title}</p>
        </div>
        <div className={styles.content}>
          {details && (
            <div className={styles.metadata}>
              {Object.entries(details).map(([key, value]) => (
                <div key={key} className={styles["metadata-item"]}>
                  <p>{key}</p>
                  <p>{value}</p>
                </div>
              ))}
            </div>
          )}
          <div>
            <p className={styles.description}>{description}</p>
            {story && <div className={styles.story}>{parseStory(story)}</div>}
          </div>
        </div>
        {(repo || website) && (
          <div className={styles.footer}>
            {repo && (
              <a className={styles["footer-item"]} href={repo} target="_blank">
                <MdiGit />
              </a>
            )}
            {website && (
              <a className={styles["footer-item"]} href={website} target="_blank">
                <MdiInternet />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function parseStory(content: string) {
  const linkRegex = /(\[[^\]]+\]\([^)]+\))/g;
  const parts = content.split(linkRegex);

  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);

        if (match) {
          const [, label, url] = match;
          return (
            <a key={i} href={url} className={styles["footer-link"]} target="_blank">
              {label}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}
