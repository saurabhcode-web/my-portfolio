
const Hero = () => {
  return (
    <section
      id="home"
      className="w-full min-h-[calc(100vh-80px)] bg-[#080B14] text-white flex items-center px-5 sm:px-8 lg:px-12 py-16 lg:py-20"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-center">

        {/* Left Content */}
        <div className="flex flex-col items-start">

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-7">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            Frontend Developer
          </span>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.15] tracking-tight">
            Building Digital
            <span className="block mt-2">
              Experiences That
            </span>
            <span className="block mt-2 text-blue-500">
              Matter.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
            Hi, I'm Saurabh. I build modern, responsive and
            user-friendly web experiences using React,
            JavaScript and Tailwind CSS.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-normal items-center gap-4 mt-9">

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 shadow-lg shadow-blue-600/20"
            >
              View My Work
              <i className="ri-arrow-right-up-line text-lg"></i>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-white/15 hover:border-blue-500/60 hover:bg-blue-500/10 text-white font-semibold transition-all duration-300"
            >
              Contact Me
              <i className="ri-mail-line text-lg"></i>
            </a>

          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-12">

            <span className="text-sm text-slate-500">
              Find me on
            </span>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-xl text-slate-400 hover:text-blue-400 transition-colors border rounded-full flex items-center px-1 "
            >
              <i className="ri-github-fill"></i>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-xl text-slate-400 hover:text-blue-400 transition-colors border rounded-full flex items-center px-1"
            >
              <i className="ri-linkedin-box-fill"></i>
            </a>

          </div>
        </div>

        {/* Right Visual */}
        <div className="relative w-full max-w-xl mx-auto">

          {/* Background Glow */}
          <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full"></div>

          {/* Code Card */}
          <div className="relative rounded-2xl border border-white/10 bg-[#111827] shadow-2xl shadow-black/40 overflow-hidden">

            {/* Card Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">

              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>

              <span className="text-xs text-slate-500">
                developer.jsx
              </span>

              <i className="ri-code-s-slash-line text-blue-400 text-xl"></i>
            </div>

            {/* Code Content */}
            <div className="p-5 sm:p-8 font-mono text-sm sm:text-base leading-8 overflow-x-auto">

              <p className="text-slate-500">// A little about me</p>

              <p className="mt-4">
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-400">developer</span>{" "}
                <span className="text-white">= {"{"}</span>
              </p>

              <div className="pl-5 sm:pl-8">

                <p>
                  <span className="text-slate-300">name:</span>{" "}
                  <span className="text-green-400">"Saurabh"</span>,
                </p>

                <p>
                  <span className="text-slate-300">role:</span>{" "}
                  <span className="text-green-400">"Frontend Developer"</span>,
                </p>

                <p>
                  <span className="text-slate-300">skills:</span>{" "}
                  <span className="text-yellow-400">[</span>
                </p>

                <div className="pl-5 sm:pl-8 text-green-400">
                  <p>"React",</p>
                  <p>"JavaScript",</p>
                  <p>"Tailwind CSS"</p>
                </div>

                <p className="text-yellow-400">],</p>

                <p>
                  <span className="text-slate-300">passion:</span>{" "}
                  <span className="text-green-400">"Building ideas"</span>
                </p>

              </div>

              <p className="text-white">{"}"}</p>

              <p className="mt-5 text-slate-500">
                // Always learning. Always building.
              </p>

              <p className="mt-3 text-blue-400">
                <span className="text-purple-400">export default</span>{" "}
                developer;
              </p>

            </div>

            {/* Card Footer */}
            <div className="flex items-center justify-between px-5 py-4 border-t border-white/10">

              <span className="text-xs text-slate-500">
                Built with React
              </span>

              <span className="flex items-center gap-2 text-xs text-blue-400">
                <i className="ri-flashlight-line"></i>
                Creative Developer
              </span>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
