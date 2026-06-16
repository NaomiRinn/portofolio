import React, { useState } from 'react';
import {
  Terminal,
  Cpu,
  Layers,
  Database,
  Shield,
  Network,
  FolderGit2,
  GraduationCap,
  Mail,
  Linkedin,
  Github,
  ExternalLink,
  Copy,
  Check,
  MapPin,
  ArrowRight,
  Lock,
  Compass
} from 'lucide-react';

function App() {
  const [copiedText, setCopiedText] = useState('');
  const [terminalTab, setTerminalTab] = useState('bio');
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState([
    { type: 'input', text: 'whoami' },
    { type: 'output', text: 'affanfajar — Student, Full-Stack Dev & Security Enthusiast' }
  ]);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const cmd = terminalInput.trim().toLowerCase();
    let reply = '';

    if (cmd === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    } else if (cmd === 'help') {
      reply = 'Available commands: bio, skills, projects, contact, clear, neofetch';
    } else if (cmd === 'bio') {
      reply = 'Saya adalah mahasiswa Teknik Informatika yang fokus pada pengembangan web modern aman & responsif, menggabungkan kode kreatif dengan kesadaran siber.';
    } else if (cmd === 'skills') {
      reply = 'Frontend: React, Vite, Tailwind CSS. Backend: Node.js, Express. DB: SQL & NoSQL. Security: Debian 12, Ansible, MikroTik, Web Security.';
    } else if (cmd === 'projects') {
      reply = '1. AUVRA Skin Barrier (Coding Camp Project) | 2. Nexus Cyber Defense Landing Page';
    } else if (cmd === 'contact') {
      reply = 'Email: affanfajar.dev@gmail.com | GitHub: github.com/affanfajar | LinkedIn: linkedin.com/in/affanfajar';
    } else if (cmd === 'neofetch') {
      reply = `AFFAN@CYBER-PORTFOLIO\n--------------------\nOS: Debian 12 / React 19\nHost: Purwokerto, Jawa Tengah\nFocus: Web Security & Server Hardening\nTech Stack: React, Vite, Node, Express, Ansible, MikroTik`;
    } else {
      reply = `Command not found: '${cmd}'. Type 'help' for available commands.`;
    }

    setTerminalLogs([
      ...terminalLogs,
      { type: 'input', text: terminalInput },
      { type: 'output', text: reply }
    ]);
    setTerminalInput('');
  };

  return (
    <div className="min-h-screen bg-neoDark text-white p-4 sm:p-8 font-sans selection:bg-neoPink selection:text-black">

      {/* Decorative Grid Lines Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10 opacity-70"></div>

      {/* HEADER / NAVIGATION */}
      <header className="max-w-7xl mx-auto mb-12">
        <div className="border-4 border-black bg-neoYellow text-black p-4 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-neo-black-lg transform -rotate-1 hover:rotate-0 transition-transform duration-200">
          <div className="flex items-center gap-3">
            <div className="bg-black text-neoYellow p-2 font-mono font-bold text-xl border-2 border-black">
              AFM_
            </div>
            <div>
              <h1 className="font-extrabold text-2xl tracking-tight leading-none uppercase">Affan Fajar Maulana</h1>
              <p className="text-xs font-mono font-bold mt-1 tracking-wider">SECURE_DEV // NET_ENG</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-2">
            <a href="#about" className="px-4 py-2 border-2 border-black bg-white font-bold text-sm shadow-neo-black hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-pink transition-all">
              ABOUT
            </a>
            <a href="#skills" className="px-4 py-2 border-2 border-black bg-neoCyan font-bold text-sm shadow-neo-black hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-pink transition-all">
              TECH STACKS
            </a>
            <a href="#projects" className="px-4 py-2 border-2 border-black bg-neoPink text-white font-bold text-sm shadow-neo-black hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-cyan transition-all">
              PROJECTS
            </a>
            <a href="#contact" className="px-4 py-2 border-2 border-black bg-neoGreen text-black font-bold text-sm shadow-neo-black hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-neo-pink transition-all">
              CONTACT
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <main className="max-w-7xl mx-auto">
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">

          {/* Hero Left: Big Title & Badges */}
          <div className="lg:col-span-7 flex flex-col gap-6">

            {/* Tag Badge */}
            <div className="flex flex-wrap gap-3">
              <span className="bg-neoPink text-white border-2 border-black px-3 py-1 font-mono text-xs font-bold shadow-neo-black rotate-1">
                🚀 OPEN FOR OPPORTUNITIES
              </span>
              <span className="bg-neoCyan text-black border-2 border-black px-3 py-1 font-mono text-xs font-bold shadow-neo-black -rotate-1 flex items-center gap-1">
                <MapPin size={12} /> Purwokerto, Jawa Tengah
              </span>
            </div>

            {/* Giant Heading */}
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-neoPink to-neoCyan opacity-30 blur-lg -z-10"></div>
              <h2 className="text-4xl sm:text-6xl font-black uppercase leading-tight tracking-tight border-4 border-black p-6 bg-neoDark shadow-neo-cyan transform rotate-0.5">
                Full-Stack <span className="text-neoYellow">Web Developer</span> <br />
                & <span className="text-neoPink">Cybersecurity</span> Enthusiast
              </h2>
            </div>

            {/* Introduction Box */}
            <div className="border-4 border-black bg-white text-black p-6 shadow-neo-black-lg -rotate-0.5 hover:rotate-0 transition-transform">
              <div className="flex items-center gap-2 mb-3 border-b-2 border-black pb-2">
                <Compass className="text-neoPink animate-spin-slow" size={24} />
                <h3 className="font-extrabold text-xl">MISSION BRIEF</h3>
              </div>
              <p className="text-base sm:text-lg font-medium leading-relaxed">
                Saya adalah seorang mahasiswa Teknik Informatika yang berfokus pada pengembangan aplikasi web modern yang aman, responsif, dan berperforma tinggi. Menggabungkan kreativitas dalam kode dengan kesadaran penuh terhadap keamanan siber untuk menciptakan solusi digital terbaik.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="bg-neoLight border border-black px-2 py-0.5 text-xs font-mono font-bold">#WebSecurity</span>
                <span className="bg-neoLight border border-black px-2 py-0.5 text-xs font-mono font-bold">#ServerHardening</span>
                <span className="bg-neoLight border border-black px-2 py-0.5 text-xs font-mono font-bold">#SecureCoding</span>
              </div>
            </div>

            {/* Quick CTAs */}
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="flex-1 min-w-[200px] border-4 border-black bg-neoGreen text-black font-extrabold text-lg py-4 px-6 shadow-neo-black text-center hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150 flex items-center justify-center gap-2">
                View My Projects <ArrowRight size={20} />
              </a>
              <a href="#contact" className="flex-1 min-w-[200px] border-4 border-black bg-neoYellow text-black font-extrabold text-lg py-4 px-6 shadow-neo-black text-center hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150 flex items-center justify-center gap-2">
                Let's Collab <Mail size={20} />
              </a>
            </div>

          </div>

          {/* Hero Right: Interactive Cyber Terminal Mockup */}
          <div className="lg:col-span-5 border-4 border-black shadow-neo-pink bg-[#0F141F] overflow-hidden transform rotate-1">
            {/* Terminal Header */}
            <div className="bg-black border-b-4 border-black px-4 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-neoPink inline-block border border-black"></span>
                <span className="w-3 h-3 rounded-full bg-neoYellow inline-block border border-black"></span>
                <span className="w-3 h-3 rounded-full bg-neoGreen inline-block border border-black"></span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                <Terminal size={14} className="text-neoCyan" />
                <span>affan@cybersec-core: ~</span>
              </div>
              <div>
                <Lock size={12} className="text-neoGreen" />
              </div>
            </div>

            {/* Terminal Tabs */}
            <div className="flex bg-[#161C2A] border-b-2 border-black font-mono text-xs">
              <button
                onClick={() => setTerminalTab('bio')}
                className={`px-4 py-2 border-r-2 border-black font-bold uppercase transition-colors ${terminalTab === 'bio' ? 'bg-neoCyan text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Bio
              </button>
              <button
                onClick={() => setTerminalTab('skills')}
                className={`px-4 py-2 border-r-2 border-black font-bold uppercase transition-colors ${terminalTab === 'skills' ? 'bg-neoYellow text-black' : 'text-gray-400 hover:text-white'}`}
              >
                Core.sys
              </button>
              <button
                onClick={() => setTerminalTab('terminal')}
                className={`px-4 py-2 font-bold uppercase transition-colors ${terminalTab === 'terminal' ? 'bg-neoPink text-white' : 'text-gray-400 hover:text-white'}`}
              >
                Interactive CLI
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-4 font-mono text-sm min-h-[280px] max-h-[350px] overflow-y-auto bg-[#0A0D14]">
              {terminalTab === 'bio' && (
                <div className="space-y-3">
                  <div className="text-neoCyan font-bold">&gt; systemctl status profile.service</div>
                  <div className="text-gray-400 text-xs">● profile.service - Affan Fajar Maulana Portfolio Info</div>
                  <div className="text-gray-300">Active: <span className="bg-neoGreen text-black px-1 text-xs font-bold">active (running)</span> since Tue 2026-06-16</div>
                  <p className="text-neoLight leading-relaxed mt-2 text-xs sm:text-sm">
                    "Saya menggabungkan kreativitas pemrograman frontend dengan pertahanan siber backend untuk membuat aplikasi yang kokoh terhadap serangan luar, berkecepatan tinggi, dan berpenampilan unik."
                  </p>
                  <div className="mt-4 border-t border-gray-800 pt-2 text-xs text-gray-500">
                    Press command tabs above to inspect other systems.
                  </div>
                </div>
              )}

              {terminalTab === 'skills' && (
                <div className="space-y-4">
                  <div className="text-neoYellow font-bold">&gt; grep -R "skills" ./capabilities/</div>
                  <div>
                    <span className="text-neoPink font-bold">Frontend:</span> React.js, Vite, Tailwind CSS (Custom Dark, Glassmorphism, Cyberpunk UI).
                  </div>
                  <div>
                    <span className="text-neoCyan font-bold">Backend:</span> Node.js, Express.js, API Design & Security.
                  </div>
                  <div>
                    <span className="text-neoGreen font-bold">Infrastructure:</span> Debian 12 Server Administration, Server Hardening, Firewall configuration, Ansible Automation, MikroTik RouterOS config.
                  </div>
                </div>
              )}

              {terminalTab === 'terminal' && (
                <div className="space-y-2">
                  <div className="text-xs text-gray-500 mb-2">Type "help" for a list of available commands.</div>
                  {terminalLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed">
                      {log.type === 'input' ? (
                        <div className="flex text-neoPink font-bold">
                          <span className="text-neoCyan mr-2">affan@cybersec:~$</span>
                          <span>{log.text}</span>
                        </div>
                      ) : (
                        <div className="text-neoLight whitespace-pre-wrap pl-4 border-l-2 border-neoPink/30 py-1 bg-black/20 my-1 text-xs">
                          {log.text}
                        </div>
                      )}
                    </div>
                  ))}

                  <form onSubmit={handleTerminalSubmit} className="flex items-center text-neoPink font-bold mt-2">
                    <span className="text-neoCyan mr-2">affan@cybersec:~$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="try 'neofetch' or 'help'..."
                      className="bg-transparent text-white focus:outline-none w-full font-mono placeholder-gray-700"
                    />
                  </form>
                </div>
              )}
            </div>

            {/* Terminal Footer */}
            <div className="bg-black border-t-2 border-black px-4 py-2 flex justify-between items-center text-[10px] text-gray-500 font-mono">
              <span>STATUS: EXCELLENT</span>
              <span>SECURE LAYER ACTIVE</span>
            </div>
          </div>

        </section>

        {/* TECH STACK / CAPABILITIES */}
        <section id="skills" className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl sm:text-5xl font-black bg-neoCyan text-black border-4 border-black p-4 inline-block shadow-neo-black transform -rotate-1 uppercase">
              ⚙️ TECH STACKS & EXPERTISE
            </h2>
            <div className="flex-1 h-2 bg-black hidden sm:block"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Box 1: Frontend */}
            <div className="border-4 border-black bg-[#121824] shadow-neo-cyan hover:-translate-y-2 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="bg-neoYellow text-black border-b-4 border-black p-4 font-bold flex justify-between items-center">
                  <span className="font-extrabold tracking-wide uppercase text-lg">01 / FRONTEND DEV</span>
                  <Cpu size={20} />
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-gray-300">
                    Spesialisasi dalam membangun antarmuka web modern yang interaktif, responsif, dan kaya estetika.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="border-2 border-black bg-white text-black p-3 shadow-neo-black">
                      <h4 className="font-bold text-sm">React & Vite</h4>
                      <p className="text-xs text-gray-600 mt-1">Struktur component-based teroptimasi untuk SPA cepat.</p>
                    </div>
                    <div className="border-2 border-black bg-white text-black p-3 shadow-neo-black">
                      <h4 className="font-bold text-sm">Tailwind CSS</h4>
                      <p className="text-xs text-gray-600 mt-1">Kustomisasi visual: Dark Mode, Glassmorphism, Cyber & Neon Aesthetic.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t-2 border-gray-800 bg-[#0F1420]">
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-neoYellow text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">React.js</span>
                  <span className="bg-neoYellow text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">Vite</span>
                  <span className="bg-neoYellow text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">TailwindCSS</span>
                  <span className="bg-neoYellow text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">HTML5</span>
                  <span className="bg-neoYellow text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">ES6+ JavaScript</span>
                </div>
              </div>
            </div>

            {/* Box 2: Backend & Database */}
            <div className="border-4 border-black bg-[#121824] shadow-neo-pink hover:-translate-y-2 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="bg-neoPink text-white border-b-4 border-black p-4 font-bold flex justify-between items-center">
                  <span className="font-extrabold tracking-wide uppercase text-lg">02 / BACKEND & DB</span>
                  <Database size={20} />
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-gray-300">
                    Merancang arsitektur API yang aman, berdaya tampung tinggi, serta manajemen data yang efisien.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="border-2 border-black bg-white text-black p-3 shadow-neo-black">
                      <h4 className="font-bold text-sm">Node.js & Express</h4>
                      <p className="text-xs text-gray-600 mt-1">RESTful API development, routing modular, & middleware integration.</p>
                    </div>
                    <div className="border-2 border-black bg-white text-black p-3 shadow-neo-black">
                      <h4 className="font-bold text-sm">SQL & NoSQL</h4>
                      <p className="text-xs text-gray-600 mt-1">Skema data terstruktur untuk query cepat & manajemen transaksi aman.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t-2 border-gray-800 bg-[#0F1420]">
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-neoPink text-white font-mono text-xs px-2 py-0.5 border border-black font-bold">Node.js</span>
                  <span className="bg-neoPink text-white font-mono text-xs px-2 py-0.5 border border-black font-bold">Express.js</span>
                  <span className="bg-neoPink text-white font-mono text-xs px-2 py-0.5 border border-black font-bold">REST APIs</span>
                  <span className="bg-neoPink text-white font-mono text-xs px-2 py-0.5 border border-black font-bold">SQL Database</span>
                  <span className="bg-neoPink text-white font-mono text-xs px-2 py-0.5 border border-black font-bold">MongoDB / NoSQL</span>
                </div>
              </div>
            </div>

            {/* Box 3: Network & Security */}
            <div className="border-4 border-black bg-[#121824] shadow-neo-green hover:-translate-y-2 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="bg-neoGreen text-black border-b-4 border-black p-4 font-bold flex justify-between items-center">
                  <span className="font-extrabold tracking-wide uppercase text-lg">03 / NETWORK & SEC</span>
                  <Shield size={20} />
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-gray-300">
                    Konfigurasi infrastruktur server yang kebal gangguan, automasi efisien, dan manajemen jaringan.
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="border-2 border-black bg-white text-black p-3 shadow-neo-black">
                      <h4 className="font-bold text-sm">Debian 12 & Hardening</h4>
                      <p className="text-xs text-gray-600 mt-1">Konfigurasi OS server, setup firewall, & proteksi Web Security.</p>
                    </div>
                    <div className="border-2 border-black bg-white text-black p-3 shadow-neo-black">
                      <h4 className="font-bold text-sm">Ansible & MikroTik OS</h4>
                      <p className="text-xs text-gray-600 mt-1">Automasi provisioning infrastruktur & perutean jaringan canggih.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t-2 border-gray-800 bg-[#0F1420]">
                <div className="flex flex-wrap gap-1.5">
                  <span className="bg-neoGreen text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">Debian 12</span>
                  <span className="bg-neoGreen text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">Server Hardening</span>
                  <span className="bg-neoGreen text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">Ansible</span>
                  <span className="bg-neoGreen text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">MikroTik OS</span>
                  <span className="bg-neoGreen text-black font-mono text-xs px-2 py-0.5 border border-black font-bold">Network Mgmt</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl sm:text-5xl font-black bg-neoPink text-white border-4 border-black p-4 inline-block shadow-neo-black transform rotate-1 uppercase">
              📂 FEATURED PROJECTS
            </h2>
            <div className="flex-1 h-2 bg-black hidden sm:block"></div>
          </div>

          <div className="space-y-12">

            {/* Project 1: AUVRA Skin Barrier */}
            <div className="border-4 border-black bg-[#121824] shadow-neo-black-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-neoGreen text-black font-mono font-bold text-xs px-4 py-2 border-l-4 border-b-4 border-black">
                CAMP CAPSTONE
              </div>

              {/* Info Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-3xl font-extrabold text-white mb-2 uppercase tracking-wide">
                    AUVRA Skin Barrier
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-neoCyan text-black border border-black font-mono text-xs px-2 py-0.5 font-bold">React</span>
                    <span className="bg-neoPink text-white border border-black font-mono text-xs px-2 py-0.5 font-bold">Node.js</span>
                    <span className="bg-neoYellow text-black border border-black font-mono text-xs px-2 py-0.5 font-bold">Express.js</span>
                    <span className="bg-[#415A77] text-white border border-black font-mono text-xs px-2 py-0.5 font-bold">REST API</span>
                  </div>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    Proyek capstone berbasis kesehatan kulit yang dikembangkan dalam program Coding Camp intensif yang didukung oleh DBS Foundation. Aplikasi ini bertujuan membantu pengguna memonitor kesehatan kulit mereka serta mengidentifikasi kerusakan skin barrier melalui integrasi sistem yang responsif dan aman.
                  </p>
                </div>

                <div className="border-2 border-black bg-neoDark p-4 shadow-neo-green">
                  <div className="font-mono text-xs text-neoGreen font-bold mb-1">{"// MY RESPONSIBILITY:"}</div>
                  <div className="font-bold text-sm text-white">Full-Stack Developer</div>
                  <p className="text-xs text-gray-400 mt-1">
                    Bertanggung jawab merancang arsitektur aplikasi secara menyeluruh, mengelola database, serta mengamankan dan mengintegrasikan sistem backend dengan frontend React.
                  </p>
                </div>
              </div>

              {/* Graphic/Status Column */}
              <div className="lg:col-span-5 border-4 border-black bg-neoDark p-6 flex flex-col justify-between shadow-neo-cyan min-h-[220px]">
                <div className="flex justify-between items-start">
                  <div className="bg-neoGreen text-black font-mono text-[10px] font-bold px-2 py-0.5 border border-black">
                    STATUS: PRODUCTION-READY
                  </div>
                  <FolderGit2 className="text-neoGreen" size={24} />
                </div>

                <div className="my-4 font-mono text-xs text-gray-500 space-y-1">
                  <div>FILE_NAME: auvra_capstone_core.sh</div>
                  <div>LINES_OF_CODE: ~4,200</div>
                  <div>SECURE_ROUTING: ENABLED (SSL/TLS)</div>
                  <div>DB_INTEGRITY: AES-256 ENCRYPTED</div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2 border-2 border-black bg-white text-black font-bold text-xs hover:-translate-y-0.5 hover:shadow-neo-pink transition-all flex items-center justify-center gap-1">
                    <ExternalLink size={12} /> View Demo
                  </button>
                  <button className="flex-1 py-2 border-2 border-black bg-neoGreen text-black font-bold text-xs hover:-translate-y-0.5 hover:shadow-neo-pink transition-all flex items-center justify-center gap-1">
                    <Github size={12} /> Source Code
                  </button>
                </div>
              </div>
            </div>

            {/* Project 2: Nexus Cyber Defense */}
            <div className="border-4 border-black bg-[#121824] shadow-neo-black-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-neoPink text-white font-mono font-bold text-xs px-4 py-2 border-l-4 border-b-4 border-black">
                CYBER SECURITY VISUAL
              </div>

              {/* Info Column */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <h3 className="text-3xl font-extrabold text-white mb-2 uppercase tracking-wide">
                    Nexus Cyber Defense Landing Page
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="bg-neoYellow text-black border border-black font-mono text-xs px-2 py-0.5 font-bold">React</span>
                    <span className="bg-neoCyan text-black border border-black font-mono text-xs px-2 py-0.5 font-bold">Vite</span>
                    <span className="bg-neoPink text-white border border-black font-mono text-xs px-2 py-0.5 font-bold">Tailwind CSS</span>
                    <span className="bg-black text-neoGreen border border-black font-mono text-xs px-2 py-0.5 font-bold">Cyber/Neon UI</span>
                  </div>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    Sebuah landing page interaktif bertema siber yang dirancang untuk mensimulasikan sistem pertahanan digital dan taktik keamanan siber. Fokus utama proyek ini adalah menguji batasan desain antarmuka modern yang tajam dengan memadukan mode gelap siber, efek kaca (glassmorphism), dan neon glow.
                  </p>
                </div>

                <div className="border-2 border-black bg-neoDark p-4 shadow-neo-pink">
                  <div className="font-mono text-xs text-neoPink font-bold mb-1">{"// TECH HIGHLIGHTS:"}</div>
                  <div className="font-bold text-sm text-white">Cyber/Dark Mode Aesthetic & Interactive UI</div>
                  <p className="text-xs text-gray-400 mt-1">
                    Mengimplementasikan UI micro-animations, transisi transparan, dan skema warna high-contrast yang terinspirasi dari antarmuka monitoring pusat operasi keamanan (SOC).
                  </p>
                </div>
              </div>

              {/* Graphic/Status Column */}
              <div className="lg:col-span-5 border-4 border-black bg-neoDark p-6 flex flex-col justify-between shadow-neo-pink min-h-[220px]">
                <div className="flex justify-between items-start">
                  <div className="bg-neoPink text-white font-mono text-[10px] font-bold px-2 py-0.5 border border-black">
                    STATUS: PUBLIC DEPLOYED
                  </div>
                  <Shield className="text-neoPink animate-pulse" size={24} />
                </div>

                <div className="my-4 font-mono text-xs text-gray-500 space-y-1">
                  <div>THEME: CYBER BRUTALISM</div>
                  <div>MOBILE_RESPONSIVE: YES (100%)</div>
                  <div>ANIMATIONS: FRAMER-MOTION EQUIV.</div>
                  <div>LIGHTHOUSE_SCORE: 98% PERF</div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 py-2 border-2 border-black bg-white text-black font-bold text-xs hover:-translate-y-0.5 hover:shadow-neo-cyan transition-all flex items-center justify-center gap-1">
                    <ExternalLink size={12} /> View Live
                  </button>
                  <button className="flex-1 py-2 border-2 border-black bg-neoPink text-white font-bold text-xs hover:-translate-y-0.5 hover:shadow-neo-cyan transition-all flex items-center justify-center gap-1">
                    <Github size={12} /> Source Code
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ORGANISASI & KEPEMIMPINAN (EXPERIENCE) */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl sm:text-5xl font-black bg-neoYellow text-black border-4 border-black p-4 inline-block shadow-neo-black transform -rotate-1 uppercase">
              🏢 ORGANISASI & KEPEMIMPINAN
            </h2>
            <div className="flex-1 h-2 bg-black hidden sm:block"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Org 1: HMTI */}
            <div className="border-4 border-black bg-white text-black p-6 sm:p-8 shadow-neo-black-lg relative transform rotate-0.5 hover:rotate-0 transition-transform">
              <div className="absolute top-0 right-0 bg-neoCyan text-black font-mono font-bold text-[10px] px-3 py-1 border-l-2 border-b-2 border-black">
                2024 - PRESENT
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="bg-black text-white p-2 border-2 border-black">
                  <Layers size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl uppercase tracking-tight">HMTI UMP</h3>
                  <p className="text-xs font-mono font-bold text-neoPink">Himpunan Mahasiswa Teknik Informatika</p>
                </div>
              </div>

              <div className="bg-neoLight border-2 border-black p-3 font-bold text-sm mb-4 inline-block shadow-neo-black-sm">
                📌 Koordinator & Pengembang Web
              </div>

              <ul className="space-y-2.5 text-sm font-medium text-gray-800 list-disc list-inside">
                <li>Memimpin rapat internal divisi, mengorganisir agenda kerja, serta melakukan koordinasi langsung dengan pihak fakultas dan dosen pembina.</li>
                <li>Merancang, membangun, dan memelihara website resmi HMTI UMP sebagai portal pusat informasi, publikasi kegiatan, dan administrasi mahasiswa Informatika.</li>
              </ul>
            </div>

            {/* Org 2: NITRO Network Competition */}
            <div className="border-4 border-black bg-white text-black p-6 sm:p-8 shadow-neo-black-lg relative transform -rotate-0.5 hover:rotate-0 transition-transform">
              <div className="absolute top-0 right-0 bg-neoPink text-white font-mono font-bold text-[10px] px-3 py-1 border-l-2 border-b-2 border-black">
                EVENT DIVISION
              </div>

              <div className="flex items-center gap-2 mb-4">
                <div className="bg-black text-white p-2 border-2 border-black">
                  <Network size={20} />
                </div>
                <div>
                  <h3 className="font-extrabold text-xl uppercase tracking-tight">NITRO COMPETITION</h3>
                  <p className="text-xs font-mono font-bold text-neoPurple">National Seminar & Network Competition</p>
                </div>
              </div>

              <div className="bg-neoLight border-2 border-black p-3 font-bold text-sm mb-4 inline-block shadow-neo-black-sm">
                📌 Koordinator Teknis & Konseptor
              </div>

              <ul className="space-y-2.5 text-sm font-medium text-gray-800 list-disc list-inside">
                <li>Menyusun modul praktis kompetisi jaringan komputer tingkat nasional (routing, switching, troubleshooting).</li>
                <li>Membangun dan mengoordinasikan sistem penjurian otomatis bersama juri ahli dari industri dan akademisi.</li>
                <li>Mengelola jalannya infrastruktur jaringan dan server saat acara kompetisi berskala besar berlangsung.</li>
              </ul>
            </div>

          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl sm:text-5xl font-black bg-neoGreen text-black border-4 border-black p-4 inline-block shadow-neo-black transform rotate-1 uppercase">
              📜 PENDIDIKAN & SERTIFIKASI
            </h2>
            <div className="flex-1 h-2 bg-black hidden sm:block"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Education Box */}
            <div className="lg:col-span-6 border-4 border-black bg-[#121824] p-6 sm:p-8 shadow-neo-cyan flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 border-b-2 border-black pb-4 mb-6">
                  <div className="bg-neoCyan text-black p-2 border-2 border-black">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="text-xl font-extrabold uppercase">Formal Education</h3>
                </div>

                <div className="space-y-6">
                  <div className="border-l-4 border-neoCyan pl-4 py-1">
                    <div className="font-mono text-xs text-neoCyan font-bold">S1 - TEKNIK INFORMATIKA</div>
                    <h4 className="font-extrabold text-lg uppercase mt-0.5">Universitas Muhammadiyah Purwokerto (UMP)</h4>
                    <p className="text-xs text-gray-400 mt-1">Fokus Kajian: Pengembangan Perangkat Lunak, Jaringan, & Keamanan Informasi.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t-2 border-gray-800 pt-4 font-mono text-xs text-gray-500">
                ACTIVE STUDENT — SEMESTER 4
              </div>
            </div>

            {/* Certifications Box */}
            <div className="lg:col-span-6 border-4 border-black bg-[#121824] p-6 sm:p-8 shadow-neo-pink flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 border-b-2 border-black pb-4 mb-6">
                  <div className="bg-neoPink text-white p-2 border-2 border-black">
                    <Shield size={24} />
                  </div>
                  <h3 className="text-xl font-extrabold uppercase">Bootcamps & Credentials</h3>
                </div>

                <div className="space-y-4">
                  <div className="border-2 border-black bg-white text-black p-4 shadow-neo-black">
                    <div className="flex justify-between items-start">
                      <h4 className="font-extrabold text-sm uppercase">Full-Stack Developer Coding Camp</h4>
                      <span className="bg-neoGreen text-black font-mono text-[9px] font-bold px-1.5 py-0.5 border border-black">COMPLETED</span>
                    </div>
                    <p className="text-xs text-gray-700 mt-1">Didukung oleh DBS Foundation. Program pembelajaran intensif arsitektur full-stack, rest API, dan deploy aplikasi web modern.</p>
                  </div>

                  <div className="border-2 border-black bg-neoDark text-white p-4 shadow-neo-pink">
                    <div className="flex justify-between items-start">
                      <h4 className="font-extrabold text-sm uppercase text-neoYellow">Professional Certifications</h4>
                      <span className="bg-neoPink text-white font-mono text-[9px] font-bold px-1.5 py-0.5 border border-black">IN PROGRESS</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Sedang menempuh dan mempersiapkan berbagai sertifikasi kompetensi di bidang Cybersecurity (Security+) dan Network Administration (MTCNA).</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t-2 border-gray-800 pt-4 font-mono text-xs text-gray-500">
                LIFELONG LEARNING MINDSET
              </div>
            </div>

          </div>
        </section>

        {/* CONTACT & FOOTER */}
        <section id="contact" className="mb-12">
          <div className="border-4 border-black bg-neoYellow text-black p-8 sm:p-12 shadow-neo-black-xl transform rotate-0.5 relative overflow-hidden">

            {/* Background cyber accent */}
            <div className="absolute top-0 right-0 p-4 font-mono text-[8px] text-black/20 text-right leading-tight select-none pointer-events-none hidden sm:block">
              SYSTEM: PORT_CONNECT<br />
              HOST: 127.0.0.1<br />
              AUTH: REQ_SUCCESS
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

              <div className="lg:col-span-6 space-y-4">
                <div className="inline-block bg-black text-white px-3 py-1 font-mono text-xs font-bold border-2 border-black mb-2 rotate-1">
                  📫 INITIATE CONNECTION
                </div>
                <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight leading-none">
                  Mari Terhubung!
                </h2>
                <p className="font-medium text-base sm:text-lg max-w-md">
                  Saya selalu terbuka untuk kolaborasi proyek, diskusi teknologi, audit keamanan jaringan, atau peluang kerja profesional. Drop me a line!
                </p>
              </div>

              <div className="lg:col-span-6 space-y-3">

                {/* Email Box */}
                <div className="border-2 border-black bg-white text-black p-4 flex justify-between items-center shadow-neo-black hover:-translate-y-0.5 transition-transform">
                  <div className="flex items-center gap-3">
                    <div className="bg-neoPink text-white p-2 border-2 border-black">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 block">EMAIL ADDRESS</span>
                      <span className="font-bold text-sm sm:text-base">affanfajar17@gmail.com</span>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard('affanfajar17@gmail.com', 'email')}
                    className="p-2 border-2 border-black bg-neoLight hover:bg-neoCyan transition-colors"
                    title="Copy to clipboard"
                  >
                    {copiedText === 'email' ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* LinkedIn Box */}
                <div className="border-2 border-black bg-white text-black p-4 flex justify-between items-center shadow-neo-black hover:-translate-y-0.5 transition-transform">
                  <div className="flex items-center gap-3">
                    <div className="bg-neoCyan text-black p-2 border-2 border-black">
                      <Linkedin size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 block">LINKEDIN PROFILE</span>
                      <span className="font-bold text-sm sm:text-base">linkedin.com/in/affanfajar</span>
                    </div>
                  </div>
                  <a
                    href="https://linkedin.com/in/affan-fajar-m"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border-2 border-black bg-neoLight hover:bg-neoYellow transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

                {/* GitHub Box */}
                <div className="border-2 border-black bg-white text-black p-4 flex justify-between items-center shadow-neo-black hover:-translate-y-0.5 transition-transform">
                  <div className="flex items-center gap-3">
                    <div className="bg-black text-white p-2 border-2 border-black">
                      <Github size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 block">GITHUB PORTFOLIO</span>
                      <span className="font-bold text-sm sm:text-base">github.com/NaomiRinn</span>
                    </div>
                  </div>
                  <a
                    href="https://github.com/NaomiRinn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border-2 border-black bg-neoLight hover:bg-neoGreen transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>

              </div>

            </div>
          </div>

          <div className="mt-12 text-center text-xs font-mono text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 border-t-2 border-gray-800 pt-6">
            <div>
              © 2026 AFFAN FAJAR MAULANA. ALL CHUNKS SECURED.
            </div>
            <div className="flex items-center gap-1.5 bg-[#121824] px-3 py-1 border border-black">
              <span className="w-2 h-2 rounded-full bg-neoGreen animate-ping inline-block"></span>
              <span>HOSTED WITH SECURE LAYERS</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
