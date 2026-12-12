import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects } from "@/constants/portfolio";

import styles from "./Projects.module.css";

const PROJECTS_REVEAL = { stagger: 0.07, start: "top 82%" };

export default function Projects() {
  return (
    <Section id="projects" revealOptions={PROJECTS_REVEAL}>
      <SectionHeader kicker="Selected Work">
        Models that learn, <em>apps that ship.</em>
      </SectionHeader>

      <div className={styles.grid}>
        {projects.map((project) => (
          <article key={project.title} className={styles.card} data-reveal>
            <div className={styles.cardTop}>
              <div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <span className={styles.cardSubtitle}>{project.subtitle}</span>
              </div>
              {project.status && (
                <span className={styles.badge}>{project.status}</span>
              )}
            </div>

            <p className={styles.cardDesc}>{project.description}</p>

            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
              {project.github && (
                <li>
                  <ExternalLink className={styles.tag} href={project.github}>
                    GitHub ↗
                  </ExternalLink>
                </li>
              )}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
