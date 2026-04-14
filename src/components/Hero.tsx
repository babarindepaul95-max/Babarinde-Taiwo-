import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onBrowseClick: () => void;
}

export default function Hero({ onBrowseClick }: HeroProps) {
  return (
    <section className="relative min-h-[870px] flex items-center px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7 z-10"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-xs font-bold uppercase tracking-widest mb-6">
            Lagos State Recruitment Portal
          </span>
          <h1 className="text-6xl md:text-8xl font-headline font-black text-primary leading-none tracking-tighter mb-8">
            Join the <br/>Lagos State <br/><span className="text-on-primary-container">Workforce</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
            Shape the future of the Centre of Excellence. We are looking for visionary professionals to drive progress across 20+ specialized departments.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={onBrowseClick}
              className="px-8 py-4 bg-primary hero-gradient text-on-primary font-headline font-extrabold uppercase tracking-widest rounded-xl shadow-2xl flex items-center gap-3 group transition-all hover:scale-[1.02] active:scale-95"
            >
              Browse Open Roles
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-surface-container-highest text-primary font-headline font-extrabold uppercase tracking-widest rounded-xl transition-all hover:bg-surface-variant">
              View Departments
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={{ opacity: 1, scale: 1.05, rotate: 3 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:col-span-5 relative"
        >
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHoat9-VIp9lv5oiR3yInAWnFWXxTojgAb9YX22CnNI4_QG4-YKH10IsRJNYE6vANqosTJtkbp-eTRItChRMCtvUC6Szz_crv6qKjV5Q-NIk4AtxwpeqaA4qR81weG6S0uZ-Mrj7Hh3zbodCFjclWErvoknKAFK0ZTa52TTyghjHLYDK3-rICIk961c-OWnFEdaTpgYCaGlevhVhdaKrfdwAkD89El2RInKFrXnt4k436_te-AX3raz2TGB0suyrmFv36n_m-WtMs" 
              alt="Lagos Skyline"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-tertiary-fixed rounded-full -z-10 blur-3xl opacity-30"></div>
        </motion.div>
      </div>
    </section>
  );
}
