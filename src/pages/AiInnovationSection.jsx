import FadeIn from '../components/FadeIn';
import { Workflow, BrainCircuit, Bot } from 'lucide-react';

const items = [
  {
    icon: Workflow,
    color: 'primary',
    title: 'Workflow Automation',
    desc: 'Turning manual business steps such as notifications, reports and approvals into automated backend workflows inside the products I build.',
  },
  {
    icon: BrainCircuit,
    color: 'secondary',
    title: 'LLM Integration',
    desc: 'Adding language-model features to MERN applications: smart search, summarisation and assistants that work on top of existing business data.',
  },
  {
    icon: Bot,
    color: 'accent',
    title: 'AI-Assisted Engineering',
    desc: 'Using AI coding tools daily to move faster, while reviewing every change for correctness, security and maintainability.',
  },
];

const tint = {
  primary: { box: 'bg-primary/15 text-primary', card: 'hover:border-primary/50' },
  secondary: { box: 'bg-secondary/15 text-secondary', card: 'hover:border-secondary/50' },
  accent: { box: 'bg-accent/15 text-accent', card: 'hover:border-accent/50' },
};

function AiInnovationSection() {
  return (
    <section id="ai-innovation" className="py-24 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">AI &amp; Automation</h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-2xl mx-auto">
              Where I&apos;m taking my backend work next.
            </p>
          </div>
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map(({ icon: Icon, color, title, desc }, idx) => (
            <FadeIn key={title} direction="up" delay={0.1 + idx * 0.1}>
              <div className={`glass-card p-8 h-full border border-white/5 transition-colors group ${tint[color].card}`}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${tint[color].box}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
                <p className="text-foreground-muted leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AiInnovationSection;
