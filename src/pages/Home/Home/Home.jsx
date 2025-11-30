import Swal from 'sweetalert2';
import { FaReact } from 'react-icons/fa';
import Banner from '@/components/Headers/Banner';
import HowItsWork from '@/components/Headers/HowItsWork';
import OurServices from '@/components/Home/OurServices';
import Brands from '@/components/Home/Brands';
import ExploreService from '@/components/Home/ExploreService';
import MarcentBanner from '@/components/Home/MarcentBanner';
import Review from '@/components/Home/Review';
import FAQ from '@/components/Home/FAQ';
import CustomerTestimonials from '@/components/Home/Testomonials';
import TestimonialSlider from '@/components/Home/Testomonials';

const reviewPromise = fetch('./reviews.json').then(res => res.json());

export default function Home() {
  return (
    <div className="p-8 ">
      {/* <TestimonialSlider></TestimonialSlider> */}
      <Banner></Banner>
      <HowItsWork></HowItsWork>
      <OurServices></OurServices>
      <Brands></Brands>
      <ExploreService></ExploreService>
      <MarcentBanner></MarcentBanner>
      <Review reviewPromise={reviewPromise}></Review>
      <FAQ></FAQ>
    </div>
  );
}
