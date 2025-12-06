import React, { useState } from 'react';
import Hero from './components/Hero';
import Section from './components/Section';
import { RESUME_DATA } from './constants';
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Target, 
  TrendingUp, 
  Users, 
  Database,
  Menu,
  X
} from 'lucide-react';

interface NavLinkProps {
  href: string;
  children?: React.ReactNode;
  onClick: () => void;
}

const NavLink = ({ href, children, onClick }: NavLinkProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    onClick();
  };

  return (
    <a 
      href={href} 
      className="text-slate-300 hover:text-primary transition-colors font-medium text-lg md:text-base cursor-pointer"
      onClick={handleClick}
    >
      {children}
    </a>
  );
};

const App: React.FC = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleNav = () => setIsNavOpen(!isNavOpen);
  const closeNav = () => setIsNavOpen(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    closeNav();
  };

  return (
    <div className="min-h-screen font-sans selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-secondary/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="font-serif font-bold text-xl tracking-wider text-white cursor-pointer select-none"
            onClick={scrollToTop}
          >
            SRS<span className="text-primary">.</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            <NavLink href="#experience" onClick={closeNav}>Experience</NavLink>
            <NavLink href="#education" onClick={closeNav}>Education</NavLink>
            <NavLink href="#skills" onClick={closeNav}>Skills</NavLink>
            <NavLink href="#interests" onClick={closeNav}>Interests</NavLink>
            <NavLink href="#awards" onClick={closeNav}>Awards</NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={toggleNav}>
            {isNavOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isNavOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-secondary border-b border-white/5 p-6 flex flex-col gap-4 shadow-2xl">
            <NavLink href="#experience" onClick={closeNav}>Experience</NavLink>
            <NavLink href="#education" onClick={closeNav}>Education</NavLink>
            <NavLink href="#skills" onClick={closeNav}>Skills</NavLink>
            <NavLink href="#interests" onClick={closeNav}>Interests</NavLink>
            <NavLink href="#awards" onClick={closeNav}>Awards</NavLink>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Experience Section */}
      <Section id="experience" title="Work Experience">
        <div className="relative border-l border-white/10 pl-8 ml-4 space-y-12">
          {RESUME_DATA.experience.map((exp, idx) => (
            <div key={idx} className="relative group">
              <span className="absolute -left-[41px] top-0 h-6 w-6 rounded-full border-4 border-secondary bg-primary shadow-[0_0_10px_rgba(225,29,72,0.5)]"></span>
              <div className="glass-card p-8 rounded-2xl hover:bg-white/5 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                    <h4 className="text-xl text-primary font-medium">{exp.company}</h4>
                  </div>
                  <span className="text-sm font-mono text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10 mt-2 md:mt-0 inline-block">
                    {exp.duration}
                  </span>
                </div>
                <ul className="space-y-3 mt-6">
                  {exp.description.map((point, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-300">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"></span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Responsibility Section */}
      <Section id="responsibility" className="bg-white/5">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-4">
             <h2 className="text-3xl font-serif font-bold text-white mb-6">
              Positions of <br/> 
              <span className="text-primary">Responsibility</span>
            </h2>
            <p className="text-slate-400">Leadership roles and contributions to institutional development.</p>
          </div>
          <div className="md:col-span-8 grid gap-6">
            {RESUME_DATA.responsibilities.map((resp, idx) => (
              <div key={idx} className="glass-card p-6 rounded-xl border-l-4 border-l-accent">
                <h3 className="text-xl font-bold text-white">{resp.organization}</h3>
                <p className="text-primary text-sm mb-4 font-semibold uppercase tracking-wider">{resp.role}</p>
                <ul className="space-y-2">
                   {resp.details.map((detail, i) => (
                     <li key={i} className="text-slate-300 text-sm flex gap-2">
                       <Briefcase className="w-4 h-4 text-slate-500 mt-0.5 flex-shrink-0" />
                       {detail}
                     </li>
                   ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Education Section */}
      <Section id="education" title="Education">
        <div className="grid md:grid-cols-2 gap-8">
          {RESUME_DATA.education.map((edu, idx) => (
            <div key={idx} className="group relative overflow-hidden rounded-2xl glass-card p-8 hover:-translate-y-2 transition-transform duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full -mr-4 -mt-4 transition-all group-hover:scale-110"></div>
              
              <div className="relative z-10">
                <GraduationCap className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{edu.institution}</h3>
                <p className="text-lg text-primary font-medium mb-4">{edu.degree}</p>
                <div className="flex justify-between items-center text-sm text-slate-400 border-t border-white/10 pt-4">
                  <span>{edu.year}</span>
                  {edu.score !== "-" && (
                    <span className="bg-white/10 px-2 py-1 rounded text-white font-mono">
                      {edu.score}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills" title="Skills & Expertise">
        <div className="grid md:grid-cols-2 gap-12">
          {RESUME_DATA.skills.map((skillGroup, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                {skillGroup.category === "Technical" ? <Database className="text-primary" /> : <Users className="text-accent" />}
                {skillGroup.category} Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((skill, i) => (
                  <span 
                    key={i} 
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 cursor-default
                      ${skillGroup.category === "Technical" 
                        ? "bg-slate-800 text-slate-200 border border-slate-700 hover:border-primary hover:text-primary" 
                        : "bg-slate-800 text-slate-200 border border-slate-700 hover:border-accent hover:text-accent"}
                    `}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Areas of Interest - Grid Layout */}
      <Section id="interests" title="Areas of Interest" className="bg-gradient-to-b from-transparent to-secondary">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESUME_DATA.areasOfInterest.map((interest, idx) => {
            const icons = [TrendingUp, Target, Users, Database];
            const Icon = icons[idx % icons.length];
            return (
              <div key={idx} className="glass-card p-6 rounded-xl flex flex-col items-center text-center hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <p className="font-medium text-slate-200">{interest}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Awards Section */}
      <Section id="awards" title="Extra Curricular">
        <div className="space-y-6">
          {RESUME_DATA.awards.map((award, idx) => (
            <div key={idx} className="flex items-start gap-4 p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/10">
              <div className="bg-yellow-500/20 p-3 rounded-full text-yellow-500 flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{award.title}</h3>
                <p className="text-slate-400 leading-relaxed">{award.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-white/10 mt-12">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-serif text-white mb-6">Let's Connect</h2>
          <div className="flex justify-center gap-8 mb-8">
             <a href={`mailto:${RESUME_DATA.personalInfo.email}`} className="text-slate-400 hover:text-primary transition-colors">Email</a>
             <a href={`https://${RESUME_DATA.personalInfo.linkedin}`} className="text-slate-400 hover:text-primary transition-colors">LinkedIn</a>
             <a href={`tel:${RESUME_DATA.personalInfo.phone}`} className="text-slate-400 hover:text-primary transition-colors">Phone</a>
          </div>
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Shivom Ranu Singh. Designed & Developed with React.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;