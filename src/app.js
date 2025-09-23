const express = require('express'); // Importa o Express
const app = express(); // Cria a aplicação
const userRoutes = require('./routes/routes'); // Importa as rotas de usuários

app.use(express.json()); // Middleware para interpretar JSON no body
app.use('/users', userRoutes); // Todas as rotas de usuário ficam em /users

const PORT = 3000; // Porta do servidor
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`); // Mensagem quando o servidor inicia
});
