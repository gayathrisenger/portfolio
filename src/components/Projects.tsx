const projects = [
  {
    title: "Food Ordering App",
    desc: "Full-stack MERN app with authentication and cart system.",
    tech: "React • Node • MongoDB",
  },
  {
    title: "Hospital Management System",
    desc: "Patient + doctor management system with scheduling.",
    tech: "MERN Stack",
  },
  {
    title: "Community Platform",
    desc: "Social platform with posts, comments and auth.",
    tech: "React • Node",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="space-y-10">
      <h2 className="text-3xl font-bold text-white">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {projects.map((p) => (
          <div
            key={p.title}
            className="bg-[#111a2e] border border-gray-800 rounded-xl p-6
                       hover:-translate-y-1 transition duration-300"
          >
            <h3 className="text-white font-semibold text-lg mb-2">
              {p.title}
            </h3>

            <p className="text-gray-400 text-sm mb-4">
              {p.desc}
            </p>

            <span className="text-blue-400 text-xs">
              {p.tech}
            </span>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Projects;