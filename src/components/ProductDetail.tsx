import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import { Star, ShoppingCart, ShieldCheck, Truck, RefreshCw, Facebook, Twitter, Link as LinkIcon, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface ProductDetailProps {
  onAddToCart: (product: Product, quantity?: number) => void;
}

export default function ProductDetail({ onAddToCart }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-black mb-4 italic">PRODUCT NOT FOUND</h2>
        <Link to="/" className="text-orange-600 font-bold hover:underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="bg-bg-page min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-[11px] font-medium text-text-muted mb-6">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="#" className="hover:text-primary">{product.category}</Link>
          <span>/</span>
          <span className="text-text-main truncate max-w-xs">{product.name}</span>
        </div>

        <div className="bg-white p-6 rounded-[4px] shadow-sm border border-border-theme grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Image Display */}
          <div className="space-y-4">
            <div className="aspect-square rounded-[4px] overflow-hidden bg-white border border-border-theme">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-[2px] overflow-hidden border border-border-theme cursor-pointer hover:border-primary transition-colors bg-white">
                  <img src={`https://picsum.photos/seed/${product.id + i}/200/200`} alt="Thumb" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Info Details */}
          <div className="flex flex-col">
            <div className="mb-6">
               <h1 className="text-2xl font-bold text-text-main leading-tight mb-3 tracking-tight">{product.name}</h1>
               
               <div className="flex items-center gap-4 mb-4">
                 <div className="flex items-center gap-1">
                   <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-3.5 h-3.5 ${s <= Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} />
                    ))}
                   </div>
                   <span className="text-xs font-bold text-text-main ml-1">{product.rating}</span>
                   <span className="text-xs text-text-muted font-medium ml-1">({product.reviews} Ratings)</span>
                 </div>
                 <div className="h-3 w-px bg-gray-200" />
                 <span className="text-xs font-bold text-emerald-600">IN STOCK</span>
               </div>
            </div>

            <div className="flex items-baseline gap-3 mb-6 border-b border-border-theme pb-6">
              <span className="text-3xl font-bold text-primary">KSh {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <span className="text-text-muted text-base line-through font-medium">KSh {product.originalPrice.toLocaleString()}</span>
              )}
              {product.discount && (
                <span className="bg-[#ffebeb] text-primary text-[10px] font-bold px-2 py-0.5 rounded-[2px] uppercase">
                  -{product.discount}%
                </span>
              )}
            </div>

            <div className="flex flex-col gap-6 mb-8 flex-1">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-text-muted uppercase w-20">Quantity</span>
                <div className="flex items-center border border-border-theme rounded-[4px] overflow-hidden h-9 bg-white">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-full hover:bg-gray-50 flex items-center justify-center text-lg font-bold border-r border-border-theme"
                  >
                    -
                  </button>
                  <span className="w-12 h-full flex items-center justify-center font-bold text-sm">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-full hover:bg-gray-50 flex items-center justify-center text-lg font-bold border-l border-border-theme"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => onAddToCart(product, quantity)}
                  className="flex-1 bg-primary hover:opacity-90 text-white py-3 rounded-[4px] font-bold text-sm transition-all shadow-sm"
                >
                  ADD TO CART
                </button>
                <button className="flex-1 bg-gray-900 hover:bg-black text-white py-3 rounded-[4px] font-bold text-sm transition-all">
                  BUY NOW
                </button>
              </div>
            </div>

            {/* Features Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border-theme">
               {[
                 { icon: ShieldCheck, title: 'Warranty', sub: '1 Year official' },
                 { icon: Truck, title: 'Delivery', sub: '1-3 Business days' },
                 { icon: RefreshCw, title: 'Returns', sub: '7 Days free' },
               ].map((item, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <item.icon className="w-4 h-4 text-text-muted" />
                   <div>
                     <div className="text-[11px] font-bold text-text-main">{item.title}</div>
                     <div className="text-[10px] text-text-muted">{item.sub}</div>
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <section className="mt-6">
            <div className="bg-white rounded-[4px] shadow-sm border border-border-theme overflow-hidden">
                <div className="flex border-b border-border-theme bg-[#fafafa]">
                   <button className="px-8 py-3 text-xs font-bold border-b-2 border-primary text-primary">Overview</button>
                   <button className="px-8 py-3 text-xs font-bold text-text-muted hover:text-text-main">Specifications</button>
                   <button className="px-8 py-3 text-xs font-bold text-text-muted hover:text-text-main">Reviews</button>
                </div>
                <div className="p-8">
                   <h2 className="text-lg font-bold mb-4 text-text-main">Product Description</h2>
                   <p className="text-gray-600 text-sm leading-relaxed mb-6">
                     {product.description}
                   </p>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <img src="https://picsum.photos/seed/detail1/600/400" alt="Detail 1" className="rounded-[2px] border border-border-theme" referrerPolicy="no-referrer" />
                      <img src="https://picsum.photos/seed/detail2/600/400" alt="Detail 2" className="rounded-[2px] border border-border-theme" referrerPolicy="no-referrer" />
                   </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
