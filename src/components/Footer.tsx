import { Globe, Share2 } from 'lucide-react';

interface FooterProps {
  onSupportClick: () => void;
}

export default function Footer({ onSupportClick }: FooterProps) {
  return (
    <footer className="bg-surface-container-low w-full py-12 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-surface-variant h-[1px] mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="font-bold text-primary text-xl mb-4 font-headline">Civic Excellence</div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              The official recruitment portal of the Lagos State Government. Driving meritocracy and excellence in public service.
            </p>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-headline font-bold text-primary uppercase text-xs tracking-widest">Platform</h4>
            <a className="text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100" href="#">Jobs</a>
            <a className="text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100" href="#">How it Works</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-headline font-bold text-primary uppercase text-xs tracking-widest">Legal</h4>
            <a className="text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100" href="#">Accessibility</a>
            <a className="text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100" href="#">Privacy Policy</a>
            <a className="text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100" href="#">Terms of Service</a>
          </div>
          
          <div className="flex flex-col gap-4">
            <h4 className="font-headline font-bold text-primary uppercase text-xs tracking-widest">Support</h4>
            <button 
              onClick={onSupportClick}
              className="text-left text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100"
            >
              Contact Support
            </button>
            <a className="text-sm text-on-surface-variant hover:underline underline-offset-4 decoration-primary transition-opacity opacity-80 hover:opacity-100" href="#">FAQ</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-on-surface-variant">© 2026 Lagos State Government. All Rights Reserved.</div>
          <div className="flex gap-6">
            <Globe className="text-primary w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
            <Share2 className="text-primary w-5 h-5 cursor-pointer hover:opacity-70 transition-opacity" />
          </div>
        </div>
      </div>
    </footer>
  );
}
