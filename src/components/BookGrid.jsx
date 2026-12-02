import BookCard from './BookCard';

function BookGrid({ books, onLoan, onReserve }) {
  if (books.length === 0) {
    return (
      <p className="py-10 text-center text-slate-500">
        Nenhum livro encontrado.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onLoan={() => onLoan(book.id)}
          onReserve={() => onReserve(book)}
        />
      ))}
    </div>
  );
}

export default BookGrid;