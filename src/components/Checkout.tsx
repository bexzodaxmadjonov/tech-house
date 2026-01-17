import { useState } from 'react';
import { CreditCard, Truck, CheckCircle, ArrowLeft, Lock } from 'lucide-react';
import { Header } from './Header';

interface CheckoutProps {
  items: any[];
  navigateTo: (page: string, data?: any) => void;
}

export function Checkout({ items, navigateTo }: CheckoutProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [deliveryOption, setDeliveryOption] = useState('standard');

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = deliveryOption === 'express' ? 9.99 : deliveryOption === 'collection' ? 0 : subtotal >= 50 ? 0 : 4.99;
  const total = subtotal + shipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header navigateTo={navigateTo} basketCount={0} />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-12 border border-gray-200">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900">Order Confirmed!</h1>
            <p className="text-lg text-gray-600 mb-3">
              Thank you for your order. Your order number is <span className="font-medium text-gray-900">#TH{Date.now().toString().slice(-8)}</span>
            </p>
            <p className="text-gray-600 mb-8">
              You will receive a confirmation email shortly with tracking information.
            </p>
            <button
              onClick={() => navigateTo('home')}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateTo={navigateTo} basketCount={items.reduce((sum, item) => sum + item.quantity, 0)} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Checkout</h1>
          <p className="text-gray-600">Complete your order</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Shipping Details */}
              <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  Shipping Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-medium text-gray-900 mb-2">First Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-900 mb-2">Last Name *</label>
                    <input
                      type="text"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="Doe"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-medium text-gray-900 mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="john.doe@example.com"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-medium text-gray-900 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="+44 1234 567890"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-medium text-gray-900 mb-2">Address *</label>
                    <input
                      type="text"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="123 High Street"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-900 mb-2">City *</label>
                    <input
                      type="text"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="London"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-900 mb-2">Postcode *</label>
                    <input
                      type="text"
                      required
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      placeholder="SW1A 1AA"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Options */}
              <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Delivery Method</h2>

                <div className="space-y-4">
                  <label className={`flex items-center justify-between p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    deliveryOption === 'standard' ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:border-blue-300'
                  }`}>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="delivery"
                        value="standard"
                        checked={deliveryOption === 'standard'}
                        onChange={(e) => setDeliveryOption(e.target.value)}
                        className="w-5 h-5 text-blue-600 mr-4"
                      />
                      <div>
                        <div className="text-gray-900 font-medium">Standard Delivery</div>
                        <div className="text-sm text-gray-600">3-5 business days</div>
                      </div>
                    </div>
                    <div className="font-bold text-gray-900">{subtotal >= 50 ? 'FREE' : '£4.99'}</div>
                  </label>

                  <label className={`flex items-center justify-between p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    deliveryOption === 'express' ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:border-blue-300'
                  }`}>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="delivery"
                        value="express"
                        checked={deliveryOption === 'express'}
                        onChange={(e) => setDeliveryOption(e.target.value)}
                        className="w-5 h-5 text-blue-600 mr-4"
                      />
                      <div>
                        <div className="text-gray-900 font-medium">Express Delivery</div>
                        <div className="text-sm text-gray-600">1-2 business days</div>
                      </div>
                    </div>
                    <div className="font-bold text-gray-900">£9.99</div>
                  </label>

                  <label className={`flex items-center justify-between p-5 border-2 rounded-xl cursor-pointer transition-all ${
                    deliveryOption === 'collection' ? 'border-blue-600 bg-blue-50' : 'border-gray-300 hover:border-blue-300'
                  }`}>
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="delivery"
                        value="collection"
                        checked={deliveryOption === 'collection'}
                        onChange={(e) => setDeliveryOption(e.target.value)}
                        className="w-5 h-5 text-blue-600 mr-4"
                      />
                      <div>
                        <div className="text-gray-900 font-medium">Store Collection</div>
                        <div className="text-sm text-gray-600">Available within 2 hours</div>
                      </div>
                    </div>
                    <div className="font-bold text-gray-900">FREE</div>
                  </label>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center">
                  <div className="bg-blue-100 p-2 rounded-lg mr-3">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  Payment Information
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block font-medium text-gray-900 mb-2">Card Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="1234 5678 9012 3456"
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-gray-900 mb-2">Cardholder Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block font-medium text-gray-900 mb-2">Expiry Date *</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-gray-900 mb-2">CVV *</label>
                      <input
                        type="text"
                        required
                        placeholder="123"
                        className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center text-sm text-gray-600 bg-gray-50 rounded-lg p-4">
                    <Lock className="w-5 h-5 mr-2 text-green-600" />
                    <span>Your payment information is secure and encrypted</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-2xl shadow-sm p-8 sticky top-24 border border-gray-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Order Summary</h2>

                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-start space-x-4 pb-4 border-b border-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">{item.name}</p>
                        <p className="text-sm text-gray-600 mt-1">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-gray-900">
                        £{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-medium">£{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span className="font-medium">{shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-8">
                  <span className="text-xl font-medium text-gray-900">Total</span>
                  <span className="text-3xl font-bold text-gray-900">£{total.toFixed(2)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium mb-4"
                >
                  Place Order
                </button>

                <p className="text-xs text-gray-600 text-center">
                  By placing this order, you agree to our <a href="#" className="text-blue-600 hover:underline">Terms & Conditions</a>
                </p>
              </div>
            </div>
          </div>
        </form>

        <button
          onClick={() => navigateTo('basket')}
          className="mt-8 text-blue-600 hover:text-blue-700 font-medium inline-flex items-center"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Basket
        </button>
      </div>
    </div>
  );
}