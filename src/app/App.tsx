import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu, X, ArrowRight, CheckCircle2,
  BarChart3, Package, Globe2, ShieldCheck,
  Zap, Users, ShoppingCart, TrendingUp,
  HeadphonesIcon, Settings, ChevronRight,
  Layers, Box, CreditCard, Puzzle,
  LineChart, LayoutDashboard,
  AlertCircle, FileText, Mail, Truck, RefreshCw, Loader2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import LogoImage from '../assets/addupcommerce-logo.png';
import DashboardHeroImage from '../assets/addupcommerce-dashboard.png';
import ZapierLogo from '../assets/Zapier logo.png';
import StripeLogo from '../assets/Stripe logo.png';
import ShipStationLogo from '../assets/Ship Station logo.png';
import DistributorDecoratorImage from '../assets/For Distributor and Decorator.png';
import SupplierManufacturerImage from '../assets/For Suppliers & Manufacturers.png';

// Images
const IMG_HERO = DashboardHeroImage;
const IMG_SWAG = DistributorDecoratorImage;
const IMG_WAREHOUSE = SupplierManufacturerImage;
const IMG_DASHBOARD_2 = "https://images.unsplash.com/photo-1642132652860-603f4e3c19b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGVhbiUyMG1pbmltYWwlMjBzYWFzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3NjY2NzY2NXww&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_GRAPH = "https://images.unsplash.com/photo-1734856080638-71e78b3d8d5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyYXBoJTIwY2hhcnQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzc2NjY3NjY1fDA&ixlib=rb-4.1.0&q=80&w=1080";
const IMG_TEAM = "https://images.unsplash.com/photo-1590650589327-3f67c43ad8a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBvZmZpY2UlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NjY2NzY2MXww&ixlib=rb-4.1.0&q=80&w=1080";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Fade in animation helper
const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white font-['Inter'] text-slate-900 selection:bg-[#FF6A00]/20 selection:text-[#FF6A00] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <UseCases />
        <Differentiation />
        <Stats />
        <Trust />
        <Integrations />
        <Resources />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "fixed top-0 inset-x-0 z-50 transition-all duration-300",
      isScrolled ? "bg-white/80 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm" : "bg-transparent py-5"
    )}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={LogoImage} alt="AddupCommerce Logo" className="w-8 h-8 object-contain" />
          <span className={cn("font-bold text-xl tracking-tight", isScrolled ? "text-slate-900" : "text-white")}>AddupCommerce</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#platform" className={cn("text-sm font-medium hover:text-[#FF6A00] transition-colors", isScrolled ? "text-slate-600" : "text-slate-300")}>Platform</a>
          <a href="#solutions" className={cn("text-sm font-medium hover:text-[#FF6A00] transition-colors", isScrolled ? "text-slate-600" : "text-slate-300")}>Solutions</a>
          <a href="#customers" className={cn("text-sm font-medium hover:text-[#FF6A00] transition-colors", isScrolled ? "text-slate-600" : "text-slate-300")}>Customers</a>
          <a href="#resources" className={cn("text-sm font-medium hover:text-[#FF6A00] transition-colors", isScrolled ? "text-slate-600" : "text-slate-300")}>Resources</a>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button className={cn("text-sm font-medium transition-colors", isScrolled ? "text-slate-600 hover:text-slate-900" : "text-slate-300 hover:text-white")}>Log In</button>
          <button className="bg-[#FF6A00] hover:bg-[#e65f00] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-sm shadow-[#FF6A00]/20 hover:shadow-md hover:shadow-[#FF6A00]/40 active:scale-95">
            Book Demo
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className={cn("md:hidden", isScrolled ? "text-slate-900" : "text-white")} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#platform" className="text-base font-medium text-slate-900">Platform</a>
              <a href="#solutions" className="text-base font-medium text-slate-900">Solutions</a>
              <a href="#customers" className="text-base font-medium text-slate-900">Customers</a>
              <a href="#resources" className="text-base font-medium text-slate-900">Resources</a>
              <hr className="border-slate-100 my-2" />
              <button className="text-base font-medium text-slate-900 text-left">Log In</button>
              <button className="bg-[#FF6A00] text-white px-5 py-3 rounded-xl text-base font-semibold w-full text-center">
                Book Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#0a0a0a]">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF6A00]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-slate-300 mb-6 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-[#FF6A00]"></span>
                New: AI-Powered Store Builder 2.0
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                Scale your branded merch <span className="text-[#FF6A00]">without the chaos.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg md:text-xl text-slate-400 mb-8 leading-relaxed max-w-xl">
                The all-in-one platform for distributors and suppliers to launch stores, manage inventory, and automate fulfillment faster than ever before.
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#FF6A00] hover:bg-[#e65f00] text-white px-8 py-4 rounded-xl text-base font-semibold transition-all shadow-lg shadow-[#FF6A00]/25 hover:shadow-xl hover:shadow-[#FF6A00]/40 flex items-center justify-center gap-2">
                Book a Demo <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2 shadow-sm">
                See How It Works
              </button>
            </FadeIn>
            <FadeIn delay={0.4} className="mt-10 flex items-center gap-4 text-sm text-slate-400 font-medium">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p>Join 4,000+ top distributors growing with AddupCommerce.</p>
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="relative lg:h-[600px] flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg lg:max-w-none">
              {/* Main Dashboard Mockup */}
              <motion.div
                initial={{ opacity: 0, x: 20, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative z-20 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 bg-slate-900"
              >
                <div className="h-10 bg-slate-900 border-b border-white/10 flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="ml-4 bg-slate-800 px-24 py-1.5 rounded-md text-xs text-slate-400 border border-white/5 shadow-sm hidden sm:block">addupcommerce.app/dashboard</div>
                </div>
                <img src={IMG_HERO} alt="Platform Dashboard" className="w-full h-auto object-cover" />
              </motion.div>

              {/* Floating Element 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute -bottom-10 -left-10 z-30 bg-slate-900/80 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-white/10 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">+24% Sales Growth</p>
                  <p className="text-xs text-slate-400">This month vs last</p>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -top-8 -right-8 z-30 bg-slate-900/80 backdrop-blur-md p-3 rounded-xl shadow-2xl border border-white/10"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-[#FF6A00]/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-[#FF6A00]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Order Fulfilled</span>
                </div>
                <div className="h-2 w-24 bg-slate-700 rounded-full mb-1"></div>
                <div className="h-2 w-16 bg-slate-700 rounded-full"></div>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-20">
        <svg className="w-full h-full" fill="none" viewBox="0 0 1200 800" preserveAspectRatio="none">
           <path d="M 300 0 C 300 200, 100 300, 100 500 C 100 700, 400 600, 600 800" stroke="url(#flowGradient)" strokeWidth="2" strokeDasharray="6 6" />
           <path d="M 900 0 C 900 300, 1100 400, 800 600 C 500 800, 600 800, 600 800" stroke="url(#flowGradient)" strokeWidth="2" strokeDasharray="6 6" />
           <defs>
             <linearGradient id="flowGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF6A00" stopOpacity="0" />
                <stop offset="50%" stopColor="#FF6A00" stopOpacity="1" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
             </linearGradient>
           </defs>
        </svg>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Selling branded merchandise is harder than it should be.
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-xl text-slate-600">
              You're juggling disconnected systems, manual data entry, and endless email chains. It's cutting into your margins and slowing down your growth.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative">
           
           {/* Problem 1: Inventory Nightmares */}
           <FadeIn delay={0.2} className="lg:col-span-7 h-full">
             <div className="relative p-8 md:p-10 rounded-3xl bg-white/40 backdrop-blur-md border border-white/20 shadow-xl overflow-hidden group h-full flex flex-col hover:border-[#FF6A00]/30 transition-colors duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-[80px] group-hover:bg-red-500/10 transition-colors duration-500" />
                
                <div className="relative z-10 mb-10">
                  <div className="flex items-center gap-3 mb-4">
                     <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shadow-sm">
                       <Box className="w-6 h-6 text-red-500" />
                     </div>
                     <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Inventory Nightmares</h3>
                  </div>
                  <p className="text-slate-600 text-base max-w-sm leading-relaxed">Managing stock across multiple suppliers and warehouses leads to stockouts and frustrated customers.</p>
                </div>

                <div className="relative h-56 w-full border-b border-l border-slate-200 flex items-end pb-4 pl-4 mt-auto">
                   <div className="absolute inset-0 flex flex-col justify-between pt-4 pb-4 px-4 opacity-10 pointer-events-none">
                      <div className="border-t border-slate-400 w-full" />
                      <div className="border-t border-slate-400 w-full" />
                      <div className="border-t border-slate-400 w-full" />
                   </div>
                   
                   {/* Animated SVG Line Chart */}
                   <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                      <motion.path
                         d="M 0 40 Q 15 30 25 50 T 45 40 T 60 70 L 65 75 L 70 95 L 75 90 T 100 70"
                         fill="none"
                         stroke="url(#lineGradient)"
                         strokeWidth="3"
                         strokeLinecap="round"
                         initial={{ pathLength: 0 }}
                         whileInView={{ pathLength: 1 }}
                         viewport={{ once: true }}
                         transition={{ duration: 2, ease: "easeInOut" }}
                      />
                      <defs>
                         <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#0ea5e9" />
                            <stop offset="60%" stopColor="#0ea5e9" />
                            <stop offset="70%" stopColor="#ef4444" />
                            <stop offset="100%" stopColor="#ef4444" />
                         </linearGradient>
                      </defs>
                   </svg>

                   {/* Alert Widget */}
                   <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1.5, duration: 0.4 }}
                      className="absolute left-[65%] top-[55%] bg-white border border-red-100 text-red-500 px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur-md flex items-center gap-1.5 shadow-lg"
                   >
                      <AlertCircle className="w-3.5 h-3.5" />
                      Out of Stock
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white animate-ping" />
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 border-2 border-white" />
                   </motion.div>
                </div>
             </div>
           </FadeIn>

           {/* Problem 2: Disconnected Tools */}
           <FadeIn delay={0.3} className="lg:col-span-5 h-full">
             <div className="relative p-8 md:p-10 rounded-3xl bg-white/40 backdrop-blur-md border border-white/20 shadow-xl overflow-hidden group h-full flex flex-col hover:border-[#FF6A00]/30 transition-colors duration-500">
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] group-hover:bg-amber-500/10 transition-colors duration-500" />
                
                <div className="relative z-10 mb-10">
                  <div className="flex items-center gap-3 mb-4">
                     <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center shadow-sm">
                       <Puzzle className="w-6 h-6 text-amber-500" />
                     </div>
                     <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Disconnected Tools</h3>
                  </div>
                  <p className="text-slate-600 text-base leading-relaxed">Your CRM doesn't talk to your storefront, and your storefront doesn't talk to fulfillment.</p>
                </div>

                <div className="relative flex-grow flex items-center justify-center mt-auto min-h-[160px]">
                   <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 300 200" preserveAspectRatio="xMidYMid meet">
                       {/* Connection CRM to Store */}
                       <path d="M 90 60 L 150 90" stroke="#FF6A00" strokeWidth="2" strokeDasharray="4 4" className="opacity-40" />
                       <circle cx="120" cy="75" r="10" fill="white" stroke="#FF6A00" strokeWidth="2" />
                       <path d="M 116 71 L 124 79 M 124 71 L 116 79" stroke="#FF6A00" strokeWidth="2" />

                       {/* Connection Store to Warehouse */}
                       <path d="M 150 110 L 210 140" stroke="#FF6A00" strokeWidth="2" strokeDasharray="4 4" className="opacity-40" />
                       <circle cx="180" cy="125" r="10" fill="white" stroke="#FF6A00" strokeWidth="2" />
                       <path d="M 176 121 L 184 129 M 184 121 L 176 129" stroke="#FF6A00" strokeWidth="2" />
                   </svg>
                   
                   <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div 
                         className="absolute z-20 bg-white border border-slate-200 rounded-xl p-3 shadow-lg flex flex-col items-center gap-1.5 w-24"
                         animate={{ y: [0, -5, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                          <ShoppingCart className="w-6 h-6 text-teal-600" />
                          <span className="text-[10px] font-bold text-slate-500">STORE</span>
                      </motion.div>

                      <motion.div 
                         className="absolute left-[10%] top-[15%] z-10 bg-white border border-slate-200 rounded-xl p-3 shadow-lg flex flex-col items-center gap-1.5 w-24"
                         animate={{ x: [-8, 0, -8], y: [-3, 3, -3] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                          <Users className="w-6 h-6 text-blue-600" />
                          <span className="text-[10px] font-bold text-slate-500">CRM</span>
                      </motion.div>

                      <motion.div 
                         className="absolute right-[10%] bottom-[15%] z-10 bg-white border border-slate-200 rounded-xl p-3 shadow-lg flex flex-col items-center gap-1.5 w-24"
                         animate={{ x: [8, 0, 8], y: [3, -3, 3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      >
                          <Package className="w-6 h-6 text-purple-600" />
                          <span className="text-[10px] font-bold text-slate-500">WAREHOUSE</span>
                      </motion.div>
                   </div>
                </div>
             </div>
           </FadeIn>

           {/* Problem 3: Manual Bottlenecks */}
           <FadeIn delay={0.4} className="lg:col-span-12">
             <div className="relative p-8 md:p-12 rounded-3xl bg-white/40 backdrop-blur-md border border-white/20 shadow-xl overflow-hidden group hover:border-[#FF6A00]/30 transition-colors duration-500 mt-2">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] group-hover:bg-blue-500/10 transition-colors duration-500" />
                
                <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
                  <div>
                     <div className="flex items-center gap-3 mb-6">
                       <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm">
                         <Settings className="w-6 h-6 text-blue-500" />
                       </div>
                       <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Manual Bottlenecks</h3>
                     </div>
                     <p className="text-slate-600 text-lg mb-8 max-w-md leading-relaxed">
                       Spending hours creating POs, matching invoices, and answering 'where is my order' emails. Endless repetitive tasks drain your team's energy.
                     </p>
                     
                     <div className="flex items-center gap-3 text-sm font-semibold text-slate-600 bg-white px-4 py-3 rounded-xl border border-slate-200 w-fit">
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                        24 Pending Tasks Require Attention
                     </div>
                  </div>

                  <div className="relative h-80 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 flex flex-col shadow-inner">
                      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
                      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

                      <motion.div 
                         animate={{ y: [0, -420] }} 
                         transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                         className="flex flex-col gap-3 py-4"
                      >
                         {[
                           { title: "Generate PO #4092", desc: "Awaiting supplier sync", icon: FileText, color: "text-slate-400", bg: "bg-slate-100 border border-slate-200" },
                           { title: "Match Invoice INV-88", desc: "Manual review required", icon: FileText, color: "text-amber-500", bg: "bg-amber-50 border border-amber-100" },
                           { title: "Reply: 'Where is my order?'", desc: "Customer inquiry", icon: Mail, color: "text-red-500", bg: "bg-red-50 border border-red-100" },
                           { title: "Update tracking #", desc: "From ShipStation", icon: Truck, color: "text-blue-500", bg: "bg-blue-50 border border-blue-100" },
                           { title: "Sync Inventory", desc: "5 items low stock", icon: RefreshCw, color: "text-teal-500", bg: "bg-teal-50 border border-teal-100" },
                           // Duplicates to create seamless loop
                           { title: "Generate PO #4092", desc: "Awaiting supplier sync", icon: FileText, color: "text-slate-400", bg: "bg-slate-100 border border-slate-200" },
                           { title: "Match Invoice INV-88", desc: "Manual review required", icon: FileText, color: "text-amber-500", bg: "bg-amber-50 border border-amber-100" },
                           { title: "Reply: 'Where is my order?'", desc: "Customer inquiry", icon: Mail, color: "text-red-500", bg: "bg-red-50 border border-red-100" },
                           { title: "Update tracking #", desc: "From ShipStation", icon: Truck, color: "text-blue-500", bg: "bg-blue-50 border border-blue-100" },
                           { title: "Sync Inventory", desc: "5 items low stock", icon: RefreshCw, color: "text-teal-500", bg: "bg-teal-50 border border-teal-100" },
                          ].map((task, i) => (
                            <div key={i} className="flex items-center justify-between bg-white backdrop-blur-sm p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors shadow-sm">
                               <div className="flex items-center gap-4">
                                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", task.bg)}>
                                     <task.icon className={cn("w-5 h-5", task.color)} />
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-bold text-slate-900">{task.title}</h4>
                                    <p className="text-xs text-slate-500 mt-0.5">{task.desc}</p>
                                  </div>
                               </div>
                               <Loader2 className="w-5 h-5 text-slate-400 animate-spin" />
                            </div>
                         ))}
                      </motion.div>
                  </div>
                </div>
             </div>
           </FadeIn>

        </div>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#FF6A00]/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <span className="text-[#FF6A00] font-semibold tracking-wider uppercase text-sm mb-4 block">The Solution</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
              That's where AddupCommerce comes in.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-lg text-slate-600">
              One unified platform to connect your entire supply chain, from creating stunning pop-up stores to automated order routing and fulfillment.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.3} className="relative mx-auto max-w-5xl">
          <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-2xl shadow-slate-200 bg-white">
            <img src={IMG_DASHBOARD_2} alt="AddupCommerce Dashboard" className="w-full h-auto" />
            {/* Overlay UI elements to make it look like our app */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50/50 via-transparent to-transparent opacity-80" />
          </div>

          {/* Feature pointers around the image */}
          <div className="hidden lg:block">
            <div className="absolute -left-12 top-1/4 bg-white/60 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl flex items-center gap-4 w-64">
              <div className="w-10 h-10 rounded-lg bg-[#FF6A00]/10 flex items-center justify-center shrink-0">
                <LayoutDashboard className="w-5 h-5 text-[#FF6A00]" />
              </div>
              <div>
                <h4 className="text-slate-900 font-medium text-sm">Store Builder</h4>
                <p className="text-slate-500 text-xs mt-1">Launch in minutes</p>
              </div>
            </div>

            <div className="absolute -right-12 top-1/3 bg-white/60 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl flex items-center gap-4 w-64">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                <Box className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="text-slate-900 font-medium text-sm">Live Inventory</h4>
                <p className="text-slate-500 text-xs mt-1">Sync with top suppliers</p>
              </div>
            </div>

            <div className="absolute -left-8 bottom-1/4 bg-white/60 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl flex items-center gap-4 w-64">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="text-slate-900 font-medium text-sm">Unified Billing</h4>
                <p className="text-slate-500 text-xs mt-1">Automated invoicing</p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function StoreVisual() {
  return (
    <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden group-hover:border-[#FF6A00]/30 transition-colors mt-6 p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
         <div className="flex gap-1.5">
           <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
           <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
           <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
         </div>
         <div className="flex items-center gap-1.5 bg-green-50 px-2 py-0.5 rounded text-[9px] font-bold text-green-600 border border-green-100">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            LIVE
         </div>
      </div>
      <motion.div 
         className="flex-1 grid grid-cols-2 gap-3"
         whileHover={{ y: -4 }}
         transition={{ duration: 0.3 }}
      >
         {[1, 2].map(i => (
           <motion.div 
             key={i}
             initial={{ opacity: 0.8 }}
             whileHover={{ opacity: 1 }}
             className="bg-white rounded-lg border border-slate-200 p-2.5 flex flex-col gap-2 shadow-sm"
           >
              <div className="w-full h-10 bg-slate-50 rounded-md flex items-center justify-center">
                 <ShoppingCart className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="w-3/4 h-1.5 bg-slate-200 rounded-full" />
              <div className="w-1/2 h-1.5 bg-slate-100 rounded-full" />
           </motion.div>
         ))}
      </motion.div>
    </div>
  )
}

function SupplierVisual() {
  return (
    <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden group-hover:border-[#FF6A00]/30 transition-colors mt-6 flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 120">
         <path d="M 100 60 L 40 30" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-30 group-hover:opacity-60 transition-opacity" />
         <path d="M 100 60 L 40 90" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-30 group-hover:opacity-60 transition-opacity" />
         <path d="M 100 60 L 160 30" stroke="#FF6A00" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-30 group-hover:opacity-60 transition-opacity" />
         <path d="M 100 60 L 160 90" stroke="#FF6A00" strokeWidth="1.5" strokeDasharray="3 3" className="opacity-30 group-hover:opacity-60 transition-opacity" />
         
         <motion.circle r="2" fill="#3b82f6" initial={{ cx: 40, cy: 30 }} animate={{ cx: 100, cy: 60 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />
         <motion.circle r="2" fill="#3b82f6" initial={{ cx: 40, cy: 90 }} animate={{ cx: 100, cy: 60 }} transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }} />
         <motion.circle r="2" fill="#FF6A00" initial={{ cx: 100, cy: 60 }} animate={{ cx: 160, cy: 30 }} transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }} />
         <motion.circle r="2" fill="#FF6A00" initial={{ cx: 100, cy: 60 }} animate={{ cx: 160, cy: 90 }} transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }} />
      </svg>
      
      <div className="absolute left-[15%] top-[20%] w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center z-10"><Box className="w-3.5 h-3.5 text-blue-500" /></div>
      <div className="absolute left-[15%] bottom-[20%] w-7 h-7 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center z-10"><Package className="w-3.5 h-3.5 text-blue-500" /></div>
      
      <motion.div 
         className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-md flex items-center justify-center z-20 group-hover:scale-110 transition-transform duration-500 group-hover:border-[#FF6A00]/50"
      >
        <span className="font-extrabold text-slate-900 text-sm">AC</span>
      </motion.div>

      <div className="absolute right-[15%] top-[20%] w-7 h-7 rounded-lg bg-[#FF6A00]/10 border border-[#FF6A00]/20 flex items-center justify-center z-10"><Globe2 className="w-3.5 h-3.5 text-[#FF6A00]" /></div>
      <div className="absolute right-[15%] bottom-[20%] w-7 h-7 rounded-lg bg-[#FF6A00]/10 border border-[#FF6A00]/20 flex items-center justify-center z-10"><ShoppingCart className="w-3.5 h-3.5 text-[#FF6A00]" /></div>
    </div>
  )
}

function AnalyticsVisual() {
  return (
    <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden group-hover:border-[#FF6A00]/30 transition-colors mt-6 p-4 flex flex-col gap-4">
      <div className="flex justify-between items-center z-10 relative">
         <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold mb-1">Total Revenue</span>
            <span className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
               $124,500 <TrendingUp className="w-3.5 h-3.5 text-green-500" />
            </span>
         </div>
         <div className="w-20 h-10 flex items-end gap-1.5">
            {[40, 70, 45, 90, 60, 100].map((h, i) => (
               <motion.div 
                 key={i} 
                 initial={{ height: "0%" }}
                 whileInView={{ height: `${h}%` }}
                 transition={{ delay: i * 0.1, duration: 0.5 }}
                 className="w-full bg-gradient-to-t from-[#FF6A00]/80 to-[#FF6A00] rounded-t-sm"
               />
            ))}
         </div>
      </div>
      <div className="relative flex-1 border-b border-l border-slate-200 pl-2 pb-2 mt-1 z-0">
         <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <motion.path
               d="M 0 80 Q 20 70 40 50 T 70 30 T 100 10"
               fill="none"
               stroke="#2563eb"
               strokeWidth="3"
               strokeLinecap="round"
               initial={{ pathLength: 0 }}
               whileInView={{ pathLength: 1 }}
               transition={{ duration: 1.5, ease: "easeOut" }}
            />
            <defs>
               <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
               </linearGradient>
            </defs>
            <motion.path
               d="M 0 80 Q 20 70 40 50 T 70 30 T 100 10 L 100 100 L 0 100 Z"
               fill="url(#areaGradient)"
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ delay: 1, duration: 1 }}
            />
         </svg>
      </div>
    </div>
  )
}

function ComplianceVisual() {
  return (
    <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden group-hover:border-[#FF6A00]/30 transition-colors mt-6 p-4 flex flex-col gap-4">
      <div className="flex gap-4 items-center">
         <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center relative">
            <span className="font-extrabold text-indigo-500 text-xs">LOGO</span>
            <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 0.5 }} className="absolute -top-2 -right-2 bg-white rounded-full p-0.5 shadow-sm">
               <CheckCircle2 className="w-4 h-4 text-green-500" />
            </motion.div>
         </div>
         <div className="flex-1 flex flex-col gap-2">
            <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Brand Colors Locked</div>
            <div className="flex gap-2">
               {['#FF6A00', '#3b82f6', '#10b981', '#6366f1'].map((color, i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white shadow-sm" style={{ backgroundColor: color }} />
               ))}
            </div>
         </div>
      </div>
      <div className="bg-white rounded-xl p-3 flex items-center justify-between border border-slate-200 group-hover:border-green-500/30 transition-colors shadow-sm">
         <span className="text-xs font-medium text-slate-600 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-500" /> Guidelines Enforced
         </span>
         <div className="w-8 h-4 bg-green-500/20 rounded-full flex items-center px-1">
            <motion.div className="w-2.5 h-2.5 bg-green-400 rounded-full ml-auto" layoutId="compliance-toggle" />
         </div>
      </div>
    </div>
  )
}

function AutomationVisual() {
  return (
    <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden group-hover:border-[#FF6A00]/30 transition-colors mt-6 p-4 flex items-center justify-between">
       <div className="flex flex-col items-center gap-1.5 z-10">
          <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shadow-sm"><ShoppingCart className="w-4 h-4 text-blue-600" /></div>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Order</span>
       </div>
       
       <div className="flex-1 relative h-0.5 bg-slate-200 mx-2 z-0">
          <motion.div 
             className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-[#FF6A00] shadow-[0_0_10px_#FF6A00]"
             animate={{ left: ["0%", "100%"] }}
             transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
       </div>

       <div className="flex flex-col items-center gap-1.5 z-10">
          <div className="w-10 h-10 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/20 flex items-center justify-center shadow-sm"><Zap className="w-4 h-4 text-[#FF6A00]" /></div>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Route</span>
       </div>

       <div className="flex-1 relative h-0.5 bg-slate-200 mx-2 z-0">
          <motion.div 
             className="absolute top-1/2 -translate-y-1/2 left-0 w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]"
             animate={{ left: ["0%", "100%"] }}
             transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1 }}
          />
       </div>

       <div className="flex flex-col items-center gap-1.5 z-10">
          <div className="w-10 h-10 rounded-full bg-green-50 border border-green-100 flex items-center justify-center shadow-sm"><Package className="w-4 h-4 text-green-600" /></div>
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Fulfill</span>
       </div>
    </div>
  )
}

function PermissionsVisual() {
  return (
    <div className="relative h-40 w-full rounded-xl bg-slate-50 border border-slate-200 overflow-hidden group-hover:border-[#FF6A00]/30 transition-colors mt-6 p-3 flex flex-col justify-center gap-2">
       {[
        {
          role: "Admin", access: "Full Access", color: "text-[#FF6A00]", bg: "bg-[#FF6A00]/10", dot: "bg-[#FF6A00]", track: "bg-[#FF6A00]/20" },
          { role: "Manager", access: "Orders & Inventory", color: "text-blue-600", bg: "bg-blue-50", dot: "bg-blue-600", track: "bg-blue-100" },
          { role: "Staff", access: "View Only", color: "text-slate-500", bg: "bg-slate-100", dot: "bg-slate-500", track: "bg-slate-200" }
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg p-2.5 border border-slate-200 group-hover:border-slate-300 transition-colors shadow-sm">
            <div className="flex items-center gap-3">
               <div className={cn("w-7 h-7 rounded-md flex items-center justify-center", item.bg)}>
                  <Users className={cn("w-3.5 h-3.5", item.color)} />
               </div>
               <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-slate-900 leading-none mb-1">{item.role}</span>
                  <span className="text-[9px] text-slate-500 leading-none">{item.access}</span>
               </div>
            </div>
            <div className={cn("w-7 h-4 rounded-full flex items-center px-0.5", item.track)}>
               <motion.div 
                  className={cn("w-3 h-3 rounded-full", item.dot)}
                  animate={{ x: i === 2 ? 0 : 12 }} 
                  transition={{ duration: 0.5 }}
               />
            </div>
         </div>
       ))}
    </div>
  )
}

function Features() {
  const features = [
    {
      title: "Pop-up Stores & Portals",
      desc: "Create beautiful, brand-compliant company stores and temporary pop-up shops with zero coding required.",
      visual: <StoreVisual />
    },
    {
      title: "Supplier Integration",
      desc: "Connect directly with top industry suppliers for real-time inventory feeds and automated purchase orders.",
      visual: <SupplierVisual />
    },
    {
      title: "Advanced Analytics",
      desc: "Track sales performance, profit margins, and inventory turns across all your storefronts in one central dashboard.",
      visual: <AnalyticsVisual />
    },
    {
      title: "Brand Compliance",
      desc: "Lock down colors, logos, and approved products to ensure strict brand guidelines are always met.",
      visual: <ComplianceVisual />
    },
    {
      title: "Order Automation",
      desc: "Route orders automatically to specific decorators or suppliers based on product type, location, or quantity.",
      visual: <AutomationVisual />
    },
    {
      title: "Team Permissions",
      desc: "Granular access controls for sales reps, account managers, and fulfillment staff.",
      visual: <PermissionsVisual />
    }
  ];

  return (
    <section className="py-32 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                Everything you need to scale
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg text-slate-400">
                Built specifically for the promotional products industry, AddupCommerce gives you the tools to sell more and work less.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} className="mt-6 md:mt-0">
            <button className="text-[#FF6A00] font-semibold flex items-center gap-2 hover:gap-3 transition-all hover:text-[#ff8533]">
              Explore all features <ArrowRight className="w-5 h-5" />
            </button>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FadeIn key={idx} delay={0.1 + (idx * 0.05)} className="h-full">
              <div className="bg-white/40 backdrop-blur-md p-8 rounded-3xl border border-white/20 hover:border-[#FF6A00]/30 hover:shadow-2xl hover:shadow-[#FF6A00]/5 transition-all duration-300 group h-full flex flex-col relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#FF6A00]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <h3 className="text-xl font-bold text-slate-900 mb-3 relative z-10">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm relative z-10 flex-grow">{feature.desc}</p>
                
                <div className="mt-2 relative z-10">
                  {feature.visual}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function UseCases() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4 tracking-tight">
              Built for every side of the business
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Whether you are sourcing the products or selling them, AddupCommerce adapts to your workflow.
            </p>
          </FadeIn>
        </div>

        {/* Distributor Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <FadeIn className="order-2 lg:order-1 relative">
            <div className="absolute inset-0 bg-[#FF6A00]/5 rounded-3xl translate-x-4 translate-y-4 -z-10" />
            <img src={IMG_SWAG} alt="Distributors" className="rounded-3xl shadow-lg border border-slate-200 object-cover w-full h-[500px]" />
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">+45% Conversion</h4>
                  <p className="text-sm text-slate-500">Avg. store performance</p>
                </div>
              </div>
            </div>
          </FadeIn>
          <div className="order-1 lg:order-2">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-sm font-semibold text-slate-700 mb-6">
                For Distributors & Decorators
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Win more pitches. Launch stores faster.</h3>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Impress clients with modern, mobile-optimized company stores. Manage complex corporate programs, employee allowances, and bulk orders from a single intuitive dashboard.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <ul className="space-y-4 mb-8">
                {[
                  "Drag-and-drop store builder",
                  "Employee allowance & points management",
                  "Automated artwork approvals",
                  "Multi-vendor purchase order generation"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#FF6A00] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="bg-[#0F172A] hover:bg-slate-800 text-white px-6 py-3 rounded-xl text-base font-semibold transition-all shadow-md">
                See Distributor Features
              </button>
            </FadeIn>
          </div>
        </div>

        {/* Supplier Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-sm font-semibold text-slate-700 mb-6">
                For Suppliers & Manufacturers
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Streamline orders. Reduce overhead.</h3>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Stop manually entering orders from emails and PDFs. Connect directly with your distributor network, provide real-time inventory, and automate the entire order lifecycle.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <ul className="space-y-4 mb-8">
                {[
                  "Real-time inventory syncing (PromoStandards)",
                  "Automated order ingestion",
                  "Digital proofing workflows",
                  "Shipping and tracking automation"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#FF6A00] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="bg-[#0F172A] hover:bg-slate-800 text-white px-6 py-3 rounded-xl text-base font-semibold transition-all shadow-md">
                See Supplier Features
              </button>
            </FadeIn>
          </div>
          <FadeIn className="relative">
            <div className="absolute inset-0 bg-blue-500/5 rounded-3xl -translate-x-4 translate-y-4 -z-10" />
            <img src={IMG_WAREHOUSE} alt="Suppliers Warehouse" className="rounded-3xl shadow-lg border border-slate-200 object-cover w-full h-[500px]" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Differentiation() {
  return (
    <section className="py-24 bg-slate-50 text-slate-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
              Why top businesses switch to AddupCommerce
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We didn't just build another ecommerce platform. We built a system engineered for the complexities of promotional products.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Built for B2B Complexity",
              desc: "Standard ecommerce platforms can't handle split shipments, multiple decorators, or complex pricing tiers. We do it out of the box."
            },
            {
              title: "No Code, High Customization",
              desc: "Give your clients a premium shopping experience without needing a developer. Our intuitive editor makes customization effortless."
            },
            {
              title: "Partner, Not a Vendor",
              desc: "We succeed when you do. That's why we offer dedicated success managers and industry-leading support with real human responses."
            }
          ].map((item, idx) => (
            <FadeIn key={idx} delay={0.2 + (idx * 0.1)} className="h-full">
              <div className="bg-white/40 backdrop-blur-md border border-white/20 p-8 rounded-2xl h-full relative overflow-hidden group hover:border-[#FF6A00]/5 transition-colors shadow-lg">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#FF6A00] transform -translate-x-full group-hover:translate-x-0 transition-transform" />
                <h3 className="text-xl font-bold mb-4 text-slate-900">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="py-20 border-b border-slate-200 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-slate-100">
          {[
            { num: "$2.1B+", label: "GMV Processed" },
            { num: "4,000+", label: "Active Businesses" },
            { num: "15M+", label: "Orders Fulfilled" },
            { num: "99.9%", label: "Platform Uptime" }
          ].map((stat, idx) => (
            <FadeIn key={idx} delay={idx * 0.1} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-extrabold text-[#FF6A00] mb-2 tracking-tight">{stat.num}</div>
              <div className="text-slate-500 font-medium text-sm md:text-base">{stat.label}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  // Mock logos using simple typographic styles
  const logos = ["AlphaPromo", "BrandSync", "LogoWorx", "SwagHQ", "Thread&Co", "MerchFlow"];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-6 tracking-tight">
                Trusted by the industry's fastest-growing teams
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg text-slate-600 mb-8">
                "Since switching to AddupCommerce, our team saves over 20 hours a week on manual order entry. It's completely transformed how we pitch new corporate clients."
              </p>
            </FadeIn>
            <FadeIn delay={0.2} className="flex items-center gap-4">
              <img src="https://i.pravatar.cc/100?img=33" alt="Sarah J." className="w-14 h-14 rounded-full" />
              <div>
                <div className="font-bold text-slate-900">Sarah Jenkins</div>
                <div className="text-sm text-slate-500">VP of Sales, AlphaPromo</div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {logos.map((logo, idx) => (
                <div key={idx} className="bg-white/40 backdrop-blur-md h-24 rounded-xl border border-white/20 flex items-center justify-center p-4 hover:shadow-xl transition-all grayscale hover:grayscale-0 opacity-70 hover:opacity-100 group">
                  <span className="font-bold text-xl text-slate-800 tracking-tighter group-hover:scale-110 transition-transform">{logo}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">

        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="text-2xl md:text-4xl font-bold text-[#0F172A] mb-4 tracking-tight">
              Connects with your entire stack
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-base text-slate-600 max-w-xl mx-auto">
              A deeply integrated ecosystem designed to streamline your business.
              Sync data seamlessly across your favorite tools.
            </p>
          </FadeIn>
        </div>

        {/* Hub and Spoke Ecosystem */}
        <div className="relative max-w-5xl mx-auto min-h-[600px] flex items-center justify-center mt-6 hidden lg:flex">

          {/* Animated Connectors (SVG) */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 1000 600" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <style>
                {`
                  @keyframes dash {
                    to {
                      stroke-dashoffset: -100;
                    }
                  }
                  .flow-line {
                    stroke-dasharray: 8 8;
                    animation: dash 2s linear infinite;
                  }
                `}
              </style>

              {/* Top Left (Promo Standards) to Center */}
              <path d="M 230 180 C 350 180, 420 300, 500 300" stroke="#FF6A00" strokeWidth="2" strokeOpacity="0.3" className="flow-line" />

              {/* Bottom Left (App Ecosystem) to Center */}
              <path d="M 230 420 C 350 420, 420 300, 500 300" stroke="#FF6A00" strokeWidth="2" strokeOpacity="0.3" className="flow-line" />

              {/* Right Side (B2B Leaders) to Center */}
              <path d="M 800 300 C 650 300, 600 300, 500 300" stroke="#FF6A00" strokeWidth="2" strokeOpacity="0.3" className="flow-line" />
            </svg>
          </div>

          {/* Central Hub */}
          <div className="absolute z-20 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-40 h-40 rounded-full bg-white flex items-center justify-center p-6 shadow-[0_0_40px_rgba(255,106,0,0.2)] border border-[#FF6A00]/20 z-10"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6A00]/5 to-transparent rounded-full" />
              <div className="absolute -inset-4 rounded-full border border-[#FF6A00]/10 animate-[spin_10s_linear_infinite] border-dashed" />
              <img src={LogoImage} alt="AddupCommerce" className="w-20 h-20 object-contain relative z-10 drop-shadow-sm" />
            </motion.div>
          </div>

          {/* 1. Top-Left: Promo Standards Integration */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-[20px] left-[20px] z-10 w-[240px]"
          >
            <div className="bg-white/60 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 shadow-sm">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm leading-tight text-wrap">Promo Standards Integration</h3>
                </div>
              </div>
              <div className="space-y-2">
                {["Steelcase", "Azelis", "PartsBase"].map((name, i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors group">
                    <span className="text-xs font-bold text-slate-700 tracking-tight">{name}</span>
                    <div className="flex items-center gap-1.5 font-bold text-[8px] text-slate-400">
                      <span className="hidden group-hover:inline">CONNECTED</span>
                      <div className="h-2 w-2 rounded-full bg-green-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 2. Bottom-Left: App Ecosystem */}
          <motion.div 
             initial={{ x: -20, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="absolute bottom-[20px] left-[20px] z-10 w-[240px]"
          >
            <div className="bg-white/60 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 min-h-[220px]">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
                  <Puzzle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-sm tracking-tight">App Ecosystem</h3>
              </div>

              <div className="relative min-h-[160px] w-full mt-2">
                {/* Zapier and Stripe on the SAME LINE */}
                <div className="flex items-center justify-between gap-1 px-0 mb-8">
                  {/* Zapier Square Logo */}
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="w-[64px] h-[64px] flex items-center justify-center cursor-pointer z-10"
                  >
                    <img src={ZapierLogo} alt="Zapier" className="w-full h-full object-contain drop-shadow-sm" />
                  </motion.div>

                  {/* Stripe Text Logo (Taller & Cropped) */}
                  <motion.div 
                    whileHover={{ scale: 1.05, x: 5 }}
                    className="w-[140px] h-20 flex items-center justify-center cursor-pointer overflow-hidden rounded-lg bg-slate-50/50"
                  >
                    <img 
                      src={StripeLogo} 
                      alt="Stripe" 
                      className="h-full min-w-[180px] object-contain scale-125" 
                    />
                  </motion.div>
                </div>

                {/* ShipStation Logo */}
                <motion.div 
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="absolute bottom-[-10px] left-[-20px] h-28 w-[120%] flex items-center justify-start cursor-pointer transition-all"
                >
                  <img src={ShipStationLogo} alt="ShipStation" className="w-full h-full object-contain" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* 3. Right Side: B2B Ecommerce Leaders */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute top-1/2 -translate-y-1/2 right-[20px] z-10 w-[280px]"
          >
            <div className="bg-white/60 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6A00]/5 rounded-full blur-2xl" />
              <div className="flex items-center gap-3 mb-6 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-800 text-base">B2B Ecommerce Leaders</h3>
              </div>
              <div className="space-y-3 relative z-10">
                {[
                  { name: "Careismatic", sub: "Enterprise Portal" },
                  { name: "SAPPR", sub: "Global Supply Chain" },
                  { name: "Walgreens", sub: "Corporate Procurement" }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col p-3.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-[#FF6A00]/20 hover:shadow-md transition-all cursor-pointer group">
                    <span className="font-bold text-slate-800 text-sm group-hover:text-[#FF6A00] transition-colors">{item.name}</span>
                    <span className="text-[10px] font-medium text-slate-500 mt-1">{item.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Mobile Fallback */}
        <div className="lg:hidden flex flex-col gap-6 mt-8 max-w-md mx-auto">
          <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-md text-center">
            <img src={LogoImage} alt="AddupCommerce" className="w-12 h-12 mx-auto mb-4" />
            <h3 className="font-bold text-slate-800">Your Connected Ecosystem</h3>
          </div>
          <div className="grid gap-4">
            {["Promo Standards", "App Ecosystem", "B2B Leaders"].map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between">
                <span className="font-bold text-slate-700">{item}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-green-500">READY</span>
                  <div className="h-2 w-2 rounded-full bg-green-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function Resources() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <FadeIn>
              <h2 className="text-3xl font-bold text-[#0F172A] mb-2 tracking-tight">
                Resources to grow your business
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-slate-600">Guides, tools, and insights from industry experts.</p>
            </FadeIn>
          </div>
          <FadeIn delay={0.2} className="hidden md:block">
            <button className="text-[#FF6A00] font-semibold hover:underline">View all resources</button>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "The State of Promotional Products 2026", type: "Industry Report", color: "bg-blue-100 text-blue-700", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhdGF8ZW58MXx8fHwxNzc2NjY3NjY1fDA&ixlib=rb-4.1.0&q=80&w=600" },
            { title: "How to Price Company Stores for Max Profit", type: "Playbook", color: "bg-green-100 text-green-700", img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN0cmF0ZWd5fGVufDF8fHx8MTc3NjY2NzY3Mnww&ixlib=rb-4.1.0&q=80&w=600" },
            { title: "Automating Your Fulfillment Workflow", type: "Webinar", color: "bg-purple-100 text-purple-700", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMHdvcmt8ZW58MXx8fHwxNzc2NjY3NjY1fDA&ixlib=rb-4.1.0&q=80&w=600" }
          ].map((item, idx) => (
            <FadeIn key={idx} delay={0.2 + (idx * 0.1)}>
              <div className="bg-white/40 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all group cursor-pointer h-full flex flex-col">
                <div className="h-48 bg-slate-100 relative overflow-hidden shrink-0">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={item.title} />
                </div>
                <div className="p-6 flex flex-col grow">
                  <div>
                    <span className={cn("text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wide mb-3 inline-block", item.color)}>
                      {item.type}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#FF6A00] transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                  </div>
                  <div className="mt-auto pt-6 flex items-center gap-2 text-sm font-semibold text-[#FF6A00]">
                    Read more <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6 md:px-12">
        <FadeIn>
          <div className="bg-slate-50 rounded-3xl p-10 md:p-20 relative overflow-hidden text-center border border-slate-200 shadow-xl">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#0F172A 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6A00]/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Ready to transform your merch business?
              </h2>
              <p className="text-xl text-slate-600 mb-10">
                Join thousands of businesses that trust AddupCommerce to power their stores, streamline their operations, and scale faster.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-[#FF6A00] hover:bg-[#e65f00] text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-lg shadow-[#FF6A00]/25 hover:shadow-xl hover:shadow-[#FF6A00]/40">
                  Get a Personalized Demo
                </button>
                <button className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-sm">
                  Start Free Trial
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src={LogoImage} alt="AddupCommerce Logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-xl tracking-tight text-slate-900">AddupCommerce</span>
            </div>
            <p className="text-slate-600 max-w-sm mb-6">
              The leading technology platform for the promotional products industry. Sell more, work less.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-[#FF6A00] hover:text-white transition-colors cursor-pointer shadow-sm">In</div>
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-[#FF6A00] hover:text-white transition-colors cursor-pointer shadow-sm">Tw</div>
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-[#FF6A00] hover:text-white transition-colors cursor-pointer shadow-sm">Fb</div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Store Builder</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Order Management</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Integrations</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Pricing</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Solutions</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">For Distributors</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">For Suppliers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">For Decorators</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Enterprise</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Blog</a></li>
              <li><a href="#" className="text-slate-400 hover:text-[#FF6A00] transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© 2026 AddupCommerce Inc. All rights reserved.</p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-600 hover:text-[#FF6A00] transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-600 hover:text-[#FF6A00] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
