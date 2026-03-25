"use client";

import { useState } from "react";
import { MapPin, HardHat, Home, X, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  tagline: string;
  description: string;
  features: string[];
}

const services: Service[] = [
  {
    icon: MapPin,
    title: "Land Feasibility & Development",
    tagline:
      "Pre-construction guidance from lot selection through permitting and development.",
    description:
      "If you're just getting started with the process and need assistance with any of the pre-construction items we're here to help. Whether it be assistance in finding a suitable building lot, zoning and critical area analysis, utilities, permitting or land development, our decades of experience allows us to guide you through the process.",
    features: [
      "Building lot selection assistance",
      "Zoning & critical area analysis",
      "Utility assessment & planning",
      "Permitting guidance",
      "Land development coordination",
    ],
  },
  {
    icon: HardHat,
    title: "Owner Builder Consultation",
    tagline:
      "Expert guidance for the DIYer looking to earn sweat equity on their project.",
    description:
      "For the Do It Yourselfer who wants to earn some sweat equity and be hands on with their project, we offer consultation services to answer any of your questions you might need answered during the course of your project.",
    features: [
      "Project planning & scheduling",
      "Building code guidance",
      "Subcontractor recommendations",
      "Quality control reviews",
      "On-site consultations",
    ],
  },
  {
    icon: Home,
    title: "Residential New Construction",
    tagline:
      "Experienced, dependable, and affordable custom home construction.",
    description:
      "We understand the importance of picking the right company that's experienced, dependable and affordable. With this service and our many others, we have the tools and experience to get the job done with the highest standards and at the best price. Let us know how we can help with your needs.",
    features: [
      "Custom home design & build",
      "Foundation to finish construction",
      "Quality materials & craftsmanship",
      "Transparent pricing",
      "Project management & communication",
    ],
  },
];

function ServiceCard({ service }: { service: Service }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = service.icon;

  return (
    <>
      <button
        onClick={() => setExpanded(true)}
        className="group bg-surface border border-black/10 rounded-sm p-8 text-left transition-all duration-300 hover:border-primary/50 hover:bg-surface/80 cursor-pointer"
      >
        <Icon
          size={40}
          className="text-text-muted transition-colors duration-300 group-hover:text-primary mb-6"
        />
        <h3 className="text-2xl font-black mb-3 transition-colors duration-300 group-hover:text-primary">
          {service.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-6">
          {service.tagline}
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-bold text-primary">
          Learn More <ChevronRight size={16} />
        </span>
      </button>

      {/* Modal */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setExpanded(false)}
        >
          <div
            className="bg-surface border border-black/10 rounded-sm max-w-lg w-full p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setExpanded(false)}
              className="absolute top-4 right-4 text-text-muted hover:text-text-main transition-colors"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            <Icon size={40} className="text-primary mb-4" />
            <h3 className="text-3xl font-black mb-4">{service.title}</h3>
            <p className="text-text-muted leading-relaxed mb-6">
              {service.description}
            </p>

            <ul className="space-y-2">
              {service.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-sm text-text-muted"
                >
                  <span className="w-1.5 h-1.5 bg-primary rounded-full shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">
          What We Do
        </p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-16 max-w-2xl">
          Full-service residential construction.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
