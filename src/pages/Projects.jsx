import React, { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiGithub, FiExternalLink } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardRefs = useRef([]);
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  // 🌟 Scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // ✨ Heading animation (fade + slide)
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 80, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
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

      // 🪄 Animate cards one by one from bottom
      cardRefs.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            delay: i * 0.2, // stagger effect
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate new cards on "See More"
  useEffect(() => {
    if (showAll) {
      const newCards = cardRefs.current.slice(3);
      newCards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            delay: i * 0.2,
          }
        );
      });
    }
  }, [showAll]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative text-white py-24 px-6 md:px-20 min-h-screen overflow-hidden"
    >
      {/* 🌈 Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-orange-900/30 via-gray-900/10 to-black/50 blur-3xl animate-pulse-slow pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* ✨ Heading */}
        <h2
          ref={headingRef}
          className="text-5xl md:text-6xl font-bold mb-14 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600"
        >
          My Projects
        </h2>

        {/* 💻 Desktop Grid */}
        <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {visibleProjects.map((proj, i) => (
            <div
              key={proj.id}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group relative flex flex-col justify-between bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_40px_rgba(255,165,0,0.4)] transition-all duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-left flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-orange-400">
                    {proj.title}
                  </h3>
                  <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                    {proj.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 🔗 Bottom Links */}
                <div className="flex justify-between items-center mt-4">
                  <a
                    href={proj.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-orange-400 transition hover:text-blue-400"
                  >
                    <FiGithub size={22} /> <span>Code</span>
                  </a>
                  <a
                    href={proj.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-orange-400 transition hover:text-blue-400"
                  >
                    <span>Live</span> <FiExternalLink size={22} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 📱 Mobile View - Carousel */}
        <div className="md:hidden flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory scrollbar-none">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="snap-center flex-shrink-0 w-80 bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-[0_0_25px_rgba(0,0,0,0.3)] transition-all duration-300"
            >
              <img
                src={proj.img}
                alt={proj.title}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <div className="p-5 text-left flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-2 text-orange-400">
                    {proj.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-3">{proj.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {proj.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 🔗 Links */}
                <div className="flex justify-between items-center mt-3">
                  <a
                    href={proj.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-orange-400 transition hover:text-blue-400"
                  >
                    <FiGithub size={20} /> <span>Code</span>
                  </a>
                  <a
                    href={proj.preview}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-orange-400 transition hover:text-blue-400"
                  >
                    <span>Live</span> <FiExternalLink size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 🔘 See More Button */}
        <div className="mt-12 hidden md:flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="relative px-10 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-[0_0_25px_rgba(255,165,0,0.4)] hover:shadow-[0_0_40px_rgba(255,165,0,0.6)] animate-pulse-slow"
          >
            {showAll ? "Show Less" : "See More"}
            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 opacity-20 blur-md"></span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
