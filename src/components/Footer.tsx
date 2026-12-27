import { Link } from 'react-router';

const payments = ['paypal', 'master-card', 'visa', 'yandex', 'webmoney', 'qiwi'];

export default function Footer() {
  return (
    <footer className="container bg-light footer">
      <div className="row">
        <div className="col-lg-4">
          <section>
            <h5>Информация</h5>

            <nav className="nav flex-column" aria-label="Меню в подвале">
              <Link className="nav-link" to="/about.html">
                О магазине
              </Link>

              <Link className="nav-link" to="/catalog.html">
                Каталог
              </Link>

              <Link className="nav-link" to="/contacts.html">
                Контакты
              </Link>
            </nav>
          </section>
        </div>

        <div className="col-lg-4">
          <section>
            <h5>Принимаем к оплате</h5>

            <div className="footer-pay">
              {payments.map((payment) => (
                <span
                  key={payment}
                  className={`footer-pay-systems footer-pay-systems-${payment}`}
                  role="img"
                  aria-label={payment}
                />
              ))}
            </div>
          </section>

          <section className="footer-copyright">
            2009–2019 © BosaNoga.ru — интернет-магазин обуви и аксессуаров. Все права защищены.
            <br />
            Доставка по всей России!
          </section>
        </div>

        <div className="col-lg-4 text-lg-right">
          <section className="footer-contacts">
            <h5>Контакты</h5>

            <a className="footer-contacts-phone" href="tel:+74957903503">
              +7 495 790-35-03
            </a>

            <span>Ежедневно с 09:00 до 21:00</span>

            <a className="footer-contacts-email" href="mailto:office@bosanoga.ru">
              office@bosanoga.ru
            </a>

            <div className="footer-social-links" aria-hidden="true">
              <span className="footer-social-link footer-social-link-twitter" />

              <span className="footer-social-link footer-social-link-vk" />
            </div>
          </section>
        </div>
      </div>
    </footer>
  );
}
