const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0b1220]/80 backdrop-blur border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-white font-bold text-xl">
          Gayathri.dev
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          {["about", "skills", "experience", "projects", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="hover:text-white transition"
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;