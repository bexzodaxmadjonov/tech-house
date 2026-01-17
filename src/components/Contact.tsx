import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Header } from './Header';
import { useState } from 'react';
import { toast } from 'sonner';

interface ContactProps {
  navigateTo: (page: string, data?: any) => void;
  basketCount: number;
}

export function Contact({ navigateTo, basketCount }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Message sent successfully!', {
      description: 'We will get back to you within 24 hours.',
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const stores = [
    {
      name: 'Tech House London Central',
      address: '123 Oxford Street, London, W1D 2HG',
      phone: '020 1234 5678',
      email: 'london@techhouse.com',
      hours: {
        weekdays: 'Mon-Fri: 9:00 AM - 8:00 PM',
        saturday: 'Saturday: 10:00 AM - 6:00 PM',
        sunday: 'Sunday: 11:00 AM - 5:00 PM',
      },
    },
    {
      name: 'Tech House Manchester',
      address: '45 Market Street, Manchester, M1 1PW',
      phone: '0161 234 5678',
      email: 'manchester@techhouse.com',
      hours: {
        weekdays: 'Mon-Fri: 9:00 AM - 7:00 PM',
        saturday: 'Saturday: 10:00 AM - 6:00 PM',
        sunday: 'Sunday: 11:00 AM - 5:00 PM',
      },
    },
    {
      name: 'Tech House Birmingham',
      address: '78 High Street, Birmingham, B1 1TA',
      phone: '0121 345 6789',
      email: 'birmingham@techhouse.com',
      hours: {
        weekdays: 'Mon-Fri: 9:00 AM - 7:00 PM',
        saturday: 'Saturday: 10:00 AM - 6:00 PM',
        sunday: 'Sunday: 11:00 AM - 5:00 PM',
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50" id="contact">
      <Header navigateTo={navigateTo} basketCount={basketCount} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="contact">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
          <p className="text-lg text-gray-600">We're here to help. Get in touch with us today.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-medium text-gray-900 mb-2">Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block font-medium text-gray-900 mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                  placeholder="john.doe@example.com"
                />
              </div>
              <div>
                <label className="block font-medium text-gray-900 mb-2">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
                  placeholder="How can we help?"
                />
              </div>
              <div>
                <label className="block font-medium text-gray-900 mb-2">Message *</label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all outline-none resize-none"
                  placeholder="Your message here..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl font-medium flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </button>
            </form>
          </div>

          {/* Quick Contact Info */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-white/20 p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Customer Service</h3>
                    <p className="text-white/90">0800 123 4567</p>
                    <p className="text-sm text-white/75 mt-1">Mon-Fri: 9AM - 8PM</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white/20 p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email Support</h3>
                    <p className="text-white/90">support@techhouse.com</p>
                    <p className="text-sm text-white/75 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-white/20 p-3 rounded-lg mr-4">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Business Hours</h3>
                    <p className="text-white/90">Monday - Friday: 9:00 AM - 8:00 PM</p>
                    <p className="text-white/90">Saturday: 10:00 AM - 6:00 PM</p>
                    <p className="text-white/90">Sunday: 11:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4">After-Sales Support</h3>
              <p className="text-gray-700 mb-4">
                Our dedicated support team is here to help with:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3" />
                  <span>Product warranties and extended coverage</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3" />
                  <span>Technical support and troubleshooting</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3" />
                  <span>Returns and refunds</span>
                </li>
                <li className="flex items-start">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3" />
                  <span>Installation and setup assistance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Store Locations */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Store Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stores.map((store, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{store.name}</h3>
                    <p className="text-gray-600 text-sm">{store.address}</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-700">
                    <Phone className="w-4 h-4 mr-3 text-blue-600" />
                    <span className="text-sm">{store.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <Mail className="w-4 h-4 mr-3 text-blue-600" />
                    <span className="text-sm">{store.email}</span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex items-start">
                    <Clock className="w-4 h-4 mr-3 mt-1 text-blue-600" />
                    <div className="text-sm text-gray-700">
                      <p>{store.hours.weekdays}</p>
                      <p>{store.hours.saturday}</p>
                      <p>{store.hours.sunday}</p>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-4 bg-blue-50 text-blue-600 py-2.5 rounded-lg hover:bg-blue-600 hover:text-white transition-all font-medium">
                  Get Directions
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">What are your delivery options?</h3>
              <p className="text-gray-700 text-sm">
                We offer standard delivery (3-5 days), express delivery (1-2 days), and free in-store collection. Free delivery on orders over £50.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">What is your return policy?</h3>
              <p className="text-gray-700 text-sm">
                We offer a 30-day return policy on all products. Items must be unused and in original packaging.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Do you offer warranty on products?</h3>
              <p className="text-gray-700 text-sm">
                Yes, all products come with manufacturer warranty. Extended warranty options are available at checkout.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">How can I track my order?</h3>
              <p className="text-gray-700 text-sm">
                You'll receive a tracking number via email once your order ships. Use it to track your delivery in real-time.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => navigateTo('home')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
