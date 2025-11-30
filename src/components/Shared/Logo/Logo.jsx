import React from 'react';

import logo from '@/assets/logo.png';

const Logo = () => {
  return (
    <div className="flex items-end ">
      <img src={logo} alt="" />
      <h2 className="-ms-3 font-bold">ZapShift</h2>
    </div>
  );
};

export default Logo;
