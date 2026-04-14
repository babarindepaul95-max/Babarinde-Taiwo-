import { motion } from 'motion/react';

interface CTAProps {
  onRegisterClick: () => void;
  onSupportClick: () => void;
}

export default function CTA({ onRegisterClick, onSupportClick }: CTAProps) {
  return (
    <section className="py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-primary hero-gradient rounded-[3rem] p-12 md:p-24 overflow-hidden text-center"
        >
          {/* Background texture/pattern */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-tertiary-fixed/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-7xl font-headline font-black text-on-primary mb-8 leading-tight">
              Ready to make a difference?
            </h2>
            <p className="text-xl text-primary-fixed/80 mb-12">
              Create your account today and start your journey towards a meaningful career in the Lagos State Civil Service.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <button 
                onClick={onRegisterClick}
                className="px-12 py-5 bg-tertiary-fixed text-on-tertiary-fixed font-headline font-black uppercase tracking-widest rounded-2xl shadow-xl hover:bg-white transition-all scale-100 hover:scale-105 active:scale-95"
              >
                Create Account
              </button>
              <button 
                onClick={onSupportClick}
                className="px-12 py-5 border-2 border-primary-fixed/30 text-on-primary font-headline font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all active:scale-95"
              >
                Contact Support
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
