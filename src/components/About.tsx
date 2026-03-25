import { Shield, Award, Heart } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Veteran Owned",
    text: "A family run and Veteran owned business built on discipline, honor, and service.",
  },
  {
    icon: Award,
    title: "Award Winning",
    text: "2025 Custom Builder of the Year by the Kitsap Building Association.",
  },
  {
    icon: Heart,
    title: "Integrity First",
    text: "Good communication, quality craftsmanship, and integrity are our core tenets.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">
              About Us
            </p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Building with purpose since day one.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-text-muted text-lg leading-relaxed">
              KFM Construction is a family run and Veteran owned business
              specializing in new residential construction. Good communication,
              quality craftsmanship and integrity are our core tenets.
            </p>
            <p className="text-text-muted text-lg leading-relaxed">
              With almost three decades of experience our team of professionals
              will meet or exceed your expectations.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-20">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-surface border border-black/10 p-8 rounded-sm"
            >
              <v.icon size={32} className="text-primary mb-4" />
              <h3 className="text-lg font-bold mb-2">{v.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {v.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
