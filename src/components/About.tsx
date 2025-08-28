import { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Palette, Zap, Users } from 'lucide-react';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code with best practices.'
    },
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Crafting beautiful and intuitive user interfaces that users love.'
    },
    {
      icon: Zap,
      title: 'Fast Performance',
      description: 'Optimizing applications for speed and excellent user experience.'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborating effectively with cross-functional teams and stakeholders.'
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold font-poppins mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 gradient-primary mx-auto rounded-full mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image/Content */}
          <div className={`${isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <Card className="gradient-card shadow-card border-border/50">
              <CardContent className="p-8">
                <div className="w-48 h-48 gradient-primary rounded-full mx-auto mb-6 flex items-center justify-center">
                  <div className="w-44 h-44 bg-background rounded-full flex items-center justify-center">
                    <span className="text-6xl font-bold text-gradient">G</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-center mb-4 font-poppins">Gauri</h3>
                <p className="text-muted-foreground text-center">
                  Information Technology Engineering Student
                </p>
              </CardContent>
            </Card>
          </div>

          {/* About Content */}
          <div className={`${isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <h3 className="text-3xl font-bold mb-6 font-poppins">
              Passionate about creating <span className="text-gradient">amazing experiences</span>
            </h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              I'm a dedicated Information Technology Engineering student at Sipna College of Engineering 
              with a current CGPA of 9.34(till  6th Semester). Passionate about software development, data structures, 
              algorithms, and web development. Always striving for excellence and continuous improvement 
              in my academic and professional journey.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Currently seeking internship and entry-level positions in software development. 
              I enjoy exploring new technologies, working on projects, and solving complex problems 
              through innovative coding solutions.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2 text-primary">Education</h4>
                <p className="text-muted-foreground">B.E. IT Student</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-primary">CGPA</h4>
                <p className="text-muted-foreground">9.34</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-primary">Location</h4>
                <p className="text-muted-foreground">Amravati, India</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 text-primary">Status</h4>
                <p className="text-muted-foreground">Seeking Opportunities</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`gradient-card shadow-card border-border/50 transition-smooth hover:shadow-primary hover:scale-105 ${
                isVisible ? 'animate-scale-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center">
                <div className="gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon size={24} className="text-primary-foreground" />
                </div>
                <h4 className="font-semibold mb-2 font-poppins">{feature.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;