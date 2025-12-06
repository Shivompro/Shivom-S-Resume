import React from 'react';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  const { personalInfo } = RESUME_DATA;

  return (
    <div className="relative min-h-[100svh] flex flex-col justify-center bg-secondary overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '4s' }} />

      {/* Hero Content */}
      <div className="container mx-auto px-6 z-10 text-center">
        <div className="animate-fade-in-up">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4 md:mb-6 border border-primary/20">
            Portfolio & Resume
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif font-bold mb-4 md:mb-6 tracking-tight text-white leading-tight">
            Hello, I'm <br />
            <span className="text-white pb-2 inline-block">
              {personalInfo.name}
            </span>
          </h1>

          <p className="text-base md:text-xl text-slate-400 mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed">
            {personalInfo.title} | Driving Operational Efficiency & Brand Growth
          </p>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8 md:mb-12">
            <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 px-5 py-2 md:px-6 md:py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group text-sm md:text-base">
              <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              <span>{personalInfo.email}</span>
            </a>

            <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-2 px-5 py-2 md:px-6 md:py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group text-sm md:text-base">
              <Phone className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
              <span>{personalInfo.phone}</span>
            </a>

            <div className="flex items-center gap-2 px-5 py-2 md:px-6 md:py-3 bg-white/5 border border-white/10 rounded-full text-sm md:text-base">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="p-3 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white rounded-full transition-colors"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
