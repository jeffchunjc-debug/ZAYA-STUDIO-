/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, Instagram, Twitter, Linkedin, Menu, X } from "lucide-react";

const SERVICES = [
  {
    id: "01",
    title: "Experience",
    description: "Crafting immersive digital environments that resonate with human emotion and architectural precision.",
    span: "col-span-12 md:col-span-7",
  },
  {
    id: "02",
    title: "Product",
    description: "Building functional masterpieces that bridge the gap between complex technology and elegant utility.",
    span: "col-span-12 md:col-span-5",
  },
  {
    id: "03",
    title: "Communication",
    description: "Strategic storytelling that amplifies brand presence through high-fidelity visual narratives.",
    span: "col-span-12 md:col-span-12",
  },
];

interface Project {
  title: string;
  category: string;
  year: string;
  image: string;
}

const PROJECTS: Project[] = [
  {
    title: "Google Visitor Experience",
    category: "Experience / Wayfinding",
    year: "2026",
    image: "https://picsum.photos/seed/zaya1/1920/1080",
  },
  {
    title: "Season's Treatings",
    category: "3D / AI Experience",
    year: "2025",
    image: "https://picsum.photos/seed/zaya2/1920/1080",
  },
  {
    title: "Stranger Things Tour",
    category: "Experiential / Web App",
    year: "2025",
    image: "https://picsum.photos/seed/zaya3/1920/1080",
  },
  {
    title: "Doja Cat: Club Vie",
    category: "WebGL / Interactive",
    year: "2025",
    image: "https://picsum.photos/seed/zaya4/1920/1080",
  },
];

const PROCESS = [
  {
    id: "01",
    title: "Discovery & Strategy",
    description: "We dive deep into your brand's core, identifying the architectural pillars that will support your digital future.",
  },
  {
    id: "02",
    title: "Architectural Design",
    description: "Translating strategy into visual blueprints, we craft elegant interfaces that balance form and function.",
  },
  {
    id: "03",
    title: "Digital Craftsmanship",
    description: "Our engineers build with precision, using cutting-edge technologies to bring the vision to life with flawless execution.",
  },
  {
    id: "04",
    title: "Refinement & Launch",
    description: "Rigorous testing and meticulous polishing ensure a launch that is as impactful as it is seamless.",
  },
];

function SectionDivider() {
  return <div className="section-divider my-16 md:my-24 opacity-30" />;
}

