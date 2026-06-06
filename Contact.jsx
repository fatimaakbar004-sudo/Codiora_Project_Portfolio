function Contact() {
  return (
    <section id="contact" className="bg-[#1E3A8A] flex flex-col">

      <div className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          {/* Heading */}
          <h2 className="text-4xl font-bold text-center mb-4 text-white">
            Contact Me
          </h2>

          <p className="text-center text-white/80 mb-16">
            Let’s connect and build something amazing together
          </p>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Left Info Card */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 text-white shadow-lg">
              <h3 className="text-2xl font-semibold mb-6">
                Get In Touch
              </h3>

              <div className="space-y-4 text-white/90">
                <p>📧 fatimaakbar004@gmail.com</p>
                <p>💼 linkedin.com/in/fatima-akbar-45b7b33a6</p>
                <p>💻 github.com/fatimaakbar004-sudo</p>
              </div>
            </div>

            {/* Form Card */}
            <form className="bg-white rounded-2xl p-8 shadow-xl space-y-4">

              <h3 className="text-2xl font-semibold text-[#0F172A] mb-4">
                Send Message
              </h3>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]"
              />

              <button
                className="w-full bg-[#1E3A8A] text-white py-3 rounded-lg font-medium hover:bg-[#162D6B] transition-all duration-300"
              >
                Send Message
              </button>

            </form>

          </div>
        </div>
      </div>

      {/* Footer (FIXED) */}
      <footer className="w-full text-center py-6 bg-white text-black/80 border-t border-white/20">
        © 2026 Fatima Akbar. All Rights Reserved.
      </footer>

    </section>
  );
}

export default Contact;