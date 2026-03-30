import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Globe, Play, ChevronRight, Mail, Terminal, Skull } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

const dict = {
  en: {
    nav: { intro: "INTRO", reel: "SHOWREEL", projects: "PROJECTS", contact: "CONTACT" },
    intro: {
      title: "DIGITAL.SANCTUARY",
      subtitle: "VISUAL CONCEPTS // EXPERIMENTAL ANIMATION // DIGITAL ART",
      desc: "Transcending reality through binary dreams. We exist in the liminal space between the physical and the pixelated, crafting weirdcore aesthetics and y2k futures.",
      btn: "ENTER_THE_VOID"
    },
    reel: {
      title: "PAST_VISIONS.MP4",
      play: "PLAY_SEQUENCE",
      year: "1999-2025",
      nowPlaying: "NOW PLAYING: SHOWREEL_V3.1.avi"
    },
    projects: {
      title: "ARCHIVE_LOGS",
      items: [
        { title: "SYSTEM_ERROR", desc: "Experimental visual loop investigating digital decay.", tags: ["CGI", "Glitch"] },
        { title: "NEURO_PLASTIC", desc: "Interactive weirdcore installation for the web.", tags: ["WebGL", "Y2K"] },
        { title: "VOID.EXE", desc: "Digital fashion lookbook set in a liminal mall.", tags: ["3D", "Cyber"] },
        { title: "LIMINAL_DREAMS", desc: "Audio-visual experience exploring backrooms.", tags: ["Animation", "Sound"] }
      ]
    },
    contact: {
      title: "ESTABLISH_CONNECTION",
      email: "EMAIL_US.EXE",
      socials: "NETWORK_NODES",
      warning: "WARNING: PROLONGED EXPOSURE MAY CAUSE DIGITAL HALLUCINATIONS",
      marquee: ">>> OPEN FOR COMMISSIONS >>> ACCEPTING DATA TRANSFERS >>> CONNECT NOW >>>"
    }
  },
  zh: {
    nav: { intro: "介绍", reel: "演示夹", projects: "项目归档", contact: "通信端口" },
    intro: {
      title: "数字避难所",
      subtitle: "视觉概念 // 实验动画 // 数字艺术",
      desc: "通过二进制的梦境超越现实边界。我们存在于物理与像素化的中间地带，打造怪核美学与千禧年未来。",
      btn: "进入虚空"
    },
    reel: {
      title: "往日景象.MP4",
      play: "播放序列",
      year: "1999-2025",
      nowPlaying: "正在播放：年度演示夹_V3.1.avi"
    },
    projects: {
      title: "归档日志",
      items: [
        { title: "系统崩溃", desc: "探索数字衰退的实验性视觉循环。", tags: ["CGI", "故障艺术"] },
        { title: "神经可塑性", desc: "基于Web的互动式怪核装置。", tags: ["WebGL", "Y2K"] },
        { title: "虚空.EXE", desc: "设定在阈限商场中的数字时尚型录。", tags: ["3D", "赛博"] },
        { title: "阈限梦境", desc: "探索后室空间的视听体验。", tags: ["动画", "声音"] }
      ]
    },
    contact: {
      title: "建立连接",
      email: "发送邮件.EXE",
      socials: "网络节点",
      warning: "警告：长时间接触可能引起数字幻觉",
      marquee: ">>> 开放委托中 >>> 接收数据传输 >>> 立即连接 >>>"
    }
  }
};

const images = [
  "https://images.unsplash.com/photo-1765410854540-a902502dcdd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnbGl0Y2glMjBhcnQlMjBhYnN0cmFjdHxlbnwxfHx8fDE3NzQ4MjY2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1729167318434-5cefa05fa3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBhYnN0cmFjdCUyMDNkfGVufDF8fHx8MTc3NDgyNjYzOXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1635151926699-f3d5174b0049?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWlyZGNvcmUlMjBsaW1pbmFsJTIwc3BhY2V8ZW58MXx8fHwxNzc0ODI2NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1606217141222-ac6bdbbd9b65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5MmslMjBhZXN0aGV0aWMlMjBtZXRhbGxpY3xlbnwxfHx8fDE3NzQ4MjY2Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080"
];

