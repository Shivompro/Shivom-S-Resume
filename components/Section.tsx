import React, { useEffect, useRef, useState } from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  title?: string;
}

const Section: React.FC<SectionProps> = ({ children, id, className = "", title }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    
    const currentElement = domRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }
    
    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return (
    <section 
      id={id} 
      ref={domRef}
      className={`py-16 transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${className}`}
    >
      <div className="container mx-auto px-6 max-w-5xl">
        {title && (
          <div className="mb-12 relative">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 inline-block z-10 relative">
              {title}
            </h2>
            <div className="absolute -bottom-2 left-0 w-20 h-1 bg-primary rounded-full"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-xl -z-1"></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;