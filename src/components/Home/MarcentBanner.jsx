import React from 'react';

import marchantImg from '@/assets/be-a-merchant-bg.png';
import marchantLocationImg from '@/assets/location-merchant.png';

const MarcentBanner = () => {
  return (
    <div className="relative mx-auto mb-24 p-8 lg:p-12 2xl:p-16 rounded-3xl overflow-hidden bg-base-200 text-white shadow-2xl">
      <img
        src={marchantImg}
        alt="Background Swirls"
        className="absolute top-0 right-0 w-full h-auto object-cover opacity-80"
      />
      <img
        src={marchantLocationImg}
        alt="Parcel Illustration"
        className="absolute top-1/2 -translate-y-1/2 right-16 w-64 md:w-80 lg:w-96 h-auto object-contain z-10 opacity-90"
      />
      <div className="relative z-20 max-w-4xl">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
          Merchant and Customer Satisfaction <br className="hidden md:inline" />{' '}
          is Our First Priority
        </h2>
        <p className="text-gray-300 text-base md:text-lg mb-8 max-w-lg">
          We offer the lowest delivery charge with the highest value along with
          100% safety of your product. Pathao courier delivers your parcels in
          every corner of Bangladesh right on time.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <button className="px-8 py-3 font-semibold rounded-full border-2 hover:text-base-200 text-primary border-primary hover:bg-primary transition-colors shadow-md">
            Become a Merchant
          </button>
          <button className="px-8 py-3 border-2 border-[#D9F700] text-primary font-semibold rounded-full hover:bg-[#D9F700] hover:text-base-200 transition-colors shadow-md">
            Earn with ZapShift Courier
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarcentBanner;
