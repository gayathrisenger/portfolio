const experiences = [
  {
    role: "Full Stack Developer",
    company: "eFloz IT Services",
    period: "2022 - 2023",
    desc: "Worked on MERN applications including business and community platforms.",
  },
  {
    role: "Full Stack Developer Intern",
    company: "Kitkat Software Technologies",
    period: "2022",
    desc: "Developed healthcare web app using React, Node, MongoDB.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="space-y-10">
      <h2 className="text-3xl font-bold text-white">
        Experience
      </h2>

      <div className="space-y-6 border-l border-gray-700 pl-6">

        {experiences.map((exp) => (
          <div key={exp.company} className="space-y-1">
            <h3 className="text-white font-semibold">
              {exp.role} · {exp.company}
            </h3>

            <p className="text-sm text-blue-400">
              {exp.period}
            </p>

            <p className="text-sm text-gray-400">
              {exp.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Experience;