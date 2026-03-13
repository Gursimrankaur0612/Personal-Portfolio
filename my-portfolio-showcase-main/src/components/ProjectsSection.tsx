import { motion } from "framer-motion";
import { Cloud, Search, Brain } from "lucide-react";
import projectCloudImg from "@/assets/project-cloud-storage.jpg";
import projectIpImg from "@/assets/project-ip-finder.jpg";
import projectMealImg from "@/assets/project-meal-planner.jpg";

const projects = [
  {
    icon: Cloud,
    image: projectCloudImg,
    title: "Cloud File Storage System",
    date: "Apr 2025",
    description:
      "Secure cloud-based file storage and management using a serverless architecture with high availability, auto-scaling, and cost-efficient operation.",
    tech: ["AWS S3", "Lambda", "API Gateway", "DynamoDB", "CloudWatch", "IAM"],
  },
  {
    icon: Search,
    image: projectIpImg,
    title: "IP Address Finder using Splay Tree",
    date: "Jul 2025",
    description:
      "Efficient IP address lookup and categorization system using a self-adjusting splay tree data structure with a Python GUI for dynamic IP management.",
    tech: ["Python", "Tkinter", "Splay Tree"],
  },
  {
    icon: Brain,
    image: projectMealImg,
    title: "AI Meal Planner",
    date: "Mar 2025",
    description:
      "Personalized meal and diet plans for diabetic patients using AI-based logic to analyze dietary requirements and generate structured plans.",
    tech: ["Python", "AI Logic", "Data Processing"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">Projects</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-10">
            Featured Work
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="card-elevated flex flex-col group hover:shadow-md transition-shadow overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              {/* Project Image */}
              <div className="h-44 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-muted-foreground mb-1">{project.date}</p>
                <h3 className="font-display font-semibold text-lg mb-3 text-heading group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-body leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md text-xs font-medium bg-secondary text-secondary-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
