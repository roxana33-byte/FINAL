const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/vehiculo76.controller');

router.get('/', ctrl.list);
router.get('/add', ctrl.getAdd);
router.post('/add', ctrl.postAdd);
router.get('/edit/:id', ctrl.getEdit);
router.post('/edit/:id', ctrl.postEdit);
router.post('/delete/:id', ctrl.remove);
router.get('/show/:id', ctrl.show);

module.exports = router;
