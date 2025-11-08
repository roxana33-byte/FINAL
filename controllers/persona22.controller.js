const { body, validationResult } = require('express-validator');
const Persona = require('../models/persona22');

// Validaciones comunes para crear/editar
const validate = [
  body('DEUDA').optional().isFloat({ min: 0 }).withMessage('La deuda debe ser >= 0'),
  body('TELEFONO').optional().isLength({ max: 12 }).withMessage('Teléfono <= 12 chars'),
  body('DIRECCION').optional().isLength({ max: 100 }).withMessage('Dirección <= 100 chars'),
  body('NIT').optional().isLength({ max: 20 }).withMessage('NIT <= 20 chars'),
  body('PRECIO').optional().isFloat({ min: 0 }).withMessage('Precio debe ser >= 0'),
];

async function list(req, res) {
  const rows = await Persona.findAll();
  res.render('persona22', { title: 'Clientes (persona22)', rows, errors: [], form: {} });
}

async function getAdd(req, res) {
  res.render('persona22_add', { title: 'Agregar Cliente', errors: [], form: {} });
}

const postAdd = [
  validate,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('persona22_add', { title: 'Agregar Cliente', errors: errors.array(), form: req.body });
    }
    try {
      await Persona.create({
        DEUDA: req.body.DEUDA !== undefined && req.body.DEUDA !== '' ? parseFloat(req.body.DEUDA) : 0,
        TELEFONO: req.body.TELEFONO,
        DIRECCION: req.body.DIRECCION,
        NIT: req.body.NIT,
        PRECIO: req.body.PRECIO
      });
      res.redirect('/persona');
    } catch (err) {
      res.status(500).render('persona22_add', { title: 'Agregar Cliente', errors: [{ msg: err.message }], form: req.body });
    }
  }
];

async function getEdit(req, res) {
  const id = req.params.id;
  const row = await Persona.findById(id);
  if (!row) return res.redirect('/persona');
  res.render('persona22_edit', { title: 'Editar Cliente', errors: [], form: row });
}

const postEdit = [
  validate,
  async (req, res) => {
    const id = req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render('persona22_edit', { title: 'Editar Cliente', errors: errors.array(), form: { ...req.body, ID_CLIENTE: id } });
    }
    try {
      await Persona.update(id, {
        DEUDA: req.body.DEUDA !== undefined && req.body.DEUDA !== '' ? parseFloat(req.body.DEUDA) : 0,
        TELEFONO: req.body.TELEFONO,
        DIRECCION: req.body.DIRECCION,
        NIT: req.body.NIT,
        PRECIO: req.body.PRECIO
      });
      res.redirect('/persona');
    } catch (err) {
      res.status(500).render('persona22_edit', { title: 'Editar Cliente', errors: [{ msg: err.message }], form: { ...req.body, ID_CLIENTE: id } });
    }
  }
];

async function remove(req, res) {
  const id = req.params.id;
  try {
    await Persona.remove(id);
    res.redirect('/persona');
  } catch (err) {
    res.status(500).send(err.message);
  }
}

module.exports = {
  list,
  getAdd,
  postAdd,
  getEdit,
  postEdit,
  remove
};
