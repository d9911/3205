import { createHashRouter } from 'react-router';

import { ConverterPage } from '@/pages/converter';
import { NotFoundPage } from '@/pages/not-found';
import { RatesPage } from '@/pages/rates';

import { RootLayout } from './layouts/RootLayout';

// Hash routing: GitHub Pages has no server-side fallback for deep links.
export const router = createHashRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <ConverterPage /> },
      { path: 'rates', element: <RatesPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
