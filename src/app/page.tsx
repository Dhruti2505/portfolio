import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Inspector } from "@/components/Inspector";
import { Intro } from "@/components/Intro";
import { MotionProvider } from "@/components/Motion";
import { Penguin } from "@/components/Penguin";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <MotionProvider>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Process />
        <About />
        <Skills />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Penguin />
      <Inspector />
    </MotionProvider>
  );
}
