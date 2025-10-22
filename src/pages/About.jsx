import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 🌟 Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 80, letterSpacing: "0.4em", filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "0.05em",
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 💫 Paragraphs animation (alternating left/right)
      paragraphRefs.current.forEach((el, i) => {
        gsap.fromTo(
          el,
          {
            opacity: 0,
            x: i % 2 === 0 ? -100 : 100, // alternate left/right
          },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative text-white py-24 px-6 md:px-20 min-h-screen overflow-hidden"
    >
      {/* 🌈 Animated gradient pulse background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-gray-900/10 to-black/50 blur-3xl animate-pulse-slow pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* 🧠 Heading */}
        <h2
          ref={headingRef}
          className="text-5xl md:text-6xl font-bold mb-14 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 drop-shadow-[0_0_25px_rgba(255,165,0,0.4)]"
        >
          About Me
        </h2>

        {/* 🪶 Paragraphs */}
        {[
          <>
            Hi! I'm{" "}
            <span className="text-green-400 font-semibold">RITIK PAL</span>, a
            passionate and versatile{" "}
            <span className="text-red-400 font-semibold">Full Stack Developer</span>{" "}
            and{" "}
            <span className="text-yellow-400 font-semibold">UI/UX Designer</span>.
            I love transforming ideas into engaging, responsive, and
            high-performance web applications that delight users and clients alike.
          </>,
          <>
            I work across the full stack, with expertise in{" "}
            <span className="text-pink-400 font-semibold">MongoDB</span>,{" "}
            <span className="text-green-400 font-semibold">Express</span>,{" "}
            <span className="text-blue-400 font-semibold">React</span>,{" "}
            <span className="text-purple-400 font-semibold">Node.js</span>, and{" "}
            <span className="text-yellow-300 font-semibold">Tailwind CSS</span>.
            I also enjoy exploring{" "}
            <span className="text-orange-400 font-semibold">TypeScript</span>{" "}
            and modern frontend architectures.
          </>,
          <>
            When I'm not coding, I’m contributing to open-source projects,
            learning new technologies, or designing intuitive user interfaces. I
            thrive on solving complex problems and collaborating on impactful
            projects.
          </>,
          <>
            Let's connect and build something amazing together — whether it's a
            web app, a sleek portfolio, or a full-scale product!
          </>,
        ].map((content, index) => (
          <p
            key={index}
            ref={(el) => (paragraphRefs.current[index] = el)}
            className="text-lg md:text-xl leading-relaxed mb-8 opacity-0"
          >
            {content}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
