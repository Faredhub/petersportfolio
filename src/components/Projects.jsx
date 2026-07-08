import React, { useRef, useState, useEffect } from 'react';
import { projects, socialLinks } from '../data/portfolioData';

const projectThemes = {
  'swosti-consultancy': {
    bgGrad: 'linear-gradient(135deg, #1a2332 0%, #0d1117 100%)',
    tagLabel: 'Client Project',
    glowColor: 'rgba(59, 130, 246, 0.4)',
  },
  'pass-flow': {
    bgGrad: 'linear-gradient(135deg, #111a2e 0%, #0a0e17 100%)',
    tagLabel: 'Full Stack System',
    glowColor: 'rgba(34, 197, 94, 0.4)',
  },
  'nalanda-website': {
    bgGrad: 'linear-gradient(135deg, #1e1b4b 0%, #311042 100%)',
    tagLabel: 'Institutional Website',
    glowColor: 'rgba(124, 58, 237, 0.4)',
  },
  'nalanda-exam': {
    bgGrad: 'linear-gradient(135deg, #4c2d3a 0%, #201a24 100%)',
    tagLabel: 'Feedback Portal',
    glowColor: 'rgba(236, 72, 153, 0.4)',
  }
};

const ProjectCard = ({ project, theme, index }) => {
  const parentRef = useRef(null);
  const cardRef = useRef(null);
  const [styleDetails, setStyleDetails] = useState({
    transform: 'perspective(1200px) rotateX(12deg) translateY(40px) scale(0.94)',
    overlayOpacity: 0
  });

  useEffect(() => {
    let animFrame;

    const updateProgress = () => {
      if (!parentRef.current || !cardRef.current) return;
      const parentRect = parentRef.current.getBoundingClientRect();
      const cardRect = cardRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const stickyT = viewportHeight * 0.13 + index * 25;

      // 1. Approaching Phase (before sticky pin)
      const distanceToPin = parentRect.top - stickyT;

      let transform = '';
      let overlayOpacity = 0;

      if (distanceToPin > 0) {
        // Card is coming up from below
        // Approach progress goes from 0 (350px away) to 1 (pinned)
        const approachProgress = Math.max(0, Math.min(1, (350 - distanceToPin) / 350));

        // Tilt upward (rotateX), translate down, scale down slightly
        // Easing applied for a "pop up" bounce sensation
        const easeProgress = Math.sin(approachProgress * Math.PI / 2);

        const rotX = 14 * (1 - easeProgress);     // from 14deg to 0deg
        const ty = 50 * (1 - easeProgress);       // from 50px to 0px
        const sc = 0.93 + 0.07 * easeProgress;     // from 0.93 to 1.0

        transform = `perspective(1200px) rotateX(${rotX}deg) translateY(${ty}px) translateZ(0px) scale(${sc})`;
      } else {
        // 2. Unpin / Overlap Phase (pinned, next card is sliding over it)
        const totalOverlapTrack = parentRect.height - cardRect.height;
        const currentOverlap = -distanceToPin; // how much past stickyT we are

        const overlapProgress = totalOverlapTrack > 0
          ? Math.max(0, Math.min(1, currentOverlap / totalOverlapTrack))
          : 0;

        // Scale down, pull back (translateY/Z), darken
        const easeOverlap = Math.sin(overlapProgress * Math.PI / 2);

        const sc = 1 - easeOverlap * 0.08;   // from 1.0 down to 0.92
        const ty = -30 * easeOverlap;        // pull up slightly to tuck under
        const tz = -60 * easeOverlap;        // push back in Z-dimension

        transform = `perspective(1200px) rotateX(0deg) translateY(${ty}px) translateZ(${tz}px) scale(${sc})`;
        overlayOpacity = easeOverlap * 0.65;
      }

      setStyleDetails({ transform, overlayOpacity });
    };

    const handleScroll = () => {
      cancelAnimationFrame(animFrame);
      animFrame = requestAnimationFrame(updateProgress);
    };

    // Run initial positioning
    updateProgress();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [index]);

  // Compute slightly offset sticky tops so they stack like a stack of cards
  const cardTop = `calc(13vh + ${index * 25}px)`;

  return (
    <div
      ref={parentRef}
      className="relative w-full h-[80vh] min-h-[580px] mb-12 last:mb-0"
    >
      <div
        ref={cardRef}
        className="sticky w-full rounded-[36px] overflow-hidden border border-white/10 transition-transform duration-300 ease-out"
        style={{
          top: cardTop,
          background: theme.bgGrad,
          zIndex: index + 1,
          transform: styleDetails.transform,
          // Huge stacked shadows that build up depth
          boxShadow: `0 35px 80px -15px rgba(0, 0, 0, 0.85), 0 0 45px -10px ${theme.glowColor}`,
        }}
      >
        {/* Overlapping Fade-Out Shade Overlay */}
        <div
          className="absolute inset-0 z-45 bg-[#050508] pointer-events-none transition-opacity duration-300"
          style={{ opacity: styleDetails.overlayOpacity }}
        />

        {/* Decorative radial overlay to make gradient premium */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40 mix-blend-overlay z-0"
          style={{
            background: 'radial-gradient(circle at 75% 25%, white 0%, transparent 60%)'
          }}
        />

        {/* Main card grid container */}
        <div className="relative z-10 px-8 py-10 md:p-12 lg:p-16 flex flex-col md:flex-row justify-between items-start gap-10">

          {/* Left column: Information */}
          <div className="flex-1 flex flex-col items-start max-w-2xl text-left">

            {/* Lime Green Tag Pill */}
            <span className="px-4 py-1.5 bg-[#d4ff59]/15 text-[#d4ff59] text-xs font-black tracking-widest uppercase rounded-full border border-[#d4ff59]/30 mb-8 inline-block">
              {theme.tagLabel}
            </span>

            {/* Title */}
            <h3 className="text-white text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
              {project.title}
            </h3>

            {/* Description */}
            <p className="text-white/70 text-sm md:text-base leading-relaxed mb-8 max-w-xl font-medium">
              {project.description}
            </p>

            {/* Skills / Tech */}
            <div className="flex flex-wrap gap-2 mb-10">
              {project.techTags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1 text-xs font-mono font-bold text-white bg-white/10 rounded-full border border-white/10 hover:bg-white/20 transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Link button (Inline helper) */}
            <div className="flex flex-wrap gap-3">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-white text-black font-semibold text-xs md:text-sm hover:scale-105 transition-all duration-300 shadow-md flex items-center gap-1.5"
                >
                  GitHub Code
                </a>
              )}
              {project.links.demo && (
                <button
                  onClick={() => window.open(project.links.demo, "_blank")}
                  className="px-6 py-3 rounded-full bg-[#d4ff59] text-black font-semibold text-xs md:text-sm hover:scale-105 transition-all duration-300 shadow-md"
                >
                  Live Demo
                </button>
              )}
            </div>
          </div>

          {/* Right column: Website Preview + Circular Lime Green Arrow */}
          <div className="w-full md:w-[380px] flex flex-col gap-4 relative">

            {/* Circular lime-green arrow badge — links to live demo */}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -top-14 md:-top-16 -right-2 bg-[#d4ff59] hover:bg-[#c2ed47] hover:scale-110 text-black w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center font-bold shadow-lg transition-transform duration-300 z-30 group"
                aria-label="Visit live demo"
              >
                <svg
                  className="w-6 h-6 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
              </a>
            )}

            {/* Live Website Preview Screenshot */}
            <a
              href={project.links.demo || project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-[#0a0c10] rounded-2xl p-3 border border-white/10 shadow-lg hover:border-white/20 transition-all duration-300 group/preview overflow-hidden"
            >
              {/* Browser chrome bar */}
              <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-white/5">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/60"></span>
                </div>
                <div className="flex-1 bg-white/5 rounded-md px-3 py-1 text-[9px] text-white/30 font-mono truncate">
                  {project.links.demo || 'localhost'}
                </div>
              </div>

              {/* Screenshot image */}
              <div className="rounded-lg overflow-hidden bg-white/5 relative">
                <img
                  src={`https://api.microlink.io/?url=${encodeURIComponent(project.links.demo || project.links.github)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`}
                  alt={`${project.title} — Live Preview`}
                  className="w-full h-[200px] object-cover object-top rounded-lg group-hover/preview:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover/preview:bg-black/20 transition-all duration-300 flex items-center justify-center rounded-lg">
                  <span className="opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300 bg-white/90 text-black text-xs font-bold px-4 py-2 rounded-full shadow-md">
                    View Live Site ↗
                  </span>
                </div>
              </div>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-[#0a0a0a] pt-32 pb-4 px-6 md:px-12 w-full relative overflow-visible font-sans bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:60px_60px]">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div data-aos="fade-up" className="mb-24 relative z-10">
          <div className="inline-block border border-white/20 rounded-full px-5 py-1.5 text-sm text-white/60 font-bold mb-8 shadow-sm bg-white/5 backdrop-blur-sm">
            Featured Projects
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tighter uppercase">
            Work that speaks <br className="hidden md:block" />for itself
          </h2>
          <p className="text-white/50 text-base md:text-xl max-w-xl font-medium leading-relaxed">
            A selection of projects that showcase my expertise in full-stack engineering and user-centric systems.
          </p>
        </div>

        {/* Vertical Stacked Cards Scroll Path */}
        <div className="relative flex flex-col">
          {projects.map((project, index) => {
            const theme = projectThemes[project.id] || {
              bgGrad: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)',
              tagLabel: 'Software Development',
              glowColor: 'rgba(255, 255, 255, 0.1)',
              mockup: 'portfolio'
            };
            return (
              <ProjectCard
                key={project.id}
                project={project}
                theme={theme}
                index={index}
              />
            );
          })}
        </div>

        {/* Explore Repos Button -> Placed after the stack */}
        <div data-aos="fade-up" className="mt-8 flex justify-center pb-24 relative z-20">
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg hover:bg-[#d4ff59] hover:text-black hover:border-transparent hover:shadow-[0_0_35px_rgba(212,255,89,0.3)] transition-all duration-500 group"
          >
            Explore All My Repositories
            <svg
              className="w-5 h-5 transform group-hover:translate-x-1.5 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
