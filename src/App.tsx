import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
      isDark 
        ? "bg-[#0A0E28] text-gray-200" 
        : "bg-gray-50 text-gray-900"
    }`}>
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-50 overflow-hidden">
        {isDark ? (
          <>
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-700/20 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "2s" }}
            />
            <div
              className="absolute bottom-0 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "4s" }}
            />
          </>
        ) : (
          <>
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute top-1/3 right-0 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "2s" }}
            />
            <div
              className="absolute bottom-0 left-1/4 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "4s" }}
            />
          </>
        )}
      </div>

      <Navbar />

      <main className="max-w-6xl mx-auto px-6 space-y-32 py-12 relative z-10">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;