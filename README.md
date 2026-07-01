# Sistema de Gerenciamento de Clientes (Fullstack)

Este é um projeto fullstack desenvolvido para o cadastro e exclusão de clientes em tempo real. O projeto utiliza uma arquitetura monorepo, contendo o front-end e o back-end na mesma estrutura de pastas.

## 🚀 Tecnologias Utilizadas

### Front-end
- **React** (v19) com **TypeScript**
- **Tailwind CSS** para estilização
- **Axios** para requisições HTTP
- **React Icons** para os ícones da interface

### Back-end
- **Node.js** com **TypeScript**
- **Fastify** (Framework web de alta performance)
- **Prisma ORM** para integração com o banco de dados
- **@fastify/cors** para liberação de acessos do front-end

---

## 🛠️ Como Rodar o Projeto Localmente

Antes de começar, certifique-se de ter o **Node.js** instalado em sua máquina.

### 1. Clonar o repositório


### 2. Configurar e rodar o Back-end
Abra um terminal na pasta do back-end:
```bash
# Entrar na pasta
cd back-end

# Instalar as dependências
npm install

# Configurar o banco de dados (Prisma)
npx prisma generate
npx prisma db push

# Iniciar o servidor de desenvolvimento
npm run dev
```
*O servidor backend estará rodando em `http://localhost:3333`.*

### 3. Configurar e rodar o Front-end
Abra um novo terminal na pasta do front-end:
```bash
# Entrar na pasta
cd front-end

# Instalar as dependências
npm install

# Iniciar a aplicação React (Vite)
npm run dev
```
*A aplicação estará disponível em `http://localhost:5173`.*

---

## 📝 Funcionalidades Desenvolvidas

- [x] Listagem automatizada de clientes cadastrados no banco de dados.
- [x] Cadastro de novos clientes via formulário com validação de campos nativa.
- [x] Exclusão de clientes em tempo real clicando no ícone da lixeira.
- [x] Tratamento de tipagem moderna utilizando os padrões atualizados do React (`SubmitEvent`).
- [x] Configuração de políticas de CORS no Fastify para permitir requisições seguras.
