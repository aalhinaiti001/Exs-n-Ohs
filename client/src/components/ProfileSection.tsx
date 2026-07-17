interface ProfileSectionProps {
  name: string;
  location: string;
  specialties: string[];
  bio: string;
  agencyStatus: string;
  experience: string;
}

export default function ProfileSection({
  name,
  location,
  specialties,
  bio,
  agencyStatus,
  experience,
}: ProfileSectionProps) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-border rounded-2xl p-8 md:p-12">
      <div className="max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-2">{name}</h2>
        <p className="text-accent font-medium mb-6">{location}</p>

        <p className="text-foreground/80 leading-relaxed mb-8">{bio}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <p className="text-sm text-foreground/60 font-medium mb-1">Agency Status</p>
            <p className="text-lg font-serif font-bold">{agencyStatus}</p>
          </div>
          <div>
            <p className="text-sm text-foreground/60 font-medium mb-1">Experience</p>
            <p className="text-lg font-serif font-bold">{experience}</p>
          </div>
        </div>

        <div>
          <p className="text-sm text-foreground/60 font-medium mb-3">Specialties</p>
          <div className="flex flex-wrap gap-2">
            {specialties.map((specialty, idx) => (
              <span
                key={idx}
                className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

