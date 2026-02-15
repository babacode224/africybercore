import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Target,
  Eye,
  Users,
  Award,
  Globe,
  ArrowRight,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description:
      "We exist to close the cybersecurity gap in Africa and empower businesses with world-class technology solutions.",
  },
  {
    icon: Eye,
    title: "Visionary",
    description:
      "We envision an Africa where every organization can operate securely and leverage technology for growth.",
  },
  {
    icon: Users,
    title: "People-First",
    description:
      "Our success is measured by the success of our clients and the communities we serve across the continent.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "We pursue the highest standards in every engagement, combining global methodologies with local expertise.",
  },
];

const team = [
  { name: "Dr. Adebayo Oluwole", role: "Founder & CEO", initials: "AO" },
  { name: "Ngozi Eze", role: "Head of Cybersecurity", initials: "NE" },
  { name: "Samuel Tesfaye", role: "CTO", initials: "ST" },
  { name: "Amina Kamara", role: "Head of AI Solutions", initials: "AK" },
];

export default function AboutPage() {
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
            About Us
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto max-w-3xl text-balance text-4xl font-bold tracking-tight text-navy-foreground md:text-5xl"
          >
            Building a secure digital Africa, together
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-navy-foreground/70"
          >
            Founded with a clear mission to bridge the cybersecurity gap in
            Africa, AfriCyberCore combines global best practices with deep local
            insight to deliver transformative technology solutions.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                Our Story
              </h2>
              <div className="flex flex-col gap-4 leading-relaxed text-muted-foreground">
                <p>
                  AfriCyberCore was born from a recognition that Africa's rapid
                  digital transformation needed equally robust cybersecurity
                  infrastructure. Too many organizations were left vulnerable as
                  they embraced new technologies.
                </p>
                <p>
                  Our team of certified security professionals and software
                  engineers set out to change that. We created a consultancy that
                  understands the continent's unique challenges: from
                  infrastructure constraints to regulatory landscapes, and from
                  mobile-first economies to emerging fintech ecosystems.
                </p>
                <p>
                  Today, we serve organizations across 12+ African countries,
                  providing end-to-end cybersecurity and software solutions that
                  drive real business outcomes.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "150+", label: "Clients Served" },
                { value: "12+", label: "Countries" },
                { value: "50+", label: "Team Members" },
                { value: "10+", label: "Years Experience" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center"
                >
                  <span className="text-3xl font-bold text-primary">{stat.value}</span>
                  <span className="mt-1 text-sm text-muted-foreground">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Our Values
            </p>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              What drives everything we do
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <v.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-card-foreground">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Leadership
            </p>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Meet our team
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-navy text-xl font-bold text-navy-foreground">
                  {member.initials}
                </div>
                <h3 className="text-base font-semibold text-card-foreground">{member.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <Globe className="mx-auto mb-6 h-12 w-12 text-primary/50" />
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-bold tracking-tight text-navy-foreground md:text-4xl">
            Want to join our mission?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-navy-foreground/70">
            We're always looking for talented professionals who share our passion
            for securing Africa's digital future.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get In Touch
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
