const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/persona22.controller');

// Mostrar
router.get('/', ctrl.list);

// Agregar
router.get('/add', ctrl.getAdd);
router.post('/add', ctrl.postAdd);

// Editar
router.get('/edit/:id', ctrl.getEdit);
router.post('/edit/:id', ctrl.postEdit);

// Eliminar
router.post('/delete/:id', ctrl.remove);

module.exports = router;
