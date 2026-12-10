import FadeIn from '../components/FadeIn';
import { Monitor, Server, Database, Users, ClipboardCheck, Sparkles } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Monitor,
    skills: ['React', 'Redux Toolkit', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'Framer Motion', 'Vite', 'Responsive Design'],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST API Design', 'Socket.io', 'JWT Authentication', 'RBAC', 'MVC Architecture'],
  },
  {
    title: 'Data, Cloud & Desktop',
    icon: Database,
    skills: ['MongoDB (Mongoose)', 'MySQL', 'SQLite', 'AWS', 'Netlify / Vercel', 'Electron.js', 'Git & GitHub'],
  },
  {
    title: 'Leadership',
    icon: Users,
    skills: ['Team Leadership', 'Sprint Planning', 'Code Reviews', 'Solution Architecture', 'Client Delivery', 'Mentoring'],
  },
  {
    title: 'Product & Process',
    icon: ClipboardCheck,
    skills: ['Requirement Analysis', 'Project Management', 'Quality Assurance', 'Agile Delivery', 'Documentation'],
  },
  {
    title: 'Currently Learning',
    icon: Sparkles,
    skills: ['Next.js', 'TypeScript', 'Golang', 'LLM Integration', 'System Design'],
  },
];

function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Skills</h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-2xl mx-auto">
              What I bring to a team, from code to delivery.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map(({ title, icon: Icon, skills }, idx) => (
            <FadeIn key={title} direction="up" delay={idx * 0.08}>
              <div className="glass-card p-8 h-full group">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-5 h-5" />
                  </span>
                  {title}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-foreground-muted text-sm font-medium hover:bg-primary/15 hover:text-white hover:border-primary/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
