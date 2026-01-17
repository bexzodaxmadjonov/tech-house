import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CategoryTilesProps {
  navigateTo: (page: string, data?: any) => void;
}

const categories = [
  {
    id: 'cooking',
    name: 'Kitchen Appliances',
    description: 'Mixers, ovens, blenders & microwaves',
    image: 'https://images.unsplash.com/photo-1642979427252-13d5fd18bb61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwYXBwbGlhbmNlc3xlbnwxfHx8fDE3Njg0MzkxNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'cleaning',
    name: 'Cleaning Appliances',
    description: 'Vacuum cleaners & steam cleaners',
    image: 'https://images.unsplash.com/photo-1765970101654-337b573142fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwY2xlYW5pbmclMjB2YWN1dW18ZW58MXx8fHwxNzY4NTEyMzU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'heating-cooling',
    name: 'Heating & Cooling',
    description: 'Heaters, fans & air conditioners',
    image: 'https://multimedia.bbycastatic.ca/multimedia/products/500x500/171/17168/17168805_8.jpg',
  },
  {
    id: 'personal-care',
    name: 'Personal Care',
    description: 'Hair dryers, trimmers & grooming',
    image: 'https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=1080',
  },
  {
    id: 'entertainment',
    name: 'Entertainment',
    description: 'TVs, speakers & home theater systems',
    image: 'https://images.unsplash.com/photo-1760278041741-085d84aae77b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZW50ZXJ0YWlubWVudCUyMHNldHVwfGVufDF8fHx8MTc2ODUxMjM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'computing',
    name: 'Computing',
    description: 'Laptops, desktops & accessories',
    image: 'https://images.unsplash.com/photo-1706735733956-deebaf5d001c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3Njg0OTA3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'mobile',
    name: 'Mobile Devices',
    description: 'Smartphones, tablets & wearables',
    image: 'https://images.unsplash.com/photo-1761907174062-c8baf8b7edb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHBob25lJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3Njg0OTQxOTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: 'home',
    name: 'Smart Home',
    description: 'Smart home devices & automation',
    image: 'https://images.unsplash.com/photo-1753039495488-434a2fe53e41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBkZXZpY2V8ZW58MXx8fHwxNzY4NTEyMzU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function CategoryTiles({ navigateTo }: CategoryTilesProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
        <p className="text-lg text-gray-600">Discover our wide range of quality products</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => navigateTo('products', { category: category.id })}
            className="group relative h-96 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Background Image */}
            <ImageWithFallback
              src={category.image}
              alt={category.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent group-hover:from-black/95 transition-all duration-300" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <h3 className="text-2xl font-bold mb-3 group-hover:translate-x-2 transition-transform duration-300">
                {category.name}
              </h3>
              <p className="text-white/90 mb-4">{category.description}</p>

              {/* Shop Now Button */}
              <div className="flex items-center text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="mr-2">Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </div>

            {/* Decorative Border */}
            <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 rounded-2xl transition-all duration-300" />
          </button>
        ))}
      </div>
    </section>
  );
}
