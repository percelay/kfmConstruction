import { Phone, Mail, Facebook } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <p className="text-lg font-black tracking-tight mb-4 text-white">
              KFM CONSTRUCTION
            </p>
            <p className="text-white/50 text-sm leading-relaxed">
              Family run &amp; Veteran owned. Specializing in new residential
              construction with almost three decades of experience.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-4">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-4">
              Contact
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+12532559724"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors duration-200 hover:text-white"
                >
                  <Phone size={14} />
                  (253) 255-9724
                </a>
              </li>
              <li>
                <a
                  href="mailto:kfmooreconstruction@gmail.com"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors duration-200 hover:text-white"
                >
                  <Mail size={14} />
                  kfmooreconstruction@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs text-white/40 uppercase tracking-widest font-bold mb-4">
              Follow Us
            </p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.facebook.com/KFMConstructionLLC/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-white/50 transition-colors duration-200 hover:text-white"
                >
                  <Facebook size={14} />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-white/30 text-xs text-center">
            &copy; {new Date().getFullYear()} KFM Construction. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
