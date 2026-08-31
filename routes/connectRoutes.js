const express = require('express');
const router = express.Router();

const {
    criarUsuario,
    listarUsuarios,
    buscarUsuarioPorId,
    atualizarUsuario,
    excluirUsuario
} = require('../controllers/connectController');

router.post('/usuarios', criarUsuario);

router.get('/usuarios', listarUsuarios);

router.get('/usuarios/:id', buscarUsuarioPorId);

router.put('/usuarios/:id', atualizarUsuario);

router.delete('/usuarios/:id', excluirUsuario);

module.exports = router;