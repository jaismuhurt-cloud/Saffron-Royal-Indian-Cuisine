import React, { useState } from 'react';
import { Flame, Star, ShoppingBag, Plus, Minus, Info } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateCartQty: (itemId: string, newQty: number) => void;
}

export default function MenuSection({
  cart,
  onAddToCart,
  onUpdateCartQty,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('mains');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');
  const [maxSpicy, setMaxSpicy] = useState<number>(3);

  const categories = [
    { id: 'appetizers', name: 'Nawabi Starters' },
    { id: 'mains', name: 'Imperial Curries' },
    { id: 'breads_rice', name: 'Clay-Oven Breads & Rice' },
    { id: 'desserts', name: 'Shahi Confections' },
    { id: 'beverages', name: 'Botanical Elixirs' },
  ];

  const dietaryOptions = [
    { id: 'all', name: 'Show All' },
    { id: 'veg', name: 'Vegetarian Only' },
    { id: 'vegan', name: 'Vegan Options' },
    { id: 'gf', name: 'Gluten Free' },
    { id: 'chef', name: "Chef's Specials" },
  ];

  // Filter items
  const filteredItems = MENU_ITEMS.filter((item) => {
    // Category match
    if (item.category !== activeCategory) return false;

    // Spicy match
    if (item.spicyLevel > maxSpicy) return false;

    // Dietary match
    if (dietaryFilter === 'veg' && !item.isVeg) return false;
    if (dietaryFilter === 'vegan' && !item.isVegan) return false;
    if (dietaryFilter === 'gf' && !item.isGlutenFree) return false;
    if (dietaryFilter === 'chef' && !item.isChefSpecial) return false;

    return true;
  });

  // Get item count inside cart
  const getCartQuantity = (itemId: string) => {
    const item = cart.find((c) => c.menuItem.id === itemId);
    return item ? item.quantity : 0;
  };

  return (
    <section id="menu" className="py-24 bg-[#0c0905] relative border-b border-[#cb9e53]/10">
      
      {/* Visual background decor */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#cb9e53]/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#cb9e53]/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-serif italic text-sm text-[#cb9e53] tracking-widest block mb-2 uppercase">
            Exquisite Gastronomy
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#ead8b0] tracking-widest uppercase">
            Menu
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#cb9e53] to-transparent mx-auto my-4" />
          <p className="font-sans text-sm text-[#ead8b0]/70">
            A celebration of high-heritage royal Indian kitchens. Every curry is slow-simmered, spices are ground in-house, and bread is hand-stretched over hot clay.
          </p>
        </div>

        {/* Category Tabs Scroll Wrapper */}
        <div className="flex justify-center mb-10 overflow-x-auto pb-4 scrollbar-thin">
          <div className="flex space-x-2 sm:space-x-4 bg-[#161009]/80 p-2 rounded-lg border border-[#cb9e53]/10 whitespace-nowrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                }}
                className={`px-5 py-3 rounded text-xs sm:text-sm font-display font-semibold tracking-wider uppercase transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-[#cb9e53] to-[#dcbe7f] text-[#0c0905] shadow-lg'
                    : 'text-[#ead8b0]/70 hover:text-white hover:bg-[#251808]/40'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Toolbar Grid */}
        <div className="bg-[#161009] p-5 rounded-lg border border-[#cb9e53]/15 mb-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Dietary filters */}
          <div className="md:col-span-8 flex flex-wrap gap-2">
            <span className="text-xs font-display font-bold text-[#cb9e53] uppercase tracking-wider block w-full mb-1">
              Dietary Preferences
            </span>
            {dietaryOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setDietaryFilter(option.id)}
                className={`px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 border ${
                  dietaryFilter === option.id
                    ? 'bg-[#cb9e53]/20 border-[#cb9e53] text-[#cb9e53]'
                    : 'bg-[#0c0905]/40 border-[#cb9e53]/10 text-[#ead8b0]/60 hover:border-[#cb9e53]/30'
                }`}
              >
                {option.name}
              </button>
            ))}
          </div>

          {/* Spicy level filter */}
          <div className="md:col-span-4 bg-[#0c0905]/60 p-3 rounded border border-[#cb9e53]/10">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-display font-bold text-[#cb9e53] uppercase tracking-wider">
                Max Spiciness
              </span>
              <span className="text-xs font-mono font-bold flex items-center gap-1 text-orange-400">
                <Flame className="w-3.5 h-3.5 fill-current" />
                {maxSpicy === 0 ? 'Mild Only' : maxSpicy === 1 ? 'Mild - Medium' : maxSpicy === 2 ? 'Up to Hot' : 'Royal Hot'}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="3"
              value={maxSpicy}
              onChange={(e) => setMaxSpicy(parseInt(e.target.value))}
              className="w-full accent-[#cb9e53] cursor-pointer h-1.5 bg-[#161009] rounded-lg appearance-none"
            />
          </div>

        </div>

        {/* Active Selection Display count */}
        <div className="flex justify-between items-center mb-6">
          <p className="font-serif italic text-xs text-[#ead8b0]/60">
            Showing {filteredItems.length} curated master-dishes in <span className="text-[#cb9e53] font-sans not-italic font-bold">{categories.find(c => c.id === activeCategory)?.name}</span>
          </p>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 rounded-xl border border-dashed border-[#cb9e53]/20 bg-[#161009]/40">
            <p className="font-display text-base font-semibold text-[#ead8b0]">
              No Golden Platters Match Your Selection
            </p>
            <p className="font-serif italic text-xs text-[#ead8b0]/50 mt-1">
              Try modifying your dietary filters or raising the maximum spicy tolerance level.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const qty = getCartQuantity(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-[#161009]/60 rounded-xl border border-[#cb9e53]/15 overflow-hidden flex flex-col hover:border-[#cb9e53]/40 hover:shadow-[0_15px_30px_rgba(0,0,0,0.5)] transition-all duration-300 group"
                >
                  
                  {/* Item Image area */}
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0905] via-transparent to-transparent opacity-60" />

                    {/* Left Badges (Spicy level, Veg/Non-veg) */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {/* Indian Veg indicator dot inside square */}
                      <span className={`px-2 py-1.5 rounded bg-black/75 border flex items-center justify-center gap-1.5 backdrop-blur-sm ${
                        item.isVeg ? 'border-green-500/50' : 'border-red-500/50'
                      }`} title={item.isVeg ? 'Vegetarian' : 'Contains Meat'}>
                        <span className={`w-3 h-3 rounded-full flex items-center justify-center border ${
                          item.isVeg ? 'border-green-500 bg-green-500' : 'border-red-500 bg-red-500'
                        }`} />
                        <span className="text-[10px] font-sans font-semibold tracking-wider uppercase text-white">
                          {item.isVeg ? 'VEG' : 'NON-VEG'}
                        </span>
                      </span>

                      {/* Spicy Levels */}
                      {item.spicyLevel > 0 && (
                        <span className="px-2 py-1 rounded bg-black/75 border border-orange-500/50 text-orange-400 font-mono text-[9px] font-bold flex items-center gap-1 backdrop-blur-sm">
                          {Array.from({ length: item.spicyLevel }).map((_, i) => (
                            <Flame key={i} className="w-3 h-3 fill-current" />
                          ))}
                          SPICY
                        </span>
                      )}
                    </div>

                    {/* Right Badges (Special designations) */}
                    <div className="absolute top-4 right-4 flex flex-col gap-2">
                      {item.isChefSpecial && (
                        <span className="px-3 py-1.5 rounded bg-gradient-to-r from-[#cb9e53] to-[#dcbe7f] text-[#0c0905] font-display text-[9px] font-bold tracking-widest uppercase shadow-md flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          Chef’s Signature
                        </span>
                      )}
                      {item.isGlutenFree && (
                        <span className="px-2 py-1 rounded bg-[#0c0905]/85 border border-[#cb9e53]/30 text-[#ead8b0] font-sans text-[9px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                          GLUTEN FREE
                        </span>
                      )}
                      {item.isVegan && (
                        <span className="px-2 py-1 rounded bg-green-950/85 border border-green-500/30 text-green-300 font-sans text-[9px] font-semibold tracking-wider uppercase backdrop-blur-sm">
                          VEGAN
                        </span>
                      )}
                    </div>

                    {/* Float Rating */}
                    <div className="absolute bottom-4 left-4 bg-[#0c0905]/80 px-2.5 py-1 rounded-full border border-[#cb9e53]/30 flex items-center gap-1 font-mono text-[11px] font-semibold text-[#cb9e53] backdrop-blur-sm">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {item.rating}
                    </div>
                  </div>

                  {/* Item Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <h4 className="font-display text-base font-bold text-[#ead8b0] tracking-wide group-hover:text-[#cb9e53] transition-colors">
                          {item.name}
                        </h4>
                        <span className="font-mono text-base font-bold text-[#cb9e53] whitespace-nowrap">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-[#ead8b0]/70 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Item Card Actions */}
                    <div className="pt-4 mt-4 border-t border-[#cb9e53]/10 flex items-center justify-between">
                      <span className="font-serif italic text-[11px] text-[#cb9e53]/80">
                        {item.isVeg ? 'Sattvik botanical curation' : 'Halal meat selection'}
                      </span>

                      {qty > 0 ? (
                        <div className="flex items-center space-x-2 bg-[#251808] border border-[#cb9e53]/40 px-2 py-1 rounded">
                          <button
                            onClick={() => onUpdateCartQty(item.id, qty - 1)}
                            className="p-1 rounded bg-[#0c0905] text-[#cb9e53] hover:bg-[#cb9e53] hover:text-[#0c0905] transition-all"
                            title="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-xs font-bold text-white px-2">
                            {qty}
                          </span>
                          <button
                            onClick={() => onUpdateCartQty(item.id, qty + 1)}
                            className="p-1 rounded bg-[#0c0905] text-[#cb9e53] hover:bg-[#cb9e53] hover:text-[#0c0905] transition-all"
                            title="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(item)}
                          className="flex items-center gap-1 px-4 py-2 border border-[#cb9e53] bg-transparent text-[#cb9e53] hover:bg-gradient-to-r hover:from-[#cb9e53] hover:to-[#dcbe7f] hover:text-[#0c0905] transition-all duration-300 rounded font-display font-bold text-[10px] uppercase tracking-widest"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add To Feast
                        </button>
                      )}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Feast Planner Advisory Board */}
        {cart.length > 0 && (
          <div className="mt-12 p-6 rounded-xl border border-[#cb9e53]/30 bg-gradient-to-r from-[#161009] to-[#251808]/40 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-[#cb9e53]/10 text-[#cb9e53]">
                <Info className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="font-display font-semibold text-xs uppercase tracking-widest text-[#cb9e53] block">
                  Royal Custom Feast Active
                </span>
                <p className="font-serif italic text-xs text-[#ead8b0]/70 max-w-xl">
                  You have compiled <span className="font-sans not-italic font-bold text-white">{cart.reduce((acc, c) => acc + c.quantity, 0)} dishes</span>. We will customize your course serving intervals to match these selections when you book your reservation!
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                const element = document.getElementById('dining-feast-cart');
                element?.click();
              }}
              className="px-6 py-3 bg-[#cb9e53] text-[#0c0905] rounded font-display font-semibold text-xs uppercase tracking-widest shadow-md hover:bg-white hover:text-[#0c0905] transition-all duration-300"
            >
              Configure Servings
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
