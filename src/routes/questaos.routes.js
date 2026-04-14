const express = require('express');
const router = express.Router();

const questoescontroller = require('../controllers/questaos.controllers');


router.get('/', questoescontroller.listarTodos);

router.get('/view', questoescontroller.listarView);

router.get('/:id', questoescontroller.buscarPorId);

router.get('/buscar/:palavra', questoescontroller.buscarPorpalavra);

router.post('/', questoescontroller.criar);

router.put('/:id', questoescontroller.atualizar);

router.delete('/:id', questoescontroller.deletar);


module.exports = router;