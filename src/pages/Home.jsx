import React, { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { SlSocialLinkedin } from "react-icons/sl";
import { FiGithub, FiMail } from "react-icons/fi";
import { IoLogoWhatsapp } from "react-icons/io5";

const words = ["Developer", "Programmer", "Designer", "Coder","Problem Solver"];

const Home = () => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const textRef = useRef(null);
  const imageRef = useRef(null);
  const socialRef = useRef([]);
  const btnRef = useRef(null);

  // Typing Effect
  useEffect(() => {
    const handleTyping = () => {
      const current = loopNum % words.length;
      const fullText = words[current];

      setText((prev) =>
        isDeleting
          ? fullText.substring(0, prev.length - 1)
          : fullText.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }

      setTypingSpeed(isDeleting ? 120 : 200);
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  // GSAP Animations
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(textRef.current, {
      opacity: 0,
      y: 60,
      duration: 1,
    })
      .from(
        imageRef.current,
        {
          opacity: 0,
          x: 80,
          rotateY: 90,
          duration: 1.2,
        },
        "-=0.5"
      )
      .from(
        socialRef.current,
        {
          opacity: 0,
          y: 40,
          stagger: 0.2,
          duration: 0.8,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      )
      .from(
        btnRef.current,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.3"
      );
  }, []);

  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center py-24 px-6 md:px-20 overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.5)), url('/images/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Text Section */}
      <div
        ref={textRef}
        className="w-full md:w-1/2 text-center md:text-left flex flex-col justify-center space-y-5"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-snug">
          HI, Myself{" "}
          <span className="text-green-500 font-[Algerian]">RITIK PAL</span>
        </h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          I'm <span className="text-yellow-400">{text}</span>
          <span className="animate-pulse text-cyan-500">|</span>
        </h2>

        <p className="text-white text-sm sm:text-base leading-relaxed mx-auto md:mx-0 max-w-md">
          I’m passionate about crafting & creative digital experiences — from
          full-stack development to UI/UX design and backend logic. I love
          turning ideas into functional, elegant, and meaningful products.
        </p>

        {/* Social Icons */}
        <div
          className="flex justify-center md:justify-start space-x-6 mt-4 text-2xl"
          ref={(el) => (socialRef.current = el?.children)}
        >
          <a
            href="https://github.com/coder-ritikpal"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FiGithub className="hover:text-gray-400 hover:scale-110 transition-transform duration-300" />
          </a>
          <a
            href="https://wa.me/+919930973918"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <IoLogoWhatsapp className="hover:text-green-400 hover:scale-110 transition-transform duration-300" />
          </a>
          <a
            href="https://www.linkedin.com/in/ritik-pal-56381b215/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <SlSocialLinkedin className="hover:text-blue-400 hover:scale-110 transition-transform duration-300" />
          </a>
          <a
            href="mailto:palritik156@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mail"
          >
            <FiMail className="hover:text-red-500 hover:scale-110 transition-transform duration-300" />
          </a>
        </div>

        {/* Buttons */}
        <div
          ref={btnRef}
          className="mt-6 flex flex-col sm:flex-row items-center sm:justify-start gap-4"
        >
          <a
            href="/ritik-pal-resume.pdf"
            download
            className="border-4 border-red-600 text-yellow-400 px-6 py-2 rounded-full shadow hover:bg-green-400 hover:text-white transition duration-300 text-xl "
          >
            Download CV
          </a>
          <a
            href="#contact"
            className=" relative px-10 py-3 text-lg font-semibold rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-[0_0_25px_rgba(0,255,255,0.4)] hover:shadow-[0_0_40px_rgba(0,255,255,0.6)] animate-pulse-slow"
          >
            Connect With Me
          </a>
        </div>
      </div>

      {/* Image Section */}
      <div
        ref={imageRef}
        className="w-full md:w-1/2 flex justify-center md:justify-end items-center mt-10 md:mt-0"
      >
        <div className="relative">
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-r from-green-400 to-teal-500 blur-3xl opacity-50 animate-pulse" />
          </div>
          <img
            src="images/profile-img.jpg"
            alt="Ritik Pal Profile"
            className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-green-400 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
