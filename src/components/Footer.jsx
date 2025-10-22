import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  

  return (
    <footer
      className="bg-gradient-to-b from-[#310138] to-[#020843] text-center text-white py-6 border-t border-white/10 text-2xl"
    >
     &copy; Made with <span className="text-3xl">💝</span> by{" "}
      <span className="text-white font-semibold">RITIK PAL</span>
    </footer>
  );
};

export default Footer;
