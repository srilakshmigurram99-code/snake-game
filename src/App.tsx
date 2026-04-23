import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 gap-8 relative">
      <div className="glitch-noise" />
      
      {/* Header Readout */}
      <header className="w-full max-w-4xl flex flex-col items-center z-10 font-mono">
        <div className="w-full flex justify-between text-[10px] opacity-40 mb-2 uppercase tracking-tighter">
           <span>LOCALHOST:3000 // USER_ID: aabhine17</span>
           <span className="animate-pulse">STABLE_OS_v4.2.1</span>
        </div>
        
        <div className="relative group">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-5xl md:text-8xl font-black uppercase text-[#00ffff] animate-glitch break-all leading-none"
          >
            GRID_PULSE
          </motion.h1>
          <div className="absolute top-0 left-0 w-full h-full bg-[#ff00ff]/20 translate-x-1 translate-y-1 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
        </div>

        <p className="mt-4 text-[12px] bg-[#ff00ff] text-black px-4 py-1 italic font-bold uppercase tracking-[0.3em]">
          Accessing Neural Archive... 100%
        </p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-center z-10">
        {/* Left Data Junk */}
        <aside className="hidden lg:flex flex-col gap-4 font-mono text-[9px] opacity-40 uppercase overflow-hidden h-[400px]">
           <div className="pixel-border p-2 bg-neutral-900/20">
              <span className="text-[#00ffff]">ROOT_ACCESS_LOG:</span>
              <div className="mt-2 space-y-1">
                 {Array.from({ length: 12 }).map((_, i) => (
                   <p key={i}> {`> PUSH_THREAD_0x${(Math.random() * 0xFFFF | 0).toString(16).toUpperCase()}..`} </p>
                 ))}
              </div>
           </div>
           <div className="pixel-border p-2 bg-neutral-900/20 flex-1 flex flex-col justify-end">
              <span className="text-[#ff00ff]">MEMORY_FRAGMENTATION:</span>
              <div className="h-20 w-full bg-neutral-950 mt-2 relative overflow-hidden">
                 <div className="absolute inset-0 bg-white/5 grid grid-cols-8 grid-rows-8 gap-[1px]">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div key={i} className={`w-full h-full ${Math.random() > 0.7 ? 'bg-cyan-500' : 'bg-transparent'}`} />
                    ))}
                 </div>
              </div>
           </div>
        </aside>

        {/* Core Interface */}
        <div className="flex flex-col gap-8">
           <SnakeGame />
           <div className="lg:hidden">
              <MusicPlayer />
           </div>
        </div>

        {/* Right Data Junk */}
        <aside className="hidden lg:flex flex-col gap-8 items-end">
           <MusicPlayer />
           
           <div className="w-full pixel-border p-4 bg-black font-mono">
              <div className="flex justify-between text-[#00ffff] mb-2 uppercase text-[10px]">
                 <span>UPLINK_STATUS</span>
                 <span className="animate-pulse">ENCRYPTED</span>
              </div>
              <div className="h-1 w-full bg-neutral-900 overflow-hidden">
                 <motion.div 
                    animate={{ x: [-100, 300] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-1/4 h-full bg-[#ff00ff]"
                 />
              </div>
           </div>
           
           <div className="text-[10px] font-mono opacity-50 space-y-1 text-right italic">
              <p>HARDWARE_ID: AIS-40439</p>
              <p>SIGNAL: PURE_SILENCE</p>
              <p className="text-[#ff00ff]">STATUS: NOMINAL_ERROR</p>
           </div>
        </aside>
      </main>

      <footer className="z-10 w-full max-w-4xl border-t-2 border-[#00ffff]/20 pt-4 flex justify-between font-mono text-[8px] opacity-30 uppercase tracking-[0.5em]">
          <span>UNAUTHORIZED ACCESS DETECTED</span>
          <span>SYSTEM TIME: {new Date().toLocaleTimeString()}</span>
      </footer>
    </div>
  );
}
