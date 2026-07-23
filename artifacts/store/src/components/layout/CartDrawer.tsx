import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { useCartContext } from '../../hooks/use-cart-context';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '../ui/sheet';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, cartTotal } = useCartContext();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-[#E2E8F0] bg-white text-[#1D2939] shadow-2xl">
        <SheetHeader className="px-6 py-6 border-b border-[#E2E8F0] bg-[#F0F4F8]">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-xl font-display font-bold uppercase tracking-wider text-[#1D2939]">Your Cart</SheetTitle>
          </div>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center bg-white">
            <div className="w-20 h-20 bg-[#F0F4F8] rounded-full flex items-center justify-center mb-6 border border-[#E2E8F0]">
              <span className="text-3xl opacity-50">🛒</span>
            </div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-wider mb-2 text-[#1D2939]">Your cart is empty</h3>
            <p className="text-[#64748B] mb-8 font-medium">Looks like you haven't added anything to your cart yet.</p>
            <Button onClick={() => setIsOpen(false)} className="w-full sm:w-auto text-xs uppercase tracking-widest font-bold bg-[#00AEEF] hover:bg-[#00AEEF]/90 text-white rounded-lg shadow-sm">
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 p-6 bg-white">
              <div className="flex flex-col gap-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 group bg-[#F0F4F8] p-3 rounded-xl border border-[#E2E8F0]">
                    <div className="h-20 w-20 rounded-lg bg-white overflow-hidden flex-shrink-0 border border-[#E2E8F0] p-2">
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.title} 
                        className="h-full w-full object-contain object-center mix-blend-multiply"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold font-display text-sm leading-tight uppercase tracking-wider text-[#1D2939] pr-4">{item.product.title}</h4>
                          {item.variant.title !== "Standard" && (
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#64748B] mt-1">{item.variant.title}</p>
                          )}
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 text-[#94A3B8] hover:text-[#E61E26] hover:bg-[#FEF2F2] transition-colors -mt-1 -mr-1"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </div>
                      
                      <div className="flex justify-between items-end mt-3">
                        <div className="flex items-center border border-[#E2E8F0] rounded-md h-8 bg-white shadow-sm">
                          <button 
                            className="w-8 flex items-center justify-center text-[#64748B] hover:text-[#1D2939] transition-colors h-full"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-display font-bold text-[#1D2939]">{item.quantity}</span>
                          <button 
                            className="w-8 flex items-center justify-center text-[#64748B] hover:text-[#1D2939] transition-colors h-full"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display font-bold text-lg text-[#00AEEF]">${(item.variant.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            
            <div className="border-t border-[#E2E8F0] p-6 bg-[#F0F4F8]">
              <div className="space-y-3 mb-6 text-sm font-medium">
                <div className="flex justify-between text-[#475467]">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Subtotal</span>
                  <span className="font-display font-bold text-base text-[#1D2939]">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#64748B]">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Shipping</span>
                  <span className="text-xs">Calculated at checkout</span>
                </div>
                <Separator className="bg-[#E2E8F0] my-4" />
                <div className="flex justify-between items-center pt-2">
                  <span className="font-display font-bold text-xl uppercase tracking-wider text-[#1D2939]">Total</span>
                  <span className="font-display font-bold text-3xl text-[#00AEEF]">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
              <Button size="lg" className="w-full text-sm uppercase tracking-widest font-bold h-14 bg-[#1D2939] text-white hover:bg-[#1D2939]/90 rounded-lg shadow-md" disabled>
                Checkout (Coming Soon)
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
