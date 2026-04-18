import { Trash2, Minus, Plus, ShoppingBag, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { Link } from 'react-router-dom';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Cart({ cart, onUpdateQuantity, onRemove }: CartProps) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 2000 ? 0 : 250;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-6">
            <ShoppingBag className="w-12 h-12 text-orange-600" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2 italic">YOUR CART IS EMPTY</h2>
          <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added any items to your cart yet. Let's find something amazing for you!</p>
          <Link to="/" className="bg-orange-600 text-white font-black px-12 py-4 rounded-full hover:bg-orange-700 transition-colors flex items-center gap-2 text-sm tracking-widest uppercase">
             Start Shopping <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/" className="text-text-muted hover:text-primary transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-text-main tracking-tight italic uppercase">SHOPPING CART ({cart.length})</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div 
                key={item.id} 
                layout
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white p-3 rounded-[4px] shadow-sm border border-border-theme flex items-center gap-4"
              >
                <div className="w-20 h-20 rounded-[2px] overflow-hidden flex-shrink-0 bg-gray-50 border border-border-theme">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-text-main mb-1 truncate">{item.name}</h3>
                  <div className="text-[11px] text-text-muted mb-3 uppercase font-medium">{item.category}</div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-border-theme rounded-[4px] overflow-hidden h-8 bg-white">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="w-8 h-full hover:bg-gray-50 flex items-center justify-center border-r border-border-theme"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 h-full flex items-center justify-center text-sm font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="w-8 h-full hover:bg-gray-50 flex items-center justify-center border-l border-border-theme"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-red-500 hover:text-red-700 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-tight"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end gap-1 px-2">
                  <span className="text-primary font-bold text-base">KSh {(item.price * item.quantity).toLocaleString()}</span>
                  <span className="text-[10px] text-text-muted font-medium uppercase tracking-tight">KSh {item.price.toLocaleString()} / Unit</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-[4px] shadow-sm border border-border-theme sticky top-32">
            <h2 className="text-base font-bold mb-5 border-b border-border-theme pb-4 tracking-tight">ORDER SUMMARY</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-text-muted text-sm font-medium">
                <span>Subtotal</span>
                <span className="text-text-main">KSh {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-text-muted text-sm font-medium">
                <span>Shipping</span>
                <span className={deliveryFee === 0 ? 'text-emerald-600 font-bold' : 'text-text-main'}>
                  {deliveryFee === 0 ? 'FREE' : `KSh ${deliveryFee.toLocaleString()}`}
                </span>
              </div>
            </div>
            <div className="border-t border-border-theme pt-4 flex justify-between items-center mb-6">
              <span className="text-base font-bold">TOTAL</span>
              <span className="text-2xl font-bold text-primary">KSh {total.toLocaleString()}</span>
            </div>
            <button className="w-full bg-primary hover:opacity-90 text-white py-3 rounded-[4px] font-bold text-sm transition-all shadow-sm">
              PROCEED TO CHECKOUT
            </button>
            <div className="mt-4 flex items-center justify-center gap-3 grayscale opacity-30">
               <div className="text-[9px] font-bold border border-gray-400 px-1 rounded">MPESA</div>
               <div className="text-[9px] font-bold border border-gray-400 px-1 rounded">VISA</div>
               <div className="text-[9px] font-bold border border-gray-400 px-1 rounded">MASTERCARD</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
