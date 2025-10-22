import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Home, User, Code, LayoutGrid, Mail } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const logoRef = useRef(null);
  const linksRef = useRef([]);
  const [activeSection, setActiveSection] = useState("Home");

  const navLinks = [
    { name: "Home", icon: <Home size={18} /> },
    { name: "About", icon: <User size={18} /> },
    { name: "Skills", icon: <Code size={18} /> },
    { name: "Projects", icon: <LayoutGrid size={18} /> },
    { name: "Contact", icon: <Mail size={18} /> },
  ];

  // 🔹 Scroll to section + update URL hash
  const handleScroll = (section) => {
    setActiveSection(section);
    setOpen(false);

    const sectionId = section.toLowerCase();
    window.history.replaceState(null, "", `#${sectionId}`); // ✅ Update URL

    gsap.to(window, {
      duration: 0.8,
      scrollTo: { y: `#${sectionId}`, offsetY: 80 },
      ease: "power2.out",
    });
  };

  // 🔹 Animate logo + nav links on mount
  useEffect(() => {
    const validLinks = linksRef.current.filter(Boolean);
    if (validLinks.length > 0 && logoRef.current) {
      const timeline = gsap.timeline();
      timeline.fromTo(
        logoRef.current,
        { x: -100, scale: 0.5, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
      timeline.fromTo(
        validLinks,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, stagger: 0.15, duration: 0.6, ease: "power3.out" },
        "-=0.5"
      );
    }
  }, []);

  // 🔹 ScrollSpy (highlight active link)
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 90;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const section = document.getElementById(navLinks[i].name.toLowerCase());
        if (section && scrollPosition >= section.offsetTop) {
          setActiveSection(navLinks[i].name);
          window.history.replaceState(null, "", `#${section.id}`); // ✅ Update hash while scrolling
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  // 🔹 Scroll to correct section on refresh
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const section = document.getElementById(hash);
      if (section) {
        setActiveSection(
          navLinks.find((link) => link.name.toLowerCase() === hash)?.name ||
            "Home"
        );
        gsap.to(window, {
          duration: 0.8,
          scrollTo: { y: `#${hash}`, offsetY: 80 },
          ease: "power2.out",
        });
      }
    } else {
      setActiveSection("Home");
      gsap.to(window, { duration: 0.8, scrollTo: 0, ease: "power2.out" });
    }
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-gray-900/30 border-b border-gray-700/40 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 relative">
        {/* 🔹 Logo */}
        <img
          ref={logoRef}
          src="images/LOGO.png"
          alt="Logo"
          onClick={() => handleScroll("Home")}
          className="w-20 h-15 md:w-30 md:h-18 cursor-pointer object-cover hover:scale-110 transition-transform duration-300"
        />

        {/* 🔹 Desktop Links */}
        <div className="hidden md:flex items-center gap-12 relative">
          {navLinks.map((link, index) => (
            <button
              key={link.name}
              ref={(el) => (linksRef.current[index] = el)}
              onClick={() => handleScroll(link.name)}
              className={`relative text-lg md:text-xl font-semibold tracking-wide flex items-center gap-1 transition-all duration-300 ${
                activeSection === link.name
                  ? "text-lime-400"
                  : "text-gray-200 hover:text-purple-400"
              }`}
            >
              {link.icon} {link.name}
            </button>
          ))}
        </div>

        {/* 🔹 Mobile Menu Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-200 focus:outline-none"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* 🔹 Mobile Menu */}
      {open && (
        <div className="md:hidden backdrop-blur-lg bg-gray-900/50 border-t border-gray-700/40 shadow-inner">
          <ul className="flex flex-col items-center gap-6 py-6 text-gray-200 font-semibold text-lg">
            {navLinks.map((link) => (
              <li key={link.name}>
                <button
                  onClick={() => handleScroll(link.name)}
                  className={`flex items-center gap-1 transition-all duration-300 ${
                    activeSection === link.name
                      ? "text-lime-400"
                      : "hover:text-purple-400 text-gray-200"
                  }`}
                >
                  {link.icon} {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
