import { useState, type SubmitEvent } from 'react';
import { useNavigate } from 'react-router';
import { makeFilters } from '../api/shop';

export default function HeaderSearch() {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isOpen) {
      setIsOpen(true);
      return;
    }

    const form = new FormData(event.currentTarget);

    const query = String(form.get('q') ?? '').trim();

    setIsOpen(false);

    if (query) {
      navigate(`/catalog.html?${makeFilters(0, query)}`);
    }
  }

  return (
    <form role="search" onSubmit={handleSubmit}>
      {isOpen && (
        <div className="header-controls-search-form">
          <input
            className="form-control"
            name="q"
            type="search"
            placeholder="Поиск"
            aria-label="Поиск в шапке"
            autoFocus
          />
        </div>
      )}

      <button
        type="submit"
        className="header-controls-pic header-controls-search"
        aria-label="Поиск"
        aria-expanded={isOpen}
      />
    </form>
  );
}
