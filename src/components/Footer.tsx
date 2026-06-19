import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { isDark } = useTheme();

  return (
    <footer className="mt-32 py-8 border-t border-gradient-to-r from-yellow-400/30 to-blue-500/30 bg-gradient-to-b from-transparent to-blue-950/20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className={`${isDark ? "text-gray-400" : "text-slate-500"} mb-3`}>
          © 2026 Gayathri Senger. Built with <span className="text-yellow-400">❤️</span> using React + Tailwind CSS.
        </p>
        
        <div className={`flex justify-center gap-4 ${isDark ? "text-gray-400" : "text-slate-500"} text-sm`}>
          {/* <a href="#" className="hover:text-yellow-400 transition-colors">GitHub</a>
          <span className="text-gray-600">•</span>
          <a href="#" className="hover:text-yellow-400 transition-colors">LinkedIn</a> */}
          {/* <span className="text-gray-600">•</span>
          <a href="#" className="hover:text-yellow-400 transition-colors">Twitter</a> */}
        </div>

        <p className={`text-xs mt-4 ${isDark ? "text-gray-500" : "text-slate-500"}`}>
          ✨ Designed to impress and inspire ✨
        </p>
      </div>
    </footer>
  );
};

export default Footer;