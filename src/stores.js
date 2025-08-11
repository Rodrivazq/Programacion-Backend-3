// Sencillas stores en memoria para acelerar el desarrollo.
// En una versión con DB, reemplazar por modelos Mongoose.
export const db = {
  users: [],
  pets: [],
  adoptions: []
};

// Generador simple de IDs
let seq = 1;
export const genId = () => String(seq++);
