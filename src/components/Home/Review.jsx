import React, { use } from 'react';
import customerTopImg from '@/assets/customer-top.png';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules';

// import 'swiper/css';
// import 'swiper/css/effect-coverflow'; 
import ReviewCard from './ReviewCard';

const Review = ({ reviewPromise }) => {
  const data = use(reviewPromise);
  console.log(data);
  return (
    <div className="mb-24">
      <div className="flex flex-col items-center justify-center">
        <img className="mb-10" src={customerTopImg} alt="" />
        <h2 className="text-primary-content font-extrabold text-4xl mb-6">
          What our customers are sayings
        </h2>
        <p className="font-medium text-[#606060] mb-6">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>
      <div className="relative">
        <Swiper
          grabCursor={true}
          spaceBetween={0}
          centeredSlides={true}
          loop={true}
          slidesPerView={3}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 0,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 0,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
          }}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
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
          modules={[Navigation, Pagination, Autoplay]}
          className="mySwiper testimonial-slider"
        >
          {data.map((item, idx) => (
            <SwiperSlide key={idx}>
              <ReviewCard item={item}></ReviewCard>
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
  );
};

export default Review;
