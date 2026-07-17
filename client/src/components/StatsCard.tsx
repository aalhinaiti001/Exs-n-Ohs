interface Stat {
  label: string;
  value: string;
}

interface StatsCardProps {
  stats: Stat[];
}

export default function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-border rounded-2xl p-8 md:p-12 shadow-lg">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="text-center animate-fade-in stagger-{idx + 1}">
            <p className="text-3xl md:text-4xl font-serif font-bold text-accent mb-2">
              {stat.value}
            </p>
            <p className="text-sm text-foreground/70 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
