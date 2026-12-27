import { Link, NavLink, useLocation } from 'react-router';
import { useCart } from '../cart/CartContext';
import HeaderSearch from './HeaderSearch';
import logo from '../assets/img/header-logo.png';

export default function Header() {
  const location = useLocation();

  const { state } = useCart();

  const positions = state.items.length;

  return (
    <header className="container">
      <nav className="navbar navbar-light bg-light" aria-label="Основное меню">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Bosa Noga" />
        </Link>

        <div className="navbar-nav flex-row flex-wrap mr-auto shop-menu">
          <NavLink className="nav-link" to="/" end>
            Главная
          </NavLink>

          <NavLink className="nav-link" to="/catalog.html">
            Каталог
          </NavLink>

          <NavLink className="nav-link" to="/about.html">
            О магазине
          </NavLink>

          <NavLink className="nav-link" to="/contacts.html">
            Контакты
          </NavLink>
        </div>

        <div className="header-controls-pics">
          <HeaderSearch key={location.key} />

          <Link
            className="header-controls-pic header-controls-cart"
            to="/cart.html"
            aria-label={positions ? `Корзина, позиций — ${positions}` : 'Корзина'}
          >
            {positions > 0 && <span className="header-controls-cart-full">{positions}</span>}
          </Link>
        </div>
      </nav>
    </header>
  );
}
