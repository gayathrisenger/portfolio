import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`sticky top-0 z-50 glass-effect transition-colors duration-300 ${
      isDark 
        ? "border-b border-yellow-400/20 shadow-lg shadow-blue-500/10" 
        : "border-b border-blue-300/30 shadow-lg shadow-blue-200/20"
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <div className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white font-black text-lg shadow-lg transition-all duration-300 ${
            isDark 
              ? "from-yellow-400 to-cyan-400 shadow-yellow-500/30" 
              : "from-blue-500 to-teal-500 shadow-blue-300/50"
          }`}>
            GS
          </div>
          <div className="space-y-0.5">
            <p className={`text-lg font-bold transition-colors duration-300 ${isDark ? "text-white" : "text-gray-900"}`}>Gayathri Senger</p>
            <p className={`text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${isDark ? "text-yellow-400" : "text-blue-600"}`}>Full Stack Developer</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex gap-6 text-sm items-center transition-colors duration-300 ${isDark ? "text-gray-300" : "text-gray-700"}`}>
          {["about", "skills", "experience", "projects", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className={`relative group transition duration-300 font-medium ${isDark ? "hover:text-yellow-400" : "hover:text-blue-600"}`}
            >
              {item.toUpperCase()}
              <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                isDark 
                  ? "bg-gradient-to-r from-yellow-400 to-cyan-400" 
                  : "bg-gradient-to-r from-blue-500 to-teal-500"
              }`} />
            </a>
          ))}

          <button
            onClick={toggleTheme}
            className={`ml-4 p-2 rounded-lg transition-all duration-300 ${
              isDark
                ? "bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400"
                : "bg-blue-500/20 hover:bg-blue-500/30 text-blue-600"
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-all duration-300 ${
              isDark
                ? "bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400"
                : "bg-blue-500/20 hover:bg-blue-500/30 text-blue-600"
            }`}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? "☀️" : "🌙"}
          </button>

          <button
            onClick={toggleMenu}
            className="relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          >
            <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? "bg-yellow-400" : "bg-blue-600"} ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? "bg-yellow-400" : "bg-blue-600"} ${isMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 transition-all duration-300 ${isDark ? "bg-yellow-400" : "bg-blue-600"} ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className={`md:hidden absolute top-full left-0 right-0 backdrop-blur-md transition-colors duration-300 ${
          isDark
            ? "bg-[#0A0E28]/95 border-b border-yellow-400/20 shadow-lg"
            : "bg-gray-50/95 border-b border-blue-300/30 shadow-lg"
        }`}>
          <div className="max-w-6xl mx-auto px-6 py-4 space-y-3">
            {["about", "skills", "experience", "projects", "contact"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={closeMenu}
                className={`block px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                  isDark
                    ? "text-gray-300 hover:text-yellow-400 hover:bg-yellow-400/10"
                    : "text-gray-700 hover:text-blue-600 hover:bg-blue-500/10"
                }`}
              >
                {item.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;