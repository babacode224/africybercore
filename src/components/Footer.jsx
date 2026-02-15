import { Link } from "react-router-dom";
import { Shield, Mail, MapPin, Phone } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Cybersecurity Consulting", href: "/services" },
    { label: "Custom Software", href: "/services" },
    { label: "AI Solutions", href: "/services" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-navy text-navy-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" strokeWidth={2.2} />
              <span className="text-xl font-bold tracking-tight">
                Afri<span className="text-primary">Cyber</span>Core
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-navy-foreground/70">
              Empowering Africa's digital future through cybersecurity consulting
              and custom software solutions tailored for the African market.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy-foreground/50">
                {heading}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-navy-foreground/70 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact info */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy-foreground/50">
              Contact
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-sm text-navy-foreground/70">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                info@africybercore.com
              </li>
              <li className="flex items-start gap-2 text-sm text-navy-foreground/70">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                +234 800 000 0000
              </li>
              <li className="flex items-start gap-2 text-sm text-navy-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Lagos, Nigeria
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-foreground/10 pt-8 md:flex-row">
          <p className="text-xs text-navy-foreground/50">
            &copy; {new Date().getFullYear()} AfriCyberCore. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/" className="text-xs text-navy-foreground/50 transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/" className="text-xs text-navy-foreground/50 transition-colors hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
