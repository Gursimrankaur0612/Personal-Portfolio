import { motion } from "framer-motion";
import { Briefcase, Award } from "lucide-react";

const training = {
  title: "Centre for Professional Enhancement",
  subtitle: "Mastering Data Structures and Algorithms — LPU",
  date: "Jun 2025 – Jul 2025",
};

const certifications = [
  { title: "Advanced Computer Networks", org: "NPTEL", date: "Feb 2025" },
  { title: "Machine Learning Terminology and Process", org: "AWS Training", date: "Mar 2024" },
  { title: "Mastering in C: Basic to Beyond", org: "CSE Pathshala", date: "Feb 2024" },
  { title: "Learn Python Programming: Beginner to Master", org: "Udemy", date: "Jan 2024" },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">Experience</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-10">
            Training & Certifications
          </h2>
        </motion.div>

        {/* Training */}
        <motion.div
          className="card-elevated p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary">
              <Briefcase size={22} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg text-heading">{training.title}</h3>
              <p className="text-sm text-primary">{training.subtitle}</p>
              <p className="text-xs text-muted-foreground mt-1">{training.date}</p>
            </div>
          </div>
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              className="card-elevated p-5 flex items-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
                <Award size={18} />
              </div>
              <div>
                <h4 className="font-medium text-sm text-heading">{cert.title}</h4>
                <p className="text-xs text-primary">{cert.org}</p>
                <p className="text-xs text-muted-foreground">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
