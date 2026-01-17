import { Header } from './Header';
import { HeroBanner } from './HeroBanner';
import { CategoryTiles } from './CategoryTiles';
import { MembershipTiers } from './MembershipTiers';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

interface HomeProps {
  navigateTo: (page: string, data?: any) => void;
  basketCount: number;
}

export function Home({ navigateTo, basketCount }: HomeProps) {
  return (
    <div>
      <Header navigateTo={navigateTo} basketCount={basketCount} />
      <HeroBanner navigateTo={navigateTo} />
      <CategoryTiles navigateTo={navigateTo} />
      <MembershipTiers />

      {/* Footer */}
      {/* <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="text-xl font-bold mb-6 flex items-center">
                <div className="bg-blue-600 p-2 rounded-lg mr-2">
                  <Mail className="w-5 h-5" />
                </div>
                Tech House
              </h4>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Your trusted destination for quality home appliances and electronics. Transforming houses into smart homes since 2020.
              </p>
              <div className="space-y-3">
                <div className="flex items-center text-gray-300">
                  <Phone className="w-4 h-4 mr-3 text-blue-400" />
                  <span className="text-sm">0800 123 4567</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <Mail className="w-4 h-4 mr-3 text-blue-400" />
                  <span className="text-sm">support@techhouse.com</span>
                </div>
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-4 h-4 mr-3 text-blue-400" />
                  <span className="text-sm">London, United Kingdom</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Customer Service</h4>
              <ul className="space-y-3">
                <li><button onClick={() => navigateTo('contact')} className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Contact Us</button></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Delivery Information</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Returns & Refunds</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">FAQ</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Track Your Order</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">My Account</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Sign In</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Register</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Order History</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Wishlist</a></li>
                <li><a href="#" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Membership</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Connect With Us</h4>
              <p className="text-gray-300 text-sm mb-6">Follow us on social media for updates and exclusive offers.</p>
              <div className="flex space-x-4">
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-blue-600 p-3 rounded-lg transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <p className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2026 Tech House. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm text-gray-400">
                <button onClick={() => navigateTo('about')} className="hover:text-blue-400 transition-colors">About Us</button>
                <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-blue-400 transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div> */}
      {/* </footer> */}
    </div>
  );
}
