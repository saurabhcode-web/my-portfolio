
const About = () => {
  const highlights = [
    {
      icon: "ri-code-s-slash-line",
      title: "Clean Code",
      description: "Writing structured and maintainable code."
    },
    {
      icon: "ri-lightbulb-flash-line",
      title: "Problem Solving",
      description: "Turning ideas into practical solutions."
    },
    {
      icon: "ri-layout-masonry-line",
      title: "Responsive Design",
      description: "Building interfaces for every screen."
    },
    {
      icon: "ri-rocket-line",
      title: "Continuous Learning",
      description: "Always exploring and improving my skills."
    }
  ];

  return (
    <section
      id="about"
      className="w-full bg-[#080B14] text-white px-5 sm:px-8 lg:px-12 py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="mb-14 md:mb-20">
          <span className="text-blue-400 text-sm font-semibold tracking-[0.25em] uppercase">
            About Me
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 tracking-tight">
            Getting to Know
            <span className="text-blue-500"> Me.</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl leading-relaxed text-base sm:text-lg">
            A little about my journey, my mindset, and
            the way I approach development.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left: Introduction */}
          <div className="space-y-6">

            <h3 className="text-2xl sm:text-3xl font-semibold leading-snug">
              I enjoy turning ideas into
              <span className="text-blue-400"> digital experiences.</span>
            </h3>

            <p className="text-slate-400 leading-8 text-base sm:text-lg">
              Hi, I'm Saurabh, a frontend developer passionate
              about building modern and user-friendly web
              experiences.
            </p>

            <p className="text-slate-400 leading-8 text-base sm:text-lg">
              I enjoy exploring how things work, solving
              problems through code, and transforming
              creative ideas into functional interfaces.
              My focus is on writing clean code and creating
              responsive designs that work across devices.
            </p>

            <p className="text-slate-400 leading-8 text-base sm:text-lg">
              I'm continuously learning, experimenting with
              new technologies, and improving my development
              skills by building real-world projects.
            </p>

            {/* Developer Focus */}
            <div className="flex flex-wrap gap-3 pt-3">
              {["React", "JavaScript", "Tailwind CSS", "Problem Solving"].map(
                (item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full text-sm text-blue-300 bg-blue-500/10 border border-blue-500/20"
                  >
                    {item}
                  </span>
                )
              )}
            </div>

          </div>

          {/* Right: Developer Highlights */}
          <div className="relative">

            {/* Background Glow */}
            <div className="absolute inset-0 bg-blue-600/10 blur-[90px] rounded-full"></div>

            <div className="relative bg-[#111827] border border-white/10 rounded-2xl p-5 sm:p-8 shadow-2xl shadow-black/30">

              {/* Card Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">

                <div>
                  <span className="text-slate-500 text-xs uppercase tracking-widest">
                    Developer Profile
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold mt-2">
                    My Approach
                  </h3>
                </div>

                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <i className="ri-user-code-line text-2xl text-blue-400"></i>
                </div>

              </div>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">

                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-[#080B14] border border-white/5 hover:border-blue-500/40 transition-all duration-300"
                  >
                    <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 text-xl mb-4">
                      <i className={item.icon}></i>
                    </div>

                    <h4 className="text-white font-semibold mb-2">
                      {item.title}
                    </h4>

                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}

              </div>

              {/* Card Footer */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>

                <p className="text-sm text-slate-400">
                  Always learning. Always building.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
