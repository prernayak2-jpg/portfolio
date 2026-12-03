import { sideQuests } from "@/content/sideQuests";
import styles from "./page.module.css";

// Side Quests: each side quest as a horizontal strip with soft corners:
// text on the left, the year and an optional picture on the right.
// The strips' content comes from content/sideQuests.ts.
export default function SideQuestsPage() {
  return (
    <main className={styles.page}>
      {/* No visible heading; this one is only read out by screen readers. */}
      <h1 className={styles.srOnly}>Side Quests</h1>

      <ul className={styles.list}>
        {sideQuests.map((quest) => (
          <li
            key={quest.title}
            // A strip with colours gets a hover gradient; the colours are handed to the CSS as --gradient.
            className={styles.strip}
            style={
              quest.colors
                ? ({ "--gradient": `linear-gradient(to right, ${quest.colors.join(", ")})` } as React.CSSProperties)
                : undefined
            }
          >
            <div className={styles.text}>
              <span className={styles.title}>{quest.title}</span>
              {quest.subtitle && <span className={styles.subtitle}>{quest.subtitle}</span>}
              {quest.description && <span className={styles.description}>{quest.description}</span>}
              {/* Opens in a new tab so visitors don't lose your portfolio. */}
              {quest.link && (
                <a href={quest.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Visit website ↗
                </a>
              )}
            </div>

            {/* Right side: the year, with the picture under it. */}
            {(quest.year || quest.image) && (
              <div className={styles.side}>
                {quest.year && <span className={styles.year}>{quest.year}</span>}
                {quest.image && (
                  <img src={quest.image} alt={`${quest.title} logo`} className={styles.image} />
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
