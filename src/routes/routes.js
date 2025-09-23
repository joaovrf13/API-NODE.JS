const express = require('express'); // Importa o Express
const router = express.Router(); // Cria um objeto de rotas
const userController = require('../controller/userController'); // Importa o controller

// Define as rotas chamando os métodos do controller
router.get('/', userController.getAll); // GET /users → lista todos
router.get('/:id', userController.getById); // GET /users/:id → busca por ID
router.post('/', userController.create); // POST /users → cria usuário
router.put('/:id', userController.update); // PUT /users/:id → atualiza usuário
router.delete('/:id', userController.delete); // DELETE /users/:id → deleta usuário

// Exporta as rotas para serem usadas no app
module.exports = router;
