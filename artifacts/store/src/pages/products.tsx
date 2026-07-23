import React from 'react';
import { MOCK_PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/product-card';

export default function Products() {
  return (
    <div className="w-full bg-[var(--dash-bg)] min-h-[calc(100vh-[72px])]">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E8F0] pt-16 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FDBA16] opacity-5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#00AEEF] opacity-5 blur-[80px] rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
        
        <div className="container px-4 md:px-8 mx-auto max-w-7xl relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#00AEEF]" />
              <span className="text-[var(--dash-muted)] font-bold text-xs uppercase tracking-[0.2em]">Formulations</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold tracking-wider mb-6 text-[var(--bot-navy)] uppercase leading-[1.1]">
              Clinical Protocol Catalog
            </h1>
            <p className="text-lg text-[var(--dash-muted)] leading-relaxed font-medium max-w-2xl">
              Science-backed formulations and our flagship clinical testing kit. Optimize your cognitive baseline based on objective data.
            </p>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-16 md:py-24 relative">
        <div className="container px-4 md:px-8 mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-[#E2E8F0] pb-4 gap-4">
            <p className="font-bold text-[10px] uppercase tracking-[0.15em] text-[var(--dash-muted)]">Showing all {MOCK_PRODUCTS.length} protocols</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PRODUCTS.map((product, i) => (
              <div 
                key={product.id} 
                className="animate-in fade-in slide-in-from-bottom-8 duration-700 h-full" 
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "both" }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