// Reusable Y2K Window Component
const Win95Window = ({ title, children, className = "" }) => (
  <div className={`border-2 border-t-white border-l-white border-b-gray-800 border-r-gray-800 bg-[#c0c0c0] p-[2px] shadow-[4px_4px_0_rgba(0,0,0,0.5)] ${className}`}>
    <div className="bg-gradient-to-r from-blue-800 to-blue-500 px-2 py-1 flex justify-between items-center text-white font-bold text-sm tracking-wide font-sans">
      <span className="flex items-center gap-2">
        <Terminal size={14} />
        {title}
      </span>
      <div className="flex gap-1">
        <button className="w-5 h-5 bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-gray-800 border-r-gray-800 flex items-center justify-center text-black font-bold active:border-t-gray-800 active:border-l-gray-800 active:border-b-white active:border-r-white">_</button>
        <button className="w-5 h-5 bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-gray-800 border-r-gray-800 flex items-center justify-center text-black font-bold active:border-t-gray-800 active:border-l-gray-800 active:border-b-white active:border-r-white">□</button>
        <button className="w-5 h-5 bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-gray-800 border-r-gray-800 flex items-center justify-center text-black font-bold active:border-t-gray-800 active:border-l-gray-800 active:border-b-white active:border-r-white">×</button>
      </div>
    </div>
    <div className="p-3 text-black">
      {children}
    </div>
  </div>
);

// Cyber Panel Component
const CyberPanel = ({ children, className = "" }) => (
  <div className={`border border-green-500 bg-black/90 text-green-500 p-4 shadow-[0_0_15px_rgba(0,255,0,0.15)] relative overflow-hidden ${className}`}>
    <div className="absolute top-0 left-0 w-full h-[1px] bg-green-500/50 animate-[scanline_3s_linear_infinite]" />
    {children}
  </div>
);

