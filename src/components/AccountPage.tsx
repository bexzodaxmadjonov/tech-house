import { User, CreditCard, Package, Heart, Settings, LogOut } from 'lucide-react';
import { Header } from './Header';

interface AccountPageProps {
  navigateTo: (page: string, data?: any) => void;
  basketCount: number;
}

export function AccountPage({ navigateTo, basketCount }: AccountPageProps) {
  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    membershipTier: 'Silver',
    joinDate: 'January 2025',
    loyaltyPoints: 250
  };

  const menuItems = [
    { icon: User, label: 'Profile', active: true },
    { icon: Package, label: 'Orders' },
    { icon: Heart, label: 'Wishlist' },
    { icon: CreditCard, label: 'Payment Methods' },
    { icon: Settings, label: 'Settings' },
    { icon: LogOut, label: 'Sign Out' }
  ];

  const recentOrders = [
    { id: 'ORD-2026-1234', date: 'March 15, 2026', status: 'Delivered', total: 249.99 },
    { id: 'ORD-2026-1189', date: 'February 28, 2026', status: 'Processing', total: 129.50 },
    { id: 'ORD-2026-1023', date: 'January 12, 2026', status: 'Delivered', total: 349.99 }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header navigateTo={navigateTo} basketCount={basketCount} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My Account</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 sticky top-24">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                <p className="text-gray-600 text-sm">{user.email}</p>
                <div className="mt-2 inline-block bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-800">
                  {user.membershipTier} Member
                </div>
              </div>

              <div className="space-y-1">
                {menuItems.map((item, index) => (
                  <button
                    key={index}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                      item.active 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Welcome Card */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-2">Welcome back, {user.name.split(' ')[0]}!</h2>
              <p className="mb-4 text-blue-100">Member since {user.joinDate}</p>
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 rounded-lg p-4 flex-1">
                  <p className="text-sm text-blue-100">Loyalty Points</p>
                  <p className="text-2xl font-bold">{user.loyaltyPoints}</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4 flex-1">
                  <p className="text-sm text-blue-100">Membership</p>
                  <p className="text-2xl font-bold">{user.membershipTier}</p>
                </div>
              </div>
              <button className="mt-6 bg-white text-blue-600 px-6 py-2 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                View Membership Benefits
              </button>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All Orders
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Order ID</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Date</th>
                      <th className="text-left py-3 px-4 text-gray-600 font-medium">Status</th>
                      <th className="text-right py-3 px-4 text-gray-600 font-medium">Total</th>
                      <th className="text-right py-3 px-4 text-gray-600 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order, index) => (
                      <tr key={index} className="border-b border-gray-200 last:border-0">
                        <td className="py-4 px-4 text-gray-900 font-medium">{order.id}</td>
                        <td className="py-4 px-4 text-gray-600">{order.date}</td>
                        <td className="py-4 px-4">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                            order.status === 'Delivered' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-900 font-medium text-right">
                          £{order.total.toFixed(2)}
                        </td>
                        <td className="py-4 px-4 text-right">
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recommended Products */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-900">Recommended For You</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="h-40 bg-gray-200"></div>
                    <div className="p-4">
                      <h4 className="font-medium text-gray-900 mb-1">Product Name</h4>
                      <p className="text-blue-600 font-bold">£99.99</p>
                      <button className="mt-2 w-full bg-blue-50 text-blue-600 py-1.5 rounded text-sm font-medium hover:bg-blue-100 transition-colors">
                        Add to Basket
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}