
const projectsData = [
  {
    id: 1,
    title: "TechSphere",
    category: "E-Commerce Website",
    description:
      "A modern e-commerce experience built with React. Includes product browsing, category filtering, search functionality, product details, and a responsive interface.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    liveLink: "#",
    githubLink: "#",
    status: "In Progress",
  },
  {
    id: 2,
    title: "Business Website",
    category: "Web Development",
    description:
      "A clean and responsive business website designed to present services, build trust, and help businesses connect with their customers.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    liveLink: "#",
    githubLink: "#",
    status: "Coming Soon",
  },
  {
    id: 3,
    title: "Landing Page",
    category: "UI Development",
    description:
      "A modern landing page focused on clean layouts, responsive design, clear content, and a smooth user experience.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveLink: "#",
    githubLink: "#",
    status: "Coming Soon",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="w-full bg-[#080D18] text-white py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-20">
          <p className="text-blue-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            My Work
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Projects I've <span className="text-blue-400">Built</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-5 leading-relaxed">
            A collection of projects where I turn ideas into practical
            web experiences through problem-solving and development.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group bg-[#0D1525] border border-white/10 rounded-2xl overflow-hidden
              hover:border-blue-500/50 hover:-translate-y-1
              transition-all duration-300"
            >

              {/* Project Image */}
              <div className="relative h-52 sm:h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="w-full h-full object-cover
                  group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080D18]/70 to-transparent"></div>

                <span className="absolute top-4 right-4 text-xs font-medium
                bg-[#080D18]/90 text-blue-300 border border-blue-400/20
                px-3 py-1.5 rounded-full">
                  {project.status}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-5 sm:p-6">

                <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  {project.category}
                </p>

                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed min-h-[100px]">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-gray-300 bg-white/5
                      border border-white/10 px-3 py-1.5 rounded-lg"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center gap-5 mt-7 pt-5 border-t border-white/10">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium
                    text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <i className="ri-external-link-line"></i>
                    Live Demo
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium
                    text-gray-300 hover:text-white transition-colors"
                  >
                    <i className="ri-github-line"></i>
                    Source Code
                  </a>

                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
