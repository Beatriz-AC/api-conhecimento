const express = require('express');
const router = express.Router();

const topicoscontroller = require('../controllers/topicos.controllers');

router.get('/', topicoscontroller.listarTodos);

router.get('/:id', topicoscontroller.buscarPorId);

router.post('/', topicoscontroller.criar);

router.put('/:id', topicoscontroller.atualizar);

router.delete('/:id', topicoscontroller.deletar);


module.exports = router;