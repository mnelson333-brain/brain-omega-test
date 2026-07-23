import React, { useState } from 'react';
import { useParams, Link } from 'wouter';
import { getProductByHandle } from '@/data/products';
import { useCartContext } from '@/hooks/use-cart-context';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, RefreshCcw, Droplets, Info } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function ProductDetail() {
  const { handle } = useParams<{ handle: string }>();
  const product = getProductByHandle(handle || '');
  const { addItem } = useCartContext();
  
  const [selectedVariantId, setSelectedVariantId] = useState<string>(product?.variants[0]?.id || '');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container px-4 py-32 mx-auto text-center max-w-7xl">
        <h1 className="text-4xl font-display font-bold mb-4 text-[var(--bot-navy)] uppercase tracking-tight">Product Not Found</h1>
        <p className="text-[var(--dash-muted)] mb-8 font-medium">We couldn't find the product you're looking for.</p>
        <Button className="bg-[#00AEEF] hover:bg-[#00AEEF]/90 text-white uppercase tracking-widest font-bold" asChild>
          <Link href="/products">Back to Protocols</Link>
        </Button>
      </div>
    );
  }

  const selectedVariant = product.variants.find(v => v.id === selectedVariantId) || product.variants[0];
  const isSubscription = selectedVariant.title.toLowerCase().includes('subscribe');

  const handleAddToCart = () => {
    addItem(product, selectedVariant, quantity);
  };

  return (
    <div className="w-full bg-[var(--dash-bg)] min-h-[calc(100vh-[72px])] py-12 md:py-16">
      <div className="container px-4 md:px-8 mx-auto max-w-7xl">
        <Link href="/products" className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)] hover:text-[var(--bot-navy)] transition-colors mb-8 bg-white border border-[#E2E8F0] rounded-full px-4 py-2 shadow-sm">
          <ArrowLeft className="w-3 h-3 mr-2" /> Back to Protocols
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column: Images */}
          <div className="space-y-6">
            <div className="aspect-square rounded-2xl bg-white border border-[#E2E8F0] p-12 flex items-center justify-center relative shadow-sm group">
              {product.badges && product.badges.length > 0 && (
                <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
                  {product.badges.map((badge, i) => (
                    <span key={badge} className={`px-3 py-1.5 text-[10px] font-display font-bold uppercase tracking-widest rounded shadow-sm ${i === 0 ? 'bg-[var(--bot-navy)] text-white' : 'bg-white text-[var(--bot-navy)] border border-[#E2E8F0]'}`}>
                      {badge}
                    </span>
                  ))}
                </div>
              )}
              <img 
                src={product.images[0]} 
                alt={product.title} 
                className="w-full h-full object-contain relative z-10 animate-in fade-in zoom-in-95 duration-700 drop-shadow-2xl mix-blend-multiply"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, i) => (
                  <button key={i} className={`w-24 h-24 rounded-xl border ${i === 0 ? 'border-[#00AEEF] bg-white ring-2 ring-[#00AEEF]/20' : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'} p-3 overflow-hidden transition-all shadow-sm`}>
                    <img src={img} alt="" className="w-full h-full object-contain mix-blend-multiply" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h1 className="text-4xl lg:text-5xl font-display font-bold tracking-wider mb-4 uppercase text-[var(--bot-navy)] leading-[1.1]">{product.title}</h1>
              
              <div className="flex items-center gap-4">
                <span className="text-3xl font-display font-bold text-[#00AEEF]">${selectedVariant.price.toFixed(2)}</span>
                {product.compareAtPrice && !isSubscription && (
                  <span className="text-xl font-display font-bold text-[#94A3B8] line-through">${product.compareAtPrice.toFixed(2)}</span>
                )}
                {isSubscription && (
                  <span className="px-3 py-1 bg-[#FEF2F2] border border-[#FCA5A5] text-[#E61E26] text-[10px] font-bold uppercase tracking-widest rounded">
                    Save 15%
                  </span>
                )}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-sm mb-8">
              <p className="text-[var(--bot-slate)] leading-relaxed font-medium">
                {product.description}
              </p>

              {product.highlights && (
                <ul className="mt-6 space-y-3">
                  {product.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#F0F9FF] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#00AEEF]/20">
                        <Check className="w-3 h-3 text-[#00AEEF]" />
                      </div>
                      <span className="font-medium text-[var(--dash-text)] text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Variants */}
            {product.variants.length > 1 && (
              <div className="mb-8 space-y-4">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[var(--dash-muted)]">
                  <Info className="w-3 h-3" />
                  Select Protocol
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {product.variants.map((variant) => (
                    <div 
                      key={variant.id}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`cursor-pointer border rounded-xl p-4 flex justify-between items-center transition-all ${
                        selectedVariantId === variant.id 
                          ? 'border-[#00AEEF] bg-[#F0F9FF] ring-1 ring-[#00AEEF] shadow-sm' 
                          : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1] shadow-sm'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedVariantId === variant.id ? 'border-[#00AEEF]' : 'border-[#CBD5E1]'}`}>
                          {selectedVariantId === variant.id && <div className="w-2.5 h-2.5 rounded-full bg-[#00AEEF]" />}
                        </div>
                        <span className="font-bold text-[var(--bot-navy)] text-sm">{variant.title}</span>
                      </div>
                      <span className="font-display font-bold text-[var(--bot-navy)]">${variant.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart Area */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center border border-[#E2E8F0] rounded-xl h-14 bg-white shadow-sm w-full sm:w-32">
                <button 
                  className="w-10 flex items-center justify-center text-[#64748B] hover:text-[var(--bot-navy)] transition-colors h-full"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="flex-1 text-center text-lg font-display font-bold text-[var(--bot-navy)]">{quantity}</span>
                <button 
                  className="w-10 flex items-center justify-center text-[#64748B] hover:text-[var(--bot-navy)] transition-colors h-full"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              
              <Button 
                size="lg" 
                className="flex-1 h-14 text-sm uppercase tracking-widest font-bold bg-[#00AEEF] hover:bg-[#0098D4] text-white rounded-xl shadow-md transition-all hover:-translate-y-0.5"
                onClick={handleAddToCart}
              >
                {isSubscription ? 'Subscribe & Save' : 'Add to Cart'}
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-8">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[var(--bot-navy)]" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#64748B] leading-tight">Science Backed</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center">
                  <RefreshCcw className="w-5 h-5 text-[var(--bot-navy)]" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#64748B] leading-tight">30-Day Guarantee</span>
              </div>
              <div className="flex flex-col items-center text-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-[#E2E8F0] shadow-sm flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-[var(--bot-navy)]" />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-[#64748B] leading-tight">Tested for Purity</span>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
}
