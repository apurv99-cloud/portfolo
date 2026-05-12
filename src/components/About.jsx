import {
  Code2,
  Palette,
  Rocket,
  Server,
  Database,
  Cloud,
  Wrench,
  Monitor,
} from "lucide-react";

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description:
        "Building scalable web applications using MERN Stack, Spring Boot, Java, Python, and modern backend architectures.",
    },

    {
      icon: Server,
      title: "Backend Engineering",
      description:
        "Developing secure REST APIs, WebSocket-based real-time systems, microservices, and authentication using Spring Security.",
    },

    {
      icon: Database,
      title: "Database Management",
      description:
        "Working with PostgreSQL, MySQL, and MongoDB for optimized data modeling, querying, and persistence handling.",
    },

    {
      icon: Cloud,
      title: "DevOps & Cloud",
      description:
        "Containerizing and deploying applications using Docker, Kubernetes, AWS EC2, and modern CI/CD workflows.",
    },

    {
      icon: Wrench,
      title: "Tools & Platforms",
      description:
        "Experienced with Git, GitHub, Postman, IntelliJ IDEA, VS Code, and collaborative development workflows.",
    },

    {
      icon: Monitor,
      title: "System Design",
      description:
        "Designing scalable backend systems with layered architecture, real-time communication, and cloud-ready deployment strategies.",
    },

    {
      icon: Palette,
      title: "UI/UX Design",
      description:
        "Creating clean and modern user interfaces using Figma and Canva with a focus on usability and minimal aesthetics.",
    },

    {
      icon: Rocket,
      title: "Performance",
      description:
        "Optimizing applications for scalability, responsiveness, and seamless experiences across devices and environments.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-6 text-slate-900">
            About Me
          </h2>

          <p className="text-xl text-center text-slate-600 mb-16 max-w-4xl mx-auto leading-relaxed">
            I'm a backend-focused full-stack developer passionate about building
            scalable web applications, real-time systems, and cloud-ready
            architectures. I enjoy transforming complex problems into modern,
            efficient, and user-friendly digital solutions.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 hover:from-cyan-50 hover:to-blue-50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border border-slate-200"
              >
                <div className="bg-gradient-to-br from-cyan-400 to-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <skill.icon className="text-white" size={30} />
                </div>

                <h3 className="text-xl font-bold mb-4 text-slate-900 leading-snug">
                  {skill.title}
                </h3>

                <p className="text-slate-600 leading-relaxed text-sm">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