function PortfolioItem({ project }: { project: Project; key?: any }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <motion.section
      ref={ref}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <div className="absolute inset-0 z-0">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-oxford-navy/60" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-burnt-copper uppercase tracking-[0.3em] text-xs mb-4 block">
            {project.category} — {project.year}
          </span>
          <h2 className="text-5xl md:text-8xl mb-8 tracking-wider">
            {project.title}
          </h2>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-burnt-copper hover:text-platinum-grey transition-colors group"
          >
            <span className="uppercase tracking-widest text-sm">View Project</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen selection:bg-burnt-copper selection:text-oxford-navy">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-10 flex justify-between items-center mix-blend-difference">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display tracking-[0.2em] text-platinum-grey"
        >
          ZAYA STUDIO
        </motion.div>
        
        <div className="hidden md:flex gap-12 text-xs uppercase tracking-[0.3em] text-platinum-grey/80">
          <a href="#services" className="hover:text-burnt-copper transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-burnt-copper transition-colors">Work</a>
          <a href="#process" className="hover:text-burnt-copper transition-colors">Process</a>
          <a href="#contact" className="hover:text-burnt-copper transition-colors">Contact</a>
        </div>

        <button 
          className="md:hidden text-platinum-grey"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 bg-oxford-navy z-40 flex flex-col items-center justify-center gap-8 text-2xl font-display tracking-widest"
        >
          <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#portfolio" onClick={() => setIsMenuOpen(false)}>Work</a>
          <a href="#process" onClick={() => setIsMenuOpen(false)}>Process</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </motion.div>
      )}

      {/* Hero Section */}
      <header className="h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="z-10"
        >
          <h1 className="text-6xl md:text-[10vw] leading-none mb-12 tracking-tight">
            Architecting <br />
            <span className="italic">Digital Elegance</span>
          </h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-burnt-copper text-oxford-navy px-10 py-4 rounded-none uppercase tracking-[0.4em] text-sm font-semibold hover:bg-platinum-grey transition-colors"
          >
            Explore Our Vision
          </motion.button>
        </motion.div>

        {/* Background Elements */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-burnt-copper/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-platinum-grey/10 rounded-full blur-[120px]" />
        </div>
      </header>

      <main className="container mx-auto px-6">
        <SectionDivider />

        {/* Services Section */}
        <section id="services" className="py-24">
          <div className="mb-24">
            <span className="text-burnt-copper uppercase tracking-[0.5em] text-xs mb-4 block">Our Expertise</span>
            <h2 className="text-5xl md:text-7xl tracking-wide">Functional Artistry</h2>
          </div>

          <div className="asymmetrical-grid">
            {SERVICES.map((service) => (
              <div key={service.id} className={`${service.span} service-card group`}>
                <span className="text-burnt-copper font-display text-4xl mb-6 block opacity-50 group-hover:opacity-100 transition-opacity">
                  {service.id}
                </span>
                <h3 className="text-3xl mb-4 tracking-wider group-hover:-translate-y-1 transition-transform duration-500">
                  {service.title}
                </h3>
                <p className="text-platinum-grey/80 leading-relaxed max-w-md group-hover:-translate-y-1 transition-transform duration-500 delay-75">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Portfolio Section */}
        <section id="portfolio" className="-mx-6">
          <div className="px-6 mb-24">
            <span className="text-burnt-copper uppercase tracking-[0.5em] text-xs mb-4 block">Selected Works</span>
            <h2 className="text-5xl md:text-7xl tracking-wide">The Archive</h2>
          </div>
          
          <div className="flex flex-col">
            {PROJECTS.map((project, index) => (
              <PortfolioItem key={index} project={project} />
            ))}
          </div>
        </section>

        <SectionDivider />

        {/* Process Section */}
        <section id="process" className="py-24">
          <div className="mb-24 text-right">
            <span className="text-burnt-copper uppercase tracking-[0.5em] text-xs mb-4 block">Our Methodology</span>
            <h2 className="text-5xl md:text-7xl tracking-wide">The Blueprint</h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {PROCESS.map((step, index) => (
              <div key={step.id} className="flex flex-col md:flex-row gap-12 mb-32 last:mb-0 items-start">
                <div className="md:w-1/3">
                  <span className="text-[150px] leading-none font-display text-outline opacity-40 select-none">
                    {step.id}
                  </span>
                </div>
                <div className="md:w-2/3 pt-12">
                  <h3 className="text-4xl mb-6 tracking-widest uppercase">{step.title}</h3>
                  <p className="text-xl text-platinum-grey/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <SectionDivider />
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-dark-navy pt-32 pb-12 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 mb-32">
            <div>
              <h2 className="text-4xl md:text-6xl mb-12 tracking-wide leading-tight">
                Ready to architect <br />
                your digital legacy?
              </h2>
              <a 
                href="mailto:hello@zaya.studio" 
                className="text-2xl md:text-4xl text-burnt-copper hover:text-platinum-grey transition-colors border-b border-burnt-copper pb-2"
              >
                hello@zaya.studio
              </a>
            </div>
            <div className="flex flex-col justify-end md:items-end gap-8">
              <div className="flex gap-8">
                <a href="#" className="text-platinum-grey hover:text-burnt-copper transition-colors"><Instagram /></a>
                <a href="#" className="text-platinum-grey hover:text-burnt-copper transition-colors"><Twitter /></a>
                <a href="#" className="text-platinum-grey hover:text-burnt-copper transition-colors"><Linkedin /></a>
              </div>
              <p className="text-xs uppercase tracking-[0.4em] text-platinum-grey/40">
                &copy; 2026 ZAYA Studio. All Rights Reserved.
              </p>
            </div>
          </div>

          <div className="relative">
            <h2 className="text-[15vw] md:text-[20vw] leading-none font-display text-platinum-grey/5 whitespace-nowrap select-none -mb-12 md:-mb-24">
              ZAYA STUDIO
            </h2>
          </div>
        </div>
      </footer>
    </div>
  );
}
