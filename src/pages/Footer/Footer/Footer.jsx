import Logo from '@/components/Shared/Logo/Logo';
import useAuth from '@/hooks/useAuth';
import { useEffect, useState } from 'react';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FaSquareXTwitter } from 'react-icons/fa6';
import {
  MdNoteAdd,
  MdOutlineHome,
  MdOutlineRealEstateAgent,
  MdRealEstateAgent,
  MdStarBorder,
} from 'react-icons/md';
import { Link } from 'react-router';

const navLinks = [
  { label: 'Home', to: '/', icon: <MdOutlineHome /> },
  {
    label: 'Services',
    to: '/properties',
    icon: <MdOutlineRealEstateAgent />,
  },
  {
    label: 'Coverage',
    to: '/add-property',
    icon: <MdNoteAdd />,
  },
  {
    label: 'About Us',
    to: '/my-properties',
    icon: <MdRealEstateAgent />,
  },
  {
    label: 'Pricing',
    to: '/my-ratings',
    icon: <MdStarBorder />,
  },
  {
    label: 'Blog',
    to: '/my-ratings',
    icon: <MdStarBorder />,
  },
  {
    label: 'Contact',
    to: '/my-ratings',
    icon: <MdStarBorder />,
  },
];

export default function Footer() {
  const { user } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(user);
  useEffect(() => {
    setIsLoggedIn(user);
  }, [user]);
  return (
    <footer className="footer footer-center p-20 bg-black text-base-content flex flex-col">
      <div className="text-white max-w-5xl mx-auto">
        <Logo></Logo>
        <p className="text-gray-300">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>
      <div className="border-t-2 border-b-2 border-dashed border-gray-600 p-5">
        <div className="navbar-center flex flex-wrap">
          <ul className="menu menu-horizontal px-1 text-white">
            {navLinks
              .filter(item => !item.auth || isLoggedIn)
              .map((item, idx) => (
                <li key={idx} className="hover:bg-primary/60 ">
                  <Link to={item.to} className="flex items-center gap-1 ">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </div>
      <nav className="text-secondary">
        <h6 className="footer-title text-lg opacity-100">Social</h6>
        <div className="flex flex-wrap justify-start items-center gap-4 text-2xl text-neutral">
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition duration-300"
          >
            <FaSquareXTwitter className=" rounded-full"></FaSquareXTwitter>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition duration-300"
          >
            <FaFacebookF />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition duration-300"
          >
            <FaLinkedinIn />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition duration-300"
          >
            <FaInstagram />
          </a>
        </div>
      </nav>
    </footer>
  );
}
