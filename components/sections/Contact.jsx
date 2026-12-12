"use client";

import { useReveal } from "@/lib/useReveal";
import { assetPath } from "@/lib/assetPath";
import { profile } from "@/lib/content";
import common from "./common.module.css";
import styles from "./Contact.module.css";

export default function Contact() {
  const ref = useReveal({ stagger: 0.1 });
  const year = new Date().getFullYear();

  return (
    <section id="contact" ref={ref} className={`${common.section} ${styles.section}`}>
      <div
        className={common.glow}
        style={{ width: 560, height: 560, background: "var(--accent-2-glow)", top: "0", left: "50%", transform: "translateX(-50%)" }}
      />
      <div className={common.inner}>
        <div className={styles.cta}>
          <span className={common.kicker} data-reveal>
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
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>Call</a>
            </li>
            <li>
              {/* TODO: Add Srikanth_Reddy_Resume.pdf to the public directory. */}
              <a href={assetPath("/Srikanth_Reddy_Resume.pdf")}>Résumé</a>
            </li>
          </ul>
        </div>

        <footer className={styles.footer}>
          <span>© {year} {profile.name}</span>
          <span className={styles.footNote}>
            Designed &amp; built with Next.js, Three.js &amp; GSAP
          </span>
        </footer>
      </div>
    </section>
  );
}