export default function App() {
  const [lang, setLang] = useState('en');
  const t = dict[lang];

  useEffect(() => {
    // Add smooth scrolling to html
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'zh' : 'en');
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-mono selection:bg-fuchsia-600 selection:text-white pb-20">
      {/* Global Styles for Effects */}
      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(1000%); }
        }
        .crt::before {
          content: " ";
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          right: 0;
          background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
          z-index: 50;
          background-size: 100% 2px, 3px 100%;
          pointer-events: none;
        }
        @keyframes glitch {
          0% { text-shadow: 0.05em 0 0 rgba(255,0,0,.75), -0.05em -0.025em 0 rgba(0,255,0,.75), -0.025em 0.05em 0 rgba(0,0,255,.75); }
          14% { text-shadow: 0.05em 0 0 rgba(255,0,0,.75), -0.05em -0.025em 0 rgba(0,255,0,.75), -0.025em 0.05em 0 rgba(0,0,255,.75); }
          15% { text-shadow: -0.05em -0.025em 0 rgba(255,0,0,.75), 0.025em 0.025em 0 rgba(0,255,0,.75), -0.05em -0.05em 0 rgba(0,0,255,.75); }
          49% { text-shadow: -0.05em -0.025em 0 rgba(255,0,0,.75), 0.025em 0.025em 0 rgba(0,255,0,.75), -0.05em -0.05em 0 rgba(0,0,255,.75); }
          50% { text-shadow: 0.025em 0.05em 0 rgba(255,0,0,.75), 0.05em 0 0 rgba(0,255,0,.75), 0 -0.05em 0 rgba(0,0,255,.75); }
          99% { text-shadow: 0.025em 0.05em 0 rgba(255,0,0,.75), 0.05em 0 0 rgba(0,255,0,.75), 0 -0.05em 0 rgba(0,0,255,.75); }
          100% { text-shadow: -0.025em 0 0 rgba(255,0,0,.75), -0.025em -0.025em 0 rgba(0,255,0,.75), -0.025em -0.05em 0 rgba(0,0,255,.75); }
        }
        .text-glitch {
          animation: glitch 1s linear infinite;
        }
        .marquee {
          white-space: nowrap;
          overflow: hidden;
          box-sizing: border-box;
        }
        .marquee span {
          display: inline-block;
          padding-left: 100%;
          animation: marquee 15s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translate(0, 0); }
          100% { transform: translate(-100%, 0); }
        }
      `}</style>

      {/* CRT Overlay */}
      <div className="crt" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-black/80 backdrop-blur-sm border-b border-green-500/30 p-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-green-400 font-bold text-xl hover:text-white transition-colors">
            <Skull className="animate-pulse text-fuchsia-500" />
            <span className="hidden sm:inline">STUDIO_X</span>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-8 text-sm sm:text-base">
            <a href="#intro" className="hover:text-fuchsia-400 hover:underline decoration-wavy transition-all">{t.nav.intro}</a>
            <a href="#reel" className="hover:text-fuchsia-400 hover:underline decoration-wavy transition-all">{t.nav.reel}</a>
            <a href="#projects" className="hover:text-fuchsia-400 hover:underline decoration-wavy transition-all">{t.nav.projects}</a>
            <a href="#contact" className="hover:text-fuchsia-400 hover:underline decoration-wavy transition-all">{t.nav.contact}</a>
            
            <button 
              onClick={toggleLang}
              className="ml-4 px-3 py-1 border-2 border-t-white border-l-white border-b-gray-600 border-r-gray-600 bg-[#c0c0c0] text-black font-bold flex items-center gap-2 active:border-t-gray-600 active:border-l-gray-600 active:border-b-white active:border-r-white"
            >
              <Globe size={16} />
              {lang === 'en' ? '中文' : 'EN'}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 pt-32 space-y-32 relative z-10">
        
        {/* Intro Section */}
        <section id="intro" className="min-h-[70vh] flex flex-col justify-center items-start relative">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-fuchsia-500 to-blue-500 text-glitch relative">
              {t.intro.title}
            </h1>
            
            <div className="bg-fuchsia-600/20 border-l-4 border-fuchsia-500 p-4 mb-8 inline-block">
              <h2 className="text-xl sm:text-2xl text-green-300 font-bold uppercase tracking-widest">
                {t.intro.subtitle}
              </h2>
            </div>
            
            <p className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-12 max-w-2xl border border-dashed border-gray-700 p-6 bg-gray-900/50">
              {t.intro.desc}
            </p>
            
            <button className="px-8 py-4 bg-transparent border border-green-500 text-green-500 font-bold text-xl hover:bg-green-500 hover:text-black transition-all group flex items-center gap-3">
              {t.intro.btn}
              <ChevronRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="hidden md:block absolute right-10 top-20 w-64 h-64 border border-fuchsia-500/30 rounded-full blur-3xl bg-fuchsia-500/10"
          />
        </section>

        {/* Showreel Section */}
        <section id="reel" className="scroll-mt-32">
          <div className="flex flex-col items-center">
            <Win95Window title={t.reel.title} className="w-full max-w-4xl">
              <div className="bg-black relative aspect-video border-[3px] border-t-gray-800 border-l-gray-800 border-b-white border-r-white overflow-hidden group flex items-center justify-center cursor-pointer">
                
                {/* Simulated video background */}
                <ImageWithFallback 
                  src={images[0]} 
                  alt="Showreel Background"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Glitch Overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-50 mix-blend-overlay"></div>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-20 h-20 sm:w-24 sm:h-24 bg-fuchsia-600 rounded-full flex items-center justify-center text-white mb-4 shadow-[0_0_30px_rgba(217,70,239,0.5)] border-4 border-black"
                  >
                    <Play size={40} className="ml-2" />
                  </motion.div>
                  <p className="font-mono text-white text-xl font-bold tracking-[0.2em] uppercase text-glitch">
                    {t.reel.play}
                  </p>
                </div>

                {/* VCR OSD */}
                <div className="absolute top-4 left-4 text-green-500 font-mono text-xl sm:text-2xl font-bold drop-shadow-[0_2px_2px_rgba(0,0,0,1)]">
                  REC •
                </div>
                <div className="absolute bottom-4 right-4 text-white font-mono text-sm sm:text-base opacity-70">
                  {t.reel.year} // 00:00:00:00
                </div>
              </div>
              
              {/* Media Player Controls */}
              <div className="mt-3 bg-[#dfdfdf] border-2 border-t-gray-800 border-l-gray-800 border-b-white border-r-white p-2 flex items-center justify-between">
                <div className="text-black text-xs sm:text-sm font-mono truncate mr-4">
                  {t.reel.nowPlaying}
                </div>
                <div className="flex gap-1 shrink-0">
                  {['⏮', '▶', '⏸', '⏭'].map((btn, i) => (
                    <button key={i} className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-[#c0c0c0] border-2 border-t-white border-l-white border-b-gray-800 border-r-gray-800 active:border-t-gray-800 active:border-l-gray-800 active:border-b-white active:border-r-white text-black">
                      {btn}
                    </button>
                  ))}
                </div>
              </div>
            </Win95Window>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-12 border-b border-gray-800 pb-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-widest uppercase">
              {t.projects.title}
            </h2>
            <div className="h-[2px] flex-grow bg-gradient-to-r from-green-500 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {t.projects.items.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-crosshair"
              >
                <CyberPanel className="h-full flex flex-col hover:bg-green-900/20 transition-colors duration-500">
                  <div className="relative aspect-[4/3] w-full overflow-hidden mb-6 border border-green-500/30 group-hover:border-green-400">
                    <ImageWithFallback 
                      src={images[index % images.length]} 
                      alt={item.title}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-green-500/20 mix-blend-color group-hover:opacity-0 transition-opacity"></div>
                    
                    {/* Floating Tag */}
                    <div className="absolute top-2 right-2 bg-black border border-green-500 text-xs px-2 py-1">
                      FILE_ID: 0x0{index + 1}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 mb-6 flex-grow text-sm sm:text-base">
                    {item.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {item.tags.map(tag => (
                      <span key={tag} className="text-xs bg-gray-900 text-green-500 border border-green-900 px-2 py-1 uppercase tracking-wider">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </CyberPanel>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-32 pb-32">
          
          <div className="bg-red-900/20 border border-red-500 p-4 mb-8 text-red-500 text-center uppercase tracking-widest font-bold text-sm sm:text-base animate-pulse">
            {t.contact.warning}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Win95Window title="SYSTEM_MESSAGE" className="h-full">
              <div className="bg-white p-4 h-full min-h-[250px] flex flex-col justify-center items-center text-center border-[3px] border-t-gray-800 border-l-gray-800 border-b-white border-r-white">
                <Skull size={48} className="text-black mb-4" />
                <h2 className="text-2xl font-bold mb-6 uppercase">{t.contact.title}</h2>
                <button className="bg-blue-800 text-white font-bold py-3 px-8 border-2 border-t-blue-400 border-l-blue-400 border-b-black border-r-black hover:bg-blue-700 active:border-t-black active:border-l-black active:border-b-blue-400 active:border-r-blue-400 flex items-center gap-3 w-full max-w-xs justify-center text-lg">
                  <Mail />
                  {t.contact.email}
                </button>
              </div>
            </Win95Window>

            <CyberPanel className="flex flex-col justify-center">
              <h3 className="text-xl font-bold mb-6 uppercase border-b border-green-500/50 pb-2">
                {t.contact.socials}
              </h3>
              <ul className="space-y-4">
                {['INSTAGRAM', 'TWITTER_X', 'BEHANCE', 'DISCORD'].map((social, i) => (
                  <li key={social} className="flex items-center gap-4 group cursor-pointer">
                    <span className="text-green-500/50 group-hover:text-green-400">[{i}]</span>
                    <span className="text-lg group-hover:translate-x-4 transition-transform group-hover:text-white">
                      {social}
                    </span>
                    <span className="ml-auto opacity-0 group-hover:opacity-100 text-fuchsia-500 transition-opacity">
                      {'<CONNECT>'}
                    </span>
                  </li>
                ))}
              </ul>
            </CyberPanel>
          </div>
        </section>

      </main>

      {/* Marquee Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-fuchsia-600 text-white border-t border-fuchsia-400 z-40 py-1">
        <div className="marquee font-mono text-sm uppercase font-bold tracking-widest">
          <span>{t.contact.marquee} {t.contact.marquee} {t.contact.marquee}</span>
        </div>
      </footer>
    </div>
  );
}
