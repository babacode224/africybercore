import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Code,
  BrainCircuit,
  Cloud,
  Lock,
  FileSearch,
  Laptop,
  Smartphone,
  BarChart3,
  Bot,
  Server,
  Database,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const serviceCategories = [
  {
    icon: ShieldCheck,
    title: "Cybersecurity Consulting",
    description:
      "Protect your organization with comprehensive security assessments and strategies tailored for Africa's digital landscape.",
    features: [
      "Penetration Testing & Vulnerability Assessment",
      "Security Architecture & Design",
      "Compliance & Regulatory Consulting",
      "Incident Response Planning",
    ],
    subServices: [
      { icon: Lock, label: "Threat Assessment" },
      { icon: FileSearch, label: "Security Audits" },
    ],
  },
  {
    icon: Code,
    title: "Custom Software Development",
    description:
      "Purpose-built software solutions designed to meet the unique requirements of African markets and businesses.",
    features: [
      "Enterprise Web Applications",
      "Mobile-First Solutions",
      "API Development & Integration",
      "Legacy System Modernization",
    ],
    subServices: [
      { icon: Laptop, label: "Web Platforms" },
      { icon: Smartphone, label: "Mobile Apps" },
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Data Solutions",
    description:
      "Harness the power of artificial intelligence and data analytics to drive informed decision-making and operational efficiency.",
    features: [
      "Machine Learning Models",
      "Predictive Analytics",
      "Natural Language Processing",
      "Data Pipeline Architecture",
    ],
    subServices: [
      { icon: BarChart3, label: "Analytics" },
      { icon: Bot, label: "AI Automation" },
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "Secure, scalable cloud solutions and infrastructure management optimized for the African digital environment.",
    features: [
      "Cloud Migration & Strategy",
      "Hybrid Infrastructure Design",
      "DevOps & CI/CD Pipelines",
      "Managed Hosting & Monitoring",
    ],
    subServices: [
      { icon: Server, label: "Cloud Hosting" },
      { icon: Database, label: "Data Storage" },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary"
          >
            Our Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-navy-foreground md:text-5xl"
          >
            Comprehensive technology solutions for African businesses
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-navy-foreground/70"
          >
            From security assessments to custom software and AI, we cover every
            stage of your digital transformation journey.
          </motion.p>
        </div>
      </section>

      {/* Service detail sections */}
      {serviceCategories.map((cat, index) => (
        <section
          key={cat.title}
          className={`py-20 md:py-28 ${index % 2 === 0 ? "bg-background" : "bg-muted/50"}`}
        >
          <div className="mx-auto max-w-7xl px-6">
            <div
              className={`grid items-center gap-12 lg:grid-cols-2 ${
                index % 2 !== 0 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={index % 2 !== 0 ? "lg:order-2" : ""}
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <cat.icon className="h-7 w-7 text-primary" />
                </div>
                <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground">
                  {cat.title}
                </h2>
                <p className="mb-6 leading-relaxed text-muted-foreground">{cat.description}</p>
                <ul className="mb-8 flex flex-col gap-3">
                  {cat.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <span className="text-sm text-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              {/* Visual card */}
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-2 gap-4 ${index % 2 !== 0 ? "lg:order-1" : ""}`}
              >
                {cat.subServices.map((sub) => (
                  <div
                    key={sub.label}
                    className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-8 text-center"
                  >
                    <sub.icon className="mb-3 h-10 w-10 text-primary" />
                    <p className="text-sm font-medium text-card-foreground">{sub.label}</p>
                  </div>
                ))}
                <div className="col-span-2 flex items-center justify-center rounded-xl border border-border bg-navy p-8">
                  <div className="text-center">
                    <cat.icon className="mx-auto mb-3 h-12 w-12 text-primary" />
                    <p className="text-sm font-medium text-navy-foreground">{cat.title}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-navy py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-navy-foreground md:text-4xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-navy-foreground/70">
            Contact us today for a free consultation and discover how we can
            help your organization thrive securely.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Book Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
