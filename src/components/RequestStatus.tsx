interface RequestStatusProps {
  error?: string;
  onRetry?: () => void;
}

export default function RequestStatus({ error, onRetry }: RequestStatusProps) {
  if (!error) {
    return (
      <div className="preloader" role="status" aria-label="Загрузка">
        <span />
        <span />
        <span />
        <span />
      </div>
    );
  }

  return (
    <div className="alert alert-danger text-center" role="alert">
      <p className="mb-0">{error}</p>

      {onRetry && (
        <button type="button" className="btn btn-outline-danger mt-2" onClick={onRetry}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}
