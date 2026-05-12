import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMobileMenuOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }

    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <div
        className={`
          w-full max-w-5xl
          transition-all duration-300
          border border-white/10
          backdrop-blur-md

          ${
            isMobileMenuOpen
              ? "rounded-3xl bg-slate-900/95 shadow-2xl"
              : "rounded-full"
          }

          ${
            isScrolled
              ? "bg-slate-900/80 py-3"
              : "bg-slate-900/55 shadow-[0_8px_32px_rgba(0,0,0,0.35)] py-3"
          }
        `}
      >
        {/* Top Navbar */}
        <div className="flex items-center justify-between px-6 md:px-8">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="
              text-2xl
              font-black
              tracking-tight
              text-white
              transition-all duration-300
              hover:scale-105
            "
          >
            A
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="
                  relative
                  text-sm
                  font-medium
                  tracking-wide
                  text-slate-200
                  transition-all duration-300
                  hover:text-cyan-400

                  after:absolute
                  after:left-0
                  after:-bottom-1
                  after:h-[1.5px]
                  after:w-full
                  after:bg-cyan-400
                  after:origin-left
                  after:scale-x-0
                  after:transition-transform
                  after:duration-300

                  hover:after:scale-x-100
                "
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="
              md:hidden
              text-white
              transition-colors duration-300
            "
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden px-6 pb-6 pt-5">
            <div className="flex flex-col gap-5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="
                    text-left
                    text-base
                    font-medium
                    text-slate-200
                    transition-colors duration-300
                    hover:text-cyan-400
                  "
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
