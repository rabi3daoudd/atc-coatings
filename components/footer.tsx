import Link from "next/link"
import { company } from "@/lib/site-data"

const quickLinks = [
  { label: "Our Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Get a Quote", href: "/contact" },
  { label: "Contact Us", href: "/contact" },
]

const standards = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Warranty Policy", href: "/warranty-policy" },
  { label: "Safety Standards", href: "/safety-standards" },
]

const FooterLink = ({ label, href }: { label: string; href: string }) => (
  <li>
    <Link
      href={href}
      className="text-sm text-on-surface-variant hover:text-primary transition-colors group inline-flex"
    >
      <span className="relative after:absolute after:-bottom-0.5 after:left-0 after:w-0 after:h-px after:bg-primary group-hover:after:w-full after:transition-all after:duration-300">
        {label}
      </span>
    </Link>
  </li>
)

export function Footer() {
  return (
    <footer className="bg-surface-container-low py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="font-display text-lg font-bold text-on-surface mb-4">
              ATC COATING
            </p>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
              Commercial and institutional painting, epoxy coatings, wallcoverings and sandblasting across Ontario. Founded 2002.
            </p>
            <div className="text-sm text-on-surface-variant space-y-1">
              {company.addressLines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <a href={company.phoneHref} className="block hover:text-primary transition-colors">Tel: {company.phoneDisplay}</a>
              <a href={company.faxHref} className="block hover:text-primary transition-colors">Fax: {company.faxDisplay}</a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-4">
              QUICK LINKS
            </p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <FooterLink key={link.label} label={link.label} href={link.href} />
              ))}
            </ul>
          </div>

          {/* Standards */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.05em] text-primary mb-4">
              STANDARDS
            </p>
            <ul className="space-y-3">
              {standards.map((link) => (
                <FooterLink key={link.label} label={link.label} href={link.href} />
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-surface-container-high flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © 2024 ATC ADVANCED TECHNOLOGY COATINGS LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-6">
            {["Painting", "Epoxy", "Stucco"].map((word) => (
              <span key={word} className="text-xs uppercase tracking-[0.05em] text-muted-foreground hover:text-primary transition-colors cursor-default">
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
