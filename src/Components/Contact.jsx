import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_vuxt33h";
const TEMPLATE_ID = "template_ws5nr38";
const PUBLIC_KEY = "qD0CS69kdq_g2UxHr";

function Contact() {
  const form = useRef();

const [loading, setLoading] = useState(false);
const [status, setStatus] = useState({
  type: "",
  message: "",
});

const handleSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);
  setStatus({ type: "", message: "" });

  try {
    await emailjs.sendForm(
      SERVICE_ID,
      TEMPLATE_ID,
      form.current,
      { publicKey: PUBLIC_KEY }
    );

    setStatus({
      type: "success",
      message: "Message sent successfully!",
    });

    form.current.reset();

  } catch (error) {
    console.error("EmailJS error:", error);

    setStatus({
      type: "error",
      message: "Message could not be sent. Please try again.",
    });

  } finally {
    setLoading(false);
  }
};
  return (
    <section
      id="contact"
      className="w-full bg-[#080D18] text-white py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-20">
          <p className="text-blue-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Get In Touch
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Let's Start a <span className="text-blue-400">Conversation</span>
          </h2>

          <p className="text-gray-400 text-sm sm:text-base mt-5 leading-relaxed">
            Have a project in mind or want to work together?
            Feel free to reach out. I'd be happy to hear about your idea.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

          {/* Left Side - Contact Information */}
          <div className="bg-[#0D1525] border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10">

            <h3 className="text-2xl font-semibold mb-4">
              Let's Connect
            </h3>

            <p className="text-gray-400 text-sm leading-relaxed mb-10">
              I'm open to discussing frontend development projects,
              website ideas, and opportunities to collaborate.
            </p>

            {/* Contact Details */}
            <div className="space-y-7">

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center
                rounded-xl bg-blue-500/10 text-blue-400 text-xl">
                  <i className="ri-mail-line"></i>
                </div>

                <div>
                  <p className="text-sm text-gray-400 mb-1">Email</p>
                  <a
                    href="mailto:your-email@example.com"
                    className="text-white text-sm sm:text-base hover:text-blue-400 transition-colors"
                  >
                    your-email@example.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center
                rounded-xl bg-blue-500/10 text-blue-400 text-xl">
                  <i className="ri-map-pin-line"></i>
                </div>

                <div>
                  <p className="text-sm text-gray-400 mb-1">Location</p>
                  <p className="text-white text-sm sm:text-base">
                    India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 flex items-center justify-center
                rounded-xl bg-blue-500/10 text-blue-400 text-xl">
                  <i className="ri-global-line"></i>
                </div>

                <div>
                  <p className="text-sm text-gray-400 mb-1">Availability</p>
                  <p className="text-white text-sm sm:text-base">
                    Open to Frontend Projects
                  </p>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="text-sm text-gray-400 mb-5">
                Find me on
              </p>

              <div className="flex items-center gap-4">

                <a
                  href="https://github.com/your-username"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 flex items-center justify-center
                  rounded-xl bg-white/5 border border-white/10
                  text-gray-300 text-xl hover:bg-blue-600
                  hover:text-white hover:border-blue-600 transition-all"
                >
                  <i className="ri-github-line"></i>
                </a>

                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="w-11 h-11 flex items-center justify-center
                  rounded-xl bg-white/5 border border-white/10
                  text-gray-300 text-xl hover:bg-blue-600
                  hover:text-white hover:border-blue-600 transition-all"
                >
                  <i className="ri-linkedin-line"></i>
                </a>

              </div>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <form
          ref={form}
            onSubmit={handleSubmit}
            className="bg-[#0D1525] border border-white/10 rounded-2xl
            p-6 sm:p-8 md:p-10"
          >

            <h3 className="text-2xl font-semibold mb-2">
              Send Me a Message
            </h3>

            <p className="text-gray-400 text-sm mb-8">
              Tell me a little about your project.
            </p>

            <div className="space-y-6">

              {/* Name */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Your Name
                </label>

                <input
                name="user_name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#080D18] border border-white/10
                  rounded-xl px-4 py-3 text-sm text-white
                  placeholder:text-gray-500 outline-none
                  focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Email Address
                </label>

                <input
                name="user_email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#080D18] border border-white/10
                  rounded-xl px-4 py-3 text-sm text-white
                  placeholder:text-gray-500 outline-none
                  focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Subject
                </label>

                <input
                name="subject"
                  type="text"
                  placeholder="What is your project about?"
                  required
                  className="w-full bg-[#080D18] border border-white/10
                  rounded-xl px-4 py-3 text-sm text-white
                  placeholder:text-gray-500 outline-none
                  focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Message
                </label>

                <textarea
                name="message"
                  rows="5"
                  placeholder="Tell me about your idea..."
                  required
                  className="w-full bg-[#080D18] border border-white/10
                  rounded-xl px-4 py-3 text-sm text-white
                  placeholder:text-gray-500 outline-none resize-none
                  focus:border-blue-500 transition-colors"
                ></textarea>
              </div>
 {status.message && (
  <p
    role="status"
    className={`text-sm ${
      status.type === "success"
        ? "text-green-400"
        : "text-red-400"
    }`}
  >
    {status.message}
  </p>
)}
              {/* Submit Button */}
              <button
  type="submit"
  disabled={loading}
  className="w-full flex items-center justify-center gap-2
  bg-blue-600 hover:bg-blue-500 text-white
  font-medium text-sm px-6 py-3.5 rounded-xl
  transition-all duration-300 disabled:opacity-50
  disabled:cursor-not-allowed"
>
  {loading ? "Sending..." : "Send Message"}
  <i className="ri-send-plane-line"></i>
</button>

            </div>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
