# Space Hub

Sistema completo de gerenciamento e agendamento de espaços compartilhados desenvolvido com arquitetura Full Stack moderna utilizando MERN Stack (MongoDB, Express.js, React(Vite), Node.js).

## Sobre o Projeto

Space Hub é uma aplicação web que permite o gerenciamento eficiente de espaços compartilhados através de um sistema de reservas inteligente. O sistema implementa regras de negócio robustas para prevenir conflitos de agendamento e oferece diferentes níveis de acesso para usuários e administradores.

## Funcionalidades Principais

### Sistema de Autenticação
- Registro e login de usuários com autenticação JWT
- Controle de acesso baseado em papéis (clientes e administradores)
- Rotas protegidas com validação de tokens

### Gerenciamento de Reservas
- Visualização de agenda completa com calendário interativo
- Criação de reservas através de seleção de slots
- Validação automática para prevenir conflitos de horários
- Filtragem de eventos por tipo de espaço

### Painel Administrativo
- CRUD completo de espaços (Criar, Ler, Atualizar, Deletar)
- Acesso exclusivo para administradores
- Gerenciamento centralizado de todos os recursos

### Regras de Negócio
- **Prevenção de Conflitos**: O sistema garante que nenhum espaço possa ser reservado se o horário solicitado já estiver ocupado
- **Validação no Backend**: Todas as regras de negócio críticas são validadas no servidor para garantir integridade dos dados

## Tecnologias Utilizadas

### Frontend
- **React**: Biblioteca para construção da interface
- **React Big Calendar**: Componente de calendário interativo para visualização e agendamento
- **React Router**: Gerenciamento de rotas e navegação
- **Axios**: Cliente HTTP para comunicação com a API

### Backend
- **Node.js**: Ambiente de execução JavaScript
- **Express.js**: Framework web para construção da API REST
- **MongoDB**: Banco de dados NoSQL para persistência de dados
- **Mongoose**: ODM para modelagem de dados MongoDB
- **JWT (JSON Web Tokens)**: Autenticação e autorização


## Requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão LTS recomendada - v14 ou superior)
- **MongoDB** (rodando localmente ou acesso a um cluster)
- **npm** ou **yarn** como gerenciador de pacotes

## Instalação e Configuração

### 1. Clone o Repositório

```bash
git clone https://github.com/tulio1057/Space-Hub.git
cd Space-Hub
```

### 2. Configuração do Backend

```bash
cd server
npm install
```

Crie um arquivo `.env` na pasta `server` com as seguintes variáveis:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/space-hub
JWT_SECRET=seu_segredo_jwt_aqui
NODE_ENV=development
```

Inicie o servidor:

```bash
npm start
```

O servidor estará rodando em `http://localhost:5000`

### 3. Configuração do Frontend

Em outro terminal:

```bash
cd client
npm install
```

Crie um arquivo `.env` na pasta `client`:

```env
VITE_API_URL=http://localhost:5000/api
```

Inicie a aplicação React:

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`

## Scripts Disponíveis

### Backend (server/)

```bash
npm start          # Inicia o servidor em modo de produção
npm run dev        # Inicia o servidor em modo de desenvolvimento com nodemon
npm test           # Executa os testes
```

### Frontend (client/)

```bash
npm start          # Inicia o servidor de desenvolvimento
npm run build      # Cria a build de produção
npm test           # Executa os testes
npm run eject      # Ejeta a configuração do Create React App (irreversível)
```

## Uso

### Como Cliente

1. Acesse a aplicação e registre-se como novo usuário
2. Faça login com suas credenciais
3. Navegue pelo calendário para visualizar espaços disponíveis
4. Clique em um slot de horário para criar uma nova reserva
5. Utilize os filtros para encontrar espaços específicos por tipo

### Como Administrador

1. Faça login com credenciais de administrador
2. Acesse o painel administrativo através da rota `/admin`
3. Gerencie espaços: adicione, edite ou remova espaços conforme necessário
4. Visualize todas as reservas do sistema

## Estrutura da API

### Endpoints de Autenticação

```
POST /api/auth/register    # Registro de novo usuário
POST /api/auth/login       # Login de usuário
GET  /api/auth/me          # Obter usuário autenticado
```

### Endpoints de Espaços

```
GET    /api/spaces         # Listar todos os espaços
GET    /api/spaces/:id     # Obter espaço específico
POST   /api/spaces         # Criar novo espaço (admin)
PUT    /api/spaces/:id     # Atualizar espaço (admin)
DELETE /api/spaces/:id     # Deletar espaço (admin)
```

### Endpoints de Reservas

```
GET    /api/bookings       # Listar todas as reservas
POST   /api/bookings       # Criar nova reserva
GET    /api/bookings/:id   # Obter reserva específica
DELETE /api/bookings/:id   # Cancelar reserva
```

## Qualidade do Código

O projeto segue as melhores práticas de desenvolvimento:

- Código React 100% livre de avisos do ESLint
- Separação adequada de responsabilidades com hooks customizados
- Uso correto de `useEffect` sem violações de regras
- Validação de dados no backend
- Tratamento de erros consistente
- Código modular e reutilizável

### Problemas Comuns

**Erro de conexão com MongoDB**
```
Verifique se o MongoDB está rodando e se a URI no .env está correta
```

**Porta já em uso**
```
Altere a porta no arquivo .env ou encerre o processo usando a porta
```

**Erro de CORS**
```
Verifique se o VITE_API_URL está configurado corretamente no frontend
```

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## Autor

**Túlio José**

- GitHub: [@tulio1057](https://github.com/tulio1057)
---

Desenvolvido com dedicação para facilitar o gerenciamento de espaços compartilhados.