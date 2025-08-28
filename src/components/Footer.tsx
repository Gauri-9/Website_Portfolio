import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo/Name */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gradient font-poppins mb-2">Gauri</h3>
            <p className="text-muted-foreground">Information Technology Engineering Student</p>
          </div>

          {/* Quick Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm">
            {['Home', 'About', 'Skills', 'Projects', 'Academics', 'Achievements', 'Contact'].map((item, index) => (
              <button
                key={item}
                onClick={() => {
                  const sectionIds = ['hero', 'about', 'skills', 'projects', 'academics', 'achievements', 'contact'];
                  document.getElementById(sectionIds[index])?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="link-underline text-muted-foreground hover:text-primary transition-smooth"
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full max-w-md h-px gradient-primary rounded-full opacity-30" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-4xl gap-4">
            <div className="flex justify-center">
    <p className="text-sm">© 2025 Gauri Sunil Bakal. All rights reserved.</p>
  </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="transition-bounce hover:scale-110"
              aria-label="Scroll to top"
            >
              <ArrowUp size={16} />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;