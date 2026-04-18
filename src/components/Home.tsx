import { CATEGORIES, PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { Product } from '../types';
import { ArrowRight, Zap, TrendingUp, Ribbon } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HomeProps {
  onAddToCart: (product: Product, quantity?: number) => void;
}

export default function Home({ onAddToCart }: HomeProps) {
  const flashSaleProducts = PRODUCTS.filter(p => p.isFlashSale);
  const featuredProducts = PRODUCTS.slice(0, 8);

  return (
    <div className="bg-bg-page min-h-screen pb-12">
      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[200px_1fr] gap-[15px] p-[15px]">
        {/* Sidebar */}
        <aside className="hidden md:block bg-white rounded-[4px] border border-border-theme h-fit py-2.5 overflow-hidden">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="px-[15px] py-2 text-[13px] text-text-main hover:text-primary hover:bg-[#fff8f5] transition-colors cursor-pointer flex items-center justify-between group">
              <span>{cat.name}</span>
              <span className="text-gray-400 group-hover:text-primary">›</span>
            </div>
          ))}
        </aside>

        {/* Content Area */}
        <div className="flex flex-col gap-[15px]">
          {/* Hero Banner */}
          <div className="h-[280px] bg-linear-to-br from-[#ff9a44] to-[#fc6076] rounded-[4px] flex flex-col justify-center px-10 text-white relative shadow-sm">
            <span className="uppercase text-[12px] tracking-[2px] mb-2 font-medium opacity-90">Exclusive Deals</span>
            <h1 className="text-[36px] font-bold leading-tight mb-2">WEEKEND FLASH SALE</h1>
            <p className="mb-5 text-[15px] opacity-80 max-w-md">Up to 70% Off on all smartphone accessories</p>
            <button className="bg-white text-primary px-6 py-2.5 rounded-[4px] font-bold text-sm self-start hover:bg-gray-50 transition-colors">
              SHOP NOW
            </button>
          </div>

          {/* Flash Sales container */}
          <section className="bg-white rounded-[4px] border border-border-theme shadow-sm">
            <div className="px-4 py-2 border-b border-border-theme flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h3 className="font-bold text-sm text-[#212121]">Flash Sale</h3>
                <div className="flex items-center gap-1.5 text-xs text-text-muted">
                  <span>Ends in:</span>
                  <div className="flex gap-1 font-bold">
                    <span className="bg-[#212121] text-white px-1.5 rounded-[2px] min-w-[24px] text-center">04</span>
                    <span>:</span>
                    <span className="bg-[#212121] text-white px-1.5 rounded-[2px] min-w-[24px] text-center">22</span>
                    <span>:</span>
                    <span className="bg-[#212121] text-white px-1.5 rounded-[2px] min-w-[24px] text-center">19</span>
                  </div>
                </div>
              </div>
              <Link to="#" className="text-primary text-xs font-bold hover:underline tracking-tight">SEE ALL ›</Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-0 divide-x divide-border-theme">
              {flashSaleProducts.map((product) => (
                <div key={product.id} className="p-4 bg-white hover:bg-gray-50 transition-colors border-b border-border-theme lg:border-b-0">
                  <ProductCard product={product} onAddToCart={onAddToCart} />
                </div>
              ))}
            </div>
          </section>

          {/* Regular Section */}
          <section>
            <div className="py-2 border-b border-border-theme mb-3 flex items-center justify-between">
              <h3 className="font-bold text-lg text-text-main tracking-tight italic">Recommended For You</h3>
              <Link to="#" className="text-primary text-xs font-bold hover:underline tracking-tight">SEE ALL ›</Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[15px]">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
