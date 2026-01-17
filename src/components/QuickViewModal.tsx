import { X, Star } from 'lucide-react';
import { Product } from '../data/products';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
  onViewDetails: () => void;
}

export function QuickViewModal({ product, onClose, onViewDetails }: QuickViewModalProps) {
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-5 flex items-center justify-between rounded-t-2xl z-10">
          <h2 className="text-xl font-bold text-gray-900">Quick View</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full"
                />
                {product.originalPrice && (
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                    SALE
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="mb-2">
                <span className="text-sm text-gray-500">{product.brand}</span>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-gray-900">{product.name}</h3>
              
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-gray-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="mb-6 pb-6 border-b border-gray-200">
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through mr-3">
                    £{product.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-4xl font-bold text-blue-600">
                  £{product.price.toFixed(2)}
                </span>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              <div className="mb-6 bg-gray-50 rounded-lg p-5">
                <h4 className="font-medium mb-3 text-gray-900">Key Features</h4>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mt-1.5 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                {product.inStock ? (
                  <div className="flex items-center text-green-600">
                    <span className="w-2 h-2 bg-green-600 rounded-full mr-2" />
                    <span className="font-medium">In Stock - Ships within 2-3 days</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600">
                    <span className="w-2 h-2 bg-red-600 rounded-full mr-2" />
                    <span className="font-medium">Currently Out of Stock</span>
                  </div>
                )}
              </div>

              <button
                onClick={onViewDetails}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                View Full Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}