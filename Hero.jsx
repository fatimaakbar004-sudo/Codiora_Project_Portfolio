import avatar from "../Codiora_Internship/images/avatar.jpg"
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
     {/* Background Image */}
<div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=2000&q=80')",
  }}
/>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Content Wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-6">
            {/* Role */}
            <p className="text-[#4169E1] font-semibold tracking-wide text-lg">
              Frontend Developer
            </p>

            {/* Heading */}
            <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-[#4169E1]">Fatima Akbar</span>
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
              Passionate about building responsive, user-friendly, and modern
              web applications using React, Tailwind CSS, and JavaScript.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#contact"
                className="
                  px-7 py-3
                  bg-[#4169E1]
                  text-white
                  rounded-lg
                  font-medium
                  shadow-md
                  hover:bg-[#27408B]
                  hover:shadow-lg
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                "
              >
                Hire Me
              </a>

              <a
                href="#projects"
                className="
                  px-7 py-3
                  border border-[#4169E1]
                  text-[#4169E1]
                  rounded-lg
                  font-medium
                  hover:bg-[#4169E1]
                  hover:text-white
                  hover:shadow-md
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                "
              >
                Projects
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src={avatar}
                alt="Profile"
                className="
                  w-72 h-72
                  sm:w-80 sm:h-80
                  lg:w-[420px] lg:h-[420px]
                  rounded-full
                  object-cover
                  border-4 border-[#4169E1]
                  shadow-2xl
                  transition-transform duration-300
                  hover:scale-105
                "
              />

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full blur-3xl opacity-20 bg-[#4169E1] -z-10" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;