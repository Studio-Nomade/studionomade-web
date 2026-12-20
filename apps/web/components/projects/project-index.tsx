import Image from "next/image";
import Link from "next/link";
import { Reveal, SplitText } from "@studionomade/ui";
import { STUDIO_AREAS } from "../../content/area-meta";
import { projectAreas, type PublicProject } from "../../content/projects";
import { SOCIAL_LINKS } from "../../content/social";
import { AreaChip, AreaChips } from "../brand/area-chip";
import styles from "./project-index.module.css";

/**
 * Salidas de «¿Quieres ver más proyectos?» desde el listado general (acuerdo 2
 * de la revisión de Ana): Branding a Behance, Audiovisual a Vimeo, y Diseño web
 * y Arquitectura a contacto.
 * TODO-contenido: confirmar si el listado general muestra las tres salidas o una.
 */
const MORE_PROJECTS = [
  {
    area: "branding",
    label: "Branding en Behance",
    href: SOCIAL_LINKS.behance,
    external: true
  },
  {
    area: "audiovisual",
    label: "Audiovisual en Vimeo",
    href: SOCIAL_LINKS.vimeo,
    external: true
  },
  {
    area: "architecture",
    label: "Architecture y Web Design: conversemos",
    href: "/contacto",
    external: false
  }
] as const;

/**
 * Listado de casos (referencia: mubien.com/work). Cuadrícula de borde a borde
 * con el margen del sitio, dos columnas en escritorio y una en móvil, con una
 * sola imagen por proyecto.
 *
 * Revisión de Ana (A3): cada caso lleva etiquetas rellenas con el color y el
 * nombre completo de sus áreas (no la sigla), la cabecera explica qué color es
 * cada área y al final se ofrece «¿Quieres ver más proyectos?».
 *
 * Con puntero fino, al pasar el cursor (o al enfocar con teclado) aparece un
 * recuadro claro abajo a la izquierda con el nombre, la bajada y un texto
 * corto. En touch o pantallas angostas el recuadro va siempre bajo la imagen.
 */
export function ProjectIndex({ projects }: { projects: PublicProject[] }) {
  return (
    <div className={styles.index}>
      <header className={styles.header}>
        <SplitText as="h1" by="chars" className={styles.title}>
          Proyectos
        </SplitText>
        <Reveal as="p" delay={0.3} className={styles.lead}>
          Identidades, espacios y experiencias que diseñamos junto a nuestros clientes.
        </Reveal>
      </header>
      <Reveal className={styles.legend} delay={0.4}>
        <p className={styles.legendTitle}>Cada color es un área del Studio:</p>
        <ul className={styles.legendList}>
          {STUDIO_AREAS.map((area) => (
            <li key={area.slug}>
              <AreaChip area={area.slug} size="sm" />
            </li>
          ))}
        </ul>
      </Reveal>
      <ul className={styles.grid}>
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className={styles.item}
            data-accent={project.accent ?? project.area}
          >
            <Link
              href={`/proyectos/${project.slug}`}
              className={styles.card}
              data-cursor-label="Ver"
            >
              <Reveal preset="mask" step={index % 2} className={styles.media}>
                <Image
                  src={project.cover.src}
                  alt=""
                  fill
                  sizes="(max-width: 48em) 100vw, 50vw"
                  priority={index < 2}
                />
              </Reveal>
              <AreaChips areas={projectAreas(project)} size="sm" className={styles.chips} />
              <div className={styles.panel}>
                <h2 className={styles.name}>{project.displayName}</h2>
                <p className={styles.tagline}>{project.tagline}</p>
                <p className={styles.excerpt}>{project.excerpt}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <section className={styles.more} aria-labelledby="mas-proyectos">
        <h2 id="mas-proyectos" className={styles.moreTitle}>
          ¿Quieres ver más proyectos?
        </h2>
        <ul className={styles.moreList}>
          {MORE_PROJECTS.map((item) => (
            <li key={item.href} data-accent={item.area}>
              {item.external ? (
                <a
                  href={item.href}
                  className={styles.moreLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <Link href={item.href} className={styles.moreLink}>
                  {item.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
