import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Menu, X, Wind } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Team", to: "team" },
    { name: "Car", to: "car" },
    { name: "Gallery", to: "gallery" },
    { name: "Merch", to: "merch" },
    { name: "Sponsors", to: "sponsors" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-black/90 backdrop-blur-md border-b border-[#01796f]/30 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-12 flex items-center justify-between max-w-[1400px]">
        {/* Logo */}
        <ScrollLink 
          to="hero" 
          smooth={true} 
          duration={800} 
          className="flex items-center gap-4 cursor-pointer group"
        >
          <div className="transition-all overflow-hidden">
            <img src="/images/logo.png" className="w-12 h-12 md:w-16 md:h-16 object-contain" alt="Logo" />
          </div>
          <span className="text-2xl md:text-3xl font-heading font-black tracking-tighter text-white group-hover:text-[#17dfd4] transition-colors">
            KAZEKO
          </span>
        </ScrollLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-100}
              duration={800}
              className="font-tech uppercase text-sm tracking-widest text-white/80 hover:text-[#17dfd4] cursor-pointer transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#17dfd4] transition-all group-hover:w-full" />
            </ScrollLink>
          ))}
          <ScrollLink
            to="contact"
            smooth={true}
            duration={800}
            className="px-6 py-2 bg-transparent border border-[#17dfd4] text-[#17dfd4] font-tech font-bold uppercase rounded hover:bg-[#17dfd4] hover:text-black transition-all hover:shadow-[0_0_15px_rgba(23,223,212,0.4)] cursor-pointer"
          >
            Join Us
          </ScrollLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-[#17dfd4]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black/95 border-b border-[#01796f] p-6 md:hidden flex flex-col items-center gap-6 shadow-2xl"
          >
            {navLinks.map((link) => (
              <ScrollLink
                key={link.name}
                to={link.to}
                smooth={true}
                duration={800}
                offset={-80}
                className="font-tech text-xl uppercase tracking-widest text-white hover:text-[#17dfd4] cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </ScrollLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
