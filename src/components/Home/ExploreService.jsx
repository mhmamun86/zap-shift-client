import React from 'react';
import liveTrackingImg from '@/assets/live-tracking.png';
import safeDeliveryImg from '@/assets/safe-delivery.png';

const ExploreService = () => {
  return (
    <div className=" border border-gray-200 rounded-2xl  space-y-6 mb-24">
      <div className="flex flex-col lg:flex-row items-center gap-5 lg:items-center space-y-6 lg:space-y-0 shadow-lg bg-base-100 rounded-2xl">
        <div className=" flex justify-center relative pr-6">
          <div className="w-full aspect-square p-4 bg-gray-50 border-r-2 border-dashed border-teal-600/50 flex items-center justify-center">
            <img className="" src={liveTrackingImg} alt="" />
          </div>
        </div>
        <div className="w-full h-full lg:w-3/5 text-center lg:text-left md:pl-6 p-3 ">
          <h2 className="text-3xl font-bold text-teal-800 mb-3">
            Live Parcel Tracking
          </h2>
          <p className="text-gray-600 text-lg">
            Stay updated in **real-time** with our live parcel tracking feature.
            From **pick-up to delivery**, monitor your shipment's journey and
            get instant status updates for complete peace of mind.
          </p>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-5 lg:items-center space-y-6 lg:space-y-0 shadow-lg bg-base-100 rounded-2xl">
        <div className=" flex justify-center relative pr-6">
          <div className="w-full aspect-square p-4 bg-gray-50 border-r-2 border-dashed border-teal-600/50 flex items-center justify-center">
            <img className="" src={safeDeliveryImg} alt="" />
          </div>
        </div>
        <div className="w-full h-full lg:w-3/5 text-center lg:text-left md:pl-6 p-3 ">
          <h2 className="text-3xl font-bold text-teal-800 mb-3">
            100% Safe Delivery
          </h2>
          <p className="text-gray-600 text-lg ">
            We ensure your parcels are handled with the utmost care and
            delivered securely to their destination. Our reliable process
            guarantees safe and damage-free delivery every time.
          </p>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row items-center gap-5 lg:items-center space-y-6 lg:space-y-0 shadow-lg bg-base-100 rounded-2xl">
        <div className=" flex justify-center relative pr-6">
          <div className="w-full aspect-square p-4 bg-gray-50 border-r-2 border-dashed border-teal-600/50 flex items-center justify-center">
            <img className="" src={safeDeliveryImg} alt="" />
          </div>
        </div>
        <div className="w-full h-full lg:w-3/5 text-center lg:text-left md:pl-6 p-3 ">
          <h2 className="text-3xl font-bold text-teal-800 mb-3">
            24/7 Call Center Support
          </h2>
          <p className="text-gray-600 text-lg">
            Our dedicated support team is available around the clock to assist
            you with any questions, updates, or delivery concerns—anytime you
            need us.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExploreService;
