import React from 'react';
import serviceIMG from '@/assets/service.png';

const OurServices = () => {
  return (
    <div className="bg-base-200 rounded-2xl lg:p-24 p-3 mb-24">
      <div className="text-center mb-8">
        <h2 className="text-white font font-extrabold text-4xl mb-4">
          Our Services{' '}
        </h2>
        <p className="text-[#DADADA] font-medium">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-base-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-4 hover:bg-primary">
          <img className="" src={serviceIMG} alt="" />
          <h2 className="text-primary-content text-2xl font-bold">
            Express & Standard Delivery
          </h2>
          <p className="text-secondary-content font-medium">
            We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet,
            Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6
            hours from pick-up to drop-off.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-4 hover:bg-primary">
          <img className="" src={serviceIMG} alt="" />
          <h2 className="text-primary-content text-2xl font-bold">
            Nationwide Delivery
          </h2>
          <p className="text-secondary-content font-medium">
            We deliver parcels nationwide with home delivery in every district,
            ensuring your products reach customers within 48–72 hours.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-4 hover:bg-primary">
          <img className="" src={serviceIMG} alt="" />
          <h2 className="text-primary-content text-2xl font-bold">
            Fulfillment Solution
          </h2>
          <p className="text-secondary-content font-medium">
            We also offer customized service with inventory management support,
            online order processing, packaging, and after sales support.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-4 hover:bg-primary">
          <img className="" src={serviceIMG} alt="" />
          <h2 className="text-primary-content text-2xl font-bold">
            Cash on Home Delivery
          </h2>
          <p className="text-secondary-content font-medium">
            100% cash on delivery anywhere in Bangladesh with guaranteed safety
            of your product.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-4 hover:bg-primary">
          <img className="" src={serviceIMG} alt="" />
          <h2 className="text-primary-content text-2xl font-bold">
            Corporate Service / Contract In Logistics
          </h2>
          <p className="text-secondary-content font-medium">
            Customized corporate services which includes warehouse and inventory
            management support.
          </p>
        </div>
        <div className="bg-base-100 rounded-2xl p-8 text-center flex flex-col items-center justify-center space-y-4 hover:bg-primary">
          <img className="" src={serviceIMG} alt="" />
          <h2 className="text-primary-content text-2xl font-bold">
            Parcel Return
          </h2>
          <p className="text-secondary-content font-medium">
            Through our reverse logistics facility we allow end customers to
            return or exchange their products with online business merchants.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurServices;
