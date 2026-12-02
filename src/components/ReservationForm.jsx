function ReservationForm({ book, onClose, onReserve }) {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const reservation = {
      id: Date.now(),
      bookId: book.id,
      bookTitle: book.title,
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      date: new Date().toLocaleDateString('pt-BR'),
    };

    if (!reservation.name || !reservation.email) {
      return;
    }

    onReserve(reservation);
    event.currentTarget.reset();
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <section className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-900 shadow-xl dark:bg-slate-800 dark:text-white">
        <h2 className="text-2xl font-bold">
          Reservar livro
        </h2>

        <p className="my-3 text-slate-600 dark:text-slate-300">
          Livro selecionado: {book.title}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Nome completo
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              maxLength={100}
              placeholder="Digite seu nome"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Digite seu e-mail"
              className="w-full rounded-lg border border-slate-300 p-3 text-slate-900"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-blue-700 px-4 py-3 font-medium text-white hover:bg-blue-800"
            >
              Confirmar reserva
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-200 px-4 py-3 text-slate-800 hover:bg-slate-300"
            >
              Cancelar
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ReservationForm;