/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Cpu, Grid3X3, ShieldCheck, Zap, Info, Send, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Product", href: "#product" },
    { name: "Innovation", href: "#innovation" },
    { name: "Company", href: "#company" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "glass-panel mx-auto max-w-7xl inset-x-0 top-4 h-16 border-t-0" : "bg-transparent h-20"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-full items-center">
          <div className="flex items-center space-x-2">
            <div className="tech-gradient p-2 rounded-sm shadow-lg shadow-sky-500/20">
              <Cpu className="text-white h-5 w-5" />
            </div>
            <span className="font-bold text-lg tracking-widest text-glow uppercase">IntelliTrack <span className="text-sky-400">Pro</span></span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center text-xs font-bold uppercase tracking-widest text-slate-400">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-sky-400 transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact">
              <Button size="sm" className="tech-gradient border-0 text-[10px] font-black tracking-widest h-8 px-4">Request Quote</Button>
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b px-4 pt-2 pb-6 space-y-2"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium hover:bg-accent rounded-md"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <a href="#contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full">Request Quote</Button>
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#020617]">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-sky-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-blue-600/20 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12 pt-12 pb-24">
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-4 border-sky-500/30 text-sky-400 px-3 py-1 bg-sky-500/5 uppercase tracking-widest text-[10px] font-bold">
              SYS.v1.04 Intelligent Control
            </Badge>
            <h1 className="text-5xl lg:text-8xl font-black tracking-tight text-white mb-6 uppercase leading-[0.9] text-glow">
              Precision <br/><span className="text-sky-400">Control</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              The future of line-tracking technology: 8-channel precision, autonomous avoidance, and mission-critical reliability for automated tasks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#product">
                <Button size="lg" className="h-12 px-8 text-xs font-black uppercase tracking-widest tech-gradient border-0 w-full sm:w-auto shadow-lg shadow-sky-500/20">Explore Tech</Button>
              </a>
              <a href="#product">
                <Button size="lg" variant="outline" className="h-12 px-8 text-xs font-black uppercase tracking-widest text-white border-slate-700 hover:bg-slate-900 w-full sm:w-auto backdrop-blur-sm">
                  Watch Demo
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
        
        <div className="flex-1 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative p-2 glass-panel neon-border"
          >
             <img 
              src="https://picsum.photos/seed/robotic-car/1200/800" 
              alt="Intelligent Car Preview" 
              className="rounded-lg shadow-2xl opacity-80"
              referrerPolicy="no-referrer"
            />
            {/* Overlay Stats */}
            <div className="absolute -bottom-6 -left-6 glass-panel p-6 border-l-4 border-sky-500 hidden xl:block min-w-[240px]">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-sky-500/20 rounded-lg">
                  <Grid3X3 className="text-sky-400 w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] text-sky-500 uppercase tracking-widest font-black">Array Precision</div>
                  <div className="text-xl font-bold text-white text-glow">8-CH INFRARED</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const InnovationSection = () => {
  const innovations = [
    {
      title: "Precise Intersection Counting",
      desc: "Stops for 1 second at every T-junction to ensure zero missed detections, maintaining perfect route adherence.",
      icon: <Info className="h-6 w-6" />,
    },
    {
      title: "Sensor Data Matching",
      desc: "Advanced logic perfectly synchronizes 8-channel input for ultra-responsive turns at complex junctions.",
      icon: <Zap className="h-6 w-6" />,
    },
    {
      title: "Self-Test Restart Guard",
      desc: "Auto-reset functionality monitors sensor states (1111|0000) for seamless task debugging and reliability.",
      icon: <ShieldCheck className="h-6 w-6" />,
    },
    {
      title: "Dual Task Coordination",
      desc: "Integrated ultrasonic avoidance alongside precise block handling for complex multi-scenario applications.",
      icon: <Grid3X3 className="h-6 w-6" />,
    },
  ];

  return (
    <section id="innovation" className="py-24 bg-[#020617] border-y border-sky-500/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 px-4">
          <h2 className="text-xs font-black text-sky-500 uppercase tracking-[0.3em] mb-4">Core Innovation</h2>
          <h3 className="text-3xl md:text-5xl font-black text-white text-glow mb-6 uppercase">System Capabilities</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {innovations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="h-full glass-panel p-6 border-l-4 border-sky-500 transition-all hover:bg-sky-500/5 group cursor-default">
                <div className="w-10 h-10 rounded-sm bg-sky-500/10 flex items-center justify-center mb-4 group-hover:tech-gradient transition-all duration-500">
                  <span className="text-sky-400 group-hover:text-white transition-colors">{item.icon}</span>
                </div>
                <h4 className="text-xs font-black text-sky-400 uppercase tracking-widest mb-3">{item.title}</h4>
                <p className="text-sm text-slate-400 leading-snug">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductSection = () => {
  return (
    <section id="product" className="py-24 bg-[#020617]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">System Details</h2>
            <h3 className="text-4xl font-black text-white text-glow mb-6 uppercase">Product Overview</h3>
            <p className="text-lg text-slate-400 mb-8 leading-relaxed font-medium">
              The IntelliTrack Pro is a mission-grade robotic vehicle designed for high-stakes indoor automation. 
              Implementing high-speed signal processing and sub-1ms response latency for industrial-grade navigation.
            </p>

            <div className="space-y-6">
              <div className="flex justify-between items-end mb-2">
                <h4 className="text-xs font-black text-sky-400 uppercase tracking-[0.2em]">Specifications</h4>
                <span className="text-[10px] font-mono text-slate-600">SYS_V1.04_SPEC</span>
              </div>
              <div className="glass-panel overflow-hidden border-sky-500/20">
                <Table className="text-xs">
                  <TableBody>
                    <TableRow className="border-sky-500/10 hover:bg-sky-500/5">
                      <TableCell className="font-bold uppercase tracking-wider text-slate-400 py-4">Processor</TableCell>
                      <TableCell className="text-right font-mono text-sky-400">ARM Cortex-M4</TableCell>
                    </TableRow>
                    <TableRow className="border-sky-500/10 hover:bg-sky-500/5">
                      <TableCell className="font-bold uppercase tracking-wider text-slate-400 py-4">Sensor Array</TableCell>
                      <TableCell className="text-right font-mono text-sky-400">8-CH Infrared</TableCell>
                    </TableRow>
                    <TableRow className="border-sky-500/10 hover:bg-sky-500/5">
                      <TableCell className="font-bold uppercase tracking-wider text-slate-400 py-4">Response</TableCell>
                      <TableCell className="text-right font-mono text-sky-400">1ms Latency</TableCell>
                    </TableRow>
                    <TableRow className="border-sky-500/10 hover:bg-sky-500/5">
                      <TableCell className="font-bold uppercase tracking-wider text-slate-400 py-4">Avoidance</TableCell>
                      <TableCell className="text-right font-mono text-sky-400">200mm Digital</TableCell>
                    </TableRow>
                    <TableRow className="border-sky-500/10 hover:bg-sky-500/5">
                      <TableCell className="font-bold uppercase tracking-wider text-slate-400 py-4">Power Unit</TableCell>
                      <TableCell className="text-right font-mono text-sky-400">12.6V LI-PO</TableCell>
                    </TableRow>
                    <TableRow className="border-transparent hover:bg-sky-500/5">
                      <TableCell className="font-bold uppercase tracking-wider text-slate-400 py-4">Task Sync</TableCell>
                      <TableCell className="text-right font-mono text-sky-400">Infinite Cycle</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 flex flex-col gap-6">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Functional Gates</h3>
            <div className="grid gap-3">
              {[
                { title: "Line Navigation", detail: "Optimized PID loops for smooth 8-channel coordination." },
                { title: "Intersection Node", detail: "Signal matching for '1111|0000' and '0000|1111' triggers." },
                { title: "Block Operations", detail: "Mission-aware picking routines for 3-branch logistics." },
                { title: "Recovery Shield", detail: "Automatic mission reset on critical fault detection." }
              ].map((func, i) => (
                <div key={i} className="flex gap-4 p-4 glass-panel border-l-4 border-sky-500 hover:bg-sky-500/5 transition-all cursor-default">
                  <div className="p-2 bg-sky-500/10 rounded-sm">
                    <Zap className="h-3 w-3 text-sky-400" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-sky-400 uppercase tracking-widest mb-1">{func.title}</h4>
                    <p className="text-xs text-slate-500 leading-snug">{func.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="relative mt-4 group cursor-pointer overflow-hidden glass-panel neon-border p-2">
               <img 
                src="https://picsum.photos/seed/track-demo/800/450" 
                alt="Product Demo Video" 
                className="w-full rounded-sm opacity-70 group-hover:opacity-100 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 tech-gradient rounded-full flex items-center justify-center text-white shadow-lg shadow-sky-500/30">
                  <Send className="w-5 h-5 rotate-90" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded text-[10px] font-black text-sky-400 tracking-[0.2em] border border-sky-500/20 uppercase">
                Status: Live Demo Sequence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CompanySection = () => {
  return (
    <section id="company" className="py-24 bg-[#020617] border-y border-sky-500/10">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center lg:text-left mb-16">
            <h2 className="text-xs font-black text-sky-500 uppercase tracking-[0.3em] mb-4">Corporate Narrative</h2>
            <h3 className="text-4xl font-black text-white text-glow uppercase leading-tight mb-2">TechTrack Robotics <span className="text-sky-400">Co., Ltd.</span></h3>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 prose prose-invert opacity-70 leading-relaxed text-sm max-w-none space-y-6 font-medium">
              <p>
                TechTrack Robotics Co., Ltd. is a premier high-tech enterprise specializing in the research, development, and manufacturing of intelligent robotics and advanced automatic control systems. Since our inception, we have been positioned at the leading edge of mechanical engineering and software intelligence, dedicated to creating solutions that bridge the gap between simple automated machinery and true cognitive robotic systems.
              </p>
              <p>
                Our mission is to empower both industrial operations and educational research by developing intelligent automation solutions that simplify complex logistical and navigational tasks. We believe that precision is the absolute foundation of technological progress. This belief is embodied in our flagship project, the IntelliTrack Pro, which represents years of peer-reviewed research into 8-channel sensor fusion, motion control algorithms, and autonomous task sequencing.
              </p>
              <p>
                In the specific domain of line-tracking and smart vehicle technology, TechTrack Robotics has pioneered systems that maintain sub-millimeter accuracy while navigating complex T-junctions and multi-level branches. As we look toward the future, we remain committed to continuous R&D, ensuring that our products stay at the forefront of the global robotics revolution.
              </p>
            </div>

            <div className="lg:col-span-4 glass-panel p-6 border-l-4 border-sky-500 neon-border">
              <h3 className="font-black text-xs uppercase tracking-widest text-sky-400 mb-6 flex items-center gap-2">
                <Info className="w-4 h-4" />
                Logo Protocol
              </h3>
              <p className="text-xs text-slate-400 leading-snug mb-8">
                The TechTrack Robotics logo is a masterclass in minimalist technological design, featuring a stylized CPU housing representing the "brain" of the system.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 tech-gradient" />
                    <span className="text-[10px] font-black uppercase text-slate-500">Primary Sky</span>
                  </div>
                  <span className="text-[10px] font-mono text-sky-400">#0EA5E9</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-slate-900" />
                    <span className="text-[10px] font-black uppercase text-slate-500">Dark Slate</span>
                  </div>
                  <span className="text-[10px] font-mono text-sky-400">#0F172A</span>
                </div>
                <div className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-white" />
                    <span className="text-[10px] font-black uppercase text-slate-500">Crystal White</span>
                  </div>
                  <span className="text-[10px] font-mono text-sky-400">#F8FAFC</span>
                </div>
              </div>
              <p className="text-[9px] italic text-sky-500/50 mt-8 font-bold tracking-widest uppercase">
                Aesthetics: Industrial Rigidity x Modern Fusion
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-[#020617] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-sky-500/5 blur-[100px] pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 text-glow">Secure Signal</h2>
            <h3 className="text-4xl font-black text-white text-glow uppercase mb-8">Mission Inquiry</h3>
            <p className="text-slate-400 mb-12 text-lg leading-relaxed font-medium">
              Have questions about the IntelliTrack Pro? Our technical lead is ready to provide 
              detailed integration consults for your specific mission parameters.
            </p>
            
            <div className="space-y-6">
              {[
                { label: "Location", val: "Tech Park, NY 10001, USA", icon: <Cpu /> },
                { label: "Signal", val: "+1 (212) 567-8901", icon: <Cpu /> },
                { label: "Protocol", val: "info@techtrackrobotics.com", icon: <Cpu /> }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="p-3 glass-panel border border-sky-500/20 group-hover:neon-border transition-all">
                    <div className="text-sky-400 w-4 h-4">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-sky-500 tracking-tighter">{item.label}</h4>
                    <p className="text-sm font-bold text-slate-300">{item.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2">
            <div className="glass-panel p-8 border-sky-500/20 neon-border">
              <div className="mb-8">
                <h4 className="text-xs font-black uppercase tracking-widest text-sky-400 mb-2">Initialize Communication</h4>
                <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest">SLA: 24h standard response</p>
              </div>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label htmlFor="name" className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Identity</Label>
                    <Input id="name" placeholder="Full Name" className="bg-slate-900/50 border-sky-500/10 focus:border-sky-500 rounded font-bold text-xs h-10 px-4" />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="email" className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Route</Label>
                    <Input id="email" type="email" placeholder="Email Address" className="bg-slate-900/50 border-sky-500/10 focus:border-sky-500 rounded font-bold text-xs h-10 px-4" />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="message" className="text-[10px] font-black uppercase text-slate-500 tracking-widest ml-1">Mission Specs</Label>
                  <Textarea id="message" placeholder="Describe your mission requirements..." rows={4} className="bg-slate-900/50 border-sky-500/10 focus:border-sky-500 rounded font-bold text-xs p-4 resize-none" />
                </div>
                <Button className="w-full h-12 text-xs font-black uppercase tracking-[0.2em] tech-gradient border-0 mt-4 shadow-lg shadow-sky-500/20">Send Signal</Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#020617] border-t border-sky-500/10 py-12 text-slate-500">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="flex items-center space-x-2">
            <Cpu className="h-5 w-5 text-sky-500" />
            <span className="font-black text-sm text-white uppercase tracking-widest text-glow">IntelliTrack <span className="text-sky-400">Pro</span></span>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
            <a href="#" className="hover:text-sky-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-sky-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-sky-400 transition-colors">Diagnostic Mode</a>
          </div>
        </div>
        <div className="text-center text-[9px] font-medium uppercase tracking-[0.2em] text-slate-600">
          © {new Date().getFullYear()} TechTrack Robotics Co., Ltd. All rights reserved. Global Autonomous Hardware v1.04.
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      <Navbar />
      <Hero />
      <InnovationSection />
      <ProductSection />
      <CompanySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
