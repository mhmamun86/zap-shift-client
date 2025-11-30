import React from 'react';
import Marquee from 'react-fast-marquee';
import amazonImg from '@/assets/brands/amazon.png';
import casioImg from '@/assets/brands/casio.png';
import moonStarImg from '@/assets/brands/moonstar.png';
import randStadImg from '@/assets/brands/randstad.png';
import starImg from '@/assets/brands/star.png';
import start_peopleImg from '@/assets/brands/start_people.png';

const brandsImages = [
  amazonImg,
  casioImg,
  moonStarImg,
  randStadImg,
  starImg,
  start_peopleImg,
];

const Brands = () => {
  return (
    <div className="mb-24">
      <div>
        <h2 className="text-primary-content text-2xl text-center font-bold mb-4">
          We've helped thousands of sales teams
        </h2>
      </div>
      <Marquee pauseOnHover={true}>
        {brandsImages.map((brand, idx) => (
          <img key={idx} className="mr-16" src={brand} alt="" />
        ))}
      </Marquee>
    </div>
  );
};

export default Brands;
