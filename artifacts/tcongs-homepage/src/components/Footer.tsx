import { Link } from 'wouter';
import { Twitter, Linkedin, Github, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="TCONGS Infotech" className="h-8 mb-6" />
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Smart Digital Solutions For Modern Businesses. We build premium software that drives real growth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-foreground font-heading font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Home</Link></li>
              <li><Link href="/#about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/#portfolio" className="text-muted-foreground hover:text-primary transition-colors text-sm">Portfolio</Link></li>
              <li><Link href="/#careers" className="text-muted-foreground hover:text-primary transition-colors text-sm">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-heading font-bold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Web Development</Link></li>
              <li><Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Mobile Apps</Link></li>
              <li><Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">Cloud & DevOps</Link></li>
              <li><Link href="/#services" className="text-muted-foreground hover:text-primary transition-colors text-sm">UI/UX Design</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-heading font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li>contact@tcongs.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Innovation Drive<br/>Tech District, San Francisco</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} TCONGS Infotech. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}