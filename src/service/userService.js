// Banco mock em memória
let users = []; // Array que vai armazenar os usuários enquanto a aplicação está rodando
let idCounter = 1; // Contador simples para gerar IDs incrementais

class UserService {
  // Retorna todos os usuários armazenados
  getAll() {
    return users;
  }

  // Busca um usuário pelo ID
  getById(id) {
    return users.find(user => user.id === id);
  }

  // Cria um novo usuário e adiciona no array
  create(userData) {
    if(!userData.name){
      throw new Error("O campo 'name' é obrigatorio.")
    }
    const newUser = { id: idCounter++, ...userData }; // Cria objeto com ID + dados recebidos
    users.push(newUser); // Salva no "banco" em memória
    return newUser; // Retorna o usuário criado
  }

  // Atualiza um usuário pelo ID
  update(id, userData) {
    const index = users.findIndex(user => user.id === id); // Procura o índice do usuário
    if (index === -1) return null; // Se não encontrou, retorna null

    users[index] = { ...users[index], ...userData }; // Atualiza os dados mantendo os antigos
    return users[index]; // Retorna o usuário atualizado
  }

  // Deleta um usuário pelo ID
  delete(id) {
    const index = users.findIndex(user => user.id === id); // Procura o índice do usuário
    if (index === -1) return false; // Se não achou, retorna false

    users.splice(index, 1); // Remove 1 usuário no índice encontrado
    return true; // Retorna true indicando que conseguiu excluir
  }
}

// Exporta uma instância da classe para ser usada no controller
module.exports = new UserService();
