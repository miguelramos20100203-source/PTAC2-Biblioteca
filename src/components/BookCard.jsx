function BookCard({ book, onLoan, onReserve }) {
  const { title, author, genre, pages, available } = book;

  return (
    <article className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="mb-5 flex h-36 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-700">
        <span className="text-4xl font-semibold text-slate-400">
          {title.charAt(0)}
        </span>
      </div>

      <span className="text-xs font-medium uppercase tracking-wide text-blue-700">
        {genre}
      </span>

      <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>

      <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">
        {author}
      </p>

      <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
        {pages} páginas
      </p>

      <button
        type="button"
        onClick={onLoan}
        disabled={!available}
        className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {available ? 'Emprestar' : 'Indisponível'}
      </button>

      <button
        type="button"
        onClick={onReserve}
        className="mt-2 w-full rounded-lg border border-blue-600 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50 dark:text-blue-300 dark:hover:bg-slate-700"
      >
        Reservar
      </button>
    </article>
  );
}

export default BookCard;