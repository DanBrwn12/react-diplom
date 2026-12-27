import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section className="top-sales">
      <h2 className="text-center">Страница не найдена</h2>

      <p>Проверьте адрес страницы или вернитесь на главную.</p>

      <Link to="/">На главную</Link>
    </section>
  );
}
