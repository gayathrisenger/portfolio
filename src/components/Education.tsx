import { useTheme } from "../context/ThemeContext";

const Education = () => {
  const { isDark } = useTheme();

  return (
    <section id="education" className="space-y-10 py-8 animate-slide-up">
      <h2 className="text-4xl font-bold gradient-text">🎓 Education</h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div className={`rounded-3xl p-6 shadow-lg transition-all duration-300 ${isDark ? "bg-[#0A0E28] border border-yellow-400/20 shadow-blue-500/10" : "bg-white shadow-slate-200 border border-slate-200"}`}>
          <p className="text-sm uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-4">
            Master Degree
          </p>
          <h3 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
            Master of Science in Computer Science
          </h3>
          <p className={`mb-2 ${isDark ? "text-gray-300" : "text-slate-700"}`}>
            Manonmaniam Sundaranar University, India
          </p>
        </div>

        <div className={`rounded-3xl p-6 shadow-lg transition-all duration-300 ${isDark ? "bg-[#0A0E28] border border-yellow-400/20 shadow-blue-500/10" : "bg-white shadow-slate-200 border border-slate-200"}`}>
          <p className="text-sm uppercase tracking-[0.3em] text-yellow-400 font-semibold mb-4">
            Bachelor Degree
          </p>
          <h3 className={`text-2xl font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`}>
            Bachelor of Science in Computer Science
          </h3>
          <p className={`mb-2 ${isDark ? "text-gray-300" : "text-slate-700"}`}>
            Manonmaniam Sundaranar University, India
          </p>
        </div>
      </div>
    </section>
  );
};

export default Education;
