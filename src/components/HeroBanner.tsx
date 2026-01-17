import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface HeroBannerProps {
  navigateTo?: (page: string, data?: any) => void;
}

const banners = [
  {
    id: 1,
    title: 'New Year Sale',
    subtitle: 'Up to 40% off on selected appliances',
    description: 'Transform your home with the latest technology',
    bgImage: 'https://images.unsplash.com/photo-1762545352529-1e624dad0548?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwYXBwbGlhbmNlcyUyMGxpZmVzdHlsZXxlbnwxfHx8fDE3Njg1MTI0NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-blue-900/80 via-blue-800/70 to-transparent',
  },
  {
    id: 2,
    title: 'Smart Home Revolution',
    subtitle: 'Discover cutting-edge connected devices',
    description: 'Control your home with the touch of a button',
    bgImage: 'https://images.unsplash.com/photo-1519558260268-cde7e03a0152?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBkZXZpY2VzfGVufDF8fHx8MTc2ODQ1NTc1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-purple-900/80 via-purple-800/70 to-transparent',
  },
  {
    id: 3,
    title: 'Free Delivery',
    subtitle: 'On all orders over £50',
    description: 'Plus exclusive member benefits and rewards',
    bgImage: 'https://images.unsplash.com/photo-1762087577399-edc6c182f601?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaG9tZSUyMGVsZWN0cm9uaWNzfGVufDF8fHx8MTc2ODUxMjQ1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    gradient: 'from-green-900/80 via-green-800/70 to-transparent',
  },
];

export function HeroBanner({ navigateTo }: HeroBannerProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  return (
    <div className="relative h-[32rem] overflow-hidden bg-gray-900">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background Image */}
          <img
            src={banner.bgImage}
            alt={banner.title}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient}`} />

          {/* Content */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="text-white max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
              <h2 className="text-6xl font-bold mb-4 leading-tight">{banner.title}</h2>
              <p className="text-2xl text-white/95 mb-2">{banner.subtitle}</p>
              <p className="text-lg text-white/80 mb-8">{banner.description}</p>
              <button
                  onClick={() => navigateTo('products', { category: 'cooking' })}
                className="group bg-white text-gray-900 px-8 py-4 rounded-lg font-medium hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:scale-105 flex items-center space-x-2"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 rounded-full transition-all hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? 'w-12 bg-white' : 'w-2 bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
