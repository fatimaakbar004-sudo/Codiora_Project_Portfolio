import {
  FaUser,
  FaGraduationCap,
  FaBullseye,
  FaLaptopCode,
} from "react-icons/fa";

const aboutData = [
  {
    title: "Introduction",
    text: "Dedicated Frontend Developer passionate about building responsive, user-friendly, and visually appealing web applications that deliver exceptional user experiences.",
    icon: <FaUser />,
  },
  {
    title: "Education",
    text: "Bachelor's in Software Engineering (2025–2029) with a strong foundation in programming, software development, and modern web technologies.",
    icon: <FaGraduationCap />,
  },
  {
    title: "Career Goals",
    text: "Aspiring Full-Stack Developer focused on creating impactful digital products while continuously learning and adapting to emerging technologies.",
    icon: <FaBullseye />,
  },
  {
    title: "Tech Interests",
    text: "React.js, Tailwind CSS, UI/UX Design, Artificial Intelligence, Cloud Computing, and Web Performance Optimization.",
    icon: <FaLaptopCode />,
  },
];

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white to-[#F5F7FF]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[#4169E1] font-semibold tracking-wider uppercase">
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#27408B] mt-2">
            About Me
          </h2>

          <div className="w-24 h-1 bg-[#4169E1] mx-auto mt-4 rounded-full"></div>

          <p className="mt-6 max-w-2xl mx-auto text-slate-600">
            Passionate about designing and developing modern web
            applications that combine performance, functionality,
            and exceptional user experience.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {aboutData.map((item, index) => (
            <div
              key={index}
              className="
                bg-white
                border
                border-blue-100
                rounded-2xl
                p-8
                shadow-md
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div
                className="
                  w-14
                  h-14
                  rounded-xl
                  bg-[#EAF0FF]
                  flex
                  items-center
                  justify-center
                  text-[#4169E1]
                  text-2xl
                  mb-6
                "
              >
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-[#27408B] mb-4">
                {item.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default About;