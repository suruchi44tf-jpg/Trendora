import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { LazyMotion, domAnimation } from 'motion/react';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { WishlistProvider } from './context/WishlistContext.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { RecentlyViewedProvider } from './context/RecentlyViewedContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LazyMotion features={domAnimation}>
      <ToastProvider>
        <ThemeProvider>
          <AuthProvider>
              <CartProvider>
                <WishlistProvider>
                  <RecentlyViewedProvider>
                    <BrowserRouter>
                      <App />
                    </BrowserRouter>
                  </RecentlyViewedProvider>
                </WishlistProvider>
              </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </ToastProvider>
    </LazyMotion>
  </React.StrictMode>,
);
