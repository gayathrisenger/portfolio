const Contact = () => {
  return (
    <section id="contact" className="space-y-10">
      <h2 className="text-3xl font-bold text-white">
        Contact
      </h2>

      <div className="bg-[#111a2e] border border-gray-800 p-6 rounded-xl space-y-4">

        <p className="text-gray-300">
          Let’s connect and build something amazing.
        </p>

        <div className="space-y-2 text-gray-400 text-sm">
          <p>📧 gayathrijacobsenger@gmail.com</p>
          <p>📞 701-690-8269</p>
          <p>🔗 LinkedIn: linkedin.com/in/gayathrisenger</p>
        </div>

        <a
          href="mailto:gayathrijacobsenger@gmail.com"
          className="inline-block mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
        >
          Send Email
        </a>

      </div>
    </section>
  );
};

export default Contact;