import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div 
      className="bg-white rounded-[4px] p-2.5 shadow-sm hover:shadow-md transition-shadow group relative flex flex-col h-full border border-border-theme"
    >
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden rounded-[4px] mb-2 bg-[#eee]">
        <img 
          src={product.image} 
          alt={product.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500"
        />
        {product.discount && (
          <div className="absolute top-1 left-1 bg-[#ffebeb] text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-[2px]">
            -{product.discount}%
          </div>
        )}
      </Link>
      
      <div className="flex flex-col flex-1 px-1">
        <Link to={`/product/${product.id}`} className="text-[13px] font-normal text-text-main line-clamp-2 leading-tight mb-2 hover:text-primary transition-colors h-8">
          {product.name}
        </Link>
        
        <div className="mt-auto">
          <div className="flex items-center gap-1 mb-1">
            <span className="text-primary font-bold text-base">KSh {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-text-muted text-[11px] line-through">KSh {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[1,2,3,4,5].map(s => (
                <Star key={s} className={cn("w-2.5 h-2.5", s <= Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200")} />
              ))}
            </div>
            <span className="text-[10px] text-text-muted">({product.reviews})</span>
          </div>

          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-primary hover:opacity-90 text-white py-2 rounded-[4px] flex items-center justify-center gap-2 text-[11px] font-bold transition-opacity mt-auto"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
