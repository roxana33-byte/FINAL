const { body, validationResult } = require('express-validator');
const Vehiculo = require('../models/vehiculo76');

const validate = [
  body('MARCA_76').notEmpty().withMessage('Marca requerida'),
  body('MODELO_76').notEmpty().withMessage('Modelo requerido'),
  body('PRECIO_76').optional().isFloat({ min: 0 }).withMessage('Precio debe ser >= 0'),
  body('CANTIDAD_76').optional().isInt({ min: 0 }).withMessage('Cantidad debe ser >= 0'),
];

async function list(req, res) {
  const rows = await Vehiculo.findAll();
  res.render('vehiculo76', { title: 'Venta de Vehículos - vehiculo76', rows, errors: [], form: {} });
}

function getAdd(req, res) {
  res.render('vehiculo76_add', { title: 'Agregar Vehículo', errors: [], form: {} });
}

const postAdd = [
  validate,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('vehiculo76_add', { title: 'Agregar Vehículo', errors: errors.array(), form: req.body });
    }
    await Vehiculo.create(req.body);
    res.redirect('/vehiculo76');
  }
];

async function getEdit(req, res) {
  const id = req.params.id;
  const row = await Vehiculo.findById(id);
  if (!row) return res.redirect('/vehiculo76');
  res.render('vehiculo76_edit', { title: 'Editar Vehículo', errors: [], form: row });
}

const postEdit = [
  validate,
  async (req, res) => {
    const id = req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('vehiculo76_edit', { title: 'Editar Vehículo', errors: errors.array(), form: { ...req.body, ID_VEHICULO_76: id } });
    }
    await Vehiculo.update(id, req.body);
    res.redirect('/vehiculo76');
  }
];

async function remove(req, res) {
  const id = req.params.id;
  await Vehiculo.remove(id);
  res.redirect('/vehiculo76');
}

async function show(req, res) {
  const id = req.params.id;
  const row = await Vehiculo.findById(id);
  if (!row) return res.redirect('/vehiculo76');
  res.render('vehiculo76_show', { title: 'Detalle Vehículo', row });
}

module.exports = { list, getAdd, postAdd, getEdit, postEdit, remove, show };
