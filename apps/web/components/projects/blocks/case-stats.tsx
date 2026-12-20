import { Reveal } from "@studionomade/ui";
import type { CaseBlock } from "../../../content/projects";
import styles from "./case-stats.module.css";

type StatsBlock = Extract<CaseBlock, { type: "stats" }>;

/** Cifras del proyecto en tipografía display, sobre negro. */
export function CaseStats({ block }: { block: StatsBlock }) {
  return (
    <section className={styles.stats} aria-label="El proyecto en números">
      <ul className={styles.list}>
        {block.items.map((item, index) => (
          <Reveal as="li" key={item.label} step={index} className={styles.item}>
            <strong className={styles.value}>{item.value}</strong>
            <span className={styles.label}>{item.label}</span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
