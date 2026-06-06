import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <h1 className="text-2xl font-bold text-[#4169E1] tracking-wide">
            Portfolio
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
            {navLinks.map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className="
                    relative
                    hover:text-[#4169E1]
                    transition-colors duration-300
                    after:content-['']
                    after:absolute
                    after:left-0
                    after:-bottom-1
                    after:w-0
                    after:h-[2px]
                    after:bg-[#4169E1]
                    hover:after:w-full
                    after:transition-all
                    after:duration-300
                  "
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-800"
            aria-label="Toggle Menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-5">
            <div className="flex flex-col gap-4 bg-white/90 rounded-lg p-4 shadow-lg">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="
                    text-gray-700
                    font-medium
                    hover:text-[#4169E1]
                    transition-colors duration-200
                  "
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </nav>
  );
}

export default Navbar;