import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";

const highlights = [
  "Deep expertise in the African digital landscape",
  "Certified cybersecurity professionals",
  "Custom solutions for local market needs",
  "End-to-end digital transformation support",
];

export default function AboutSection() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-navy">
              <div
                className="h-full w-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(29,78,216,0.4) 0%, transparent 60%), radial-gradient(circle at 70% 60%, rgba(245,158,11,0.25) 0%, transparent 50%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-navy-foreground/20 md:text-8xl">ACC</div>
                </div>
              </div>
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-border bg-card p-4 shadow-lg md:bottom-6 md:right-6">
              <p className="text-2xl font-bold text-primary">10+</p>
              <p className="text-xs text-muted-foreground">Years of Excellence</p>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
              Who We Are
            </p>
            <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Africa's trusted technology and security partner
            </h2>
            <p className="mb-8 text-pretty leading-relaxed text-muted-foreground">
              AfriCyberCore was founded with a mission to bridge the
              cybersecurity gap in Africa. We combine global best practices
              with deep local expertise to deliver solutions that empower
              organizations across the continent.
            </p>
            <ul className="mb-8 flex flex-col gap-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
