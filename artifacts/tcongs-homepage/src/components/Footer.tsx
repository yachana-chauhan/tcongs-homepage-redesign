import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';
import { Mail, Phone, MapPin } from 'lucide-react';

const socialLinks = [
  { icon: FaTwitter, href: '#', label: 'Twitter' },
  { icon: FaLinkedinIn, href: '#', label: 'LinkedIn' },
  { icon: FaGithub, href: '#', label: 'GitHub' },
  { icon: FaInstagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#080809] border-t border-white/[0.06]">
      {/* Top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-6">
              <img
                src={`${import.meta.env.BASE_URL}logo.svg`}
                alt="TCONGS Infotech"
                className="h-9"
              />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-7 max-w-[220px]">
              Smart Digital Solutions For Modern Businesses. We engineer premium software that drives real growth.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-heading font-semibold mb-6 text-sm uppercase tracking-[0.12em]">
              Company
            </h4>
            <ul className="space-y-3.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/#about' },
                { label: 'Portfolio', href: '/#portfolio' },
                { label: 'Careers', href: '/#careers' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-foreground font-heading font-semibold mb-6 text-sm uppercase tracking-[0.12em]">
              Services
            </h4>
            <ul className="space-y-3.5">
              {[
                'Web Development',
                'Mobile Apps',
                'Custom Software',
                'Cloud & DevOps',
                'UI/UX Design',
              ].map((svc) => (
                <li key={svc}>
                  <Link
                    href="/#services"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {svc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-foreground font-heading font-semibold mb-6 text-sm uppercase tracking-[0.12em]">
              Get In Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Mail size={15} className="shrink-0 mt-0.5 text-primary/60" />
                <a href="mailto:contact@tcongsinfotech.com" className="hover:text-primary transition-colors">
                  contact@tcongsinfotech.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <Phone size={15} className="shrink-0 mt-0.5 text-primary/60" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={15} className="shrink-0 mt-0.5 text-primary/60" />
                <span>123 Innovation Drive<br />Tech District, San Francisco</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground/50 text-sm">
            © {currentYear} TCONGS Infotech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
