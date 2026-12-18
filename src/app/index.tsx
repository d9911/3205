import '@fontsource-variable/manrope';
import './styles/global.css';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router/dom';

import { store } from './model/store';
import { router } from './router';

export function App() {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  );
}
