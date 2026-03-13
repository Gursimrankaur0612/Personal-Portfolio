import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-32">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm">
              Hello, I'm
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6">
              Gursimran
              <br />
              <span className="text-primary">Kaur</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed">
              B.Tech CSE student at Lovely Professional University passionate about
              cloud computing, data structures, and building intelligent solutions.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Get In Touch
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 border border-border px-7 py-3.5 rounded-lg font-medium text-foreground hover:bg-secondary transition-colors"
              >
                View Projects
              </a>
              <a
                href="/Gursimran_Kaur_Resume.docx"
                download
                className="inline-flex items-center gap-2 border border-primary/30 bg-primary/5 px-7 py-3.5 rounded-lg font-medium text-primary hover:bg-primary/10 transition-colors"
              >
                <Download size={18} />
                Resume
              </a>
            </div>

            <div className="flex items-center gap-5">
              <a
                href="https://www.linkedin.com/in/simran-k06"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="https://www.github.com/Gursimrankaur0612"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github size={22} />
              </a>
              <a
                href="mailto:1206gursimran@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail size={22} />
              </a>
            </div>
          </motion.div>

          {/* Profile Photo */}
          <motion.div
            className="shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-4 border-primary/20 shadow-xl shadow-primary/10">
              <img
                src={profilePhoto}
                alt="Gursimran Kaur"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={20} className="text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
