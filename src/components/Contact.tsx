import { useTheme } from "../context/ThemeContext";

const Contact = () => {
  const { isDark } = useTheme();

  return (
    <section id="contact" className="space-y-12 py-8 animate-slide-up">
      <h2 className="text-4xl font-bold gradient-text">📬 Get In Touch</h2>

      <div className="relative group">
        {/* Gradient Border Background */}
        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-cyan-400 to-blue-600 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300" />

        <div className={`relative p-8 rounded-2xl space-y-6 transition-colors duration-300 ${isDark ? "bg-[#0A0E28] border border-yellow-400/20" : "bg-white/95 border border-slate-200 shadow-sm"}`}>
          <p className={`text-lg leading-relaxed ${isDark ? "text-gray-300" : "text-slate-700"}`}>
            Let's connect and build something amazing together! 🚀
          </p>

          <div className="space-y-4">
            {[
              {
                icon: "📧",
                label: "Email",
                value: "gayathrijacobsenger@gmail.com",
                href: "mailto:gayathrijacobsenger@gmail.com",
              },
              {
                icon: "📞",
                label: "Phone",
                value: "701-690-8269",
                href: "tel:7016908269",
              },
              {
                icon: "🔗",
                label: "LinkedIn",
                value: "linkedin.com/in/gayathrisenger",
                href: "https://linkedin.com/in/gayathrisenger",
              },
            ].map((contact) => (
              <a
                key={contact.label}
                href={contact.href}
                className={`group/contact flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${isDark ? "bg-gradient-to-r from-blue-500/10 to-cyan-500/10 hover:from-blue-500/20 hover:to-cyan-500/20 border border-yellow-400/20 hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-500/20" : "bg-slate-50 border border-slate-200 hover:bg-slate-100"}`}
              >
                <span className="text-2xl">{contact.icon}</span>
                <div className="flex-grow">
                  <p className={`text-sm ${isDark ? "text-gray-400" : "text-slate-600"}`}>{contact.label}</p>
                  <p className={`font-semibold transition-colors ${isDark ? "text-white group-hover/contact:text-yellow-400" : "text-slate-900 group-hover/contact:text-blue-600"}`}>
                    {contact.value}
                  </p>
                </div>
                <span className={`transition-colors ${isDark ? "text-gray-400 group-hover/contact:text-yellow-400" : "text-slate-600 group-hover/contact:text-blue-600"}`}>
                  →
                </span>
              </a>
            ))}
          </div>

          <a
            href="mailto:gayathrijacobsenger@gmail.com"
            className="group/btn inline-flex mx-auto mt-6 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50 hover:scale-[1.02] text-center text-sm"
          >
            <span className="flex items-center justify-center gap-2">
              Send Me an Email
              <span className="group-hover/btn:translate-x-1 transition-transform">
                ✉️
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
