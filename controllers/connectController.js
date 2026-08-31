const { usuarios, gerarId } = require('../data/connectData');

// POST - Criar usuário
function criarUsuario(req, res) {
    const { nome, email } = req.body;

    if (!nome) {
        return res.status(400).json({
            error: "O campo nome é obrigatório"
        });
    }

    if (!email) {
        return res.status(400).json({
            error: "O campo email é obrigatório"
        });
    }

    const novoUsuario = {
        id: gerarId(),
        nome: nome,
        email: email
    };

    usuarios.push(novoUsuario);

    res.status(201).json({
        data: novoUsuario
    });
}

// GET - Listar usuários
function listarUsuarios(req, res) {
    res.status(200).json({
        data: usuarios
    });
}

// GET - Buscar usuário por ID
function buscarUsuarioPorId(req, res) {
    const id = parseInt(req.params.id);

    const usuario = usuarios.find(user => user.id === id);

    if (!usuario) {
        return res.status(404).json({
            error: "Usuário não encontrado"
        });
    }

    res.status(200).json({
        data: usuario
    });
}

// PUT - Atualizar usuário
function atualizarUsuario(req, res) {
    const id = parseInt(req.params.id);

    const indice = usuarios.findIndex(user => user.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: "Usuário não encontrado"
        });
    }

    const { nome, email } = req.body;

    if (!nome) {
        return res.status(400).json({
            error: "O campo nome é obrigatório"
        });
    }

    if (!email) {
        return res.status(400).json({
            error: "O campo email é obrigatório"
        });
    }

    usuarios[indice].nome = nome;
    usuarios[indice].email = email;

    res.status(200).json({
        data: usuarios[indice]
    });
}

// DELETE - Excluir usuário
function excluirUsuario(req, res) {
    const id = parseInt(req.params.id);

    const indice = usuarios.findIndex(user => user.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: "Usuário não encontrado"
        });
    }

    usuarios.splice(indice, 1);

    res.status(200).json({
        data: {
            mensagem: "Usuário excluído com sucesso"
        }
    });
}

module.exports = {
    criarUsuario,
    listarUsuarios,
    buscarUsuarioPorId,
    atualizarUsuario,
    excluirUsuario
};