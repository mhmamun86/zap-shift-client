import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../layout/Root';
import Home from '../pages/Home/Home/Home';
import Profile from '@/pages/Profile/Profile';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ProtectedRoute from './ProtectedRoute';
import Coverage from '@/pages/Coverage/Coverage';
import Pricing from '@/pages/Pricing/Pricing';
import About from '@/pages/About/About';

export const Router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      {
        path: '/',
        index: true,
        Component: Home,
      },
      {
        path: 'profile',
        element: (
          <ProtectedRoute>
            <Profile></Profile>
          </ProtectedRoute>
        ),
      },
      {
        path: 'login',
        Component: Login,
      },
      {
        path: 'register',
        Component: Register,
      },
      {
        path: 'pricing',
        Component: Pricing,
      },
      {
        path: 'about',
        Component: About,
      },
      {
        path: 'coverage',
        Component: Coverage,
        loader: () => fetch('/coverage.json').then(res => res.json()),
      },
    ],
  },
]);
