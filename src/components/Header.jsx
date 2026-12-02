function Header({ loanCount, theme, onToggleTheme }) {
  return (
    <header className="bg-slate-900 px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold">
            Minha Biblioteca
          </h1>

          <p className="mt-2 text-slate-300">
            Organize seus livros e acompanhe seus empréstimos.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-slate-800 px-4 py-3 text-sm font-medium">
            Empréstimos ({loanCount})
          </span>

          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg bg-blue-700 px-4 py-3 text-sm font-medium hover:bg-blue-600"
            aria-label="Alternar tema"
          >
            {theme === 'light' ? 'Modo escuro' : 'Modo claro'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;