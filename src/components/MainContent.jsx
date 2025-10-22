import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./Navbar";
// import { Home } from "lucide-react";
import Home from "../pages/Home";
import About from "../pages/About";
import Skills from "../pages/Skills";
import Footer from "./Footer";
import Projects from "../pages/Projects";
import  Contact  from "../pages/Contact";

gsap.registerPlugin(ScrollTrigger);

const MainContent = () => {
  const aboutRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  useEffect(() => {
    const sections = [
      { ref: aboutRef, animation: { y: 50, opacity: 0 } },
      { ref: skillsRef, animation: { y: 50, opacity: 0 } },
      { ref: projectsRef, animation: { y: 50, opacity: 0 } },
      { ref: contactRef, animation: { y: 50, opacity: 0 } },
    ];

    sections.forEach(({ ref, animation }) => {
      if (ref.current) {
        gsap.from(ref.current.children, {
          scrollTrigger: {
            trigger: ref.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          ...animation,
          duration: 1,
          ease: "power3.out",
          stagger: 0.2,
        });
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-gray-200">

      <Navbar />

      <Home />

      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
};

export default MainContent;
