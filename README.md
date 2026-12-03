# Projeto P1 — API Node.js / Express / TypeORM

API REST desenvolvida com **Node.js**, **Express**, **TypeORM** e **MySQL**, seguindo o diagrama do banco de dados do projeto.

## Tecnologias

- Node.js + Express 5
- TypeORM (Entities, Migrations)
- MySQL (`mysql2`)
- dotenv (variáveis de ambiente)
- bcryptjs (criptografia de senha)

## Estrutura do projeto

```
src/
├── config/
│   └── data-source.js        # Configuração da conexão (TypeORM DataSource)
├── models/                   # Classes de domínio (Situation, User, Product...)
├── entities/                 # Mapeamento das tabelas (EntitySchema do TypeORM)
├── migrations/               # Criação das tabelas do banco
├── seeds/                    # Dados iniciais do banco
├── services/
│   └── PaginationService.js  # Paginação das listagens
├── controllers/              # CRUD de cada recurso
├── middlewares/
│   └── errorHandler.js       # Tratamento global de erros
├── utils/                    # AppError e funções de validação
├── routes/
│   └── index.js              # Rotas da API
├── app.js                    # Configuração do Express
└── server.js                 # Inicialização do servidor
```

## Banco de dados

| Tabela               | Campos                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------- |
| `situations`         | id, nameSituation, createdAt, updatedAt                                                      |
| `users`              | id, name, email, password, recoverPassword, situationId (FK), createdAt, updatedAt          |
| `product_categories` | id, name, createdAt, updatedAt                                                               |
| `product_situations` | id, name, createdAt, updatedAt                                                               |
| `products`           | id, name, slug, description, price, productSituationId (FK), productCategoryId (FK), createdAt, updatedAt |
| `migrations`         | id, timestamp, name (criada automaticamente pelo TypeORM)                                    |

## Como executar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo `.env.example` para `.env` e ajuste os dados do seu MySQL:

   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASS=
   DB_NAME=banco_p1
   ```

3. Crie o banco de dados no MySQL:

   ```sql
   CREATE DATABASE banco_p1 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. Execute as migrations e as seeds:

   ```bash
   npm run migration:run
   npm run seed
   ```

5. Inicie a API:

   ```bash
   npm run dev     # desenvolvimento (nodemon)
   npm start       # produção
   ```

A API ficará disponível em `http://localhost:3000/api`.

## Scripts

| Script                                          | Descrição                              |
| ----------------------------------------------- | -------------------------------------- |
| `npm run dev`                                   | Inicia o servidor com nodemon          |
| `npm start`                                     | Inicia o servidor                      |
| `npm run migration:run`                         | Executa as migrations pendentes        |
| `npm run migration:revert`                      | Desfaz a última migration              |
| `npm run migration:show`                        | Lista as migrations e seu status       |
| `npm run migration:create -- src/migrations/Nome` | Cria uma nova migration                |
| `npm run seed`                                  | Popula o banco com dados iniciais      |

## Rotas

Todos os recursos possuem CRUD completo:

| Método | Rota                 | Descrição                    |
| ------ | -------------------- | ---------------------------- |
| GET    | `/api/<recurso>`     | Lista com paginação          |
| GET    | `/api/<recurso>/:id` | Busca por ID                 |
| POST   | `/api/<recurso>`     | Cadastra                     |
| PUT    | `/api/<recurso>/:id` | Edita (envie só o que mudar) |
| DELETE | `/api/<recurso>/:id` | Exclui                       |

Recursos: `situations`, `users`, `product-categories`, `product-situations`, `products`.

### Paginação

As listagens aceitam `?page=` e `?limit=` (padrão: página 1, 10 itens; máximo 100):

```
GET /api/products?page=2&limit=5
```

```json
{
  "data": [ ... ],
  "pagination": {
    "page": 2,
    "limit": 5,
    "total": 12,
    "lastPage": 3,
    "prevPage": 1,
    "nextPage": 3
  }
}
```

### Exemplos de corpo (JSON)

```json
// POST /api/users
{ "name": "Fulano", "email": "fulano@email.com", "password": "123456", "situationId": 1 }

// POST /api/products  (slug é opcional: se não enviado, é gerado a partir do nome)
{ "name": "Mouse Gamer", "description": "Mouse RGB", "price": 129.9, "productSituationId": 1, "productCategoryId": 1 }
```

A senha é armazenada criptografada (bcrypt) e nunca é retornada pela API.

## Postman

Importe o arquivo `postman_collection.json` no Postman. A variável `baseUrl` já vem configurada como `http://localhost:3000/api`.

## Seeds

Usuários criados pela seed (senha `123456`): `admin@email.com`, `maria@email.com`, `joao@email.com`.
