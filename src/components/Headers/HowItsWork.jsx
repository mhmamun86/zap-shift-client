import React from 'react';
import bookingIcon from '@/assets/bookingIcon.png';

const HowItsWork = () => {
  return (
    <div className="mb-24">
      <h2 className="font-extrabold text-3xl text-primary-content mb-8">
        How its works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-center gap-4">
        <div className="bg-base-100 rounded-2xl p-8 space-y-6">
          <img src={bookingIcon} alt="" />
          <h2 className="text-primary-content font-bold text-xl">
            Booking Pick & Drop
          </h2>
          <p className="text-secondary-content">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 space-y-6">
          <img src={bookingIcon} alt="" />
          <h2 className="text-primary-content font-bold text-xl">
            Cash on delivery
          </h2>
          <p className="text-secondary-content">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 space-y-6">
          <img src={bookingIcon} alt="" />
          <h2 className="text-primary-content font-bold text-xl">
            Delivery Hub
          </h2>
          <p className="text-secondary-content">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItsWork;
