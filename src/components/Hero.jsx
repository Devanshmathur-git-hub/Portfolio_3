import { useEffect, useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';

const Hero = () => {
  const [isProfilePinned, setIsProfilePinned] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window === 'undefined') return;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      // Pin the profile image once the user scrolls past part of the hero
      setIsProfilePinned(scrollY > 260);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gray-100 pt-14">
      {/* Logo - Top Left (below navbar) */}
      <div className="absolute top-16 left-4 sm:left-8 z-20">
        <span className="text-2xl md:text-3xl font-bold text-black">DM</span>
      </div>

      {/* Split Screen Layout */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-3.5rem)]">
        {/* Left Side - Light Gray */}
        <div className="bg-gray-100 flex flex-col justify-center items-start px-4 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-20 md:py-0 relative z-10">
          <div className="max-w-lg w-full">
            <div className="inline-flex items-center mb-3 sm:mb-4 px-3 py-1.5 border border-black bg-white text-[10px] sm:text-[11px] font-medium tracking-wide uppercase">
              Open to SDE / Full-Stack Internships
            </div>
            <p className="text-base sm:text-lg md:text-xl text-black mb-2 font-normal">
              Hi, I am
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-3 sm:mb-4 leading-tight">
              Devansh Mathur
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-black mb-5 sm:mb-6 font-normal">
              Full-Stack Developer (MERN) / UI/UX Enthusiast
            </p>
            
            {/* Social Icons - Square Buttons (min 44px touch targets) */}
            <div className="flex items-center gap-3 sm:gap-4">
              <a
                href="mailto:devanshmathur745@gmail.com"
                className="group min-w-[44px] min-h-[44px] w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-black hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:scale-95"
                aria-label="Email"
              >
                <FaEnvelope className="text-black group-hover:text-white transition-colors shrink-0" size={20} />
              </a>
              <a
                href="https://github.com/Devanshmathur-git-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-[44px] min-h-[44px] w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-black hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:scale-95"
                aria-label="GitHub"
              >
                <FaGithub className="text-black group-hover:text-white transition-colors shrink-0" size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/devanshmathur-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group min-w-[44px] min-h-[44px] w-12 h-12 bg-white border-2 border-black flex items-center justify-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-black hover:shadow-[2px_2px_0_0_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 active:scale-95"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-black group-hover:text-white transition-colors shrink-0" size={20} />
              </a>
            </div>

            <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
              <button
                onClick={() => scrollToSection('portfolio')}
                className="min-h-[44px] px-6 sm:px-8 py-3 bg-black text-white text-sm font-semibold border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[1.5px] hover:translate-y-[1.5px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                View projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="min-h-[44px] px-6 sm:px-8 py-3 bg-white text-black text-sm font-semibold border-2 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] hover:shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:translate-x-[1.5px] hover:translate-y-[1.5px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                Contact me
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Deep Black */}
        <div className="bg-black flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 lg:px-16 py-12 sm:py-20 md:py-0 relative min-h-[280px] md:min-h-0">
          {/* Portrait Image - Overlapping; on mobile centered, animates to corner on scroll */}
          <div className="relative w-full h-full flex items-center justify-center">
            <div
              className={`overflow-hidden transition-all duration-500 ease-out ${
                isProfilePinned
                  ? 'fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 w-20 h-28 sm:w-24 sm:h-32 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.6)] border-2 border-white'
                  : 'w-56 h-72 sm:w-64 sm:h-80 md:w-96 md:h-[28.8rem] lg:w-[28.8rem] lg:h-[33.6rem] relative mx-auto md:mx-0 md:-ml-24'
              }`}
            >
              <img 
                src="/profile-image.png" 
                alt="Devansh Mathur" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
