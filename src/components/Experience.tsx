import { useTheme } from "../context/ThemeContext";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "eFloz IT Services",
    period: "2022 - 2023",
    desc: "Worked on MERN applications including business and community platforms.",
    icon: "🚀"
  },
  {
    role: "Full Stack Developer Intern",
    company: "Kitkat Software Technologies",
    period: "2022",
    desc: "Developed healthcare web app using React, Node, MongoDB.",
    icon: "💼"
  },
];

const Experience = () => {
  const { isDark } = useTheme();

  return (
    <section id="experience" className="space-y-12 py-8 ">
      <h2 className="text-4xl font-bold gradient-text">
        🏆 Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp) => (
          <div key={exp.company} className="">
            <div className={`p-6 rounded-xl transition-all duration-300 ${isDark ? "glass-effect hover:shadow-lg hover:shadow-yellow-500/20" : "bg-white border border-slate-200 shadow-sm hover:shadow-slate-300"}`}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className={`font-bold text-lg ${isDark ? "text-white" : "text-slate-900"}`}>
                    {exp.role}
                  </h3>
                  <p className={`font-semibold ${isDark ? "text-cyan-400" : "text-blue-600"}`}>
                    {exp.company}
                  </p>
                </div>
                <span className="text-2xl">{exp.icon}</span>
              </div>

              <p className={`text-sm font-semibold mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
                📅 {exp.period}
              </p>

              <p className={`leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"}`}>
                {exp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;