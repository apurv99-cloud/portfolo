import { ArrowDown, Download } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="
        min-h-screen
        flex items-center justify-center
        relative overflow-hidden
        bg-gradient-to-br
        from-slate-950
        via-slate-900
        to-slate-950
        text-white
      "
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE0YzQtNC40IDEwLTQuNCAxNCAwczQgMTAgMCAxNGMtNC40IDQtMTAgNC0xNCAwcy00LTEwIDAtMTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[650px] bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            <span className="text-white">Hi, I'm Apurva</span>
          </h1>

          {/* Role */}
          <p className="text-xl md:text-2xl font-medium text-slate-300 mb-5 tracking-wide">
            Backend Engineer • Cloud • DevOps
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Building scalable backend systems, cloud-native applications, and
            real-time architectures with a strong focus on performance,
            reliability, and modern system design.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            {/* Resume Button */}
            <a
              href="/Apurva_resume.pdf"
              download
              className="
                flex items-center gap-2
                px-8 py-4
                rounded-full
                border border-white/15
                bg-white/10
                backdrop-blur-md
                text-white
                font-semibold text-lg
                hover:bg-white
                hover:text-slate-900
                transition-all duration-300
                shadow-lg
              "
            >
              <Download size={20} />
              Resume
            </a>

            {/* Contact Button */}
            <button
              onClick={scrollToContact}
              className="
                group
                bg-white text-slate-900
                px-8 py-4
                rounded-full
                font-semibold text-lg
                hover:bg-cyan-400 hover:text-white
                transition-all duration-300
                transform hover:scale-105
                shadow-xl hover:shadow-2xl
              "
            >
              Get In Touch
              <ArrowDown
                className="
                  inline-block ml-2
                  group-hover:translate-y-1
                  transition-transform
                "
                size={20}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-slate-500" size={30} />
      </div>
    </section>
  );
}
