import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const contacts = [
  { icon: Mail, label: "Email", value: "1206gursimran@gmail.com", href: "mailto:1206gursimran@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 88727 92558", href: "tel:+918872792558" },
  { icon: Linkedin, label: "LinkedIn", value: "simran-k06", href: "https://www.linkedin.com/in/simran-k06" },
  { icon: Github, label: "GitHub", value: "Gursimrankaur0612", href: "https://www.github.com/Gursimrankaur0612" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wide mb-2">Contact</p>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Let's Connect
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            I'm always open to discussing new opportunities, projects, or just having a chat about tech.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {contacts.map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith("http") ? "_blank" : undefined}
              rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="card-elevated p-5 text-center hover:shadow-md hover:border-primary/30 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="mx-auto p-3 rounded-full bg-primary/10 text-primary w-fit mb-3 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <contact.icon size={20} />
              </div>
              <p className="text-xs text-muted-foreground mb-1">{contact.label}</p>
              <p className="text-sm font-medium text-heading">{contact.value}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
