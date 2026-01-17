import { useState } from 'react';
import { Star, Eye, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { Header } from './Header';
import { products, brands, Product } from '../data/products';
import { QuickViewModal } from './QuickViewModal';

interface SearchResultsProps {
  query: string;
  navigateTo: (page: string, data?: any) => void;
  basketCount: number;
}

export function SearchResults({ query, navigateTo, basketCount }: SearchResultsProps) {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = products.filter((product) => {
    // Search in product name, brand, category, and description
    const searchTerms = query.toLowerCase().split(' ');
    const productText = `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
    
    // Check if all search terms are found in the product text
    const matchesSearch = searchTerms.every(term => productText.includes(term));
    if (!matchesSearch) return false;
    
    // Apply additional filters
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) return false;
    if (inStockOnly && !product.inStock) return false;
    
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      if (max) {
        if (product.price < min || product.price > max) return false;
      } else {
        if (product.price < min) return false;
      }
    }
    
    return true;
  });

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateTo={navigateTo} basketCount={basketCount} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center text-sm text-gray-600">
          <button onClick={() => navigateTo('home')} className="hover:text-blue-600 transition-colors">
            Home
          </button>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium">Search Results</span>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Search Results for "{query}"</h1>
            <p className="text-gray-600">
              Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-gray-900">Filters</h3>
                <button
                  onClick={() => {
                    setSelectedBrands([]);
                    setPriceRange('all');
                    setInStockOnly(false);
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear All
                </button>
              </div>

              {/* Brand Filter */}
              <div className="mb-8">
                <h4 className="font-medium mb-4 text-gray-900">Brand</h4>
                <div className="space-y-3">
                  {brands.slice(0, 6).map((brand) => (
                    <label key={brand} className="flex items-center cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="mb-8">
                <h4 className="font-medium mb-4 text-gray-900">Price Range</h4>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">All Prices</option>
                  <option value="0-100">Under £100</option>
                  <option value="100-300">£100 - £300</option>
                  <option value="300-600">£300 - £600</option>
                  <option value="600-99999">Over £600</option>
                </select>
              </div>

              {/* Availability Filter */}
              <div>
                <h4 className="font-medium mb-4 text-gray-900">Availability</h4>
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-3 text-sm text-gray-700 group-hover:text-gray-900">In Stock Only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                <p className="text-gray-500 text-lg mb-4">No products found matching your search.</p>
                <button
                  onClick={() => {
                    setSelectedBrands([]);
                    setPriceRange('all');
                    setInStockOnly(false);
                  }}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
                  >
                    <button
                      onClick={() => navigateTo('product-detail', { productId: product.id })}
                      className="w-full relative overflow-hidden"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Sale Badge */}
                      {product.originalPrice && (
                        <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                          SALE
                        </div>
                      )}

                      {/* Stock Badge */}
                      {!product.inStock && (
                        <div className="absolute top-3 right-3 bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                          Out of Stock
                        </div>
                      )}
                    </button>
                    
                    <div className="p-5">
                      <button
                        onClick={() => navigateTo('product-detail', { productId: product.id })}
                        className="text-left w-full mb-3"
                      >
                        <h3 className="text-gray-900 font-medium mb-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-sm text-gray-500">{product.brand}</p>
                      </button>

                      <div className="flex items-center mb-3">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < Math.floor(product.rating)
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-sm text-gray-600">({product.reviewCount})</span>
                      </div>

                      <div className="mb-4">
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through mr-2">
                            £{product.originalPrice.toFixed(2)}
                          </span>
                        )}
                        <span className="text-2xl font-bold text-blue-600">
                          £{product.price.toFixed(2)}
                        </span>
                      </div>

                      <button
                        onClick={() => setQuickViewProduct(product)}
                        className="w-full flex items-center justify-center bg-blue-50 text-blue-600 py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition-all font-medium group/btn"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Quick View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onViewDetails={() => {
            navigateTo('product-detail', { productId: quickViewProduct.id });
            setQuickViewProduct(null);
          }}
        />
      )}
    </div>
  );
}