import { useTheme } from "../context/ThemeContext";

const Hero = () => {
  const { isDark } = useTheme();

  return (
    <section className="min-h-[85vh] flex items-center relative overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div
          className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="space-y-6 relative animate-slide-up">
        <p className="text-yellow-400 font-semibold text-lg tracking-widest">
          👋 Hello, I'm
        </p>
        <h1 className={`text-3xl md:text-6xl font-bold pb-2 ${isDark ? "text-yellow-400 drop-shadow-[0_2px_10px_rgba(220,177,60,0.3)]" : "text-slate-900"}`}>
          Gayathri Senger
        </h1>

        <h2 className="text-2xl md:text-3xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent font-semibold">
          Full Stack Developer (MERN Stack)
        </h2>

        <p className={`max-w-xl leading-relaxed text-lg ${isDark ? "text-gray-300" : "text-slate-700"}`}>
          I build full-stack web applications using React, Node.js, Express,
          MongoDB and TypeScript. Focused on scalable backend systems and clean
          UI design. ✨
        </p>
        <p className={`max-w-xl leading-relaxed text-lg ${isDark ? "text-gray-300" : "text-slate-700"}`}>
          I build responsive full-stack web apps with clean UI and scalable
          backend systems.{" "}
        </p>

        <div className="flex flex-wrap gap-4 pt-8">
          <a
            href="#contact"
            className={`group relative px-8 py-3 border-2 border-gradient-to-r from-cyan-500 to-blue-500 hover:border-yellow-400 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 ${isDark ? "text-gray-200" : "text-slate-900"}`}
          >
            <span className="relative z-10 flex items-center gap-2">
              Contact Me
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>

          <a
            href="/resume.pdf"
            download="Gayathri_Senger_Resume.pdf"
            className="group relative px-8 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 rounded-xl text-[#0A0E28] font-semibold transition-all duration-300 shadow-lg shadow-yellow-500/50 hover:shadow-yellow-400/75 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Download Resume
              <span className="group-hover:translate-x-1 transition-transform">
                📥
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
