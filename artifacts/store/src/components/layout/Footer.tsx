import React from 'react';
import { Link } from 'wouter';
import botLogo from '../../assets/brand/brand-bot-logo.png';

export function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[var(--bot-navy)] text-white">
      <div className="container mx-auto px-4 py-20 md:py-24 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          <div className="md:col-span-5 flex flex-col gap-8">
            <Link href="/" className="flex items-center gap-3 transition-opacity w-fit bg-white rounded-md px-4 py-2 hover:opacity-90">
              <img src={botLogo} alt="Brain Omega Test" className="h-8 w-auto object-contain" />
            </Link>
            <p className="text-sm max-w-sm text-white/70 leading-relaxed font-medium">
              Clinical-grade testing and targeted cognitive formulations. Stop guessing, start measuring.
            </p>
            <div className="flex gap-2">
              <div className="w-12 h-1 bg-[#E61E26] rounded-full" />
              <div className="w-12 h-1 bg-[#FDBA16] rounded-full" />
              <div className="w-12 h-1 bg-[#00AEEF] rounded-full" />
            </div>
          </div>
          
          <div className="md:col-span-2 md:col-start-7">
            <h3 className="text-white/50 font-display font-bold tracking-[0.2em] uppercase text-[10px] mb-6">Protocols</h3>
            <ul className="space-y-4 text-sm text-white/80 font-medium">
              <li><Link href="/brain-omega-test" className="hover:text-[#00AEEF] transition-colors font-bold text-white">Brain Omega Test</Link></li>
              <li><Link href="/sample-report" className="hover:text-white transition-colors">Sample Report</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">All Protocols</Link></li>
              <li><Link href="/products/nootropic-focus-blend" className="hover:text-white transition-colors">Nootropic Focus</Link></li>
              <li><Link href="/products/brain-ketone" className="hover:text-white transition-colors">Brain Ketone</Link></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="text-white/50 font-display font-bold tracking-[0.2em] uppercase text-[10px] mb-6">Science</h3>
            <ul className="space-y-4 text-sm text-white/80 font-medium">
              <li><Link href="/about" className="hover:text-white transition-colors">Clinical Research</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">Methodology</Link></li>
              <li><a href="mailto:lab@brainomegatest.com" className="hover:text-white transition-colors">Contact Lab</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-white/50 font-display font-bold tracking-[0.2em] uppercase text-[10px] mb-6">Legal</h3>
            <ul className="space-y-4 text-sm text-white/80 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Return Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-[#334155] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <p className="text-[10px] text-white/50 max-w-4xl leading-relaxed font-medium uppercase tracking-wider">
            *These statements have not been evaluated by the Food and Drug Administration. These products are not intended to diagnose, treat, cure, or prevent any disease. The Brain Omega Test is for investigational and educational purposes.
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50 whitespace-nowrap">
            &copy; {new Date().getFullYear()} Brain Omega Test. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
