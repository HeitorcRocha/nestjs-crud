# CMP2305 - API RESTful com NestJS

> Prova N1 — Tecnologia de Construção de Software II

API RESTful para gerenciamento de **Usuários**, **Perfis** e **Endereços**, desenvolvida com NestJS, Prisma ORM (SQLite) e documentação via Swagger.

---

## 🚀 Tecnologias

- [NestJS](https://nestjs.com/) — Framework Node.js
- [Prisma ORM](https://www.prisma.io/) — ORM com suporte a SQLite/PostgreSQL
- [Swagger / OpenAPI](https://swagger.io/) — Documentação da API
- [class-validator](https://github.com/typestack/class-validator) — Validação de DTOs
- TypeScript

---

## 📋 Pré-requisitos

- Node.js >= 18
- npm >= 9

---

## ⚙️ Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/nestjs-crud.git
cd nestjs-crud

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# O padrão usa SQLite — não é necessário nenhuma configuração extra

# 4. Execute as migrações do banco de dados
npx prisma migrate dev --name init_entities

# 5. Inicie a aplicação em modo desenvolvimento
npm run start:dev
```

---

## 📄 Documentação Swagger

Após iniciar a aplicação, acesse:

```
http://localhost:3000/api/docs
```

---

## 🗂️ Entidades e Relacionamentos

```
Profile (1) ──── (N) User (1) ──── (0..1) Address
```

### Profile
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| name | String | Nome único do perfil (ex: ADMIN, USER) |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

### User
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| email | String | Email único |
| password | String | Senha |
| name | String | Nome completo |
| profileId | UUID | FK para Profile |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

### Address
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | UUID | Identificador único |
| street | String | Rua/Avenida |
| number | Int | Número |
| city | String | Cidade |
| state | String | Estado |
| zipCode | String | CEP |
| userId | UUID | FK para User (único — relação 1:1) |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

---

## 🛣️ Rotas da API

### Profiles — `/profile`
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/profile` | Criar perfil |
| GET | `/profile` | Listar perfis |
| GET | `/profile/:id` | Buscar perfil por ID |
| PATCH | `/profile/:id` | Atualizar perfil |
| DELETE | `/profile/:id` | Remover perfil |

### Users — `/user`
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/user` | Criar usuário |
| GET | `/user` | Listar usuários (sem senha) |
| GET | `/user/:id` | Buscar usuário por ID |
| PATCH | `/user/:id` | Atualizar usuário |
| DELETE | `/user/:id` | Remover usuário (cascade no endereço) |

### Addresses — `/address`
| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/address` | Criar endereço |
| GET | `/address` | Listar endereços |
| GET | `/address/:id` | Buscar endereço por ID |
| PATCH | `/address/:id` | Atualizar endereço |
| DELETE | `/address/:id` | Remover endereço |

---

## 🧪 Ordem de Testes Sugerida

1. **Criar perfis**: `POST /profile` com `{ "name": "ADMIN" }` e `{ "name": "USER" }`
2. **Listar perfis**: `GET /profile` — copie um `id`
3. **Criar usuário**: `POST /user` com `email`, `password`, `name` e `profileId`
4. **Criar endereço**: `POST /address` com dados e `userId` do usuário criado
5. **Testar 1:1**: tente criar um segundo endereço para o mesmo usuário — retornará `409 Conflict`
6. **Listar usuários**: `GET /user` — observe que a senha **não** é retornada
7. **Atualizar usuário**: `PATCH /user/:id` com `{ "name": "Novo Nome" }`
8. **Remover endereço**: `DELETE /address/:id`
9. **Remover usuário**: `DELETE /user/:id` — o endereço relacionado é removido automaticamente (onDelete: Cascade)

---

## 🗄️ Usando PostgreSQL (opcional)

```bash
# No .env, substitua a DATABASE_URL:
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/nestjs_crud?schema=public"

# Com Docker:
docker run --name pg-nestjs -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=nestjs_crud -p 5432:5432 -d postgres

# Atualize o provider no prisma/schema.prisma:
# provider = "postgresql"

# Execute a migração:
npx prisma migrate dev --name init_entities
```

---

## 📁 Estrutura do Projeto

```
src/
├── app.module.ts
├── main.ts
├── prisma/
│   ├── prisma.module.ts   # Módulo global
│   └── prisma.service.ts  # Serviço de conexão
├── profile/
│   ├── dto/
│   │   ├── create-profile.dto.ts
│   │   └── update-profile.dto.ts
│   ├── profile.controller.ts
│   ├── profile.module.ts
│   └── profile.service.ts
├── user/
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   └── update-user.dto.ts
│   ├── user.controller.ts
│   ├── user.module.ts
│   └── user.service.ts
└── address/
    ├── dto/
    │   ├── create-address.dto.ts
    │   └── update-address.dto.ts
    ├── address.controller.ts
    ├── address.module.ts
    └── address.service.ts
prisma/
└── schema.prisma
```
