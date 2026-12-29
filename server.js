import 'dotenv/config';
import app from './app.js';
import { conectarDB } from './database/db.js';

const PORT = process.env.PORT || 3000;

conectarDB();

app.listen(PORT, () => {
  console.log(`Servidor activo en el puerto ${PORT}`);
});