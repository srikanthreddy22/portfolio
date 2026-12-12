import VideoIntro from "@/components/hero/VideoIntro";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import { hero, profile } from "@/constants/portfolio";

import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <VideoIntro
        {...hero}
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
