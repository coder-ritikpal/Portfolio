import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiCode,
  FiTool,
  FiUsers,
  FiCpu,
} from "react-icons/fi";
import {
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiMongodb,
  SiPostman,
} from "react-icons/si";
import { SlVector } from "react-icons/sl";

gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  {
    title: "Languages",
    icon: <FiCode className="mr-2 text-blue-400" />,
    gradient: "from-blue-500/30 to-cyan-400/10",
    color: "text-blue-400",
    skills: [
      { name: "JavaScript", icon: <SiJavascript />, level: 85 },
      { name: "HTML", icon: <SiHtml5 />, level: 90 },
      { name: "CSS", icon: <SiCss3 />, level: 85 },
      { name: "Java", icon: <FiCode />, level: 65 },
      { name: "C++", icon: <FiCode />, level: 60 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    icon: <FiCpu className="mr-2 text-purple-400" />,
    gradient: "from-purple-500/30 to-pink-400/10",
    color: "text-purple-400",
    skills: [
      { name: "React", icon: <SiReact />, level: 85 },
      { name: "Node.js", icon: <SiNodedotjs />, level: 70 },
      { name: "Express", icon: <SiExpress />, level: 65 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90 },
      { name: "GSAP", icon: <FiTool />, level: 75 },
    ],
  },
  {
    title: "Tools & Databases",
    icon: <FiTool className="mr-2 text-yellow-400" />,
    gradient: "from-yellow-400/30 to-orange-400/10",
    color: "text-yellow-400",
    skills: [
      { name: "Git & GitHub", icon: <SiGit />, level: 75 },
      { name: "MongoDB", icon: <SiMongodb />, level: 70 },
      { name: "Pinecone", icon: <SlVector />, level: 60 },
      { name: "Postman", icon: <SiPostman />, level: 60 },
      { name: "Web Socket", icon: <FiCode />, level: 65 },
    ],
  },
  {
    title: "Other Skills",
    icon: <FiUsers className="mr-2 text-pink-400" />,
    gradient: "from-pink-500/30 to-red-400/10",
    color: "text-pink-400",
    skills: [
      { name: "UI/UX Design", icon: <FiUsers />, level: 75 },
      { name: "Responsive Design", icon: <FiCpu />, level: 90 },
      { name: "Debugging", icon: <FiTool />, level: 85 },
      { name: "Hosting", icon: <FiCode />, level: 80 },
      { name: "Implementation", icon: <FiTool />, level: 80 },
    ],
  },
];

const Skills = () => {
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Heading animation
    if (headingRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 85%",
        },
      });
      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 80, letterSpacing: "0.4em", filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "0.05em",
          filter: "blur(0px)",
          duration: 1.2,
          ease: "power4.out",
        }
      ).to(
        headingRef.current,
        { textShadow: "0px 0px 20px rgba(255,165,0,0.8)", duration: 0.8, ease: "power1.out" },
        "-=0.5"
      );
    }

    // Cards animation
    cardsRef.current.forEach((card, idx) => {
      if (!card) return;

      gsap.fromTo(
        card,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          delay: idx * 0.15,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );

      // Skill bars animation
      const bars = card.querySelectorAll(".skill-bar");
      bars.forEach((bar, i) => {
        const level = bar.dataset.level;
        gsap.fromTo(
          bar,
          { width: 0 },
          {
            width: `${level}%`,
            duration: 1.5,
            delay: i * 0.1 + 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          }
        );
      });

      // Hover glow
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          scale: 1.05,
          boxShadow:
            "0 0 25px rgba(255,255,255,0.25), 0 0 35px rgba(0,255,150,0.3)",
          duration: 0.3,
          ease: "power3.out",
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          scale: 1,
          boxShadow: "0 4px 15px rgba(0,0,0,0.4)",
          duration: 0.4,
          ease: "power3.out",
        });
      });
    });
  }, []);

  return (
    <section
      id="skills"
      className="relative text-white py-24 px-6 md:px-20 min-h-screen overflow-hidden"
    >
      {/* Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-gray-900/10 to-black/50 blur-3xl animate-pulse-slow pointer-events-none"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* 🧠 Heading */}
        <h2
          ref={headingRef}
          className="text-5xl md:text-6xl font-bold mb-14 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 drop-shadow-[0_0_25px_rgba(255,165,0,0.4)]"
        >
          My Skills
        </h2>
      </div>

      {/* Skill Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
        {skillsData.map((category, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className={`relative bg-gradient-to-br ${category.gradient} border border-gray-700/40 backdrop-blur-xl p-6 rounded-2xl shadow-xl transition-all duration-300 hover:border-gray-500/60`}
          >
            {/* Category Header */}
            <h2 className={`text-2xl font-semibold mb-6 flex items-center ${category.color}`}>
              <span className="category-icon mr-2 text-3xl">{category.icon}</span>
              {category.title}
            </h2>

            {/* Skill List */}
            {category.skills.map((skill, i) => (
              <div key={i} className="mb-4">
                <div className="flex justify-between mb-1 text-sm font-medium items-center">
                  <span className="flex items-center gap-2 text-gray-200">
                    <span className="text-lg">{skill.icon}</span> {skill.name}
                  </span>
                  <span className="text-gray-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700/40 rounded-full h-2 overflow-hidden">
                  <div
                    className="skill-bar h-2 rounded-full bg-gradient-to-r from-green-400 to-lime-500 shadow-[0_0_10px_rgba(34,197,94,0.6)]"
                    data-level={skill.level}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
