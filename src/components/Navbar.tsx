import { motion } from 'motion/react';

interface NavbarProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
  isLoggedIn: boolean;
  onDashboardClick: () => void;
}

export default function Navbar({ onLoginClick, onRegisterClick, isLoggedIn, onDashboardClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 z-50 w-full bg-surface/80 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center px-8 py-4 w-full max-w-7xl mx-auto">
        <div 
          className="text-xl font-black text-primary font-headline cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          Civic Excellence
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Jobs', 'How it Works', 'FAQ'].map((link) => (
            <a 
              key={link}
              className="font-headline font-bold uppercase tracking-wider text-on-surface-variant hover:text-primary-container transition-colors" 
              href="#"
            >
              {link}
            </a>
          ))}
          {isLoggedIn && (
            <button 
              onClick={onDashboardClick}
              className="font-headline font-bold uppercase tracking-wider text-primary hover:text-primary-container transition-colors"
            >
              Dashboard
            </button>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              <button 
                onClick={onLoginClick}
                className="px-5 py-2 font-headline font-bold uppercase tracking-wider text-on-surface-variant hover:bg-surface-container-low rounded-md transition-all"
              >
                Login
              </button>
              <button 
                onClick={onRegisterClick}
                className="px-6 py-2 bg-primary hero-gradient text-on-primary font-headline font-bold uppercase tracking-wider rounded-md shadow-lg scale-100 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Register
              </button>
            </>
          ) : (
            <button 
              onClick={onDashboardClick}
              className="flex items-center gap-2 px-4 py-2 bg-primary-fixed text-on-primary-fixed-variant rounded-full font-bold transition-all hover:bg-secondary-container"
            >
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-[10px] text-on-primary">BP</div>
              Dashboard
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
