import Image from "next/image";
import {
  Carousel,
  Counter,
  Parallax,
  Reveal,
  SplitText,
  type MotionDirection
} from "@studionomade/ui";
import type { CSSProperties } from "react";
import { AREA_BY_SLUG } from "../../content/area-meta";
import type { AreaContent, AreaImage } from "../../content/areas";
import { AREA_TEAMS, initials, type TeamMember } from "../../content/team";
import { Logo } from "../brand/logo";
import { PublicFooter, PublicHeader } from "../public/public-shell";
import { AreaContactForm } from "./area-contact-form";
import { RichTextView } from "./rich-text";
import styles from "./area-page.module.css";

const pad = (value: number) => String(value).padStart(2, "0");

/** Filete decorativo que crece desde el centro (o desde la izquierda) al entrar. */
function AccentRule({
  size,
  from = "center",
  className
}: {
  size: "sm" | "md" | "full";
  from?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal
      as="span"
      preset="headline"
      direction={from === "left" ? "left" : undefined}
      aria-hidden="true"
      className={[styles.rule, className].filter(Boolean).join(" ")}
      data-size={size}
    />
  );
}

/** Imagen con revelado por máscara y parallax suave dentro de su marco. */
function MaskedImage({
  image,
  sizes,
  direction = "up",
  priority,
  className
}: {
  image: AreaImage;
  sizes: string;
  direction?: MotionDirection;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      preset="mask"
      direction={direction}
      className={[styles.media, className].filter(Boolean).join(" ")}
      data-fit={image.fit === "contain" ? "contain" : undefined}
      style={
        {
          "--media-ratio": `${image.width} / ${image.height}`,
          "--media-focus": image.focus ?? "50% 50%"
        } as CSSProperties
      }
    >
      <Parallax y={0.05} clip className={styles.parallax}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} />
      </Parallax>
    </Reveal>
  );
}

function SectionTitle({ id, title, subtitle }: { id: string; title: string; subtitle?: string }) {
  return (
    <div className={styles.sectionTitle}>
      <SplitText as="h2" id={id} className={styles.h2}>
        {title}
      </SplitText>
      {subtitle ? (
        <Reveal as="p" preset="fade" delay={0.2} className={styles.subtitle}>
          {subtitle}
        </Reveal>
      ) : null}
    </div>
  );
}

/** Firma de la cita: el logotipo cuando firma Studio Nomade (A0.4). */
function QuoteBy({ by }: { by: string }) {
  return by === "Studio Nomade" ? (
    <Logo variant="lockup" title="Studio Nomade" className={styles.quoteLogo} />
  ) : (
    <>{by}</>
  );
}

function HeroMediaView({ area }: { area: AreaContent }) {
  const { hero } = area;
  switch (hero.kind) {
    case "carousel":
      return (
        <Carousel
          label={hero.label ?? "Mockups de marcas"}
          variant="peek"
          controls="progress"
          className={styles.rail}
          lead={
            <Reveal as="p" className={styles.railNote}>
              <RichTextView text={hero.note} />
            </Reveal>
          }
        >
          {hero.slides.map((slide, index) => (
            <Reveal key={slide.src} preset="mask" step={index} className={styles.slide}>
              <Image
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                sizes="(max-width: 48em) 70vw, 21vw"
                priority={index === 0}
                draggable={false}
              />
            </Reveal>
          ))}
        </Carousel>
      );
    case "banded":
      return (
        <div className={styles.band}>
          <MaskedImage
            image={hero.image}
            sizes="(max-width: 48em) 100vw, 70vw"
            priority
            className={styles.bandMedia}
          />
        </div>
      );
    case "reel":
      return (
        <div className={styles.band}>
          <a
            href={hero.href}
            className={styles.reel}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Play"
          >
            <Image
              src={hero.poster.src}
              alt=""
              fill
              sizes="(max-width: 48em) 100vw, 76vw"
              priority
            />
            <span className={styles.reelShade} aria-hidden="true" />
            <span className={styles.reelPlay} aria-hidden="true">
              <svg viewBox="0 0 24 24" focusable="false">
                <path d="M8 5.5v13l10.5-6.5z" />
              </svg>
            </span>
            <span className={styles.reelLabel}>{hero.label}</span>
          </a>
        </div>
      );
    case "slot":
      // Espacio reservado: la pieza la prepara el equipo Nomade.
      return (
        <div className={styles.band}>
          <div className={styles.slot} data-slot="" role="img" aria-label={hero.label}>
            <Image
              className={styles.slotMark}
              src={AREA_BY_SLUG[area.slug].symbol}
              alt=""
              width={256}
              height={256}
            />
          </div>
        </div>
      );
  }
}

