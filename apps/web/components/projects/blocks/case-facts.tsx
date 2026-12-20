import { Reveal } from "@studionomade/ui";
import type { CaseBlock } from "../../../content/projects";
import styles from "./case-facts.module.css";

type FactsBlock = Extract<CaseBlock, { type: "facts" }>;

/** Ficha del proyecto bajo el hero: cliente, año, alcance y servicios. */
export function CaseFacts({ block }: { block: FactsBlock }) {
  return (
    <section className={styles.facts} aria-label="Ficha del proyecto">
      <dl className={styles.list}>
        {block.items.map((item, index) => (
          <Reveal key={item.label} step={index} className={styles.item}>
            <dt className={styles.label}>{item.label}</dt>
            <dd className={styles.value}>{item.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
