const Hero = () => {
  return (
    <section className="min-h-[85vh] flex items-center">
      <div className="space-y-6">

        <p className="text-blue-400 font-medium">
          Hello, I'm
        </p>

        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Gayathri Senger
        </h1>

        <h2 className="text-2xl md:text-3xl text-gray-300">
          Full Stack Developer (MERN Stack)
        </h2>

        <p className="max-w-xl text-gray-400 leading-relaxed">
          I build full-stack web applications using React, Node.js, Express, MongoDB and TypeScript.
          Focused on scalable backend systems and clean UI design.
        </p>

        <div className="flex gap-4 pt-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 border border-gray-600 hover:border-white rounded-lg transition"
          >
            Contact Me
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;