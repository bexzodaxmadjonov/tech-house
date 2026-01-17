
import { useState } from 'react';
import { Star, ShoppingCart, Plus, ZoomIn, Minus, ChevronRight, Check, Truck, Shield, RotateCcw, BarChart2 } from 'lucide-react';
import { toast } from 'sonner';
import { Header } from './Header';
import { products } from '../data/products';

interface ProductDetailProps {
  productId: number | null;
  navigateTo: (page: string, data?: any) => void;
  addToBasket: (product: any, quantity: number) => void;
  basketCount: number;
}

export function ProductDetail({ productId, navigateTo, addToBasket, basketCount }: ProductDetailProps) {
  const product = products.find((p) => p.id === productId);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'reviews' | 'delivery' | 'related'>('specs');
  const [showLightbox, setShowLightbox] = useState(false);

  if (!product) {
    return (
      <div>
        <Header navigateTo={navigateTo} basketCount={basketCount} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="text-2xl text-gray-900 mb-4">Product not found</h1>
          <button
            onClick={() => navigateTo('home')}
            className="text-blue-600 hover:text-blue-700"
          >
            Return to homepage
          </button>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToBasket = () => {
    addToBasket(product, quantity);
    toast.success(`${quantity} × ${product.name} added to basket`, {
      description: `Total: £${(product.price * quantity).toFixed(2)}`,
      position: 'top-center',
      style: { margin: '0 auto', maxWidth: '90%' }
    });
    setQuantity(1);
  };

  const reviews = [
    { id: 1, author: 'John D.', rating: 5, date: 'January 10, 2026', comment: 'Excellent product! Works perfectly and exceeded my expectations.' },
    { id: 2, author: 'Sarah M.', rating: 4, date: 'January 5, 2026', comment: 'Very good quality, though slightly expensive. Overall satisfied with the purchase.' },
    { id: 3, author: 'Mike R.', rating: 5, date: 'December 28, 2025', comment: 'Best purchase this year. Highly recommend to anyone looking for quality.' },
  ];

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
          <button
            onClick={() => navigateTo('products', { category: product.category })}
            className="hover:text-blue-600 transition-colors capitalize"
          >
            {product.category}
          </button>
          <ChevronRight className="w-4 h-4 mx-2" />
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Image Gallery */}
          <div>
            {/* Main Image */}
            <div className="mb-4 relative rounded-xl overflow-hidden shadow-lg bg-white">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-contain cursor-pointer hover:scale-105 transition-transform duration-500"
                onClick={() => setShowLightbox(true)}
              />
              {product.originalPrice && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1.5 rounded-full text-sm font-medium shadow-lg">
                  Save £{(product.originalPrice - product.price).toFixed(2)}
                </div>
              )}
              <button
                onClick={() => setShowLightbox(true)}
                className="absolute bottom-4 right-4 bg-white/95 hover:bg-white p-2.5 rounded-lg transition-all shadow-lg hover:scale-110 cursor-pointer"
              >
                <ZoomIn className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-lg overflow-hidden border-2 transition-all shadow-sm hover:shadow-md cursor-pointer ${
                    selectedImage === index ? 'border-blue-600 ring-2 ring-blue-200' : 'border-gray-200'
                  }`}
                >
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-20 object-contain" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="mb-2">
                <span className="text-sm text-gray-500 font-medium">by {product.brand}</span>
              </div>
              <h1 className="text-3xl font-bold mb-3 text-gray-900">{product.name}</h1>

              <div className="flex items-center mb-4 pb-4 border-b border-gray-200">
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

              <div className="mb-4">
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through mr-3">
                    £{product.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-4xl font-bold text-blue-600">
                  £{product.price.toFixed(2)}
                </span>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{product.description}</p>

              {/* Key Features */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 mb-4 border border-blue-100">
                <h3 className="font-bold mb-3 text-gray-900 flex items-center text-sm">
                  <Check className="w-4 h-4 mr-2 text-blue-600" />
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stock Status */}
              <div className="mb-4">
                {product.inStock ? (
                  <div className="flex items-center text-green-600 bg-green-50 rounded-lg p-3 border border-green-200">
                    <Check className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">In Stock - Ships within 2-3 business days</span>
                  </div>
                ) : (
                  <div className="flex items-center text-red-600 bg-red-50 rounded-lg p-3 border border-red-200">
                    <span className="text-sm font-medium">Currently Out of Stock</span>
                  </div>
                )}
              </div>

              {/* Quantity Selector */}
              <div className="mb-4">
                <label className="block font-medium text-gray-900 mb-2 text-sm">Quantity</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-600 transition-all flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-bold text-gray-900 w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-600 transition-all flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 mb-4">
                <button
                  onClick={handleAddToBasket}
                  disabled={!product.inStock}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl font-medium cursor-pointer"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Basket
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      if (product.inStock) {
                        addToBasket(product, quantity);
                        navigateTo('checkout');
                        toast.success('Proceeding to checkout', {
                          position: 'top-center',
                          style: { margin: '0 auto', maxWidth: '90%' }
                        });
                      }
                    }}
                    disabled={!product.inStock}
                    className="bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg transition-all disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center shadow-md hover:shadow-lg font-medium cursor-pointer"
                  >
                    <span className="whitespace-nowrap">Buy Now</span>
                  </button>
                  <button
                    onClick={() => {
                      navigateTo('compare', { productIds: [product.id] });
                      toast.success('Added to comparison', {
                        position: 'top-center',
                        style: { margin: '0 auto', maxWidth: '90%' }
                      });
                    }}
                    className="bg-red-600 hover:bg-purple-700 text-white py-3 px-4 rounded-lg transition-all flex items-center justify-center shadow-md hover:shadow-lg font-medium cursor-pointer"
                  >
                    <BarChart2 className="w-5 h-5 mr-2 flex-shrink-0" />
                    <span className="whitespace-nowrap">Compare</span>
                  </button>
                </div>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <Truck className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                  <p className="text-xs text-gray-600">Free delivery over £50</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                  <p className="text-xs text-gray-600">30-day returns</p>
                </div>
                <div className="text-center">
                  <Shield className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                  <p className="text-xs text-gray-600">2-year warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Content */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Tab Headers */}
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('specs')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'specs'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Specifications
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'reviews'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Reviews ({product.reviewCount})
              </button>
              <button
                onClick={() => setActiveTab('delivery')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'delivery'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Delivery Info
              </button>
              <button
                onClick={() => setActiveTab('related')}
                className={`px-6 py-4 border-b-2 transition-colors ${
                  activeTab === 'related'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Related Products
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'specs' && (
              <div>
                <h3 className="text-xl mb-4 text-gray-900">Technical Specifications</h3>
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                        <td className="px-4 py-3 text-gray-700">{key}</td>
                        <td className="px-4 py-3 text-gray-900">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl mb-6 text-gray-900">Customer Reviews</h3>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6">
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'fill-yellow-400 text-yellow-400'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-2 text-gray-900">{review.author}</span>
                        <span className="ml-2 text-sm text-gray-600">· {review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'delivery' && (
              <div>
                <h3 className="text-xl mb-4 text-gray-900">Delivery Information</h3>
                <div className="space-y-4 text-gray-700">
                  <div>
                    <h4 className="text-gray-900 mb-2">Standard Delivery (£4.99)</h4>
                    <p>3-5 business days. Free on orders over £50.</p>
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-2">Express Delivery (£9.99)</h4>
                    <p>1-2 business days. Order before 2pm for next day delivery.</p>
                  </div>
                  <div>
                    <h4 className="text-gray-900 mb-2">Collection</h4>
                    <p>Free collection from selected stores. Available within 2 hours of order confirmation.</p>
                  </div>
                  <div className="mt-6">
                    <h4 className="text-gray-900 mb-2">Returns Policy</h4>
                    <p>30-day return policy. Items must be unused and in original packaging.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'related' && (
              <div>
                <h3 className="text-xl mb-6 text-gray-900">You Might Also Like</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {relatedProducts.map((relatedProduct) => (
                    <div key={relatedProduct.id} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => navigateTo('product-detail', { productId: relatedProduct.id })}
                        className="w-full"
                      >
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-40 object-cover"
                        />
                      </button>
                      <div className="p-4">
                        <button
                          onClick={() => navigateTo('product-detail', { productId: relatedProduct.id })}
                          className="text-left w-full"
                        >
                          <h4 className="text-gray-900 mb-2 hover:text-blue-600">{relatedProduct.name}</h4>
                        </button>
                        <p className="text-blue-600">£{relatedProduct.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setShowLightbox(false)}
        >
          <button
            onClick={() => setShowLightbox(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <span className="text-3xl">×</span>
          </button>
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}
    </div>
  );
}
