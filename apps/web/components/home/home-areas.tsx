import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@studionomade/ui";
import { HOME_AREAS, HOME_AREAS_NOTE } from "../../content/home";
import styles from "./home-landing.module.css";

/**
 * Sección «Áreas» (revisión de Ana, A1.7): una tarjeta de color por área, limpia
 * y sin foto detrás ni textos superpuestos. Cada tarjeta lleva el isologo del
 * área, su nombre en la tipografía de títulos, una descripción corta y «Ver
 * área». Al pasar el cursor (o enfocar) la tarjeta pasa a negro y el isologo
 * recupera su color.
 */
export function HomeAreas() {
  return (
    <section id="areas" className={styles.areas} aria-labelledby="home-areas">
      <div className={styles.sectionHead}>
        <SplitText as="h2" by="chars" id="home-areas" className={styles.masthead}>
          Áreas
        </SplitText>
        <Reveal as="p" className={styles.sectionNote} step={2}>
          {HOME_AREAS_NOTE}
        </Reveal>
      </div>
      <ul className={styles.areaGrid}>
        {HOME_AREAS.map((area, index) => (
          <Reveal
            as="li"
            className={styles.area}
            key={area.slug}
            step={index}
            data-accent={area.accent}
          >
            <Link
              className={styles.areaLink}
              href={area.href}
              aria-label={`Ver área ${area.name}`}
              data-cursor-label="Ver"
            >
              <span className={styles.areaTop}>
                <Image
                  className={styles.areaSymbol}
                  src={area.symbol}
                  alt=""
                  width={256}
                  height={256}
                />
              </span>
              <span className={styles.areaBottom}>
                <span className={styles.areaName}>{area.name}</span>
                <span className={styles.areaDescription}>{area.description}</span>
                <span className={styles.areaMore} aria-hidden="true">
                  Ver área →
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
