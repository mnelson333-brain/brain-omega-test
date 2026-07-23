import React from 'react';
import { Link } from 'wouter';
import { Product } from '../../data/products';
import { Button } from '@/components/ui/button';
import { useCartContext } from '../../hooks/use-cart-context';
import { Plus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartContext();

  return (
    <div className="group flex flex-col h-full bg-white rounded-xl overflow-hidden border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-300">
      <Link href={`/products/${product.handle}`} className="relative aspect-[4/3] block overflow-hidden bg-[#F8FAFC] border-b border-[#E2E8F0] p-8 flex items-center justify-center">
        {product.badges && product.badges.length > 0 && (
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {product.badges.map((badge, i) => (
              <span key={badge} className={`px-2 py-1 text-[9px] font-display font-bold uppercase tracking-widest rounded-sm shadow-sm ${i === 0 ? 'bg-[var(--bot-navy)] text-white' : 'bg-white text-[var(--bot-navy)] border border-[#E2E8F0]'}`}>
                {badge}
              </span>
            ))}
          </div>
        )}
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </Link>

      <div className="flex flex-col flex-1 p-5 lg:p-6">
        <Link href={`/products/${product.handle}`} className="mb-2 block">
          <h3 className="font-display font-bold text-lg lg:text-xl leading-tight text-[var(--bot-navy)] group-hover:text-[#00AEEF] transition-colors uppercase tracking-wider">
            {product.title}
          </h3>
        </Link>
        <p className="text-[#64748B] text-sm line-clamp-2 mb-6 flex-1 font-medium">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-xl text-[var(--bot-navy)]">${product.price.toFixed(2)}</span>
            {product.compareAtPrice && (
              <span className="text-xs font-display font-bold text-[#94A3B8] line-through">${product.compareAtPrice.toFixed(2)}</span>
            )}
          </div>
          <Button
            onClick={(e) => {
              e.preventDefault();
              addItem(product, product.variants[0]);
            }}
            variant="outline"
            size="icon"
            className="rounded-full h-10 w-10 border-[#E2E8F0] text-[var(--bot-navy)] hover:bg-[var(--bot-navy)] hover:text-white hover:border-[var(--bot-navy)] transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span className="sr-only">Add to Cart</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
