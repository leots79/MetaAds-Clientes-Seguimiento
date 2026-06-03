require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Puerto dinámico para Render
const PORT = process.env.PORT || 4000;

// Rutas de la API
const clientesRoutes = require('./routes/clientes');
const reportesRoutes = require('./routes/reportes');

app.use('/api/clientes', clientesRoutes);
app.use('/api/reportes', reportesRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de MetaAds Dashboard funcionando correctamente' });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
