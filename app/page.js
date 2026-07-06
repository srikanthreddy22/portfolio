import VideoIntro from "@/components/VideoIntro/VideoIntro";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import { profile, about } from "@/lib/content";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <VideoIntro
        tagline="AI · Machine Learning · Cloud"
        firstName="Sujith"
        lastName="Reddy"
        role="Machine Learning Engineer & Full-Stack Developer"
        subtitle={about.lead}
        linkedin={profile.linkedin}
        github={profile.github}
        email={profile.email}
      />

      <div className={styles.content}>
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </div>
    </main>
  );
}
