import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react';
import heroBackground from '@/assets/hero-background.jpg';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = [
    'Information Technology Student',
    'Problem Solver',
    'Tech Enthusiast',
    'Software Developer',
  ];

  useEffect(() => {
    let typingSpeed = isDeleting ? 50 : 120;
    const currentText = texts[currentTextIndex];

    const handleTyping = () => {
      if (!isDeleting && displayText.length < currentText.length) {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentText.slice(0, displayText.length - 1));
      } else if (!isDeleting && displayText.length === currentText.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTextIndex]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="absolute inset-0 bg-background/20" />

      {/* Content Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-6 lg:px-16 max-w-7xl mx-auto">

        {/* Left Side - Text */}
        <div className="text-center md:text-left">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-poppins mb-6">
            Hi, I'm <span className="text-gradient">Gauri</span>
          </h1>

          {/* Typing Effect */}
          <div className="h-20 flex items-center justify-center md:justify-start mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium text-muted-foreground">
              I'm a{' '}
              <span className="text-primary border-r-2 border-primary animate-blink">
                {displayText}
              </span>
            </h2>
          </div>

          <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed">
            Information Technology Engineering student at Sipna College of
            Engineering and Technology Amravati. Passionate about software development, AI-ML, data structures,
            and building innovative solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center mb-16">
            <Button
              size="lg"
              className="shadow-primary animate-pulse-glow"
              onClick={() => scrollToAbout()}
            >
              View My Work
            </Button>
            {/* Download CV */}
            <a
              href="/general_resume_Gauri.pdf"
              download="Gauri_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="glass border-primary/30 hover:border-primary"
              >
                Download CV
              </Button>
            </a>

          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {/* GitHub */}
            <Button
              variant="ghost"
              size="icon"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-white transition"
              asChild
            >
              <a href="https://github.com/Gauri-9" target="_blank">
                <Github size={24} />
              </a>
            </Button>

            {/* LinkedIn */}
            <Button
              variant="ghost"
              size="icon"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-blue-700 hover:bg-blue-600 text-white transition"
              asChild
            >
              <a
                href="https://www.linkedin.com/in/gauri-bakal-87474a280"
                target="_blank"
              >
                <Linkedin size={24} />
              </a>
            </Button>

            {/* Mail */}
            <Button
              variant="ghost"
              size="icon"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition"
            >
              <Mail size={24} />
            </Button>
          </div>
        </div>

        {/* Right Side - Image */ }
  <div className="flex justify-center md:justify-end">
    <img
      src="/image1.jpg" // ✅ public folder image
      alt="Gauri Avatar"
      className="w-72 h-72 md:w-96 md:h-96 rounded-full shadow-xl border-4 border-primary object-cover"
    />
  </div>
      </div >

  {/* Scroll Indicator */ }
  < div
className = "absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer"
onClick = { scrollToAbout }
  >
  <ChevronDown size={32} className="text-primary" />
      </div >
    </section >
  );
};

export default Hero;
