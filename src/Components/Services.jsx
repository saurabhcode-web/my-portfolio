
const servicesData = [
  {
    id: 1,
    icon: "ri-layout-4-line",
    title: "Responsive Web Design",
    description:
      "Creating clean, modern, and responsive website layouts that provide a smooth experience across mobile, tablet, and desktop devices.",
    features: [
      "Mobile-friendly layouts",
      "Modern UI design",
      "Cross-device compatibility",
    ],
  },
  {
    id: 2,
    icon: "ri-code-s-slash-line",
    title: "Frontend Development",
    description:
      "Turning ideas and designs into interactive websites using modern frontend technologies and reusable components.",
    features: [
      "React development",
      "Reusable components",
      "Interactive interfaces",
    ],
  },
  {
    id: 3,
    icon: "ri-window-line",
    title: "Business Websites",
    description:
      "Building professional websites that help businesses showcase their services, establish an online presence, and connect with customers.",
    features: [
      "Business landing pages",
      "Service sections",
      "Contact interfaces",
    ],
  },
  {
    id: 4,
    icon: "ri-shopping-bag-3-line",
    title: "E-Commerce UI",
    description:
      "Developing user-friendly shopping interfaces where customers can explore products, search items, and browse categories.",
    features: [
      "Product listing pages",
      "Category filtering",
      "Shopping interfaces",
    ],
  },
  {
    id: 5,
    icon: "ri-refresh-line",
    title: "Website Redesign",
    description:
      "Improving existing website interfaces with cleaner layouts, better responsiveness, and a more consistent visual experience.",
    features: [
      "UI improvements",
      "Responsive updates",
      "Layout refinement",
    ],
  },
  {
    id: 6,
    icon: "ri-rocket-line",
    title: "Landing Page Development",
    description:
      "Creating focused landing pages that present products, services, or ideas with clear content and strong visual structure.",
    features: [
      "Hero sections",
      "Clear call-to-actions",
      "Modern page layouts",
    ],
  },
];

function Services() {
  return (
    <section
      id="services"
      className="w-full bg-[#080D18] text-white py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-20">
          <p className="text-blue-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            What I Offer
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Services I <span className="text-blue-400">Provide</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-5 leading-relaxed">
            I help turn ideas into modern, responsive, and user-friendly
            web experiences through thoughtful design and development.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">

          {servicesData.map((service) => (
            <div
              key={service.id}
              className="group bg-[#0D1525] border border-white/10
              rounded-2xl p-6 sm:p-7
              hover:border-blue-500/50 hover:-translate-y-1
              transition-all duration-300"
            >

              {/* Icon */}
              <div
                className="w-12 h-12 flex items-center justify-center
                rounded-xl bg-blue-500/10 text-blue-400 text-2xl mb-6
                group-hover:bg-blue-500 group-hover:text-white
                transition-all duration-300"
              >
                <i className={service.icon}></i>
              </div>

              {/* Service Title */}
              <h3 className="text-xl font-semibold mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-3 pt-5 border-t border-white/10">
                {service.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-gray-300"
                  >
                    <i className="ri-check-line text-blue-400 text-lg"></i>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 md:mt-20 text-center">
          <p className="text-gray-400 text-sm sm:text-base mb-5">
            Have a project in mind? Let's discuss your idea.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2
            bg-blue-600 hover:bg-blue-500
            text-white font-medium text-sm
            px-6 py-3 rounded-xl
            transition-all duration-300"
          >
            Let's Work Together
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Services;
