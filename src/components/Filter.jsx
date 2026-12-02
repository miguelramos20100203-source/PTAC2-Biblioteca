function Filter({ genres, activeGenre, onGenreChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          onClick={() => onGenreChange(genre)}
          aria-pressed={activeGenre === genre}
          className={`rounded-full px-4 py-2 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            activeGenre === genre
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 hover:bg-slate-200'
          }`}
        >
          {genre}
        </button>
      ))}
    </div>
  )
}

export default Filter