import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { IoLogoWhatsapp } from "react-icons/io5";
import { FaHome, FaUserAlt, FaProjectDiagram } from "react-icons/fa";
import { SiX } from "react-icons/si";
import { GiSkills } from "react-icons/gi";
import { HashLink } from "react-router-hash-link";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paragraphRef = useRef(null);
  const socialsRef = useRef([]);
  const linksRef = useRef([]);

  // ✅ FIX: Scroll to hash section on refresh
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 500); // small delay to allow React + GSAP to finish rendering
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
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
        {
          textShadow: "0px 0px 20px rgba(255,165,0,0.8)",
          duration: 0.8,
          ease: "power1.out",
        },
        "-=0.5"
      );

      gsap.fromTo(
        paragraphRef.current,
        {
          opacity: 0,
          y: 50,
          rotateX: 10,
          transformOrigin: "top center",
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        socialsRef.current,
        {
          opacity: 0,
          scale: 0.5,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        linksRef.current,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const socials = [
    { icon: <FiGithub />, url: "https://github.com/coder-ritikpal", hoverColor: "hover:text-gray-400", name: "GitHub" },
    { icon: <FiLinkedin />, url: "https://www.linkedin.com/in/ritik-pal-56381b215/", hoverColor: "hover:text-blue-500", name: "LinkedIn" },
    { icon: <SiX />, url: "https://x.com/palritik156", hoverColor: "hover:text-cyan-400", name: "X (Twitter)" },
    { icon: <IoLogoWhatsapp />, url: "https://wa.me/+919930973918", hoverColor: "hover:text-green-500", name: "WhatsApp" },
    { icon: <FiMail />, url: "mailto:palritik156@gmail.com", hoverColor: "hover:text-red-500", name: "Email" },
  ];

  const quickLinks = [
    { icon: <FaHome />, text: "Home", path: "#home" },
    { icon: <FaUserAlt />, text: "About", path: "#about" },
    { icon: <GiSkills />, text: "Skills", path: "#skills" },
    { icon: <FaProjectDiagram />, text: "Projects", path: "#projects" },
  ];

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 py-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-red-900/30 via-gray-900/10 to-black/50 blur-3xl animate-pulse-slow pointer-events-none"></div>

      <h2
        ref={headingRef}
        className="relative text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 drop-shadow-[0_0_25px_rgba(255,165,0,0.4)] mb-10 text-center"
      >
        Get in Touch
      </h2>

      <p
        ref={paragraphRef}
        className="text-gray-300 mb-14 text-center max-w-2xl leading-relaxed text-lg opacity-0"
      >
        Reach out through GitHub, LinkedIn, X, WhatsApp, or Email — and explore my portfolio below!
      </p>

      {/* Social Icons */}
      <div className="flex gap-10 flex-wrap justify-center mb-20 text-5xl">
        {socials.map((social, i) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors duration-300 ${social.hoverColor}`}
            title={social.name}
            ref={(el) => (socialsRef.current[i] = el)}
          >
            {social.icon}
          </a>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full max-w-3xl">
        {quickLinks.map((link, i) => (
          <HashLink
            key={link.text}
            smooth
            to={link.path}
            className="flex flex-col items-center justify-center text-lg font-semibold
              bg-[#222222] text-gray-100 rounded-2xl p-8 transition-colors duration-300
              hover:bg-red-500 hover:text-white"
            ref={(el) => (linksRef.current[i] = el)}
          >
            <span className="text-3xl mb-3">{link.icon}</span>
            <span className="font-medium">{link.text}</span>
          </HashLink>
        ))}
      </div>
    </section>
  );
};

export default Contact;
