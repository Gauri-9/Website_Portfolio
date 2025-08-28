import { GraduationCap, Calendar, MapPin, Trophy, Star } from 'lucide-react';

const Academics = () => {
  const education = [
    {
      degree: "Bachelor of Engineering",
      specialization: "Information Technology",
      institution: "Sipna  College of Engineering and technology Amravati",
      period: "2022 - 2026",
      cgpa: "9.34",
      achievements: [
        "9+ CGPA in Each Semester",
        "Led final year project on AI-based recommendation system",
        "Gate Qualified in fist attempt",
        "Winner in Paper Presentation Competition"
      ]
    },
    {
      degree: "Higher Secondary Certificate",
      specialization: "General Science Stream (PCMB)",
      institution: "Sant Tukaram Maharaj Junior College Kinkhed",
      period: "2020 - 2022",
      cgpa: "78.67%",
      achievements: [
        "School topper in Mathematics",
      ]
    },
    {
      degree: "Secondary School Certificate",
      specialization: "All Subjects",
      institution: "Sarvajanik Viddhyalaya Chohotta Bz",
      period: "2019 - 2020",
      cgpa: "90.40%",
      achievements: [
        "School rank 1 in SSC examination",
        "Best student award for academic excellence",
        "Captain of school debate team"
      ]
    }
  ];

  const currentlyLearning = [
    "Next.js", "GraphQL", "Kubernetes", "Machine Learning", "Cloud Architecture"
  ];

  const stats = [
    { value: "9.4", label: "Current CGPA", icon: Star },
    { value: "10+", label: "Certifications", icon: Trophy },
    { value: "4th", label: "Years of Study", icon: Calendar }
  ];

  return (
    <section id="academics" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="text-purple-400">Education</span>
          </h2>
          <p className="text-purple-100 text-lg max-w-2xl mx-auto">
            My academic journey and continuous learning path in technology
          </p>
        </div>

        {/* Currently Learning */}
        <div className="mb-16">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
            <div className="flex items-center mb-4">
              <GraduationCap className="w-6 h-6 text-purple-400 mr-3" />
              <h3 className="text-xl font-semibold text-white">Currently Learning</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {currentlyLearning.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-400/30 rounded-full text-purple-100 text-sm hover:from-purple-500/30 hover:to-blue-500/30 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <IconComponent className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-purple-100">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Academic Journey */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Academic Journey</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-400 to-blue-400"></div>
            
            {education.map((edu, index) => (
              <div
                key={index}
                className={`relative mb-12 ${
                  index % 2 === 0 ? 'md:pr-1/2 md:mr-8' : 'md:pl-1/2 md:ml-8'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-purple-400 rounded-full border-4 border-background z-10"></div>
                
                <div
                  className={`ml-16 md:ml-0 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-500 animate-fade-in hover:scale-105 ${
                    index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                  }`}
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold text-white">{edu.degree}</h4>
                    <span className="text-purple-300 text-sm">{edu.period}</span>
                  </div>
                  
                  <p className="text-purple-400 font-semibold mb-2">{edu.specialization}</p>
                  
                  <div className="flex items-center text-purple-100 mb-3">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{edu.institution}</span>
                  </div>
                  
                  <div className="text-lg font-semibold text-green-400 mb-4">
                    CGPA: {edu.cgpa}
                  </div>
                  
                  <div>
                    <h5 className="text-white font-semibold mb-2">Key Achievements:</h5>
                    <ul className="text-purple-100 text-sm space-y-1">
                      {edu.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start">
                          <Star className="w-3 h-3 text-yellow-400 mr-2 mt-1 flex-shrink-0" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;