import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, CheckCircle2 } from 'lucide-react';

interface FormViewProps {
  isOpen: boolean;
  onClose: () => void;
  application: any;
}

export default function ApplicationFormView({ isOpen, onClose, application }: FormViewProps) {
  if (!application) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-surface">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-on-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-headline font-black text-primary">Application Summary</h2>
                  <p className="text-xs text-on-surface-variant">Ref: {application.id}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-surface-container rounded-lg transition-colors text-primary">
                  <Printer className="w-5 h-5" />
                </button>
                <button className="p-2 hover:bg-surface-container rounded-lg transition-colors text-primary">
                  <Download className="w-5 h-5" />
                </button>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-surface-container rounded-lg transition-colors ml-2"
                >
                  <X className="w-6 h-6 text-on-surface-variant" />
                </button>
              </div>
            </div>

            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto p-12 bg-white font-serif text-on-background">
              <div className="max-w-2xl mx-auto space-y-12">
                {/* Official Header */}
                <div className="text-center space-y-2">
                  <div className="text-2xl font-bold uppercase tracking-widest text-primary">Lagos State Government</div>
                  <div className="text-sm font-bold uppercase tracking-widest text-on-surface-variant">Civil Service Commission</div>
                  <div className="h-1 w-24 bg-primary mx-auto mt-4"></div>
                </div>

                {/* Form Details */}
                <div className="grid grid-cols-2 gap-8 text-sm">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Full Name</label>
                      <div className="font-bold text-lg border-b border-outline-variant/30 pb-1">Babarinde Paul</div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Email Address</label>
                      <div className="font-bold text-lg border-b border-outline-variant/30 pb-1">babarindepaul95@gmail.com</div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Position Applied For</label>
                      <div className="font-bold text-lg border-b border-outline-variant/30 pb-1">{application.role}</div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Application Date</label>
                      <div className="font-bold text-lg border-b border-outline-variant/30 pb-1">{application.date}</div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">Ministry/Department</label>
                      <div className="font-bold text-lg border-b border-outline-variant/30 pb-1">{application.ministry}</div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-tighter text-outline mb-1">NIN Number</label>
                      <div className="font-bold text-lg border-b border-outline-variant/30 pb-1">**** **** 9210</div>
                    </div>
                  </div>
                </div>

                {/* Declaration */}
                <div className="space-y-4 pt-8">
                  <h3 className="font-bold uppercase tracking-widest text-xs text-primary">Declaration</h3>
                  <p className="text-sm leading-relaxed italic text-on-surface-variant">
                    I hereby certify that the information provided in this application is true and complete to the best of my knowledge. I understand that any false statement may be grounds for disqualification or dismissal.
                  </p>
                </div>

                {/* Signature Section */}
                <div className="pt-12 flex justify-between items-end gap-12">
                  <div className="flex-1">
                    <div className="border-b-2 border-primary h-12 flex items-end px-4 italic font-bold text-primary opacity-60">
                      Babarinde Paul
                    </div>
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-widest text-outline">
                      Sign: _________________________________
                    </div>
                  </div>
                  <div className="w-48">
                    <div className="border-b-2 border-primary h-12 flex items-end px-4 font-bold text-primary">
                      {application.date}
                    </div>
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-widest text-outline">
                      Date: ____________________
                    </div>
                  </div>
                </div>

                {/* Footer Note */}
                <div className="text-[10px] text-center text-outline pt-12">
                  This is a computer-generated document. No physical signature is required for digital submission.
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
