import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const education = [
  {
    institution: "Lovely Professional University",
    degree: "B.Tech — CSE",
    score: "CGPA: 7.97",
    period: "2023 – Present",
  },
  {
    institution: "Mount Carmel Sr. Sec. School",
    degree: "12th — 89.5%",
    score: "",
    period: "2022 – 2023",
  },
  {
    institution: "Mount Carmel Sr. Sec. School",
    degree: "10th — 95%",
    score: "",
    period: "2020 – 2021",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">Education</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-10">
            Academic Background
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              className="card-elevated p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-3">
                <GraduationCap size={20} />
              </div>
              <h3 className="font-display font-semibold text-heading mb-1">{edu.institution}</h3>
              <p className="text-sm text-primary font-medium">{edu.degree}</p>
              {edu.score && <p className="text-sm font-semibold text-heading mt-1">{edu.score}</p>}
              <p className="text-xs text-muted-foreground mt-1">{edu.period}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
