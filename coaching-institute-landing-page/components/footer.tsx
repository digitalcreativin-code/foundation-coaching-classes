import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  courses: [
    { label: "Class 5-10", href: "#courses" },
    { label: "Class 11-12 Science", href: "#courses" },
    { label: "Class 11-12 Commerce", href: "#courses" },
    { label: "English Speaking", href: "#courses" },
  ],
  resources: [
    { label: "Study Material", href: "#" },
    { label: "Free Doubt Classes", href: "#courses" },
    { label: "Mock Tests", href: "#activities" },
    { label: "Career Guidance", href: "#activities" },
  ],
  quickLinks: [
    { label: "About Us", href: "#" },
    { label: "Fees Structure", href: "#fees" },
    { label: "Results", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
}

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/fcc-logo.jpg"
                alt="Foundation Coaching Classes Logo"
                width={72}
                height={72}
                className="w-16 h-16 lg:w-[72px] lg:h-[72px] rounded-full object-cover shadow-md"
              />
            </Link>
            <div className="mb-4">
              <p className="font-bold text-sm text-background uppercase tracking-tight">Foundation Coaching Classes</p>
              <p className="text-xs text-accent font-medium italic">Key to Success</p>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Building strong foundations for students from Class 5 to 12. Quality education at affordable fees.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-background mb-4">Courses</h4>
            <ul className="space-y-3">
              {footerLinks.courses.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-semibold text-background mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+918979621629" className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" />
                  +91 89796 21629
                </a>
              </li>
              <li>
                <a href="tel:+918630290647" className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors">
                  <Phone className="h-4 w-4" />
                  +91 86302 90647
                </a>
              </li>
              <li>
                <a href="mailto:info@foundationcoaching.com" className="flex items-center gap-2 text-sm text-background/70 hover:text-primary transition-colors">
                  <Mail className="h-4 w-4" />
                  info@foundationcoaching.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-background/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Jamalpur, Aligarh, Uttar Pradesh</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">
            &copy; {new Date().getFullYear()} Foundation Coaching Classes. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-background/50 hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-sm text-background/50 hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
