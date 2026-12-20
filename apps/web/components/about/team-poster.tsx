import Image from "next/image";
import { InstagramIcon, LinkedInIcon, Reveal } from "@studionomade/ui";
import type { StudioAreaSlug } from "../../content/area-meta";
import { initials, teamSocial, type TeamMember } from "../../content/team";
import { Logo } from "../brand/logo";
import { TeamFigure, type TeamPose } from "./team-figure";
import styles from "./team-poster.module.css";

/** El color de cada póster recorre los colores de área (decorativo, no indica área). */
const POSTER_ACCENTS: StudioAreaSlug[] = ["branding", "architecture", "audiovisual", "web-design"];
const POSES: TeamPose[] = ["chair", "standing", "stool"];

/**
 * Tarjeta del equipo como póster editorial (referencia de Pinterest de Ana):
 * persona de cuerpo entero sobre un bloque de color, iniciales gigantes detrás
 * y rótulos pequeños. Al pasar el cursor (o con foco) aparecen nombre y cargo;
 * el póster lleva al Instagram de la persona y debajo van Instagram y LinkedIn.
 * En pantallas táctiles el nombre y el cargo quedan siempre visibles.
 */
export function TeamPoster({ member, index }: { member: TeamMember; index: number }) {
  const social = teamSocial(member);
  const accent = POSTER_ACCENTS[index % POSTER_ACCENTS.length];
  const number = String(index + 1).padStart(2, "0");
  return (
    <li className={styles.member}>
      <Reveal preset="mask" step={index % 4}>
        <a
          href={social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.poster}
          data-accent={accent}
          aria-label={`${member.name}, ${member.role}. Ver su Instagram`}
        >
          <span className={styles.art}>
            <span className={styles.labels} aria-hidden="true">
              <span>Studio Nomade</span>
              <span>N° {number}</span>
            </span>
            <span className={styles.letters} aria-hidden="true">
              {initials(member.name)}
            </span>
            {member.photo ? (
              <Image
                src={member.photo.src}
                alt=""
                width={member.photo.width}
                height={member.photo.height}
                sizes="(max-width: 48em) 50vw, 20vw"
                className={styles.photo}
              />
            ) : (
              <>
                <TeamFigure pose={POSES[index % POSES.length]} className={styles.figure} />
                <span className={styles.mock}>Foto referencial</span>
              </>
            )}
            <span className={styles.mark} aria-hidden="true">
              <Logo variant="mark" />
            </span>
          </span>
          <span className={styles.caption}>
            <span className={styles.name}>{member.name}</span>
            <span className={styles.role}>{member.role}</span>
          </span>
        </a>
      </Reveal>
      <ul className={styles.social} aria-label={`Perfiles de ${member.name}`}>
        <li>
          <a
            href={social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram de ${member.name}`}
          >
            <InstagramIcon />
          </a>
        </li>
        <li>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn de ${member.name}`}
          >
            <LinkedInIcon />
          </a>
        </li>
      </ul>
    </li>
  );
}
