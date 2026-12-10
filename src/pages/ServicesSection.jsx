import FadeIn from '../components/FadeIn';
import { Code, Server, Building2, Layers, MonitorSmartphone, Users } from 'lucide-react';

const services = [
  { icon: Code, title: 'Full Stack Web Apps', desc: 'End-to-end MERN applications, from database design and APIs to a polished React UI.' },
  { icon: Layers, title: 'Multi-Tenant SaaS', desc: 'SaaS products with tenant-separated data, subscriptions-ready architecture and role-based access.' },
  { icon: Building2, title: 'Business Software', desc: 'HR, project management, warehouse, AMC, billing, inventory and CRM systems tailored to how a business runs.' },
  { icon: Server, title: 'Backend & APIs', desc: 'Secure REST APIs with JWT and RBAC, plus real-time features with Socket.io.' },
  { icon: MonitorSmartphone, title: 'Desktop Apps', desc: 'Offline-first Electron.js apps, including POS billing with thermal printer support.' },
  { icon: Users, title: 'Team Lead / Contract', desc: 'Leading remote teams or joining yours on contract: architecture, code reviews and on-time delivery.' },
];

function ServicesSection() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">How I Can Help</h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-2xl mx-auto">
              Available for remote roles, contracts and freelance projects worldwide.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, desc }, idx) => (
            <FadeIn key={title} direction="up" delay={idx * 0.08}>
              <div className="glass-card p-8 h-full flex flex-col items-start group">
                <div className="p-4 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-white">{title}</h3>
                <p className="text-foreground-muted leading-relaxed">{desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
