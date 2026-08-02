import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-slate-950 text-slate-50 px-6">
      
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-blue-900/20 blur-[120px]"></div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 w-full">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Alfred Kiptoo</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-300 font-medium">
            Software Developer
          </h2>
          <p className="text-lg text-slate-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
            I build fast, accessible, and dynamic web applications. Currently pushing my technical boundaries while pursuing my Diploma in Software Development.
          </p>
          
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 justify-center md:justify-start">
            <a href="#projects" className="w-full sm:w-auto px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-200 shadow-lg shadow-blue-500/20">
              View Projects
            </a>
            <a href="https://github.com/Alphie473" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition-colors duration-200 ring-1 ring-slate-700">
              GitHub Profile
            </a>
          </div>
        </div>

        {/* Profile Image Area */}
        <div className="flex-1 w-full max-w-sm md:max-w-md">
          <div className="aspect-square rounded-2xl bg-slate-800 ring-1 ring-slate-700 shadow-2xl flex items-center justify-center overflow-hidden">
             {/* Replace this div with your actual image tag later */}
            <span className="text-slate-500 font-mono text-sm">Drop your portrait here</span>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;