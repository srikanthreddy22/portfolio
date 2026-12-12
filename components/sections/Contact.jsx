import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import sectionStyles from "@/components/ui/Section.module.css";
import { DOCUMENT_ASSETS } from "@/constants/assets";
import { profile } from "@/constants/portfolio";
import { assetPath } from "@/utils/assetPath";

import styles from "./Contact.module.css";

const CONTACT_REVEAL = { stagger: 0.1 };

export default function Contact() {
  const year = new Date().getFullYear();
  const phoneHref = `tel:${profile.phone.replace(/\s+/g, "")}`;

  return (
    <Section
      id="contact"
      className={styles.section}
      glowClassName={styles.glow}
      revealOptions={CONTACT_REVEAL}
    >
      <div className={styles.cta}>
        <span className={sectionStyles.kicker} data-reveal>
          Contact
        </span>
        <h2 className={styles.big} data-reveal>
          Let&rsquo;s build something
          <br />
          <em>worth remembering.</em>
        </h2>
        <p className={styles.lead} data-reveal>
          Open to AI/ML engineering roles, internships and collaborations in
          RAG, LLM applications and medical-imaging AI.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className={styles.emailBtn}
          data-reveal
        >
          {profile.email}
        </a>

        <ul className={styles.links} data-reveal>
          <li>
            <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
          </li>
          <li>
            <ExternalLink href={profile.github}>GitHub</ExternalLink>
          </li>
          <li>
            <a href={phoneHref}>Call</a>
          </li>
          <li>
            <ExternalLink href={assetPath(DOCUMENT_ASSETS.resume)}>
              Résumé
            </ExternalLink>
          </li>
        </ul>
      </div>

      <footer className={styles.footer}>
        <span>
          © {year} {profile.name}
        </span>
        <span className={styles.footNote}>
          Designed &amp; built with Next.js, Three.js &amp; GSAP
        </span>
      </footer>
    </Section>
  );
}
