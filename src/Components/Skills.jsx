
const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: "ri-code-s-slash-line",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    title: "Backend Development",
    description: "Learning to build APIs and server-side applications.",
    icon: "ri-server-line",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Tools I use to build, manage, and improve projects.",
    icon: "ri-tools-line",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="w-full bg-[#080D18] text-white py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <p className="text-blue-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            My Expertise
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Skills & <span className="text-blue-400">Technologies</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-5 leading-relaxed">
            Technologies and tools I use to turn ideas into functional,
            responsive, and user-friendly web experiences.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="group bg-[#0D1525] border border-white/10 rounded-2xl p-6 sm:p-7
              hover:border-blue-500/50 hover:-translate-y-1
              transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center rounded-xl
              bg-blue-500/10 text-blue-400 text-2xl mb-6
              group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                <i className={group.icon}></i>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3">
                {group.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed mb-7">
                {group.description}
              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs sm:text-sm text-gray-300
                    bg-white/5 border border-white/10
                    px-3 py-2 rounded-lg
                    hover:text-blue-300 hover:border-blue-500/40
                    transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
