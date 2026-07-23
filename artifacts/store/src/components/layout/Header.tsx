import React from 'react';
import { Link } from 'wouter';
import { ShoppingCart, Menu, X, ArrowRight, LogIn } from 'lucide-react';
import { useCartContext } from '../../hooks/use-cart-context';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '../ui/sheet';
import botLogo from '../../assets/brand/brand-bot-logo.png';
import botFavicon from '../../assets/brand/brand-bot-favicon.svg';

export function Header() {
  const { itemCount, setIsOpen } = useCartContext();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-[var(--bot-navy)] text-white border-b border-[#334155] shadow-sm backdrop-blur-md">
      <div className="container flex h-[72px] items-center justify-between px-4 md:px-8 mx-auto max-w-7xl">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-3 bg-white rounded-md px-3 py-1.5 shadow-sm hover:shadow-md transition-shadow">
            <img src={botLogo} alt="Brain Omega Test" className="h-6 w-auto object-contain" />
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/brain-omega-test" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-[#00AEEF] hover:text-white transition-colors flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00AEEF] animate-pulse" />
              The Test
            </Link>
            <div className="w-px h-3 bg-white/20" />
            <Link href="/sample-report" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-white/70 hover:text-white transition-colors">
              Sample Report
            </Link>
            <Link href="/products" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-white/70 hover:text-white transition-colors">
              Protocol Formulations
            </Link>
            <Link href="/about" className="text-sm font-display font-bold uppercase tracking-[0.15em] text-white/70 hover:text-white transition-colors">
              Clinical Data
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="hidden md:flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors"
          >
            <LogIn className="w-3.5 h-3.5" />
            Log In
          </Link>

          <Button 
            variant="ghost" 
            className="hidden md:flex text-xs font-display font-bold uppercase tracking-widest text-white hover:bg-white/10 hover:text-white border border-white/20 rounded-full px-5 h-9"
            asChild
          >
            <Link href="/brain-omega-test">Get Baseline <ArrowRight className="ml-2 w-3 h-3" /></Link>
          </Button>

          <Button 
            variant="ghost" 
            size="icon" 
            className="relative rounded-full text-white hover:bg-white/10 h-10 w-10 border border-transparent hover:border-white/20 transition-all"
            onClick={() => setIsOpen(true)}
          >
            <ShoppingCart className="h-4 w-4" />
            {itemCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#E61E26] font-mono text-[9px] font-bold text-white shadow-sm border border-[var(--bot-navy)]">
                {itemCount}
              </span>
            )}
            <span className="sr-only">Shopping Cart</span>
          </Button>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-white hover:bg-white/10">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-[var(--bot-navy)] text-white border-l-[#334155] p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="p-6 border-b border-[#334155]">
                <div className="bg-white rounded-md px-3 py-2 w-fit">
                  <img src={botLogo} alt="Brain Omega Test" className="h-6 w-auto object-contain" />
                </div>
              </div>
              <nav className="flex flex-col p-6 gap-6">
                <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-lg font-display font-bold uppercase tracking-widest text-white hover:text-[#00AEEF] transition-colors">Home</Link>
                <Link href="/brain-omega-test" onClick={() => setMobileMenuOpen(false)} className="text-lg font-display font-bold uppercase tracking-widest text-[#00AEEF] flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#00AEEF]" />
                  The Test
                </Link>
                <Link href="/sample-report" onClick={() => setMobileMenuOpen(false)} className="text-lg font-display font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">Sample Report</Link>
                <Link href="/products" onClick={() => setMobileMenuOpen(false)} className="text-lg font-display font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">Protocol Formulations</Link>
                <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-display font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors">Clinical Data</Link>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-lg font-display font-bold uppercase tracking-widest text-white/70 hover:text-white transition-colors flex items-center gap-3">
                  <LogIn className="w-4 h-4" />
                  Log In
                </Link>
              </nav>
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-[#0F172A] border-t border-[#334155]">
                <Button className="w-full bg-[#00AEEF] hover:bg-[#00AEEF]/90 text-white font-display font-bold uppercase tracking-widest" onClick={() => { setMobileMenuOpen(false); setIsOpen(true); }}>
                  View Cart ({itemCount})
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
