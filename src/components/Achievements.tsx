import { Award, Trophy, Medal, Target, Calendar, Star } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: "College Topper",
      organization: "Sipna College of Engineering and Technology ",
      year: "2024",
      description: "Awarded for outstanding academic performance and leadership qualities.",
      icon: Trophy,
      color: "from-yellow-400 to-orange-400"
    },
    {
      title: "Dean's List Excellence",
      organization: "Academic Department",
      year: "2023-2024",
      description: "Consistently maintained high GPA consecutive semesters.",
      icon: Star,
      color: "from-blue-400 to-purple-400"
    },
    {
      title: "Gate Qualified(In first Attempt)",
      organization: "Sipna COET",
      year: "2025",
      description: "I am qualified Gate Exam in my very first attempt .",
      icon: Award,
      color: "from-purple-400 to-pink-400"
    },
    {
      title: "Paper Presentation Competition",
      organization: "National Level Competition",
      year: "2025",
      description: "Secured Second position in national-level Paper Presentation Competition at Prof Ram Meghe Institute and Technology Badnera.",
      icon: Medal,
      color: "from-green-400 to-teal-400"
    }
  ];

  const stats = [
    { value: "3+", label: "Projects Completed", icon: Target },
    { value: "3+", label: "Awards Won", icon: Trophy },
    { value: "3+", label: "Competitions", icon: Medal },
    { value: "10+", label: "Certifications", icon: Award }
  ];

  const certifications = [
    {
      name: "Microsoft Edunet Mern Stack Web Development",
      provider: "Microsoft Edunet",
      year: "2025",
      },
    {
      name: "Full Stack Web Developer Certification",
      provider: "CodElevate Technologies",
      year: "2023",
    },
    {
      name: "Microsoft Shell Capstone",
      provider: "Microsoft Edunet",
      year: "2025",
    },
     {
      name: "Introduction to Artificial Intelligence",
      provider: "Simplilearn",
      year: "2025",
    },
    {
      name: "FlipKart Grid 6.O",
      provider: "FlipKart",
      year: "2024",
    },
    {
      name: "AI Skills Challenge",
      provider: "Microsoft",
      year: "2023",
    },
    {
      name: "Python for Data Science",
      provider: "CodElevate Technologies",
      year: "2023",      
    },
    {
      name: "Introduction to Data Science",
      provider: "Infosys SpringBoard",
      year: "2024",
    },
    {
      name: "Google AI-ML",
      provider: "AICTE Eduskills",
      year: "2024",
    }
  ];

  return (
    <section id="achievements" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="text-purple-400">Achievements</span>
          </h2>
          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            Highlights of my academic and professional accomplishments
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <IconComponent className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                <div className="text-2xl md:text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-purple-100 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Awards & Recognition */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Awards & Recognition</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-500 hover:scale-105 animate-fade-in"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex items-start">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${achievement.color} mr-4 flex-shrink-0`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-bold text-white">{achievement.title}</h4>
                        <span className="text-purple-300 text-sm">{achievement.year}</span>
                      </div>
                      <p className="text-purple-400 font-semibold mb-2">{achievement.organization}</p>
                      <p className="text-purple-100 text-sm">{achievement.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications & Courses */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Certifications & Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* <div className="text-4xl mb-4">{cert.icon}</div> */}
                <h4 className="text-white font-semibold mb-2">{cert.name}</h4>
                <p className="text-purple-400 text-sm mb-2">{cert.provider}</p>
                <span className="text-purple-300 text-sm">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 max-w-2xl mx-auto">
            <div className="text-yellow-400 mb-4">💡</div>
            <p className="text-white text-lg italic">
              "Always striving for excellence and continuous improvement"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;