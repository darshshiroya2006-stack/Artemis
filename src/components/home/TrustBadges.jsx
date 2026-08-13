import React from 'react';
import { Truck, Headphones, ShieldCheck } from 'lucide-react';

export const TrustBadges = () => {
  const badges = [
    {
      icon: Truck,
      title: "EXPRESS SHIPPING",
      description: "We ship through air couriers for your parcels to reach you in 4-6 days"
    },
    {
      icon: Headphones,
      title: "IMPROVED CUSTOMER EXPERIENCE",
      description: "We are available from Monday to Saturday from 10am to 6pm to answer all your queries"
    },
    {
      icon: ShieldCheck,
      title: "SECURE PAYMENT",
      description: "Your payment information is processed securely with end-to-end encryption"
    }
  ];

  return (
    <section className="bg-[#F5F4F0] border-t border-[#E5E3DF] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {badges.map((b, idx) => {
          const Icon = b.icon;
          return (
            <div key={idx} className="flex flex-col items-center space-y-3 p-6 bg-[#F9F8F6] border border-[#E2DFD7] rounded-none shadow-xs hover:border-[#1C1C1C] transition-all">
              <div className="w-12 h-12 rounded-full bg-[#1C1C1C] text-white flex items-center justify-center mb-1">
                <Icon className="w-5 h-5 stroke-[1.5]" />
              </div>
              <h3 className="font-serif-luxury text-sm font-bold tracking-[0.2em] text-[#1C1C1C] uppercase">
                {b.title}
              </h3>
              <p className="text-xs text-neutral-600 font-light leading-relaxed max-w-xs">
                {b.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
