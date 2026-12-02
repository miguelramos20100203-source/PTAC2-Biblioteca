const listeners = new Set();

export function inscrevaSe(callback) {
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
  };
}

export function emitir(evento) {
  listeners.forEach((callback) => {
    callback(evento);
  });
}
