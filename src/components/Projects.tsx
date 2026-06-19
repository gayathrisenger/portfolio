const projects = [
  {
    title: "Food Ordering App",
    desc: "Full-stack MERN app with authentication and cart system.",
    tech: "React • Node • MongoDB",
    gradient: "from-yellow-500 to-cyan-600",
    icon: "🍔"
  },
  {
    title: "Hospital Management System",
    desc: "Patient + doctor management system with scheduling.",
    tech: "MERN Stack",
    gradient: "from-cyan-600 to-blue-700",
    icon: "🏥"
  },
  {
    title: "Community Platform",
    desc: "Social platform with posts, comments and auth.",
    tech: "React • Node",
    gradient: "from-teal-500 to-blue-600",
    icon: "👥"
  },
];

import { useTheme } from "../context/ThemeContext";

const Projects = () => {
  const { isDark } = useTheme();

  return (
    <section id="projects" className="space-y-12 py-8 animate-slide-up">
      <h2 className="text-4xl font-bold gradient-text">
        🎨 My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {projects.map((p) => (
          <div
            key={p.title}
            className={`group relative bg-gradient-to-br ${p.gradient} p-0.5 rounded-2xl hover:scale-105 transition-all duration-300 cursor-pointer`}
          >
            <div className={`rounded-2xl p-6 space-y-4 relative z-10 h-full flex flex-col transition-colors duration-300 ${isDark ? "bg-[#0A0E28]" : "bg-white border border-slate-200 shadow-sm"}`}>
              <div className="flex items-start justify-between">
                <h3 className={`font-bold text-lg group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-cyan-500 group-hover:bg-clip-text transition-all duration-300 ${isDark ? "text-white" : "text-slate-900"}`}>
                  {p.title}
                </h3>
                <span className="text-3xl">{p.icon}</span>
              </div>

              <p className={`text-sm flex-grow ${isDark ? "text-gray-300" : "text-slate-700"}`}>
                {p.desc}
              </p>

              <div className={`space-y-3 pt-2 border-t transition-colors duration-300 ${isDark ? "border-gray-700/50" : "border-slate-200"}`}>
                <span className="inline-block text-xs font-semibold text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full">
                  {p.tech}
                </span>

                <a
                  href="#"
                  className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-transparent bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text hover:gap-4 transition-all duration-300"
                >
                  View Project
                  <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                </a>
              </div>
            </div>

            {/* Glow effect */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`} />
          </div>
        ))}

      </div>
    </section>
  );
};

export default Projects;