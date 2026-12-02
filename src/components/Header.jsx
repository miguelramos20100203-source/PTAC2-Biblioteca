function Header({ loanCount }) {
  return (
    <header className="bg-slate-900 px-6 py-8 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold">Minha Biblioteca</h1>
          <p className="mt-2 hidden text-slate-300 sm:block">
            Organize seus livros e acompanhe seus empréstimos.
          </p>
        </div>

        <span className="rounded-lg bg-slate-800 px-4 py-3 text-sm font-medium">
          Empréstimos ({loanCount})
        </span>
      </div>
    </header>
  )
}

export default Header