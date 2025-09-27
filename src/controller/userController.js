// Importa o service que contém a lógica de negócio
const userService = require('../service/userService');

class UserController {
  // Retorna todos os usuários
  getAll(req, res) {
    const users = userService.getAll(); // Pede ao service todos os usuários
    res.json(users); // Retorna em formato JSON
  }

  // Busca um usuário específico pelo ID
  getById(req, res) {
    const id = parseInt(req.params.id); // Pega o ID da URL e converte para número
    const user = userService.getById(id); // Chama o service para buscar o usuário

    if (!user) return res.status(404).json({ message: 'User not found' }); // Se não achou, retorna 404

    res.json(user); // Se achou, retorna o usuário
  }

  // Cria um novo usuário
  async create(req, res) {
  try {
    const userData = req.body;
    const newUser = await userService.create(userData); // usa await por boas práticas
    return res.status(201).json(newUser);
  } catch (error) {
    return res.status(400).json({ mensagem: error.message }); // corrigido: "mensagem"
  }
}


  // Atualiza um usuário existente
  update(req, res) {
    const id = parseInt(req.params.id); // Pega o ID da URL
    const userData = req.body; // Pega os dados do corpo da requisição

    const updatedUser = userService.update(id, userData); // Atualiza no service

    if (!updatedUser) return res.status(404).json({ message: 'User not found' }); // Se não existe, retorna 404

    res.json(updatedUser); // Retorna o usuário atualizado
  }

  // Deleta um usuário existente
  delete(req, res) {
    const id = parseInt(req.params.id); // Pega o ID da URL
    const deleted = userService.delete(id); // Pede ao service para deletar

    if (!deleted) return res.status(404).json({ message: 'User not found' }); // Se não achou, retorna 404

    res.status(204).send(); // 204 = No Content (apagado com sucesso, sem resposta no corpo)
  }
}

// Exporta uma instância do controller para ser usado nas rotas
module.exports = new UserController();
