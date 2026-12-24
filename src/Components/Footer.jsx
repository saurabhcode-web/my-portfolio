
const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="w-full bg-[#060A12] text-white border-t border-white/10">

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-14 pb-8">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-12">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-2xl font-bold tracking-tight"
            >
              Saurabh<span className="text-blue-400">.</span>
            </a>

            <p className="text-gray-400 text-sm leading-relaxed mt-5 max-w-sm">
              Frontend developer focused on building modern,
              responsive, and user-friendly web experiences.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-7">

              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center
                rounded-lg bg-white/5 border border-white/10
                text-gray-300 text-lg hover:bg-blue-600
                hover:text-white hover:border-blue-600 transition-all"
              >
                <i className="ri-github-line"></i>
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center
                rounded-lg bg-white/5 border border-white/10
                text-gray-300 text-lg hover:bg-blue-600
                hover:text-white hover:border-blue-600 transition-all"
              >
                <i className="ri-linkedin-line"></i>
              </a>

              <a
                href="mailto:your-email@example.com"
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center
                rounded-lg bg-white/5 border border-white/10
                text-gray-300 text-lg hover:bg-blue-600
                hover:text-white hover:border-blue-600 transition-all"
              >
                <i className="ri-mail-line"></i>
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-semibold mb-6">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm text-gray-400
                  hover:text-blue-400 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-semibold mb-6">
              Let's Connect
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Have an idea or project? Let's create something useful together.
            </p>

            <a
              href="mailto:your-email@example.com"
              className="inline-flex items-center gap-2
              text-blue-400 text-sm font-medium
              hover:text-blue-300 transition-colors"
            >
              Get in Touch
              <i className="ri-arrow-right-up-line"></i>
            </a>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-7
        flex flex-col sm:flex-row items-center
        justify-between gap-4">

          <p className="text-gray-500 text-xs sm:text-sm text-center">
            © {new Date().getFullYear()} Saurabh. All rights reserved.
          </p>

          <a
            href="#home"
            className="flex items-center gap-2 text-gray-400
            text-sm hover:text-blue-400 transition-colors"
          >
            Back to Top
            <i className="ri-arrow-up-line"></i>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
