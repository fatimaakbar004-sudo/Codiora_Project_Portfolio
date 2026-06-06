import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaGithub,
} from "react-icons/fa";

import { IoLogoJavascript } from "react-icons/io5";

function Skills() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 /> },
    { name: "CSS3", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <IoLogoJavascript /> },
    { name: "React", icon: <FaReact /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "Tailwind CSS", icon: "🌊" },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-[#1E3A8A]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center text-white mb-16">
          My Skills
        </h2>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="
                bg-white
                border border-gray-200
                p-8
                rounded-2xl
                shadow-md
                text-center
                hover:shadow-xl
                hover:-translate-y-2
                hover:border-[#1E3A8A]
                transition-all
                duration-300
                cursor-pointer
              "
            >
              {/* Icon */}
              <div className="text-5xl flex justify-center mb-4 text-[#1E3A8A]">
                {skill.icon}
              </div>

              {/* Skill Name */}
              <h3 className="font-semibold text-lg text-[#0F172A]">
                {skill.name}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;