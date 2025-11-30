import React from 'react';

import reviewQuote from '@/assets/reviewQuote.png';

const ReviewCard = ({ item }) => {
  const { userName, ratings, user_photoURL, review } = item;
  console.log(item);
  return (
    <div className="p-8 rounded-2xl transition-all duration-300 h-full flex flex-col justify-between bg-gray-50 opacity-70 scale-[0.85] shadow-none">
      <div className="text-4xl font-serif leading-none mb-4 text-gray-200">
        “
      </div>
      <p className="mb-6 text-gray-600">{review}</p>
      <div className="flex items-center space-x-4 mt-auto">
        <div className="w-12 h-12 rounded-full bg-gray-400">
          <img className="rounded-full" src={user_photoURL} alt="" />
        </div>

        <div>
          <p className="font-semibold text-sm text-gray-600">{userName}</p>
          <p className="text-xs text-gray-400">{ratings}</p>
        </div>
      </div>
    </div>
    // <div className="p-8 bg-base-100 rounded-2xl relative">
    //   <img src={reviewQuote} alt="" />
    //   <p className="py-4 border-b-2 border-dashed border-gray-500 mb-6">
    //     {review}
    //   </p>
    //   <div className="flex gap-6 items-center">
    //     <img className="h-10 w-10 rounded-full" src={user_photoURL} alt="" />
    //     <div className="">
    //       <h2 className="text-primary-content font-extrabold textxl">
    //         {userName}
    //       </h2>
    //       <p>{ratings}</p>
    //     </div>
    //   </div>
    // </div>
  );
};

export default ReviewCard;
