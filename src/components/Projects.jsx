import { ExternalLink, Github } from "lucide-react";
import flight from "../assets/flight.png";
import Antariks from "../assets/Antariks.png";
import onlinelo from "../assets/onlinelo.png";
export default function Projects() {
  const projects = [
    {
      title: "Flight-Prediction App",
      description:
        "A machine learning-powered web application that predicts flight delays and status based on real-time and historical data.",
      tech: ["React", "Docker", "MongoDB", "Flask"],
      // gradient: "from-violet-400 to-purple-500",
      image: flight,
      codeLink: "https://github.com/apurv99-cloud/FlightPrediction",
      demoLink: "https://flightprediction-1-bxbh.onrender.com",
    },
    {
      title: "Space-Weather",
      description:
        "Built a real-time space weather monitoring system that fetches and analyzes live solar event data, evaluates alert severity, and delivers instant notifications for potential communication and navigation disruptions.",
      tech: ["Java", "SpringBoot", "Docker", "REST APIs", "NOAA APIs"],
      // gradient: "from-cyan-400 to-blue-500",
      image: Antariks,
      codeLink: "https://github.com/apurv99-cloud/Space-Weather-Monitoring-System",
      demoLink: "https://space-weather-monitoring-system.vercel.app/",
    },
    {
      title: "OnlineLo - Ecom",
      description:
        "Built a secure full-stack e-commerce platform with real-time authentication and role-based access control, supporting both traditional login and OAuth-based social authentication while delivering seamless product browsing and API-driven user interactions.",
      tech: ["React", "SpringBoot", "PostgreSQL", "REST APIs", "OAuth", "Docker"],
      // gradient: "from-emerald-400 to-teal-500",
      image: onlinelo,
      codeLink: "https://github.com/apurv99-cloud/OnlineLo-Ecommerce-Platform",
      // demoLink: "https://analytics.demo.com",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-6 text-slate-900">
            Featured Projects
          </h2>
          <p className="text-xl text-center text-slate-600 mb-16 max-w-3xl mx-auto">
            A selection of projects that showcase my skills and passion for
            building exceptional web experiences.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-200"
              >
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title + " screenshot"}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-slate-900">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-600 hover:text-cyan-500 transition-colors font-medium"
                    >
                      <Github size={20} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-600 hover:text-cyan-500 transition-colors font-medium"
                    >
                      <ExternalLink size={20} />
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
