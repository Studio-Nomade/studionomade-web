import { Reveal, SplitText } from "@studionomade/ui";
import type { CaseBlock } from "../../../content/projects";
import styles from "./case-deliverables.module.css";

type DeliverablesBlock = Extract<CaseBlock, { type: "deliverables" }>;

/** Entregables: titular a la izquierda; secciones de texto o lista a la derecha. */
export function CaseDeliverables({ block }: { block: DeliverablesBlock }) {
  return (
    <section className={styles.deliverables} aria-labelledby="entregables-titulo">
      <div className={styles.heading}>
        {block.eyebrow ? <p className={styles.eyebrow}>{block.eyebrow}</p> : null}
        <SplitText as="h2" by="words" id="entregables-titulo" className={styles.title}>
          {block.title}
        </SplitText>
      </div>
      <div className={styles.sections}>
        {block.sections.map((section, index) => (
          <Reveal key={section.title} step={index} className={styles.section}>
            <h3 className={styles.sectionTitle}>{section.title}</h3>
            {section.text ? <p className={styles.text}>{section.text}</p> : null}
            {section.items?.length ? (
              <ul className={styles.items}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
