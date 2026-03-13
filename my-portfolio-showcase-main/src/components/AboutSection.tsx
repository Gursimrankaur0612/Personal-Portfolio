import { motion } from "framer-motion";
import { MapPin, GraduationCap, Code } from "lucide-react";

const facts = [
  { icon: MapPin, label: "Location", value: "Punjab, India" },
  { icon: GraduationCap, label: "Education", value: "B.Tech CSE, LPU" },
  { icon: Code, label: "Focus", value: "Cloud & DSA" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">About Me</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
            My Journey
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {facts.map((fact, i) => (
            <motion.div
              key={fact.label}
              className="card-elevated p-6 flex items-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <fact.icon size={22} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{fact.label}</p>
                <p className="font-semibold text-heading">{fact.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="card-elevated p-8 md:p-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="text-body leading-relaxed mb-4">
            I'm Gursimran Kaur, a B.Tech Computer Science student at Lovely Professional University 
            with a CGPA of 7.97. I'm passionate about cloud computing, building efficient systems, 
            and solving complex problems using data structures and algorithms.
          </p>
          <p className="text-body leading-relaxed">
            My journey in tech spans cloud-based architectures with AWS, algorithm design with Python,
            and AI-powered applications. I thrive at the intersection of practical engineering and 
            innovative problem-solving — always eager to learn, build, and contribute to impactful projects.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
