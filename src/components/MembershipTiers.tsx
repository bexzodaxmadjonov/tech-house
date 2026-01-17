import { Star, Truck, Crown, Gift, Zap, Shield } from 'lucide-react';

const tiers = [
  {
    id: 'bronze',
    name: 'Bronze',
    color: 'from-amber-700 to-amber-600',
    icon: Star,
    price: 'Free',
    benefits: [
      { icon: Star, text: 'Earn 1 point per £1 spent' },
      { icon: Gift, text: 'Birthday gift voucher' },
      { icon: Zap, text: 'Early access to sales' },
    ],
  },
  {
    id: 'silver',
    name: 'Silver',
    color: 'from-gray-400 to-gray-500',
    icon: Truck,
    price: '£29/year',
    popular: true,
    benefits: [
      { icon: Star, text: 'Earn 1.5 points per £1 spent' },
      { icon: Truck, text: 'Free standard delivery' },
      { icon: Gift, text: 'Exclusive member discounts' },
      { icon: Zap, text: 'Priority customer service' },
    ],
  },
  {
    id: 'gold',
    name: 'Gold',
    color: 'from-yellow-500 to-yellow-600',
    icon: Crown,
    price: '£59/year',
    benefits: [
      { icon: Star, text: 'Earn 2 points per £1 spent' },
      { icon: Truck, text: 'Free next-day delivery' },
      { icon: Crown, text: 'VIP customer service' },
      { icon: Shield, text: 'Extended warranty on all products' },
      { icon: Gift, text: 'Quarterly gift boxes' },
    ],
  },
];

export function MembershipTiers() {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl mb-4 text-gray-900">Membership Programs</h2>
          <p className="text-gray-600">Choose the membership tier that's right for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier) => {
            const IconComponent = tier.icon;
            return (
              <div
                key={tier.id}
                className={`bg-white rounded-xl shadow-lg overflow-hidden ${
                  tier.popular ? 'ring-2 ring-blue-500 transform scale-105' : ''
                }`}
              >
                {tier.popular && (
                  <div className="bg-blue-500 text-white text-center py-2 text-sm">
                    Most Popular
                  </div>
                )}

                {/* Header */}
                <div className={`bg-gradient-to-r ${tier.color} text-white p-8 text-center`}>
                  <IconComponent className="w-16 h-16 mx-auto mb-4" />
                  <h3 className="text-2xl mb-2">{tier.name}</h3>
                  <p className="text-3xl">{tier.price}</p>
                </div>

                {/* Benefits */}
                <div className="p-8">
                  <ul className="space-y-4">
                    {tier.benefits.map((benefit, index) => {
                      const BenefitIcon = benefit.icon;
                      return (
                        <li key={index} className="flex items-start">
                          <BenefitIcon className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{benefit.text}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <button
                    className={`w-full mt-8 py-3 rounded-lg transition-colors ${
                      tier.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {tier.price === 'Free' ? 'Join Now' : 'Upgrade'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
