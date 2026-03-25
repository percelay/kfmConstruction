"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface Project {
  title: string;
  description: string;
  images: string[];
  thumbnail: string;
}

const projects: Project[] = [
  {
    title: "Custom Home Build",
    description: "Complete residential new construction from foundation to finish.",
    thumbnail: "/images/gallery1.jpg",
    images: [
      "/images/gallery1.jpg",
      "/images/gallery2.jpg",
      "/images/gallery3.jpg",
      "/images/gallery4.jpg",
      "/images/gallery5.jpg",
    ],
  },
  {
    title: "Structural Framing",
    description: "Precision framing for a new residential build.",
    thumbnail: "/images/framing.jpg",
    images: ["/images/framing.jpg", "/images/framing2.jpg"],
  },
  {
    title: "Site Clearing & Removal",
    description: "Land clearing and demolition to prepare for new construction.",
    thumbnail: "/images/removal1.jpg",
    images: [
      "/images/removal1.jpg",
      "/images/removal2.jpg",
      "/images/removal 3.jpg",
      "/images/removal4.jpg",
      "/images/removal5.jpg",
    ],
  },
  {
    title: "Community Volunteer Day",
    description: "Giving back to our community through volunteer building projects.",
    thumbnail: "/images/volunteer day.jpg",
    images: [
      "/images/volunteer day.jpg",
      "/images/volunteer day2.jpg",
      "/images/vday3.jpg",
      "/images/vday4.jpg",
      "/images/vday5.jpg",
      "/images/vday6.jpg",
      "/images/vday7.jpg",
    ],
  },
  {
    title: "Residential Project",
    description: "Another quality custom home brought to life by KFM Construction.",
    thumbnail: "/images/project1.jpg",
    images: [
      "/images/project1.jpg",
      "/images/project2.jpg",
      "/images/project3.jpg",
      "/images/project4.jpg",
    ],
  },
];

function ProjectCard({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group relative aspect-[4/3] overflow-hidden rounded-sm cursor-pointer"
    >
      <Image
        src={project.thumbnail}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-end">
        <div className="p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-white text-xl font-black">{project.title}</h3>
          <p className="text-white/70 text-sm mt-1">{project.description}</p>
          <p className="text-primary text-xs font-bold mt-2">
            {project.images.length} photos
          </p>
        </div>
      </div>
    </button>
  );
}

function Lightbox({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? project.images.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === project.images.length - 1 ? 0 : i + 1));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-center"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl mx-auto px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-4 text-white/70 hover:text-white transition-colors z-10"
          aria-label="Close"
        >
          <X size={28} />
        </button>

        <div className="relative aspect-[3/2] w-full">
          <Image
            src={project.images[index]}
            alt={`${project.title} - Photo ${index + 1}`}
            fill
            className="object-contain"
          />
        </div>

        <div className="flex items-center justify-between mt-4">
          <button
            onClick={prev}
            className="text-white/70 hover:text-white transition-colors p-2"
            aria-label="Previous"
          >
            <ChevronLeft size={32} />
          </button>
          <div className="text-center">
            <p className="text-white font-bold">{project.title}</p>
            <p className="text-white/50 text-sm">
              {index + 1} / {project.images.length}
            </p>
          </div>
          <button
            onClick={next}
            className="text-white/70 hover:text-white transition-colors p-2"
            aria-label="Next"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">
          Our Work
        </p>
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-16 max-w-2xl">
          Past projects.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              onClick={() => setActiveProject(project)}
            />
          ))}
        </div>
      </div>

      {activeProject && (
        <Lightbox
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
