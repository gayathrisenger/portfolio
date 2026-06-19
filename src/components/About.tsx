import { useTheme } from "../context/ThemeContext";

const About = () => {
  const { isDark } = useTheme();

  return (
    <section
      id="about"
      className="max-w-5xl mx-auto py-20 px-4 animate-slide-up"
    >
      <div className="relative">
        <h2 className="text-4xl font-bold mb-8 gradient-text">
          About Me
        </h2>

        <div className={`p-8 rounded-2xl space-y-6 transition-colors duration-300 ${isDark ? "glass-effect glow-border" : "bg-white shadow-sm border border-slate-200"}`}>
          <p className={`leading-relaxed text-lg ${isDark ? "text-gray-200" : "text-slate-700"}`}>
            🎯 Full Stack Developer with a passion for building scalable web applications using the
            MERN stack. I specialize in creating seamless user experiences combined with robust backend
            systems.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {["Frontend", "Backend", "Database"].map((skill) => (
              <div key={skill} className="p-4 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg border border-cyan-500/20 hover:border-cyan-400/50 transition-all hover:shadow-lg hover:shadow-cyan-500/20">
                <p className="text-yellow-400 font-semibold">{skill}</p>
              </div>
            ))}
          </div>

          <p className={`leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"}`}>
            💡 Skilled in frontend development with React, backend APIs with Node.js & Express,
            MongoDB database design, authentication systems, and responsive design principles.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;