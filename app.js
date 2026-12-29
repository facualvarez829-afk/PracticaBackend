import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { User } from './models/user.js';


const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/saludo', (req, res) => {
    res.json({ mensaje: '¡Conexión establecida con éxito!' });
});

app.post('/api/crear-usuario', async (req, res) => {
  try {
    const nuevoUsuario = await User.create({
      nombre: 'Julian',
      email: 'julian@email.com',
      password: '123456'
    });

    res.status(201).json({
      mensaje: 'Usuario creado correctamente',
      usuario: {
        id: nuevoUsuario._id,
        nombre: nuevoUsuario.nombre,
        email: nuevoUsuario.email
      }
    });

  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al crear el usuario',
      error: error.message
    });
  }
});

export default app;