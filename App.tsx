
import React, { useState, useEffect, useRef } from 'react';
import { products } from './data';
import { Product } from './types';
import ChatBot from './components/ChatBot';
import AboutContent from './components/AboutContent'; 
import TeaRitual from './components/TeaRitual';
import { 
  ShoppingBag, Sun, Moon, Search, Menu, X, ArrowRight, Heart, 
  Leaf, Star, ChevronLeft, ChevronRight, Plus, Minus, Droplets, Beaker, Play, Pause
} from 'lucide-react';

// --- Constants ---
const STORAGE_URL = "https://qsikfiqqjxgichvjkvbz.supabase.co/storage/v1/object/public/media";

// --- Types ---
type Page = 'home' | 'shop' | 'about' | 'contact' | 'product_detail';

// --- Custom Hook for Scroll Animations ---
const useScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
};

// --- Sub-Components ---

const MediaGallery: React.FC<{ media: string[] }> = ({ media }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Auto-advance slide every 6 seconds if it's not a video that is currently playing
    const interval = setInterval(() => {
        // Simple auto-rotate logic
        setCurrentIndex((prev) => (prev + 1) % media.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [media.length]);

  const currentMedia = media[currentIndex];
  const isVideo = currentMedia.endsWith('.mp4') || currentMedia.endsWith('.webm');

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] bg-neutral-100 dark:bg-neutral-800 rounded-3xl overflow-hidden group">
      {isVideo ? (
        <video
          key={currentMedia} // Key forces reload on change
          src={currentMedia}
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img 
          src={currentMedia} 
          alt="Product gallery" 
          className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out scale-105 group-hover:scale-110" 
        />
      )}
      
      {/* Overlay controls */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none"></div>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {media.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-12 h-1 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-white' : 'bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>

      <button 
        onClick={() => setCurrentIndex((prev) => (prev - 1 + media.length) % media.length)}
        className="absolute top-1/2 left-4 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button 
        onClick={() => setCurrentIndex((prev) => (prev + 1) % media.length)}
        className="absolute top-1/2 right-4 -translate-y-1/2 p-3 rounded-full bg-white/10 backdrop-blur text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
};

const Header: React.FC<{ 
  toggleCart: () => void; 
  cartCount: number; 
  setPage: (p: Page) => void;
  onProductSelect: (id: string) => void;
  toggleTheme: () => void;
  isDark: boolean;
}> = ({ toggleCart, cartCount, setPage, onProductSelect, toggleTheme, isDark }) => (
  <header className="sticky z-50 top-0 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="lg:hidden p-2"><Menu className="w-5 h-5 dark:text-white" /></button>
        <button onClick={() => setPage('home')} className="text-xl font-serif font-bold tracking-wider dark:text-white">GANO SHAKH</button>
      </div>
      
      <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-300">
        <button onClick={() => setPage('home')} className="hover:text-emerald-600 dark:hover:text-white transition">Home</button>
        <button onClick={() => setPage('shop')} className="hover:text-emerald-600 dark:hover:text-white transition">All Products</button>
        
        {/* Direct Product Links */}
        <button onClick={() => onProductSelect('extract-tincture-002')} className="hover:text-emerald-600 dark:hover:text-white transition">Extract</button>
        <button onClick={() => onProductSelect('luna-night-003')} className="hover:text-emerald-600 dark:hover:text-white transition">Luna</button>
        <button onClick={() => onProductSelect('sol-day-004')} className="hover:text-emerald-600 dark:hover:text-white transition">Sol</button>
        <button onClick={() => onProductSelect('nutr-pet-005')} className="hover:text-emerald-600 dark:hover:text-white transition">Nutri-Pet</button>
        <button onClick={() => onProductSelect('reishi-decor-006')} className="hover:text-emerald-600 dark:hover:text-white transition">Decor</button>
        
        <button onClick={() => setPage('about')} className="hover:text-emerald-600 dark:hover:text-white transition">About Us</button>
        <button onClick={() => setPage('contact')} className="hover:text-emerald-600 dark:hover:text-white transition">Contact</button>
      </nav>

      <div className="flex items-center gap-2">
        <button onClick={toggleCart} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors relative dark:text-white">
          <ShoppingBag className="w-5 h-5" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <button onClick={toggleTheme} className="ml-2 p-2 border border-neutral-200 dark:border-neutral-700 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition dark:text-white">
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </div>
  </header>
);

const AnnouncementBar = () => (
  <div className="hidden sm:block bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 text-sm transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
      <p className="opacity-90 animate-on-scroll text-reveal stagger-1">Log-cultivated organic potency</p>
      <p className="opacity-90 animate-on-scroll text-reveal stagger-2">Free shipping on orders over 20,000,000 IRR</p>
    </div>
  </div>
);

// --- Sections ---

const Hero: React.FC<{ setPage: (p: Page) => void }> = ({ setPage }) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
        requestAnimationFrame(() => {
            setOffset(window.pageYOffset);
        });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[85vh] overflow-hidden bg-neutral-900">
      <div 
        className="absolute inset-0 w-full h-[125%] -top-[12%]" // Extended height for sharp parallax without gaps
        style={{ transform: `translateY(${offset * 0.5}px)` }}
      >
        <video
            src="https://qsikfiqqjxgichvjkvbz.supabase.co/storage/v1/object/public/media/GANO%20SHAKH%20VIDEO.mp4"
            className="w-full h-full object-cover opacity-80"
            autoPlay
            muted
            loop
            playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
        <div className="max-w-2xl text-white hero-content animate-on-scroll fade-in stagger-1">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-400 mb-4 font-medium">Log-Cultivated Medicine</p>
          <h1 className="text-6xl md:text-7xl font-serif font-medium leading-tight mb-6">
            Ancient Wisdom,<br />Modern Alchemy
          </h1>
          <p className="text-lg text-gray-200 mb-10 max-w-lg leading-relaxed font-light">
            Experience the potent vitality of Iran's only log-grown Ganoderma Lucidum. 
            A convergence of 500+ bioactives for immunity, skin, and spirit.
          </p>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setPage('shop')}
              className="px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => setPage('about')}
              className="flex items-center gap-2 px-8 py-4 border border-white/30 rounded-full font-medium hover:bg-white/10 backdrop-blur-sm transition-colors"
            >
              Our Science <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const TrustBar = () => (
  <section className="border-t border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 py-16 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 text-center animate-on-scroll blur-slide">
      <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
        <span className="text-3xl md:text-5xl font-serif italic text-neutral-900 dark:text-white">Restore immunity,</span>
        <img src={`${STORAGE_URL}/Gano%20Shakh%20Antler%20and%20Conks.jpg`} className="w-16 h-12 object-cover rounded-2xl -rotate-6 shadow-xl ring-4 ring-white dark:ring-neutral-800" alt="Extract" />
        <span className="text-3xl md:text-5xl font-serif italic text-neutral-900 dark:text-white">love nature,</span>
        <img src={`${STORAGE_URL}/Gano%20Shakh%20Grow%20room.jpg`} className="w-16 h-12 object-cover rounded-2xl rotate-6 shadow-xl ring-4 ring-white dark:ring-neutral-800" alt="Mushroom" />
        <span className="text-3xl md:text-5xl font-serif italic text-neutral-900 dark:text-white">renew vitality.</span>
      </div>
    </div>
  </section>
);

const CollectionsSlider = () => {
  const [active, setActive] = useState(0);
  const collections = [
    { 
      title: "Gano Extract", 
      subtitle: "High Potency Tinctures", 
      video: `${STORAGE_URL}/Ganodrma%20Extract%20Top.mp4`
    },
    { 
      title: "Gano Nutri-Pet", 
      subtitle: "Vitality for Companions", 
      video: `${STORAGE_URL}/Nutripet%20Gano%20Shakh.mp4` 
    },
    { 
      title: "Gano Luna & Sol", 
      subtitle: "Advanced Skincare", 
      video: `${STORAGE_URL}/Gano%20Luna.mp4` 
    },
    { 
      title: "Reishi Decor", 
      subtitle: "Log-Grown Art", 
      video: `${STORAGE_URL}/Reishi%20Decor%202.mp4` 
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % collections.length);
    }, 6000); // Slower interval for video
    return () => clearInterval(interval);
  }, [collections.length]);

  return (
    <section className="py-24 bg-white dark:bg-neutral-900 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex justify-between items-end animate-on-scroll fade-in">
        <div>
          <h2 className="text-4xl font-serif text-neutral-900 dark:text-white mb-2">Explore Collections</h2>
          <p className="text-neutral-500 dark:text-neutral-400">Targeted formulations for every biological need.</p>
        </div>
        <button className="hidden sm:flex items-center gap-2 text-sm font-medium hover:text-emerald-600 transition dark:text-white">View all <ArrowRight className="w-4 h-4"/></button>
      </div>

      <div className="max-w-7xl mx-auto px-6 h-[450px] flex gap-4 animate-on-scroll slide-up stagger-1">
        {collections.map((col, idx) => (
          <div 
            key={idx}
            onClick={() => setActive(idx)}
            className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
              active === idx ? 'flex-[4]' : 'flex-[1] grayscale hover:grayscale-0'
            }`}
          >
            <video 
                src={col.video} 
                className="absolute inset-0 w-full h-full object-cover" 
                autoPlay 
                muted 
                loop 
                playsInline
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 transition-opacity duration-500 ${active === idx ? 'opacity-100' : 'opacity-0'}`}>
              <h3 className="text-2xl font-serif text-white mb-1">{col.title}</h3>
              <p className="text-gray-300 text-sm">{col.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const VisualArchive: React.FC = () => {
  const videos = [
    { title: "Gano Health", url: `${STORAGE_URL}/Gano%20Health.mp4` },
    { title: "The Process", url: `${STORAGE_URL}/Gano%20Shakh%20(2).mp4` },
    { title: "Log Cultivation", url: `${STORAGE_URL}/Gano%20Shakh%20Log.mp4` },
    { title: "Nutripet Essence", url: `${STORAGE_URL}/Nutripet%20Gano.mp4` },
    { title: "Reishi Biome", url: `${STORAGE_URL}/Reishi%20Biome%20(2).mp4` },
    { title: "Team & Vision", url: `${STORAGE_URL}/Team%20Sales.mp4` },
  ];

  const safePlay = (e: React.MouseEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Prevent "The play() request was interrupted by a call to pause()" error
      });
    }
  };

  return (
    <section className="py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll fade-in">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 bg-gradient-to-b from-yellow-100 via-yellow-300 to-yellow-600 bg-clip-text text-transparent drop-shadow-md">The Visual Archive</h2>
          <p className="text-neutral-400">Witness the journey from spore to spirit.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((vid, idx) => (
            <div key={idx} className={`group relative aspect-video rounded-2xl overflow-hidden border border-white/5 bg-neutral-900 animate-on-scroll card-reveal stagger-${(idx % 3) + 1}`}>
              <video 
                src={vid.url} 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                muted
                loop
                playsInline
                onMouseOver={safePlay}
                onMouseOut={e => e.currentTarget.pause()}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent pointer-events-none p-6 flex flex-col justify-end">
                <h3 className="text-xl font-serif font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600 bg-clip-text text-transparent drop-shadow-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {vid.title}
                </h3>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                 <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <Play className="w-5 h-5 text-white fill-white" />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductGrid: React.FC<{ 
  addToCart: (p: Product) => void; 
  onProductClick: (id: string) => void;
}> = ({ addToCart, onProductClick }) => (
  <section className="py-24 bg-neutral-50 dark:bg-neutral-800 transition-colors duration-300" id="shop">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-12 animate-on-scroll fade-in">
        <div>
          <h2 className="text-4xl font-serif text-neutral-900 dark:text-white mb-2">Featured Products</h2>
          <p className="text-neutral-500 dark:text-neutral-400">Thoughtful formulas, sustainably harvested.</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-white dark:hover:bg-neutral-700 transition dark:text-white"><ChevronLeft className="w-5 h-5" /></button>
          <button className="p-2 border border-neutral-200 dark:border-neutral-700 rounded-lg hover:bg-white dark:hover:bg-neutral-700 transition dark:text-white"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product, idx) => (
          <article 
            key={product.id}
            className={`group bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-700 transition-all hover:shadow-xl hover:-translate-y-1 animate-on-scroll card-reveal stagger-${(idx % 3) + 1}`}
          >
            <div className="relative aspect-square overflow-hidden cursor-pointer bg-neutral-100 dark:bg-neutral-800" onClick={() => onProductClick(product.id)}>
              <img 
                src={product.image_url} 
                alt={product.name} 
                className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute top-4 left-4 bg-white/80 dark:bg-neutral-800/80 backdrop-blur px-3 py-1 rounded-full text-xs font-medium text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-700">
                {product.category}
              </span>
              <button className="absolute top-4 right-4 p-2 bg-white/80 dark:bg-neutral-800/80 rounded-full hover:scale-110 transition backdrop-blur dark:text-white">
                <Heart className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-serif text-lg font-medium text-neutral-900 dark:text-white cursor-pointer" onClick={() => onProductClick(product.id)}>{product.name}</h3>
                <span className="font-medium text-neutral-900 dark:text-white">{parseInt(product.price_rials).toLocaleString()}</span>
              </div>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4 line-clamp-2">{product.description}</p>
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-xs text-neutral-400 ml-2">(42 reviews)</span>
              </div>

              <button 
                onClick={() => addToCart(product)}
                className="w-full py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition"
              >
                Add to cart <Plus className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Philosophy = ({ setPage }: { setPage: (p: Page) => void }) => (
  <section className="py-24 px-6 max-w-7xl mx-auto">
    <div className="grid lg:grid-cols-2 gap-16 items-center bg-cover bg-center rounded-3xl p-8 lg:p-20 relative overflow-hidden group animate-on-scroll scale-in" style={{ backgroundImage: `url('${STORAGE_URL}/Gano%20Shakh%20Antler%20and%20Conks.jpg')` }}>
      <div className="absolute inset-0 bg-neutral-900/60 transition-colors duration-500 group-hover:bg-neutral-900/70"></div>
      <div className="absolute inset-0 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10">
        <h2 className="text-4xl lg:text-5xl font-serif text-white mb-6">Clinically proven.<br/>Consciously cultivated.</h2>
        <p className="text-neutral-200 text-lg leading-relaxed mb-10">
          We formulate with evidence-based percentages, skin-identical lipids, and potent mushroom botanicals to support long-term health.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl hover:bg-white/20 transition">
              <Leaf className="w-6 h-6 text-emerald-400 mb-3" />
              <h4 className="font-bold text-white mb-1">Organic</h4>
              <p className="text-xs text-gray-300">Log-grown purity</p>
           </div>
           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl hover:bg-white/20 transition">
              <Droplets className="w-6 h-6 text-blue-400 mb-3" />
              <h4 className="font-bold text-white mb-1">Dual Extract</h4>
              <p className="text-xs text-gray-300">Max bioavailability</p>
           </div>
           <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl hover:bg-white/20 transition">
              <Beaker className="w-6 h-6 text-purple-400 mb-3" />
              <h4 className="font-bold text-white mb-1">Lab Tested</h4>
              <p className="text-xs text-gray-300">Certified potency</p>
           </div>
        </div>

        <button onClick={() => setPage('about')} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 text-white hover:bg-white/30 backdrop-blur transition border border-white/30">
          View Science <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 pt-16 pb-8 transition-colors duration-300">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
      <div className="col-span-1 md:col-span-2">
        <h3 className="text-2xl font-serif font-bold mb-6 dark:text-white">GANO SHAKH</h3>
        <p className="text-neutral-500 dark:text-neutral-400 max-w-sm mb-6">
          Pioneering the cultivation of medicinal mushrooms in Iran. 
          Merging 50 years of mycological expertise with modern extraction technology.
        </p>
      </div>
      
      <div>
        <h4 className="font-bold mb-6 dark:text-white">Shop</h4>
        <ul className="space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
          <li className="hover:text-emerald-600 transition cursor-pointer">Supplements</li>
          <li className="hover:text-emerald-600 transition cursor-pointer">Skincare</li>
          <li className="hover:text-emerald-600 transition cursor-pointer">Pets</li>
          <li className="hover:text-emerald-600 transition cursor-pointer">Bundles</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold mb-6 dark:text-white">Support</h4>
        <ul className="space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
          <li className="hover:text-emerald-600 transition cursor-pointer">Contact Us</li>
          <li className="hover:text-emerald-600 transition cursor-pointer">Shipping Policy</li>
          <li className="hover:text-emerald-600 transition cursor-pointer">Returns</li>
          <li className="hover:text-emerald-600 transition cursor-pointer">FAQ</li>
        </ul>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-neutral-100 dark:border-neutral-800 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400">
      <p>© 2025 Gano Shakh. All rights reserved.</p>
      <div className="flex gap-6 mt-4 md:mt-0">
        <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer">Privacy Policy</span>
        <span className="hover:text-neutral-900 dark:hover:text-white cursor-pointer">Terms of Service</span>
      </div>
    </div>
  </footer>
);

const CartSidebar: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  cartItems: { product: Product; qty: number }[];
  updateQty: (id: string, delta: number) => void;
}> = ({ isOpen, onClose, cartItems, updateQty }) => {
  const total = cartItems.reduce((sum, item) => sum + (parseInt(item.product.price_rials.replace(/,/g, '')) * item.qty), 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/30 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      <div className={`fixed inset-y-0 right-0 z-[51] w-full sm:w-96 bg-white dark:bg-neutral-900 shadow-2xl transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
            <h3 className="text-lg font-bold font-serif dark:text-white">Your Cart</h3>
            <button onClick={onClose} className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full dark:text-white"><X className="w-5 h-5"/></button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {cartItems.length === 0 ? (
              <p className="text-center text-neutral-500 mt-10">Your cart is empty.</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <img src={item.product.image_url} alt={item.product.name} className="w-20 h-20 object-cover rounded-lg border border-neutral-100 dark:border-neutral-800" />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm dark:text-white">{item.product.name}</h4>
                    <p className="text-sm text-neutral-500 mb-2">{parseInt(item.product.price_rials).toLocaleString()} IRR</p>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateQty(item.product.id, -1)} className="p-1 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 dark:text-white"><Minus className="w-3 h-3"/></button>
                      <span className="text-sm font-medium dark:text-white">{item.qty}</span>
                      <button onClick={() => updateQty(item.product.id, 1)} className="p-1 rounded-full border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 dark:text-white"><Plus className="w-3 h-3"/></button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
            <div className="flex justify-between items-center mb-4">
              <span className="font-medium dark:text-white">Total</span>
              <span className="text-lg font-bold font-serif dark:text-white">{total.toLocaleString()} IRR</span>
            </div>
            <button className="w-full py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-xl font-bold hover:opacity-90 transition">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// --- Main App ---

const App = () => {
  const [activePage, setActivePage] = useState<Page>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [isDark, setIsDark] = useState(false);

  useScrollAnimation();

  useEffect(() => {
    // Check system preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const handleAddToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(p => p.product.id === product.id);
      if (existing) {
        return prev.map(p => p.product.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setActivePage('product_detail');
    window.scrollTo(0,0);
  };

  const ProductDetail = () => {
    const product = products.find(p => p.id === selectedProductId);
    if (!product) return null;

    return (
      <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto min-h-screen animate-on-scroll fade-in">
        <button onClick={() => setActivePage('shop')} className="mb-8 text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white flex items-center gap-2 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back to Collection
        </button>
        
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Left Column: Media Slider */}
          <div className="space-y-6">
            <MediaGallery media={product.gallery && product.gallery.length > 0 ? product.gallery : [product.image_url]} />
          </div>

          {/* Right Column: Sticky Product Info */}
          <div className="lg:sticky lg:top-32 h-fit flex flex-col justify-center">
            <span className="text-emerald-500 font-medium tracking-wider text-sm uppercase mb-2">{product.category}</span>
            <h1 className="text-5xl lg:text-7xl font-serif text-neutral-900 dark:text-white mb-6 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-light dark:text-white">{parseInt(product.price_rials).toLocaleString()} IRR</span>
              <div className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-full text-sm text-neutral-600 dark:text-neutral-300">
                {product.size}
              </div>
            </div>

            <p className="text-neutral-600 dark:text-neutral-300 text-lg leading-relaxed mb-10">
              {product.long_description || product.description}
            </p>
            
            <button 
              onClick={() => handleAddToCart(product)}
              className="w-full py-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full font-bold text-lg hover:opacity-90 transition shadow-lg mb-8"
            >
              Add to Cart
            </button>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-neutral-200 dark:border-neutral-800">
               {product.benefits?.map((benefit, i) => (
                 <div key={i} className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                   <span className="text-sm font-medium dark:text-white">{benefit}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>

        {/* The Ritual Section (Below Fold) */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
             <div>
                <h3 className="text-3xl font-serif dark:text-white mb-6">The Ritual</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center font-serif text-lg">1</div>
                    <p className="text-neutral-600 dark:text-neutral-300 pt-1">Measure a conscious dose. Respect the potency.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center font-serif text-lg">2</div>
                    <p className="text-neutral-600 dark:text-neutral-300 pt-1">Apply or consume with intention, focusing on the area of healing.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center font-serif text-lg">3</div>
                    <p className="text-neutral-600 dark:text-neutral-300 pt-1">Observe the subtle shifts in your energy and biology over 14 days.</p>
                  </div>
                </div>
             </div>
             <div className="relative h-[400px] rounded-3xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <img src={STORAGE_URL + "/Gano%20Shakh%20Antler%20and%20Conks.jpg"} className="w-full h-full object-cover opacity-80" alt="Ritual" />
             </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-900 transition-colors duration-300 font-sans">
      <AnnouncementBar />
      <Header 
        toggleCart={() => setIsCartOpen(true)} 
        cartCount={cart.reduce((acc, item) => acc + item.qty, 0)} 
        setPage={setActivePage}
        onProductSelect={handleProductClick}
        toggleTheme={toggleTheme}
        isDark={isDark}
      />

      <main>
        {activePage === 'home' && (
          <>
            <Hero setPage={setActivePage} />
            <TrustBar />
            <CollectionsSlider />
            <ProductGrid addToCart={handleAddToCart} onProductClick={handleProductClick} />
            <Philosophy setPage={setActivePage} />
            <VisualArchive />
            <TeaRitual />
          </>
        )}
        
        {activePage === 'shop' && (
          <div className="pt-10">
            <ProductGrid addToCart={handleAddToCart} onProductClick={handleProductClick} />
          </div>
        )}

        {activePage === 'about' && (
          <div className="pt-10 bg-white dark:bg-neutral-900">
            <AboutContent />
          </div>
        )}
        
        {activePage === 'product_detail' && <ProductDetail />}

        {activePage === 'contact' && (
          <div className="py-20 px-6 max-w-2xl mx-auto text-center animate-on-scroll fade-in">
             <h1 className="text-5xl font-serif mb-6 dark:text-white">Contact Us</h1>
             <p className="text-neutral-500 mb-12">We'd love to hear from you.</p>
             <form className="space-y-4 text-left">
                <div>
                   <label className="block text-sm font-medium mb-2 dark:text-white">Email</label>
                   <input type="email" className="w-full p-3 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 dark:text-white focus:ring-2 ring-emerald-500 outline-none transition" />
                </div>
                <div>
                   <label className="block text-sm font-medium mb-2 dark:text-white">Message</label>
                   <textarea rows={4} className="w-full p-3 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 dark:text-white focus:ring-2 ring-emerald-500 outline-none transition" />
                </div>
                <button className="w-full py-3 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 font-bold rounded-lg hover:opacity-90">Send Message</button>
             </form>
          </div>
        )}
      </main>

      <Footer />
      
      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cart} 
        updateQty={updateCartQty} 
      />
      
      <ChatBot />
    </div>
  );
};

export default App;
