import React, { useState, useEffect } from 'react';

const themeEmojis = {
  'dhiraj-dark': 'Dhiraj Dark 💜',
  'rose-pine': 'Rosé Pine 🌸',
  'tokyo-night': 'Tokyo Night 🏙️',
  'catppuccin': 'Catppuccin 🐱',
  'nord': 'Nord ❄️',
  'gruvbox': 'Gruvbox 🎃'
};

const phrases = [
  "Exploring LLMs & RAG pipelines 💎",
  "Building scalable backend systems 🚀",
  "Training ML models for production 🤖",
  "Crafting data-driven solutions 📊"
];

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem('portfolio-theme') || 'rose-pine');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [activeFile, setActiveFile] = useState('home.tsx');
  
  // Typewriter effect state
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(80);

  // Handle Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  // Handle Typewriter
  useEffect(() => {
    let timer = setTimeout(() => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(30);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(80);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="font-inter min-h-screen flex items-center justify-center p-0 sm:p-5 text-textMain">
      
      {/* Main VS Code Window */}
      <div className="w-full max-w-[1400px] h-screen sm:h-[90vh] sm:min-h-[700px] bg-base sm:rounded-xl overflow-hidden flex flex-col shadow-[0_25px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.05)]">
        
        {/* Title Bar */}
        <div className="h-[38px] bg-surface flex items-center px-3 border-b border-borderC select-none">
          <div className="flex gap-2 mr-5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
            <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
          </div>
          <div className="flex-1 text-center text-[13px] text-muted flex items-center justify-center gap-2">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z"/>
            </svg>
            dhiraj-talukdar : portfolio
            <span className="bg-hlMed px-2 py-0.5 rounded text-[11px] ml-2">Ctrl P</span>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Activity Bar */}
          <div className="w-[48px] bg-surface border-r border-borderC hidden md:flex flex-col items-center py-2">
            {[
              { id: 'explorer', icon: <path d="M3 9h18 M9 21V9" /> },
              { id: 'search', icon: <><circle cx="11" cy="11" r="7"/><path d="M21 21L16.5 16.5"/></> },
              { id: 'git', icon: <><circle cx="6" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M6 9V15C6 16.6569 7.34315 18 9 18H15"/></> },
            ].map(item => (
              <div key={item.id} className="w-12 h-12 flex items-center justify-center text-muted hover:text-textMain cursor-pointer relative transition-colors">
                {item.id === 'explorer' && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-textMain rounded-r-sm"></div>}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                  {item.id === 'explorer' && <rect x="3" y="3" width="18" height="18" rx="2" />}
                  {item.icon}
                </svg>
              </div>
            ))}
            <div className="flex-1"></div>
            <div className="w-12 h-12 flex items-center justify-center text-muted hover:text-textMain cursor-pointer transition-colors" onClick={() => setIsSettingsOpen(true)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-[220px] bg-surface border-r border-borderC hidden md:flex flex-col">
            <div className="p-3 px-4 text-[11px] font-semibold uppercase tracking-wider text-subtle">Portfolio</div>
            <div className="flex-1 overflow-y-auto px-2">
              {[
                { name: 'home.tsx', icon: '⚛', color: 'text-[#61dafb]' },
                { name: 'about.html', icon: '🌐', color: 'text-[#e34c26]' },
                { name: 'projects.js', icon: '📜', color: 'text-[#f7df1e]' },
                { name: 'skills.json', icon: '{ }', color: 'text-[#cbcb41]' },
                { name: 'experience.ts', icon: '📘', color: 'text-[#3178c6]' },
                { name: 'Dhiraj_Talukdar_Resume...', icon: '📄', color: 'text-[#fb4c4c]' }
              ].map(file => (
                <div 
                  key={file.name} 
                  onClick={() => setActiveFile(file.name)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md cursor-pointer text-[13px] transition-colors ${activeFile === file.name ? 'bg-hlMed' : 'hover:bg-hlLow'}`}
                >
                  <span className={`w-4 flex items-center justify-center text-sm ${file.color}`}>{file.icon}</span>
                  {file.name}
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-borderC">
              <button className="flex items-center gap-2 w-full p-2 bg-hlLow hover:bg-hlMed rounded-md text-[13px] transition-colors">
                <span>✨</span> Dhiraj's Copilot
                <span className="ml-auto bg-iris text-base px-1.5 py-0.5 rounded text-[10px] font-semibold">AI</span>
              </button>
            </div>
          </div>

          {/* Editor Area */}
          <div className="flex-1 flex flex-col overflow-hidden bg-base">
            <div className="h-9 bg-surface flex border-b border-borderC">
              <div className="flex items-center gap-2 px-4 text-[13px] cursor-pointer border-r border-borderC bg-base text-textMain relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-base group">
                <span className="text-sm text-[#61dafb]">⚛</span> home.tsx
                <span className="w-4 h-4 flex items-center justify-center rounded opacity-0 group-hover:opacity-100 hover:bg-hlLow transition-all">×</span>
              </div>
            </div>
            
            <div className="h-6.5 bg-base px-4 flex items-center gap-1.5 text-[12px] text-muted border-b border-borderC">
              <span className="text-subtle">dhiraj-talukdar</span> <span>›</span> <span className="text-subtle">src</span> <span>›</span> <span className="text-subtle">home.tsx</span>
            </div>

            <div className="flex-1 overflow-y-auto p-6 md:p-10 lg:px-16 pb-20">
              <p className="font-mono text-foam text-sm mb-6">// hello world !! Welcome to my portfolio</p>
              
              <h1 className="font-caveat text-[clamp(5rem,12vw,8rem)] font-bold leading-[0.9] mb-8">
                <span className="bg-gradient-to-br from-love to-rose text-transparent bg-clip-text block">Dhiraj</span>
                <span className="bg-gradient-to-br from-rose to-love text-transparent bg-clip-text block">Talukdar</span>
              </h1>

              <div className="flex flex-wrap gap-3 mb-6">
                {['Backend Engineer', 'AI / ML Dev', 'Data Scientist'].map((tag, i) => (
                  <span key={i} className="inline-flex items-center gap-2 px-4 py-2 bg-overlay border border-hlMed rounded-full text-sm font-medium">
                    <span className={`w-2 h-2 rounded-full ${i===1 ? 'bg-foam' : 'bg-[#28c840]'}`}></span>
                    {tag}
                  </span>
                ))}
              </div>

              <p className="font-mono text-subtle text-sm mb-5 min-h-[20px]">
                {text}<span className="inline-block w-0.5 h-[1.1em] bg-love align-text-bottom ml-0.5 animate-blink"></span>
              </p>

              <p className="text-base leading-relaxed text-subtle max-w-[600px] mb-8">
                I live at the crossroads of <strong className="text-textMain font-semibold">backend engineering</strong>, <strong className="text-textMain font-semibold">AI/ML</strong>, and <strong className="text-textMain font-semibold">data science</strong>. I build systems that are genuinely <strong className="text-textMain font-semibold">intelligent</strong> and <strong className="text-textMain font-semibold">scalable</strong>.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-16">
                <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-gradient-to-br from-love to-rose text-base hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(235,111,146,0.3)] transition-all border-none">
                  📁 Projects
                </button>
                <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-overlay border border-hlMed hover:bg-hlMed hover:-translate-y-0.5 transition-all">
                  👤 About Me
                </button>
                <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold bg-overlay border border-hlMed hover:bg-hlMed hover:-translate-y-0.5 transition-all">
                  ✉️ Contact
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 bg-overlay border border-hlMed rounded-2xl mb-10 overflow-hidden">
                {[
                  { val: '3+', label: 'Years' },
                  { val: '10+', label: 'Projects' },
                  { val: '∞', label: 'Curiosity' },
                  { val: 'svg', label: 'Always Learning' }
                ].map((stat, i) => (
                  <div key={i} className={`p-8 text-center relative ${i % 2 === 0 ? 'border-r border-hlMed' : ''} ${i < 2 ? 'border-b md:border-b-0 md:border-r border-hlMed' : ''} md:border-r`}>
                    <div className="font-mono text-4xl font-bold mb-2 flex justify-center">
                      {stat.val === 'svg' ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-9 h-9">
                          <line x1="12" y1="19" x2="12" y2="5"></line>
                          <polyline points="5 12 12 5 19 12"></polyline>
                        </svg>
                      ) : stat.val}
                    </div>
                    <div className="text-[12px] text-muted uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="h-[24px] bg-overlay flex items-center px-3 text-[12px] text-muted border-t border-borderC">
          <div className="flex items-center gap-1.5 px-2 text-textMain">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <circle cx="6" cy="6" r="3"/><path d="M6 9v12"/>
            </svg>
            main
          </div>
          <div className="px-2">↑1 ↓3</div>
          <div className="flex-1"></div>
          <div className="px-2 hidden sm:block">Copilot</div>
          <div className="px-2 hidden sm:block">TypeScript React</div>
          <div className="px-2 hidden sm:block">UTF-8</div>
          <div className="px-2">{themeEmojis[theme]}</div>
        </div>
      </div>

      {/* Settings Modal Overlay */}
      {isSettingsOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 transition-opacity" onClick={() => setIsSettingsOpen(false)}>
          <div className="w-[360px] max-h-[85vh] bg-surface rounded-xl border border-borderC shadow-[0_25px_60px_rgba(0,0,0,0.4)] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 overflow-y-auto flex-1">
              
              <div className="mb-6">
                <div className="text-[11px] font-semibold uppercase tracking-[1.5px] text-muted mb-3 flex items-center gap-2">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><circle cx="12" cy="12" r="10"/></svg>
                  Color Theme
                </div>
                {Object.entries({
                  'dhiraj-dark': { name: 'Dhiraj Dark', dot: '#0d0d0d', border: '#ff6b9d', emoji: '💜' },
                  'rose-pine': { name: 'Rosé Pine', dot: '#191724', border: '#eb6f92', emoji: '🌸' },
                  'tokyo-night': { name: 'Tokyo Night', dot: '#1a1b26', border: '#7aa2f7', emoji: '🏙️' },
                  'catppuccin': { name: 'Catppuccin', dot: '#1e1e2e', border: '#f38ba8', emoji: '🐱' },
                  'nord': { name: 'Nord', dot: '#2e3440', border: '#88c0d0', emoji: '❄️' },
                  'gruvbox': { name: 'Gruvbox', dot: '#282828', border: '#fe8019', emoji: '🎃' }
                }).map(([key, data]) => (
                  <div key={key} onClick={() => setTheme(key)} className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors mb-1 ${theme === key ? 'bg-hlMed' : 'hover:bg-hlLow'}`}>
                    <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center text-[12px]" style={{ backgroundColor: data.dot, borderColor: theme === key ? 'var(--accent)' : 'var(--border)' }}>
                      {data.emoji}
                    </div>
                    <span className="flex-1 text-sm">{data.name}</span>
                    {theme === key && <span className="text-accent">✓</span>}
                  </div>
                ))}
              </div>

            </div>
            <div className="p-4 px-5 border-t border-borderC text-[12px] text-muted leading-relaxed">
              Portfolio v3.0 · React + Vite + Tailwind<br/>
              Made with 💜 by <a href="#" className="text-accent hover:underline">Dhiraj Talukdar</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}