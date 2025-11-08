require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

// Config
const PORT = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Home
app.get('/', (req, res) => {
  res.render('home', { title: 'ExamenFinal - Venta de Vehículos (vehiculo76)' });
});

// Rutas vehiculo76
const vehiculoRouter = require('./routes/vehiculo76.router');
app.use('/vehiculo76', vehiculoRouter);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
