const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript",
  "React", "Node.js", "Express", "MongoDB",
  "Git", "GitHub"
];

const Skills = () => {
  return (
    <section id="skills" className="space-y-10">
      <h2 className="text-3xl font-bold text-white">
        Skills
      </h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-[#111a2e] border border-gray-800
                       rounded-full text-sm text-gray-300
                       hover:text-white hover:border-blue-500 transition"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;