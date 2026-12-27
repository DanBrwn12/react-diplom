import { Route, Routes } from 'react-router';
import Header from './components/Header';
import Banner from './components/Banner';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import Catalog from './components/Catalog';
import AboutPage from './pages/AboutPage';
import ContactsPage from './pages/ContactsPage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <Header />

      <main className="container">
        <Banner />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/catalog.html" element={<Catalog withSearch />} />

          <Route path="/about.html" element={<AboutPage />} />

          <Route path="/contacts.html" element={<ContactsPage />} />

          <Route path="/catalog/:file" element={<ProductPage />} />

          <Route path="/cart.html" element={<CartPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
