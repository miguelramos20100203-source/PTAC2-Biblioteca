function BookCard({ book, onLoan }) {
  const { title, author, genre, pages, available } = book

  return (
    <article className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="mb-5 flex h-36 items-center justify-center rounded-lg bg-slate-100 transition group-hover:bg-blue-50">
        <span className="text-4xl font-semibold text-slate-400">
          {title.charAt(0)}
        </span>
      </div>

      <span className="text-xs font-medium uppercase tracking-wide text-blue-700">
        {genre}
      </span>

      <h3 className="mt-2 text-lg font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-1 text-sm text-slate-500">{author}</p>

      <p className="mt-3 text-sm text-slate-500">
        {pages} páginas
      </p>

      <button
        type="button"
        onClick={onLoan}
        disabled={!available}
        className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        {available ? 'Emprestar' : 'Indisponível'}
      </button>
    </article>
  )
}

export default BookCard