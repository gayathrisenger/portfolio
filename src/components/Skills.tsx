const skills = [
  { name: "HTML", icon: "🏗️", color: "from-yellow-500 to-yellow-600" },
  { name: "CSS", icon: "🎨", color: "from-cyan-500 to-teal-600" },
  { name: "JavaScript", icon: "📜", color: "from-yellow-400 to-yellow-500" },
  { name: "TypeScript", icon: "📘", color: "from-blue-600 to-blue-700" },
  { name: "React", icon: "⚛️", color: "from-cyan-400 to-cyan-600" },
  { name: "Node.js", icon: "🟢", color: "from-teal-500 to-teal-600" },
  { name: "Express", icon: "🚂", color: "from-gray-700 to-gray-800" },
  { name: "MongoDB", icon: "🍃", color: "from-teal-600 to-cyan-700" },
  { name: "Git", icon: "📦", color: "from-slate-700 to-slate-800" },
  { name: "GitHub", icon: "🔗", color: "from-gray-700 to-gray-800" }
];

const Skills = () => {
  return (
    <section id="skills" className="space-y-12 py-8 animate-slide-up">
      <h2 className="text-4xl font-bold gradient-text">
        💻 Technical Skills
      </h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className={`group relative px-6 py-3 bg-gradient-to-r ${skill.color} rounded-full text-sm font-semibold text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 cursor-pointer`}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="text-lg">{skill.icon}</span>
              {skill.name}
            </span>
            <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${skill.color} opacity-0 group-hover:opacity-20 blur transition-opacity duration-300`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;