import FadeIn from '../components/FadeIn';

// Only numbers that can be checked against the resume.
const stats = [
  { value: '2+', label: 'Years building production software' },
  { value: '3', label: 'Products shipped at BlackstoneAI' },
  { value: '4', label: 'Enterprise modules live (HR, PM, WMS, AMC)' },
  { value: '2', label: 'Development teams led' },
];

function AchievementSection() {
  return (
    <section id="achievements" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <FadeIn key={stat.label} direction="up" delay={idx * 0.1}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary mb-2 tabular-nums">
                  {stat.value}
                </div>
                <div className="text-foreground-muted font-medium text-sm md:text-base max-w-[14rem] mx-auto">{stat.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AchievementSection;
