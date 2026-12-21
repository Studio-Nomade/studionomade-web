import Image from "next/image";
import { Reveal, SplitText } from "@studionomade/ui";
import type { CaseBlock } from "../../../content/projects";
import { CaseRule } from "../case-parts";
import styles from "./case-compare.module.css";

type CompareBlock = Extract<CaseBlock, { type: "compare" }>;

/**
 * Antes y después: cada par lado a lado (apilado en móvil) con su explicación.
 * Las capturas "antes" vienen desenfocadas desde el origen.
 */
export function CaseCompare({ block }: { block: CompareBlock }) {
  return (
    <section className={styles.compare} aria-labelledby="comparar-titulo">
      <div className={styles.heading}>
        {block.eyebrow ? <p className={styles.eyebrow}>{block.eyebrow}</p> : null}
        <SplitText as="h2" by="words" id="comparar-titulo" className={styles.title}>
          {block.title}
        </SplitText>
        <CaseRule />
      </div>
      <ol className={styles.pairs}>
        {block.pairs.map((pair) => (
          <li key={pair.after.src} className={styles.pair} data-device={pair.device}>
            <div className={styles.shots}>
              {(["before", "after"] as const).map((side, index) => (
                <Reveal as="figure" key={side} step={index} className={styles.shot}>
                  <Image
                    src={pair[side].src}
                    alt={pair[side].alt}
                    width={pair[side].width}
                    height={pair[side].height}
                    sizes={
                      pair.device === "phone"
                        ? "(max-width: 48em) 45vw, 18rem"
                        : "(max-width: 48em) 100vw, 45vw"
                    }
                    quality={80}
                  />
                  <figcaption className={styles.label} data-side={side}>
                    {side === "before" ? "Antes" : "Después"}
                  </figcaption>
                </Reveal>
              ))}
            </div>
            <Reveal as="p" className={styles.caption}>
              {pair.caption}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
