import React, { useEffect, useRef, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import { useLoaderData } from 'react-router';

const Coverage = () => {
  const [location, setLocation] = useState('');
  const [district, setDistrict] = useState(null);
  const serviceCenter = useLoaderData();
  const mapRef = useRef(null);
  const position = [23.8041, 90.4152];

  const handleLocation = e => {
    e.preventDefault();
    setLocation(e.target.value);
  };
  console.log(location);
  console.log(serviceCenter);

  useEffect(() => {
    if (!mapRef.current) return;
    const district = serviceCenter.find(center =>
      center.district.toLowerCase().includes(location.toLowerCase())
    );
    setDistrict(district);
    if (district) {
      const coord = [district.latitude, district.longitude];
      mapRef.current.flyTo(coord, 14);
    }
    console.log(district);
  }, [location]);
  return (
    <div className="w-full  bg-base-100 p-8 rounded-2xl mt-9">
      <h2 className="font-extrabold text-5xl text-primary-content mb-6">
        We are available in 64 districts
      </h2>
      <form onSubmit={e => e.preventDefault()} className="join my-6">
        <div>
          <label className="input validator join-item">
            <input
              defaultValue={location}
              type="text"
              onChange={handleLocation}
              name="location"
              placeholder="Dhaka"
              required
            />
          </label>
          <div className="validator-hint hidden">Enter city name</div>
        </div>
        <button type="submit" className="btn btn-primary join-item">
          Serach
        </button>
      </form>
      {!district && <h2 className="text-red-500">Sorry No Location found</h2>}
      <MapContainer
        center={position}
        zoom={7}
        scrollWheelZoom={false}
        className="h-[600px]"
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {serviceCenter.map((center, idx) => (
          <Marker key={idx} position={[center.latitude, center.longitude]}>
            <Popup>
              <strong>{center.district}</strong> <br /> Service Area:{' '}
              {center.covered_area.join(', ')}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      ,
    </div>
  );
};

export default Coverage;
