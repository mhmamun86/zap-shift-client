import React, { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';

const Pricing = () => {
  const [coverage, setCoverage] = useState([]);
  const [price, setPrice] = useState(0);
  const myLocation = 'Dhaka';
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();
  const regionWatch = useWatch({ control, name: 'region' });
  const districtWatch = useWatch({ control, name: 'district' });
  // console.log(regionWatch);
  useEffect(() => {
    fetch('./coverage.json')
      .then(res => res.json())
      .then(data => setCoverage(data));
  }, []);
  const region = [...new Set(coverage?.map(item => item.region))];
  console.log(region);

  const districtByRegion = region => {
    const allRegion = coverage?.filter(item => item.region === region);
    const districts = allRegion.map(item => item.district);
    return districts;
  };

  const handlePrice = (weight, charge) => {
    if (weight <= 3) {
      setPrice(charge);
    } else {
      const totalWeight = Math.floor(weight) - 3;
      const weightPrice = totalWeight * 40;
      setPrice(charge + weightPrice);
    }
    return price;
  };
  const onSubmit = data => {
    console.log('Form Data:', data);
    // district: "Kushtia"
    // parcelType: "document"
    // weight: "12"

    if (data.parcelType === 'document') {
      if (data.district === myLocation) {
        setPrice(60);
      } else {
        setPrice(80);
      }
    } else if (data.parcelType === 'Non-Document') {
      if (data.district === myLocation) {
        handlePrice(data.weight, 110);
      } else {
        handlePrice(data.weight, 150);
      }
    }
    console.log(price);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-[30px] shadow-sm p-8 md:p-16">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-[#053F3F] mb-4">
            Pricing Calculator
          </h1>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-2xl">
            Enjoy fast, reliable parcel delivery with real-time tracking and
            zero hassle. From personal packages to business shipments — we
            deliver on time, every time.
          </p>
        </div>
        <hr className="border-gray-100 mb-12" />
        <div className="flex flex-col items-center">
          <h2 className="text-2xl font-bold text-[#053F3F] mb-8">
            Calculate Your Cost
          </h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-lg space-y-5"
          >
            <div className="flex flex-col gap-1">
              <label className="text-[#053F3F] font-bold text-sm">
                Parcel type
              </label>
              <div className="relative">
                <select
                  {...register('parcelType', {
                    required: 'Parcel type is required',
                  })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#053F3F]/20 focus:border-[#053F3F] appearance-none bg-white"
                >
                  <option value="">Select Parcel type</option>
                  <option value="document">Document</option>
                  <option value="Non-Document">Non-Document</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
              {errors.parcelType && (
                <span className="text-red-500 text-xs">
                  {errors.parcelType.message}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#053F3F] font-bold text-sm">
                Delivery Region
              </label>
              <div className="relative">
                <select
                  {...register('region', {
                    required: 'Region is required',
                  })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#053F3F]/20 focus:border-[#053F3F] appearance-none bg-white"
                >
                  <option value="">Select Delivery Region</option>
                  {region?.map((item, idx) => (
                    <option key={idx} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
              {errors.region && (
                <span className="text-red-500 text-xs">
                  {errors.region.message}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#053F3F] font-bold text-sm">
                Select District
              </label>
              <div className="relative">
                <select
                  {...register('district', {
                    required: 'District is required',
                  })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#053F3F]/20 focus:border-[#053F3F] appearance-none bg-white"
                >
                  <option value="">Select Delivery District</option>
                  {districtByRegion(regionWatch)?.map((item, idx) => (
                    <option key={idx} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
              {errors.district && (
                <span className="text-red-500 text-xs">
                  {errors.district.message}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#053F3F] font-bold text-sm">
                Weight (KG)
              </label>
              <input
                type="number"
                step="1"
                placeholder="KG"
                {...register('weight', { required: 'Weight is required' })}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#053F3F]/20 focus:border-[#053F3F]"
              />
              {errors.weight && (
                <span className="text-red-500 text-xs">
                  {errors.weight.message}
                </span>
              )}
            </div>
            {price !== 0 && (
              <div className="p-3">
                <p className="text-[#053F3F] font-medium text-sm">
                  Total charges is <strong> {price}</strong> if you send from{' '}
                  {myLocation} to {districtWatch}
                </p>
              </div>
            )}

            <div className="flex gap-4 pt-4">
              <button
                type="button"
                onClick={() => reset()}
                className="flex-1 py-3 px-6 rounded-lg border border-[#cde95f] text-gray-600 font-bold hover:bg-gray-50 transition-colors"
              >
                Reset
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-6 rounded-lg bg-[#cde95f] text-[#053F3F] font-bold hover:bg-[#bfe03d] transition-colors shadow-sm"
              >
                Calculate
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
