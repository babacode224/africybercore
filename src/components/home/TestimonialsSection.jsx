import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "AfriCyberCore transformed our security posture. Their team understands the unique challenges of operating in the African digital space.",
    name: "Amara Osei",
    role: "CTO, FinTech Ghana",
  },
  {
    quote:
      "The custom software they built for our logistics platform was exceptional. Fast, reliable, and designed for our specific market needs.",
    name: "Kwame Mensah",
    role: "CEO, LogiConnect Nigeria",
  },
  {
    quote:
      "Their AI-driven analytics solution helped us reduce fraud by 60%. An outstanding partner for any business in Africa.",
    name: "Fatima Diallo",
    role: "COO, SecureBank Senegal",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
            Testimonials
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Trusted across the continent
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <Quote className="mb-4 h-8 w-8 text-primary/30" />
              <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">
                {t.quote}
              </p>
              <div className="flex items-center gap-3 border-t border-border pt-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {t.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-card-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
