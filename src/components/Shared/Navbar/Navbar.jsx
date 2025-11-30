import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  MdNoteAdd,
  MdOutlineHome,
  MdOutlineRealEstateAgent,
  MdRealEstateAgent,
  MdStarBorder,
} from 'react-icons/md';
import { toast } from 'react-toastify';
import useAuth from '@/hooks/useAuth';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { FaBarcode } from 'react-icons/fa';
import { Moon, Sun } from 'lucide-react';
import MyLink from '@/components/utils/MyLink';
import { Badge } from '@/components/ui/badge';
import { Spinner } from '@/components/ui/spinner';
import Logo from '../Logo/Logo';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logOut, loading } = useAuth();
  const [isLoggedIn, setIsLogegedIn] = useState(user);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    setIsLogegedIn(user);
  }, [user]);

  const navLinks = [
    { label: 'Home', to: '/', icon: <MdOutlineHome /> },
    {
      label: 'Services',
      to: '/properties',
      icon: <MdOutlineRealEstateAgent />,
    },
    {
      label: 'Coverage',
      to: '/coverage',
      icon: <MdNoteAdd />,
    },
    {
      label: 'About Us',
      to: '/about',
      icon: <MdRealEstateAgent />,
    },
    {
      label: 'Pricing',
      to: '/pricing',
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

  useEffect(() => {
    const html = document.querySelector('html');
    html.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleTheme = () => {
    setTheme(theme === 'zapShiftLight' ? 'zapShiftDark' : 'zapShiftLight');
    localStorage.setItem('theme', theme);
  };
  function handleSignOut() {
    logOut()
      .then(() => {
        toast.success('Log Out Successfull');
      })
      .catch(error => {
        toast.error(error.message);
      });
  }

  const authUI = loading ? (
    <div className="flex items-center gap-4 ">
      <Badge className="text-neutral">
        <Spinner />
        Syncing
      </Badge>
    </div>
  ) : isLoggedIn ? (
    <div className="dropdown dropdown-end">
      <div
        tabIndex={0}
        role="button"
        className="btn btn-ghost btn-circle avatar transition-transform duration-300 hover:scale-105"
      >
        <div className="w-10 rounded-full ring ring-primary ring-offset-secondary ring-offset-2">
          <img
            alt={user?.displayName}
            src={user?.photoURL || 'https://i.pravatar.cc/150?img=50'}
            className="object-cover w-full h-full"
          />
        </div>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-xl bg-base-100 rounded-box w-64 border border-gray-100"
      >
        <li className=" py-2 border-b border-gray-100">
          <span className="font-bold text-lg text-secondary">
            {user?.displayName}
          </span>
          <span className="text-xs text-base-300 truncate mt-[-5px]">
            {user?.email}
          </span>
        </li>
        <li>
          <button
            className="btn btn-sm btn-ghost w-full  text-sm justify-start text-red-500 hover:bg-red-50"
            onClick={handleSignOut}
          >
            Log out
          </button>
        </li>
      </ul>
    </div>
  ) : (
    <div className="flex gap-2">
      <Link
        to="/login"
        className="btn btn-sm btn-primary text-black hover:text-white hover:bg-success transition duration-300"
      >
        Login
      </Link>
      <Link
        to="/signup"
        className="btn btn-primary text-black btn-sm transition duration-300"
      >
        Signup
      </Link>
    </div>
  );

  return (
    <div className="bg-base-100 shadow-sm rounded-2xl">
      <div className="navbar max-w-11/12 mx-auto">
        <div className="navbar-start">
          <a className="btn btn-ghost text-xl">
            <Logo></Logo>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navLinks
              .filter(item => !item.auth || isLoggedIn)
              .map((item, idx) => (
                <li key={idx} className="hover:bg-primary/60 ">
                  <MyLink to={item.to} className="flex items-center gap-1 ">
                    {item.label}
                  </MyLink>
                </li>
              ))}
          </ul>
        </div>
        <div className="navbar-end">{authUI}</div>
        <div className="ml-3 lg:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="text-neutral">
                <FaBarcode></FaBarcode>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-56 bg-base-100 text-neutral "
              align="end"
            >
              <DropdownMenuItem>
                <p>Hello</p>
              </DropdownMenuItem>
              {navLinks
                .filter(item => !item.auth || isLoggedIn)
                .map((item, idx) => (
                  <DropdownMenuItem key={idx}>
                    <MyLink to={item.to} className="flex items-center gap-1">
                      {item.label}
                    </MyLink>
                    <DropdownMenuShortcut>{item.icon}</DropdownMenuShortcut>
                  </DropdownMenuItem>
                ))}
              <DropdownMenuItem onClick={handleTheme}>
                <button className="flex items-center gap-1">
                  {theme === 'zapShiftDark' ? (
                    <Sun className="h-5 w-5 text-yellow-400" />
                  ) : (
                    <Moon className="h-5 w-5 text-gray-700" />
                  )}
                  {theme === 'zapShiftDark' ? 'Light Mode' : 'Dark Mode'}
                </button>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
