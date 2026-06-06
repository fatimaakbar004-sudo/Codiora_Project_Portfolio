import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Weather App",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b",
    description:
      "A responsive weather application that provides real-time weather updates using external APIs.",
    tech: ["React", "API", "CSS"],
    github: "https://github.com/yourusername/weather-app",
    demo: "https://weather-app-demo.vercel.app",
  },
  {
    title: "Portfolio Website",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
    description:
      "A modern portfolio website built with React and Tailwind CSS showcasing projects and skills.",
    tech: ["React", "Tailwind", "Responsive"],
    github: "https://github.com/yourusername/portfolio",
    demo: "https://portfolio.vercel.app",
  },
  {
    title: "Landing Page",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    description:
      "A fully responsive business landing page with modern UI design and smooth user experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/yourusername/landing-page",
    demo: "https://landing-page-demo.vercel.app",
  },
];
function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-b from-[#F5F7FF] to-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#4169E1] font-semibold uppercase tracking-wider">
            My Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#27408B] mt-2">
            Featured Projects
          </h2>

          <div className="w-24 h-1 bg-[#4169E1] mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 max-w-2xl mx-auto text-slate-600">
            A collection of projects demonstrating my skills in frontend
            development, responsive design, and modern web technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                border
                border-blue-100
                hover:shadow-2xl
                hover:-translate-y-3
                transition-all
                duration-300
              "
            >
              {/* Project Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#27408B] mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((item, idx) => (
                    <span
                      key={idx}
                      className="
                        px-3
                        py-1
                        text-sm
                        bg-[#EAF0FF]
                        text-[#4169E1]
                        rounded-full
                        font-medium
                      "
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  {/* GitHub Repository */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
      flex-1
      flex
      items-center
      justify-center
      gap-2
      bg-[#27408B]
      text-white
      py-3
      rounded-xl
      hover:bg-[#1d2f6f]
      transition
    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  {/* Live Demo */}
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
      flex-1
      flex
      items-center
      justify-center
      gap-2
      border-2
      border-[#4169E1]
      text-[#4169E1]
      py-3
      rounded-xl
      hover:bg-[#4169E1]
      hover:text-white
      transition
    "
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
