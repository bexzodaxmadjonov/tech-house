import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Header } from './Header';

interface ShoppingBasketProps {
  items: any[];
  updateQuantity: (productId: number, quantity: number) => void;
  removeFromBasket: (productId: number) => void;
  navigateTo: (page: string, data?: any) => void;
}

export function ShoppingBasket({ items, updateQuantity, removeFromBasket, navigateTo }: ShoppingBasketProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const basketCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateTo={navigateTo} basketCount={basketCount} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Basket</h1>
          <p className="text-gray-600">{items.length} {items.length === 1 ? 'item' : 'items'} in your basket</p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-16 text-center border border-gray-200">
            <ShoppingBag className="w-20 h-20 mx-auto mb-6 text-gray-300" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your basket is empty</h2>
            <p className="text-gray-600 mb-8">Start shopping to add items to your basket</p>
            <button
              onClick={() => navigateTo('home')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium inline-flex items-center"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex flex-col sm:flex-row items-start sm:items-center p-6 ${
                      index !== items.length - 1 ? 'border-b border-gray-200' : ''
                    } hover:bg-gray-50 transition-colors`}
                  >
                    {/* Product Image */}
                    <button
                      onClick={() => navigateTo('product-detail', { productId: item.id })}
                      className="flex-shrink-0 mb-4 sm:mb-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-xl shadow-md hover:shadow-lg transition-shadow"
                      />
                    </button>

                    {/* Product Info */}
                    <div className="flex-1 sm:ml-6">
                      <button
                        onClick={() => navigateTo('product-detail', { productId: item.id })}
                        className="text-left w-full mb-2"
                      >
                        <h3 className="text-gray-900 font-medium hover:text-blue-600 transition-colors">
                          {item.name}
                        </h3>
                      </button>
                      <p className="text-gray-500 text-sm mb-3">{item.brand}</p>
                      <p className="text-2xl font-bold text-blue-600">£{item.price.toFixed(2)}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3 my-4 sm:my-0 sm:mx-6">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-600 transition-all flex items-center justify-center"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-lg font-medium text-gray-900 w-12 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-10 h-10 border-2 border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-600 transition-all flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Subtotal & Remove */}
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm text-gray-500 mb-1">Subtotal</p>
                        <p className="text-xl font-bold text-gray-900">
                          £{(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromBasket(item.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigateTo('home')}
                className="mt-6 text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </button>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-24 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Order Summary</h2>

                <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-medium">£{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-medium">{shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`}</span>
                  </div>
                  {subtotal < 50 && subtotal > 0 && (
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <p className="text-sm text-blue-700 font-medium">
                        🎉 Add £{(50 - subtotal).toFixed(2)} more for free shipping!
                      </p>
                    </div>
                  )}
                </div>

                <div className="mb-8">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xl font-medium text-gray-900">Total</span>
                    <span className="text-3xl font-bold text-gray-900">£{total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigateTo('checkout')}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium mb-6"
                >
                  Proceed to Checkout
                </button>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-green-600 text-xs">✓</span>
                    </span>
                    <span>Secure checkout</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-green-600 text-xs">✓</span>
                    </span>
                    <span>30-day returns policy</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <span className="text-green-600 text-xs">✓</span>
                    </span>
                    <span>Free delivery over £50</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}