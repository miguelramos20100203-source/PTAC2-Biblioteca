export function searchBooks(query, books) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const normalizedQuery = query.trim().toLowerCase();

      if (!normalizedQuery) {
        resolve(books);
        return;
      }

      const results = books.filter((book) => {
        return (
          book.title.toLowerCase().includes(normalizedQuery) ||
          book.author.toLowerCase().includes(normalizedQuery) ||
          book.genre.toLowerCase().includes(normalizedQuery)
        );
      });

      resolve(results);
    }, 500);
  });
}