# Sistema de Gerenciamento de Espaços Compartilhados

Este projeto implementa um sistema completo de gerenciamento e agendamento de espaços compartilhados, seguindo uma arquitetura moderna Full Stack (MERN: MongoDB, Express, React, Node.js).

## 🎯 Requisitos e Funcionalidades Implementadas

O projeto atende a todos os requisitos funcionais e de qualidade, com foco especial nas regras de negócio e na arquitetura limpa:

### 1. Regra de Negócio Crítica (Prevenção de Conflito)

- **Validação de Reserva:** O sistema garante que um espaço não possa ser reservado se o horário solicitado já estiver ocupado por outra reserva. A validação é realizada no **Backend** (API), protegendo a integridade dos dados.

### 2. Autenticação e Autorização (JWT)

- **Clientes:** Podem se registrar, fazer login, visualizar a agenda completa e criar novas reservas.
- **Administradores:** Têm acesso ao painel `/admin`, que permite o **CRUD completo** (Criação, Leitura, Atualização e Deleção) de Espaços.
- **Rotas Protegidas:** O acesso ao `/admin` e às rotas de criação/edição de espaços são protegidos por tokens JWT.

### 3. Frontend (React)

- **Agenda Interativa:** Utiliza `react-big-calendar` para visualização e agendamento por seleção de slot.
- **Filtros:** A agenda permite filtrar eventos por Tipo de Espaço.
- **Qualidade do Código:** O código React foi revisado e está **100% livre de avisos do ESLint** (`no-unused-vars`, `react-hooks/set-state-in-effect`, etc.), seguindo as boas práticas dos Hooks (ex: separação do `useAuth` e lógica de `useEffect`).

---

## ⚙️ Instruções de Instalação e Execução

Siga estes passos para configurar e rodar o projeto localmente.

### Pré-requisitos

- Node.js (versão LTS recomendada)
- MongoDB (rodando localmente ou acesso a um cluster online)

### 1. Configuração do Backend (API)

```bash
cd sistema-gerenciamento-espacos/server
npm install
```
