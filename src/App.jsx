import { useState } from 'react'
import { books as initialBooks, genres } from './data/books'
import Header from './components/Header'
import Footer from './components/Footer'
import FilterBar from './components/FilterBar'
import BookGrid from './components/BookGrid'
import LoanPanel from './components/LoanPanel'

function App() {
  const [activeGenre, setActiveGenre] = useState('Todos')
  const [bookList, setBookList] = useState(initialBooks)
  const [loans, setLoans] = useState([])

  const filteredBooks =
    activeGenre === 'Todos'
      ? bookList
      : bookList.filter((book) => book.genre === activeGenre)

  function handleLoan(bookId) {
    const selectedBook = bookList.find((book) => book.id === bookId)

    if (!selectedBook || !selectedBook.available) return

    setLoans((currentLoans) => {
      if (currentLoans.some((book) => book.id === bookId)) {
        return currentLoans
      }

      return [...currentLoans, selectedBook]
    })

    setBookList((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId ? { ...book, available: false } : book,
      ),
    )
  }

  function handleReturn(bookId) {
    setLoans((currentLoans) =>
      currentLoans.filter((book) => book.id !== bookId),
    )

    setBookList((currentBooks) =>
      currentBooks.map((book) =>
        book.id === bookId ? { ...book, available: true } : book,
      ),
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header loanCount={loans.length} />

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-10">
        <section>
          <h2 className="text-2xl font-semibold">Nosso acervo</h2>
          <p className="mt-2 text-slate-600">
            Escolha um livro para conhecer.
          </p>
        </section>

        <FilterBar
          genres={genres}
          activeGenre={activeGenre}
          onGenreChange={setActiveGenre}
        />

        <BookGrid books={filteredBooks} onLoan={handleLoan} />

        <LoanPanel loans={loans} onReturn={handleReturn} />
      </main>

      <Footer />
    </div>
  )
}

export default App