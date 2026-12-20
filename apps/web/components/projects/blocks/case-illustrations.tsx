import { Reveal, SplitText } from "@studionomade/ui";
import type { CaseBlock } from "../../../content/projects";
import styles from "./case-illustrations.module.css";

type IllustrationsBlock = Extract<CaseBlock, { type: "illustrations" }>;

/** Familia de ilustraciones (SVG) en baldosas blancas, con su texto al lado. */
export function CaseIllustrations({ block }: { block: IllustrationsBlock }) {
  return (
    <section className={styles.illustrations} aria-labelledby="ilustraciones-titulo">
      <div className={styles.copy}>
        {block.eyebrow ? <p className={styles.eyebrow}>{block.eyebrow}</p> : null}
        <SplitText as="h2" by="words" id="ilustraciones-titulo" className={styles.title}>
          {block.title}
        </SplitText>
        <Reveal as="p" className={styles.text}>
          {block.text}
        </Reveal>
      </div>
      <ul className={styles.grid}>
        {block.items.map((item, index) => (
          <Reveal as="li" key={item.src} step={index % 4} className={styles.tile}>
            {/* SVG vectorial propio: next/image no optimiza SVG y no aporta aquí. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
