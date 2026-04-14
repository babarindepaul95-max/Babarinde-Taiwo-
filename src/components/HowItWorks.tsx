import { motion } from 'motion/react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Register",
      description: "Create your official candidate account with a valid National Identity Number (NIN)."
    },
    {
      number: "02",
      title: "Complete Profile",
      description: "Upload your academic credentials, professional certifications, and employment history."
    },
    {
      number: "03",
      title: "Apply",
      description: "Find roles that match your skill set and submit your application with one click."
    },
    {
      number: "04",
      title: "Track",
      description: "Monitor your application status and interview schedules in real-time on your dashboard."
    }
  ];

  return (
    <section className="py-32 px-8 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-headline font-black text-primary mb-6">How it Works</h2>
            <p className="text-lg text-on-surface-variant">Your journey to becoming a civil servant in Lagos State is streamlined and transparent. Follow these four simple steps.</p>
          </div>
          <div className="h-1 bg-surface-container-highest w-full max-w-xs mb-4 overflow-hidden">
            <motion.div 
              initial={{ x: "-100%" }}
              whileInView={{ x: "0%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-primary w-1/3 shadow-[0_0_10px_#8aa4ff]"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="text-[8rem] font-headline font-black text-surface-container absolute -top-16 -left-4 z-0 leading-none select-none opacity-50">
                {step.number}
              </div>
              <div className="relative z-10 pt-12">
                <h3 className="text-2xl font-headline font-bold text-primary mb-4">{step.title}</h3>
                <p className="text-on-surface-variant leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
