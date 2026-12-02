import { useEffect, useState } from 'react';

import { books as initialBooks, genres } from './data/books';

import Header from './components/Header';
import Footer from './components/Footer';
import FilterBar from './components/FilterBar';
import BookGrid from './components/BookGrid';
import LoanPanel from './components/LoanPanel';
import ReservationForm from './components/ReservationForm';
import ActivityPanel from './components/ActivityPanel';

import { emitir } from './lib/eventBus';
import { searchBooks } from './lib/searchBooks';

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos');
  const [bookList, setBookList] = useState(initialBooks);

  const [loans, setLoans] = useState([]);
  const [reservations, setReservations] = useState([]);

  const [selectedBook, setSelectedBook] = useState(null);

  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState(initialBooks);
  const [loading, setLoading] = useState(false);

  const [theme, setTheme] = useState('light');

  // Pesquisa assíncrona
  useEffect(() => {
    let active = true;

    searchBooks(query, bookList).then((results) => {
      if (!active) return;

      setSearchResults(results);
      setLoading(false);

      if (query.trim()) {
        emitir({
          message: `Pesquisa realizada: ${query}`,
          time: new Date().toLocaleTimeString('pt-BR'),
        });
      }
    });

    return () => {
      active = false;
    };
  }, [query, bookList]);

  // Registrar atividades
  function registerActivity(message) {
    emitir({
      message,
      time: new Date().toLocaleTimeString('pt-BR'),
    });
  }

  // Realizar empréstimo
  function handleLoan(bookId) {
    const selected = bookList.find(
      (book) => book.id === bookId
    );

    if (!selected || !selected.available) return;

    if (loans.some((book) => book.id === bookId)) return;

    setLoans((current) => [...current, selected]);

    setBookList((current) =>
      current.map((book) =>
        book.id === bookId
          ? { ...book, available: false }
          : book
      )
    );

    registerActivity(`Livro emprestado: ${selected.title}`);
  }

  // Devolver livro
  function handleReturn(bookId) {
    const returnedBook = loans.find(
      (book) => book.id === bookId
    );

    if (!returnedBook) return;

    setLoans((current) =>
      current.filter((book) => book.id !== bookId)
    );

    setBookList((current) =>
      current.map((book) =>
        book.id === bookId
          ? { ...book, available: true }
          : book
      )
    );

    registerActivity(`Livro devolvido: ${returnedBook.title}`);
  }

  // Alterar gênero
  function handleGenreChange(genre) {
    setActiveGenre(genre);

    registerActivity(`Filtro selecionado: ${genre}`);
  }

  // Realizar reserva
  function handleReserve(reservation) {
    setReservations((current) => [
      ...current,
      reservation,
    ]);

    registerActivity(
      `Reserva realizada: ${reservation.bookTitle}`
    );
  }

  // Alternar tema
  function handleToggleTheme() {
    setTheme((current) =>
      current === 'light' ? 'dark' : 'light'
    );
  }

  // Filtrar livros por gênero
  const filteredBooks = searchResults.filter((book) =>
    activeGenre === 'Todos' || book.genre === activeGenre
  );

  return (
    <div className={`${theme} min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-white`}>

      <Header
        loanCount={loans.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-10">

        {/* Apresentação */}
        <section>
          <h2 className="text-2xl font-semibold">
            Nosso acervo
          </h2>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Escolha um livro para conhecer.
          </p>
        </section>

        {/* Pesquisa */}
        <section className="space-y-3">

          <label
            htmlFor="book-search"
            className="block font-medium"
          >
            Pesquisar livros
          </label>

          <input
            id="book-search"
            type="search"
            value={query}
            onChange={(event) => {
              setLoading(true);
              setQuery(event.target.value);
            }}
            placeholder="Digite título, autor ou gênero..."
            className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />

          {loading && (
            <p className="text-sm text-blue-600">
              Pesquisando livros...
            </p>
          )}

        </section>

        {/* Filtros */}
        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onGenreChange={handleGenreChange}
        />

        {/* Catálogo */}
        <BookGrid
          books={filteredBooks}
          onLoan={handleLoan}
          onReserve={setSelectedBook}
        />

        {/* Empréstimos */}
        <LoanPanel
          loans={loans}
          onReturn={handleReturn}
        />

        {/* Reservas */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">

          <h2 className="text-xl font-semibold">
            Minhas reservas
          </h2>

          {reservations.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Nenhuma reserva realizada.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {reservations.map((reservation) => (
                <li
                  key={reservation.id}
                  className="rounded-lg bg-slate-100 p-3 text-sm text-slate-700 dark:bg-slate-700 dark:text-white"
                >
                  <strong>{reservation.bookTitle}</strong>
                  <p>Reservado por: {reservation.name}</p>
                  <p>E-mail: {reservation.email}</p>
                  <p>Data: {reservation.date}</p>
                </li>
              ))}
            </ul>
          )}

        </section>

        {/* Histórico Observer */}
        <ActivityPanel />

      </main>

      <Footer />

      {/* Formulário de reserva */}
      {selectedBook && (
        <ReservationForm
          book={selectedBook}
          onClose={() => setSelectedBook(null)}
          onReserve={handleReserve}
        />
      )}

    </div>
  );
}

export default App;
