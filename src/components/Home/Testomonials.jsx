import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles and your custom CSS
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// --- Sample Data (Expand this array) ---
const testimonials = [
  {
    id: 1,
    quote:
      'By offering subtle support to your back and shoulders, a posture corrector encourages proper alignment and helps you maintain an upright position throughout your day.',
    name: 'Rasel Ahamed Tuhin',
    title: 'CTO',
  },
  {
    id: 2,
    quote:
      'Using a posture corrector ensures your spine stays aligned during daily activities, reducing strain and encouraging long-term comfort and better overall body balance.',
    name: 'Afsana Mim Chowdhury',
    title: 'Marketing Specialist',
  },
  {
    id: 3,
    quote:
      'A posture corrector gently guides your upper body into a healthier stance, reducing discomfort and promoting long-term posture habits that improve confidence and comfort.',
    name: 'Fatema Zahra Nisa',
    title: 'UX Researcher',
  },
  {
    id: 4,
    quote:
      'Excellent support and very comfortable for long hours at the desk. Highly recommended for anyone with neck or back issues.',
    name: 'Salman Rahman',
    title: 'Product Designer',
  },
];

// --- Testimonial Card Component (Based on your previous setup) ---
const TestimonialCard = ({ quote, name, title }) => (
  <div
    className="p-8 rounded-xl transition-all duration-300 h-full flex flex-col justify-between 
                   bg-white/50 opacity-50 scale-[0.8] shadow-none border border-gray-100"
  >
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="text-4xl font-serif leading-none mb-4 text-gray-200">
          “
        </div>
        <p className="mb-6 text-gray-600 line-clamp-4">{quote}</p>{' '}
        {/* line-clamp helps with equal height */}
      </div>

      {/* Footer/Signature */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="font-semibold text-sm text-gray-600">{name}</p>
        <p className="text-xs text-gray-400">{title}</p>
      </div>
    </div>
  </div>
);

// --- Main Slider Component ---
const TestimonialSlider = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header Content */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-teal-800 mb-2">
            What our customers are saying
          </h2>
          <p className="max-w-xl mx-auto text-gray-600">
            Enhance posture, mobility, and well-being effortlessly with Posture
            Pro. Achieve proper alignment, reduce pain, and strengthen your body
            with ease!
          </p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={3}
            centeredSlides={true}
            loop={true}
            className="mySwiper testimonial-slider pt-10 pb-20"
            breakpoints={{
              // Mobile (up to 640px)
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
                centeredSlides: true,
              },
              // Tablet/Desktop (640px and up)
              640: {
                slidesPerView: 1,
                spaceBetween: 30,
                centeredSlides: true,
              },
              // Large Desktop (1024px and up)
              1024: {
                slidesPerView: 3,
                spaceBetween: 50,
                centeredSlides: true,
              },
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              el: '.swiper-pagination-custom',
              clickable: true,
              type: 'bullets',
              renderBullet: (index, className) => {
                return `<span class="${className} w-2 h-2 rounded-full mx-1 inline-block bg-gray-300 transition-colors duration-300"></span>`;
              },
            }}
          >
            {testimonials.map(t => (
              <SwiperSlide key={t.id} className="w-[300px] md:w-[350px]">
                {' '}
                <TestimonialCard {...t} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="absolute left-0 right-0 bottom--0 flex justify-center items-center space-x-4 z-30 mb-8">
            <div className="w-full justify-end flex">
              <div className="swiper-button-prev-custom w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center cursor-pointer transition hover:bg-gray-100 shadow-md">
                <span className="text-xl text-gray-700">←</span>
              </div>
            </div>
            <div className="swiper-pagination-custom flex space-x-2 justify-center"></div>
            <div className="flex justify-start w-full">
              <div className="swiper-button-next-custom w-10 h-10 rounded-full bg-lime-400 flex items-center justify-center cursor-pointer transition hover:bg-lime-500 shadow-md">
                <span className="text-xl text-gray-900">→</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialSlider;
