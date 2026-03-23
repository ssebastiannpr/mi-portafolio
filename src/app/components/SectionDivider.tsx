'use client';

const SectionDivider = () => {
  return (
    <div className="relative h-24 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
      {/* Top accent line with glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
      
      {/* Center decorative element */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex items-center gap-4">
          {/* Left line */}
          <div className="w-8 h-px bg-gradient-to-r from-transparent to-slate-500"></div>
          
          {/* Center dot */}
          <div className="w-2 h-2 rounded-full bg-slate-500"></div>
          
          {/* Right line */}
          <div className="w-8 h-px bg-gradient-to-l from-transparent to-slate-500"></div>
        </div>
      </div>

      {/* Vertical accent lines */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-600 to-transparent opacity-10"></div>
      <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-600 to-transparent opacity-10"></div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
    </div>
  );
};

export default SectionDivider;