/**
 * Banner del área (A0.2): 100 % en el color del área, con el nombre en la
 * tipografía de títulos, los servicios y el isologo al costado, como en las
 * portadas de los presupuestos.
 */
function HeroSection({ area }: { area: AreaContent }) {
  const { hero } = area;
  return (
    <section className={styles.hero} data-media={hero.kind} aria-labelledby="area-titulo">
      <div className={styles.banner}>
        <div className={styles.bannerText}>
          <Reveal as="p" preset="fade" className={styles.bannerEyebrow}>
            Área
          </Reveal>
          <SplitText as="h1" by="chars" id="area-titulo" className={styles.heroTitle}>
            {area.title}
          </SplitText>
          <ul className={styles.services} aria-label="Servicios">
            {area.services.map((service, index) => (
              <Reveal as="li" key={service} step={index + 2}>
                {service}
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal preset="fade" delay={0.3} className={styles.bannerMark}>
          <Image src={AREA_BY_SLUG[area.slug].symbol} alt="" width={256} height={256} priority />
        </Reveal>
      </div>

      <figure className={styles.quote}>
        <SplitText as="blockquote" delay={0.4}>
          <RichTextView text={area.quote} />
        </SplitText>
        <Reveal as="figcaption" preset="fade" delay={0.7}>
          <QuoteBy by={area.quoteBy} />
        </Reveal>
      </figure>

      <HeroMediaView area={area} />
    </section>
  );
}

function ValuesList({ area }: { area: AreaContent }) {
  return (
    <ol className={styles.values}>
      {area.values.items.map((item, index) => (
        <Reveal as="li" key={item.title} step={index} className={styles.value}>
          <span className={styles.valueMark} aria-hidden="true">
            <Reveal as="span" preset="stroke" delay={0.2 + index * 0.09}>
              <svg viewBox="0 0 64 64" focusable="false">
                <circle cx="32" cy="32" r="31.5" />
              </svg>
            </Reveal>
            <span>{pad(index + 1)}</span>
          </span>
          <div>
            <h4 className={styles.valueTitle}>{item.title}</h4>
            <p className={styles.valueBody}>{item.body}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

function ScopeContent({ area }: { area: AreaContent }) {
  const { scope } = area;
  return (
    <>
      {scope.stats.length ? (
        <div className={styles.stats} data-layout={scope.stats.length > 1 ? "diagonal" : "single"}>
          {scope.stats.map((stat, index) => (
            <Reveal key={stat.label} preset="fade" step={index * 2} className={styles.stat}>
              <p className={styles.statValue}>
                {stat.prefix ? <span className={styles.statPrefix}>{stat.prefix}</span> : null}
                <Counter to={stat.value} />
              </p>
              <p className={styles.statLabel}>{stat.label}</p>
            </Reveal>
          ))}
        </div>
      ) : null}
      {scope.points?.length ? (
        <ul className={styles.points}>
          {scope.points.map((point, index) => (
            <Reveal as="li" key={point} step={index} className={styles.point}>
              {point}
            </Reveal>
          ))}
        </ul>
      ) : null}
    </>
  );
}

function WhatSection({ area }: { area: AreaContent }) {
  const { values, scope } = area;
  const sideBySide = area.whatLayout === "side-by-side";
  return (
    <section
      className={styles.what}
      data-layout={sideBySide ? "side-by-side" : undefined}
      aria-labelledby="que-hacemos"
    >
      <div className={styles.split2}>
        <SectionTitle id="que-hacemos" title="¿Qué hacemos?" />
        <SplitText as="p" className={styles.lead}>
          <RichTextView text={area.what} />
        </SplitText>
      </div>

      {sideBySide ? (
        // A6.3 / A7.3: Valores y Alcance uno al lado del otro, sin imágenes, con
        // Alcance sobre un bloque del color del área.
        <div className={styles.pair}>
          <div className={styles.pairCard}>
            <h3 className={styles.h3}>Valores</h3>
            <ValuesList area={area} />
          </div>
          <div className={styles.pairCard} data-tone="accent">
            <h3 className={styles.h3}>Alcance</h3>
            <ScopeContent area={area} />
          </div>
        </div>
      ) : (
        <>
          <div className={styles.row}>
            <MaskedImage
              image={values.image}
              direction="left"
              sizes="(max-width: 48em) 100vw, 50vw"
              className={styles.rowMedia}
            />
            <div className={styles.rowText}>
              <h3 className={styles.h3}>Valores</h3>
              <AccentRule size="sm" />
              <ValuesList area={area} />
            </div>
          </div>

          <div className={styles.row} data-order="text-first">
            <div className={styles.rowText}>
              <h3 className={styles.h3}>Alcance</h3>
              <AccentRule size="sm" />
              <ScopeContent area={area} />
            </div>
            <MaskedImage
              image={scope.image}
              direction="right"
              sizes="(max-width: 48em) 100vw, 50vw"
              className={styles.rowMedia}
            />
          </div>
        </>
      )}
    </section>
  );
}

/** Galería de a pares; las imágenes `wide` ocupan toda la fila. */
function GallerySection({ area }: { area: AreaContent }) {
  if (!area.gallery.length) return null;
  return (
    <section className={styles.gallery} aria-label="Galería de proyectos">
      {area.gallery.map((image) => (
        <MaskedImage
          key={image.src}
          image={image}
          sizes={image.wide ? "(max-width: 48em) 100vw, 90vw" : "(max-width: 48em) 100vw, 45vw"}
          className={image.wide ? styles.wide : undefined}
        />
      ))}
    </section>
  );
}

/** Material detrás de escena (A6.4, pieza B11), antes de Metodología. */
function BtsSection({ area }: { area: AreaContent }) {
  const { bts } = area;
  if (!bts) return null;
  return (
    <section className={styles.bts} aria-labelledby="detras-de-escena">
      <div className={styles.split2}>
        <SectionTitle id="detras-de-escena" title={bts.title} />
        <Reveal as="p" className={styles.btsText}>
          {bts.text}
        </Reveal>
      </div>
      <div className={styles.btsGrid}>
        {bts.images.map((image, index) => (
          <MaskedImage
            key={image.src}
            image={image}
            sizes={index === 0 ? "(max-width: 48em) 100vw, 60vw" : "(max-width: 48em) 100vw, 30vw"}
            className={index === 0 ? styles.btsMain : undefined}
          />
        ))}
      </div>
    </section>
  );
}

function MethodSection({ area }: { area: AreaContent }) {
  const { method } = area;
  return (
    <section className={styles.method} aria-labelledby="metodologia">
      <SectionTitle id="metodologia" title="Metodología" subtitle="¿Cómo lo hacemos?" />
      <div className={styles.methodBody} data-tone={method.tone}>
        {method.paragraphs.map((paragraph, index) => (
          <SplitText as="p" key={index} delay={index * 0.15}>
            {index === 0 && method.lead ? (
              <>
                <strong className={styles.methodLead}>{method.lead}</strong>
                <br />
              </>
            ) : null}
            <RichTextView text={paragraph} />
          </SplitText>
        ))}
        {method.pills.length ? (
          <ul className={styles.pills}>
            {method.pills.map((pill, index) => (
              <Reveal as="li" key={pill} step={index}>
                {pill}
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

/**
 * ¿Qué entregamos? (A0.5): sobre el color del área, con el texto en contraste y
 * en tres bloques, en vez de texto corrido.
 */
function DeliverablesSection({ area }: { area: AreaContent }) {
  const { deliverables } = area;
  return (
    <section className={styles.deliverables} aria-labelledby="que-entregamos">
      <SplitText as="h2" id="que-entregamos" className={styles.h2}>
        ¿Qué entregamos?
      </SplitText>
      <div className={styles.deliverablesBody}>
        <Reveal className={styles.block}>
          <span className={styles.blockIndex} aria-hidden="true">
            01
          </span>
          <h3>Outputs claros</h3>
          <p>{deliverables.outputs}</p>
        </Reveal>
        <Reveal className={styles.block} step={1}>
          <span className={styles.blockIndex} aria-hidden="true">
            02
          </span>
          <h3>Tipos de proyectos</h3>
          <ul className={styles.types}>
            {deliverables.types.flat().map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal className={styles.block} step={2}>
          <span className={styles.blockIndex} aria-hidden="true">
            03
          </span>
          <h3>Resultados</h3>
          <p>{deliverables.results}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Retrato del equipo. Sin foto, un retrato neutro con las iniciales (TODO-contenido). */
function Portrait({ member, step }: { member: TeamMember; step: number }) {
  return (
    <Reveal preset="mask" step={step} className={styles.portrait}>
      {member.photo ? (
        <Image
          src={member.photo.src}
          alt={member.name}
          fill
          sizes="(max-width: 48em) 100vw, 33vw"
        />
      ) : (
        <span className={styles.portraitPlaceholder} data-placeholder="" aria-hidden="true">
          {initials(member.name)}
        </span>
      )}
    </Reveal>
  );
}

function TeamSection({ area }: { area: AreaContent }) {
  const team = AREA_TEAMS[area.slug];
  // TODO-contenido: las áreas sin equipo definido omiten la sección.
  if (!team.length) return null;
  return (
    <section className={styles.team} aria-labelledby="equipo">
      <AccentRule size="md" />
      <SplitText as="h2" id="equipo" className={styles.h2}>
        Conoce al equipo principal
      </SplitText>
      <ul className={styles.teamGrid}>
        {team.map((member, index) => (
          <li key={member.id} className={styles.member}>
            <Portrait member={member} step={index % 2} />
            <Reveal step={(index % 2) + 1}>
              <h3 className={styles.memberName}>{member.name}</h3>
              <p className={styles.memberRole}>{member.role}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CtaSection({ area }: { area: AreaContent }) {
  const more = area.moreProjects;
  return (
    <section className={styles.cta} aria-labelledby="cta-titulo">
      <AccentRule size="md" />
      <SplitText
        as="h2"
        id="cta-titulo"
        lines={["¿Tienes algún", "proyecto en mente?"]}
        className={styles.ctaTitle}
      />
      <Reveal as="p" preset="fade" delay={0.3} className={styles.ctaSubtitle}>
        Podemos ayudarte. ¡Conversemos!
      </Reveal>
      <div className={styles.ctaActions}>
        <Reveal preset="fade" delay={0.4}>
          <a href="#contacto" className={styles.circle} data-cursor-magnetic="">
            <span>Contáctanos</span>
            <Reveal as="span" preset="stroke" delay={0.8} className={styles.circleArrow}>
              <svg viewBox="0 0 24 40" aria-hidden="true" focusable="false">
                <path d="M12 2v34M3 27l9 9 9-9" />
              </svg>
            </Reveal>
          </a>
        </Reveal>
        {/* «Ver más proyectos» según el área (acuerdo 2): Behance, Vimeo o, en
            Architecture y Web Design, el formulario de contacto. */}
        <Reveal preset="fade" delay={0.5}>
          <a
            href={more.href}
            className={styles.pill}
            {...(more.kind === "contact" ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {more.label}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ContactSection({ area }: { area: AreaContent }) {
  return (
    <section id="contacto" className={styles.contact} aria-labelledby="contacto-titulo">
      <AccentRule size="md" className={styles.ruleThin} />
      <SplitText as="h2" by="words" id="contacto-titulo" className={styles.contactTitle}>
        Contáctanos
      </SplitText>
      <Reveal className={styles.contactCard}>
        <AreaContactForm slug={area.slug} />
      </Reveal>
    </section>
  );
}

/**
 * Página de servicio por área según el Figma "SERVICIOS" (Branding / Architecture;
 * Audiovisual y Web Design reutilizan la misma estructura):
 * hero, ¿Qué hacemos? con Valores y Alcance, galería, Metodología, ¿Qué
 * entregamos?, equipo, CTA y formulario de contacto en la misma página.
 *
 * El acento del área (`data-accent` en la ruta) solo tiñe elementos gráficos:
 * filetes, círculos, indicador del carrusel, pills, el círculo del CTA, el "+"
 * de las cifras y el botón de envío. El texto de cuerpo queda en grises.
 */
export function AreaPage({ area }: { area: AreaContent }) {
  return (
    <>
      <PublicHeader tone="light" />
      <main id="contenido" className={styles.page} data-area={area.slug}>
        <HeroSection area={area} />
        <WhatSection area={area} />
        <GallerySection area={area} />
        <BtsSection area={area} />
        <MethodSection area={area} />
        <DeliverablesSection area={area} />
        <TeamSection area={area} />
        <CtaSection area={area} />
        <ContactSection area={area} />
      </main>
      <PublicFooter />
    </>
  );
}
