import { Github, Linkedin, Mail } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

interface AboutPageProps {
  params: Promise<{ locale: Locale }>;
}

const experiences = [
  {
    company: 'Tech Startup',
    position: 'Senior Frontend Developer',
    period: '2022 - Present',
    description: 'Leading frontend development for a SaaS platform serving 10k+ users',
    achievements: [
      'Reduced bundle size by 40% through code splitting optimization',
      'Implemented real-time collaboration features using WebSocket',
      'Led migration from Vue 2 to Vue 3 with TypeScript'
    ],
  },
  {
    company: 'Digital Agency',
    position: 'Full Stack Developer',
    period: '2020 - 2022',
    description: 'Developed web applications for various clients across different industries',
    achievements: [
      'Built 15+ responsive websites with 99% uptime',
      'Improved page load speeds by 60% on average',
      'Mentored 3 junior developers'
    ],
  },
];

const projects = [
  {
    name: 'Personal Blog',
    description: 'Multilingual tech blog built with Next.js, supporting MDX posts, dark mode, and i18n',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'MDX'],
    link: 'https://github.com/username/blog',
  },
  {
    name: 'Task Manager',
    description: 'Collaborative task management tool with real-time updates',
    tech: ['React', 'Node.js', 'Socket.io', 'PostgreSQL'],
    link: 'https://github.com/username/task-manager',
  },
];

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  console.log('Locale:', locale); // Remove this in production

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12">
          {/* Left: Profile */}
          <aside className="space-y-6">
            <div className="text-center lg:text-left">
              <div className="w-32 h-32 mx-auto lg:mx-0 mb-4 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
                DEV
              </div>
              
              <h1 className="text-2xl font-bold mb-2">Developer Name</h1>
              <p className="text-muted-foreground mb-4">
                Full Stack Developer passionate about creating amazing user experiences
              </p>
              
              <div className="flex justify-center lg:justify-start space-x-4">
                <a
                  href="mailto:dev@example.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </aside>

          {/* Right: Content */}
          <main className="space-y-12">
            {/* Experience */}
            <section>
              <h2 className="text-2xl font-bold mb-8">Experience</h2>
              <div className="space-y-8">
                {experiences.map((exp, index) => (
                  <div key={index} className="relative pl-8 border-l-2 border-border">
                    <div className="absolute w-4 h-4 bg-primary rounded-full -left-2 top-0"></div>
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg">{exp.position}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                        <p className="text-sm text-muted-foreground">{exp.period}</p>
                      </div>
                      
                      <p className="text-muted-foreground">{exp.description}</p>
                      
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex">
                            <span className="text-primary mr-2">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h2 className="text-2xl font-bold mb-8">Featured Projects</h2>
              <div className="grid gap-6">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-border hover:bg-white/10 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-semibold text-lg">{project.name}</h3>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github size={20} />
                      </a>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-1 bg-muted rounded-md text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Education & Skills */}
            <section>
              <h2 className="text-2xl font-bold mb-8">Education & Skills</h2>
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-border">
                  <h3 className="font-semibold text-lg mb-2">Computer Science Degree</h3>
                  <p className="text-muted-foreground mb-2">University Name • 2018-2022</p>
                  <p className="text-sm text-muted-foreground">
                    Focused on software engineering, algorithms, and web development
                  </p>
                </div>

                <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-border">
                  <h3 className="font-semibold text-lg mb-4">Technical Skills</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2 text-primary">Frontend</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>React, Vue.js, Next.js</li>
                        <li>TypeScript, JavaScript</li>
                        <li>Tailwind CSS, Styled Components</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2 text-primary">Backend</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>Node.js, Python</li>
                        <li>PostgreSQL, MongoDB</li>
                        <li>Docker, AWS</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}