import type { SubmitEvent } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import type { Category } from '../types';
import { makeFilters } from '../api/shop';
import { useGet } from '../hooks/useGet';
import CatalogItems from './CatalogItems';
import RequestStatus from './RequestStatus';

interface CatalogProps {
  withSearch?: boolean;
}

export default function Catalog({ withSearch = false }: CatalogProps) {
  const location = useLocation();

  const [params, setParams] = useSearchParams();

  const categoryId = Number(params.get('categoryId')) || 0;

  const query = withSearch ? (params.get('q') ?? '').trim() : '';

  const filters = makeFilters(categoryId, query).toString();

  const { data, error, retry } = useGet<Category[]>('categories');

  const categories = [{ id: 0, title: 'Все' }, ...(data ?? [])];

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const text = String(form.get('q') ?? '').trim();

    setParams(makeFilters(categoryId, text));
  }

  return (
    <section className="catalog">
      <h2 className="text-center">Каталог</h2>

      {withSearch && (
        <form className="catalog-search-form" onSubmit={handleSubmit}>
          <input
            key={location.key}
            name="q"
            type="search"
            className="form-control"
            placeholder="Поиск"
            aria-label="Поиск в каталоге"
            defaultValue={query}
          />
        </form>
      )}

      {data ? (
        <ul className="catalog-categories nav justify-content-center">
          {categories.map((category) => (
            <li key={category.id} className="nav-item">
              <button
                type="button"
                className={categoryId === category.id ? 'nav-link active' : 'nav-link'}
                aria-pressed={categoryId === category.id}
                onClick={() => setParams(makeFilters(category.id, query))}
              >
                {category.title}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <RequestStatus error={error} onRetry={retry} />
      )}

      <CatalogItems key={filters} filters={filters} />
    </section>
  );
}
