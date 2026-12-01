import { Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout.jsx';
import Home from './pages/Home.jsx';
import Men from './pages/Men.jsx';
import Women from './pages/Women.jsx';
import Brands from './pages/Brands.jsx';
import Collections from './pages/Collections.jsx';
import NewArrivals from './pages/NewArrivals.jsx';
import Sale from './pages/Sale.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Wishlist from './pages/Wishlist.jsx';
import Cart from './pages/Cart.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';
import SearchResults from './pages/SearchResults.jsx';
import Checkout from './pages/Checkout.jsx';
import CollectionDetails from './pages/CollectionDetails.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
        <Route path="brands" element={<Brands />} />
        <Route path="collections" element={<Collections />} />
        <Route path="collections/:slug" element={<CollectionDetails />} />
        <Route path="new-arrivals" element={<NewArrivals />} />
        <Route path="sale" element={<Sale />} />
        <Route path="product/:productId" element={<ProductDetails />} />
        <Route path="products/:productId" element={<ProductDetails />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="account" element={<Login />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
