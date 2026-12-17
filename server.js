import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import 'dotenv/config';
import { conectarDB } from './database/db.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/saludo', (req, res) => {
    res.json({ mensaje: `Conexión establecida con éxito`})
})

app.listen(PORT, () => {
    console.log(`Servidor activo en el puerto ${PORT}`)
})

conectarDB();

app.listen(PORT, () => {
    console.log(`Servidor activo en el puerto ${PORT}`)
})