import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animateProgress, setAnimateProgress] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setAnimateProgress(true), 500);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'JAVA', level: 90 },
        { name: 'C', level: 95 },
        { name: 'PYTHON', level: 95 },

      ]
    },
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React js', level: 90 },
        { name: 'CSS3', level: 85 },
        { name: 'HTML5 ', level: 95 },
        { name: 'JavaScript (ES6+)', level: 88 }
      ]
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Node.js', level: 82 },
        { name: 'Python', level: 75 },
        { name: 'Express.js', level: 80 },
        { name: 'MongoDB', level: 78 },
        { name: 'PHP', level: 80 },
      ]
    },
    {
      title: 'Tools & Technologies',
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'VS Code', level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl sm:text-5xl font-bold font-poppins mb-6">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 gradient-primary mx-auto rounded-full mb-8"></div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my technical expertise and the tools I use to bring ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className={`gradient-card shadow-card border-border/50 transition-smooth hover:shadow-primary ${
                isVisible ? 'animate-scale-in' : 'opacity-0'
              }`}
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <CardHeader>
                <CardTitle className="text-xl font-poppins text-center">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="relative">
                      <Progress
                        value={animateProgress ? skill.level : 0}
                        className="h-2 transition-all duration-1000 ease-out"
                        style={{ transitionDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` }}
                      />
                      <div
                        className="absolute top-0 left-0 h-2 gradient-primary rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: animateProgress ? `${skill.level}%` : '0%',
                          transitionDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s`
                        }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
          <Card className="gradient-card shadow-card border-border/50 max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 font-poppins">
                Always <span className="text-gradient">Learning</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Technology evolves rapidly, and I'm committed to staying current with the latest trends, 
                frameworks, and best practices. Currently exploring AI/ML integration, serverless architectures, 
                and advanced React patterns to enhance my development toolkit.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;