function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 px-6 py-8 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold">Minha Biblioteca</h1>
          <p className="mt-2 text-slate-300">
            Organize seus livros e acompanhe seus empréstimos.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-2xl font-semibold">Nosso acervo</h2>
        <p className="mt-2 text-slate-600">
          Explore os livros disponíveis na biblioteca.
        </p>
      </main>

      <footer className="border-t border-slate-200 bg-white px-6 py-6">
        <p className="text-center text-sm text-slate-500">
          Minha Biblioteca — Projeto PTAC2
        </p>
      </footer>
    </div>
  )
}

export default App