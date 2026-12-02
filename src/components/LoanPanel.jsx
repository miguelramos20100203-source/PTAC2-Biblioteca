function LoanPanel({ loans, onReturn }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
        Meus empréstimos
      </h2>

      {loans.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          Você ainda não pegou nenhum livro emprestado.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-slate-100 dark:divide-slate-700">
          {loans.map((book) => (
            <li
              key={book.id}
              className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-medium text-slate-800 dark:text-white">
                  {book.title}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {book.author}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onReturn(book.id)}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-white dark:hover:bg-slate-700"
              >
                Devolver
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default LoanPanel;