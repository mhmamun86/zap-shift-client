import React, { useState } from 'react';

const About = () => {
  const [activeTab, setActiveTab] = useState('Story');

  const tabs = [
    { id: 'Story', label: 'Story' },
    { id: 'Mission', label: 'Mission' },
    { id: 'Success', label: 'Success' },
    { id: 'Team', label: 'Team & Others' },
  ];

  const storyText = (
    <>
      <p className="mb-6">
        We started with a simple promise — to make parcel delivery fast,
        reliable, and stress-free. Over the years, our commitment to real-time
        tracking, efficient logistics, and customer-first service has made us a
        trusted partner for thousands. Whether it's a personal gift or a
        time-sensitive business delivery, we ensure it reaches its destination —
        on time, every time.
      </p>
      <p className="mb-6">
        We started with a simple promise — to make parcel delivery fast,
        reliable, and stress-free. Over the years, our commitment to real-time
        tracking, efficient logistics, and customer-first service has made us a
        trusted partner for thousands. Whether it's a personal gift or a
        time-sensitive business delivery, we ensure it reaches its destination —
        on time, every time.
      </p>
      <p>
        We started with a simple promise — to make parcel delivery fast,
        reliable, and stress-free. Over the years, our commitment to real-time
        tracking, efficient logistics, and customer-first service has made us a
        trusted partner for thousands. Whether it's a personal gift or a
        time-sensitive business delivery, we ensure it reaches its destination —
        on time, every time.
      </p>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-5xl rounded-[30px] shadow-sm p-6 md:p-12 lg:p-16">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-[#053F3F] mb-4">
            About Us
          </h1>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-3xl">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>
        <hr className="border-gray-100 mb-8" />
        <div className="flex flex-wrap gap-6 md:gap-12 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`text-lg md:text-xl transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'text-[#8EA834] font-bold'
                  : 'text-gray-400 font-normal hover:text-gray-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="text-gray-500 leading-loose text-sm md:text-[15px]">
          {activeTab === 'Story' && storyText}
          {activeTab === 'Mission' && (
            <p>Our mission content would go here...</p>
          )}
          {activeTab === 'Success' && (
            <p>Our success stories would go here...</p>
          )}
          {activeTab === 'Team' && (
            <p>Meet the team content would go here...</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default About;
