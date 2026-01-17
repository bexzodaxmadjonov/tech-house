import { useState, useEffect } from 'react';
import { X, ChevronRight, Plus, Check, AlertCircle } from 'lucide-react';
import { Header } from './Header';
import { products, Product } from '../data/products';

interface ProductComparisonProps {
  navigateTo: (page: string, data?: any) => void;
  basketCount: number;
  productIds?: number[];
}

export function ProductComparison({ navigateTo, basketCount, productIds = [] }: ProductComparisonProps) {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [showProductSelector, setShowProductSelector] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  // Initialize with any productIds passed in
  useEffect(() => {
    if (productIds.length > 0) {
      const initialProducts = productIds
        .map(id => products.find(p => p.id === id))
        .filter((p): p is Product => p !== undefined);
      setSelectedProducts(initialProducts);
    }
  }, [productIds]);

  const categories = Array.from(new Set(products.map(p => p.category)));

  const filteredProducts = products.filter(product => {
    if (selectedCategory && product.category !== selectedCategory) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }
    return true;
  });

  const addProductToComparison = (product: Product) => {
    if (selectedProducts.length < 3) {
      setSelectedProducts([...selectedProducts, product]);
      setShowProductSelector(false);
    }
  };

  const removeProductFromComparison = (productId: number) => {
    setSelectedProducts(selectedProducts.filter(p => p.id !== productId));
  };

  // Get all specification keys from all selected products
  const allSpecKeys = selectedProducts.reduce((keys, product) => {
    return [...keys, ...Object.keys(product.specifications)];
  }, [] as string[]);

  // Remove duplicates
  const uniqueSpecKeys = Array.from(new Set(allSpecKeys));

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
          <span className="text-gray-900 font-medium">Product Comparison</span>
        </div>

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Compare Products</h1>
          <p className="text-gray-600">Compare features and specifications side by side</p>
        </div>

        {/* Product Comparison Table */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8">
          {selectedProducts.length === 0 ? (
            <div className="p-12 text-center">
              <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Products Selected</h3>
              <p className="text-gray-600 mb-6">Add products to start comparing</p>
              <button
                onClick={() => setShowProductSelector(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
              >
                Add Products
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="p-4 text-left text-gray-600 font-medium w-1/4">Product</th>
                    {selectedProducts.map(product => (
                      <th key={product.id} className="p-4 text-center">
                        <div className="relative">
                          <button
                            onClick={() => removeProductFromComparison(product.id)}
                            className="absolute -top-2 -right-2 bg-gray-200 hover:bg-gray-300 rounded-full p-1 transition-colors"
                            aria-label={`Remove ${product.name} from comparison`}
                          >
                            <X className="w-4 h-4 text-gray-700" />
                          </button>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-20 h-20 object-contain mx-auto mb-2"
                          />
                          <h3 className="font-medium text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-600">{product.brand}</p>
                        </div>
                      </th>
                    ))}
                    {selectedProducts.length < 3 && (
                      <th className="p-4 text-center w-1/4">
                        <button
                          onClick={() => setShowProductSelector(true)}
                          className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center hover:border-blue-600 transition-colors mx-auto"
                          aria-label="Add product to comparison"
                        >
                          <Plus className="w-8 h-8 text-gray-400" />
                        </button>
                        <p className="text-sm text-gray-600 mt-2">Add Product</p>
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {/* Price */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 text-gray-900 font-medium bg-gray-50">Price</td>
                    {selectedProducts.map(product => (
                      <td key={product.id} className="p-4 text-center">
                        <div className="font-bold text-blue-600 text-lg">£{product.price.toFixed(2)}</div>
                        {product.originalPrice && (
                          <div className="text-sm text-gray-500 line-through">£{product.originalPrice.toFixed(2)}</div>
                        )}
                      </td>
                    ))}
                    {selectedProducts.length < 3 && <td className="p-4"></td>}
                  </tr>

                  {/* Rating */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 text-gray-900 font-medium bg-gray-50">Rating</td>
                    {selectedProducts.map(product => (
                      <td key={product.id} className="p-4 text-center">
                        <div className="flex items-center justify-center">
                          <span className="text-yellow-500 font-medium">{product.rating}</span>
                          <span className="text-gray-600 ml-1">({product.reviewCount})</span>
                        </div>
                      </td>
                    ))}
                    {selectedProducts.length < 3 && <td className="p-4"></td>}
                  </tr>

                  {/* Availability */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 text-gray-900 font-medium bg-gray-50">Availability</td>
                    {selectedProducts.map(product => (
                      <td key={product.id} className="p-4 text-center">
                        {product.inStock ? (
                          <span className="text-green-600 font-medium flex items-center justify-center">
                            <Check className="w-4 h-4 mr-1" /> In Stock
                          </span>
                        ) : (
                          <span className="text-red-600 font-medium">Out of Stock</span>
                        )}
                      </td>
                    ))}
                    {selectedProducts.length < 3 && <td className="p-4"></td>}
                  </tr>

                  {/* Features */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 text-gray-900 font-medium bg-gray-50">Key Features</td>
                    {selectedProducts.map(product => (
                      <td key={product.id} className="p-4">
                        <ul className="text-sm text-gray-700 space-y-2">
                          {product.features.map((feature, index) => (
                            <li key={index} className="flex items-start">
                              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                    {selectedProducts.length < 3 && <td className="p-4"></td>}
                  </tr>

                  {/* Specifications */}
                  {uniqueSpecKeys.map(key => (
                    <tr key={key} className="border-t border-gray-200">
                      <td className="p-4 text-gray-900 font-medium bg-gray-50">{key}</td>
                      {selectedProducts.map(product => (
                        <td key={product.id} className="p-4 text-center text-gray-700">
                          {product.specifications[key] || '-'}
                        </td>
                      ))}
                      {selectedProducts.length < 3 && <td className="p-4"></td>}
                    </tr>
                  ))}

                  {/* Actions */}
                  <tr className="border-t border-gray-200">
                    <td className="p-4 text-gray-900 font-medium bg-gray-50">Actions</td>
                    {selectedProducts.map(product => (
                      <td key={product.id} className="p-4 text-center">
                        <div className="space-y-2">
                          <button
                            onClick={() => navigateTo('product-detail', { productId: product.id })}
                            className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all text-sm font-medium"
                          >
                            View Details
                          </button>
                        </div>
                      </td>
                    ))}
                    {selectedProducts.length < 3 && <td className="p-4"></td>}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Product Selector Modal */}
      {showProductSelector && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 id="modal-title" className="text-2xl font-bold text-gray-900">Select Products to Compare</h2>
              <button
                onClick={() => setShowProductSelector(false)}
                className="text-gray-500 hover:text-gray-700"
                aria-label="Close dialog"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <label className="block font-medium text-gray-900 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Categories</option>
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <label className="block font-medium text-gray-900 mb-2">Search</label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-y-auto max-h-[50vh] p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filteredProducts.map(product => {
                  const isSelected = selectedProducts.some(p => p.id === product.id);
                  return (
                    <div
                      key={product.id}
                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50'
                          : 'border-gray-200 hover:border-blue-300'
                      }`}
                      onClick={() => {
                        if (!isSelected) {
                          addProductToComparison(product);
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (!isSelected) {
                            addProductToComparison(product);
                          }
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isSelected}
                      aria-label={`Select ${product.name} for comparison${isSelected ? ' (already selected)' : ''}`}
                    >
                      <div className="flex items-start">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-contain mr-4"
                        />
                        <div>
                          <h3 className="font-medium text-gray-900 text-sm">{product.name}</h3>
                          <p className="text-xs text-gray-600">{product.brand}</p>
                          <p className="text-sm font-bold text-blue-600 mt-1">£{product.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowProductSelector(false)}
                className="bg-gray-200 text-gray-800 px-6 py-2.5 rounded-lg hover:bg-gray-300 transition-all mr-2"
                aria-label="Cancel product selection"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowProductSelector(false)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-all"
                aria-label="Finish product selection"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
