# Ordem de Implementação da API

Este documento define a ordem recomendada para construir as camadas da aplicação.

## 1. Fluxo de execução

Quando um cliente faz uma requisição, o fluxo da aplicação é:

```text
Request
   ↓
Route
   ↓
Controller
   ↓
Service
   ↓
Repository
   ↓
Prisma
   ↓
PostgreSQL
```

Exemplo:

```text
GET /api/people/1
        ↓
people.routes.ts
        ↓
people.controller.ts
        ↓
people.service.ts
        ↓
people.repository.ts
        ↓
Prisma
        ↓
PostgreSQL
        ↓
JSON Response
```

---

# 2. Ordem recomendada para implementar

Apesar de o fluxo da requisição começar pelo `Request`, a implementação deve ser feita preferencialmente **de baixo para cima**:

```text
1. PostgreSQL
      ↓
2. Prisma
      ↓
3. Repository
      ↓
4. Service
      ↓
5. Controller
      ↓
6. Route
```

O `Request` não é uma camada que precisa ser implementada. Ele representa a requisição recebida pelo servidor.

---

## 3. PostgreSQL

Primeiro definimos a estrutura dos dados.

Responsabilidades:

* Criar tabelas.
* Definir PKs.
* Definir FKs.
* Definir relacionamentos.
* Definir índices.
* Definir constraints.
* Definir tipos das colunas.

No projeto Star Wars:

```text
people
films
planets
species
starships
vehicles
```

E as tabelas intermediárias dos relacionamentos N:N.

---

## 4. Prisma

Depois configuramos o Prisma para representar o banco.

```text
prisma/
├── schema.prisma
└── migrations/
```

Fluxo:

```text
schema.prisma
      ↓
prisma migrate
      ↓
PostgreSQL
```

O Prisma será responsável por fornecer uma interface para a aplicação consultar e alterar o banco.

---

## 5. Repository

Depois criamos os repositories.

Responsabilidade:

> Ser a camada responsável pelo acesso aos dados.

Exemplo:

```ts
peopleRepository.findById(id)

peopleRepository.findMany()

peopleRepository.findFilms(personId)
```

O repository pode utilizar o Prisma internamente:

```text
Repository
    ↓
Prisma
    ↓
PostgreSQL
```

O restante da aplicação não precisa saber como a consulta foi feita.

---

## 6. Service

Depois implementamos os services.

Responsabilidade:

> Conter as regras e lógica da aplicação.
 
Exemplo:

```ts
peopleService.getPerson(id)
```

O service pode:

1. Receber o ID.
2. Pedir a pessoa ao repository.
3. Verificar se a pessoa existe.
4. Processar os dados necessários.
5. Retornar o resultado.

Fluxo:

```text
Service
   ↓
Repository
   ↓
Prisma
   ↓
PostgreSQL
```

O service **não deve depender do Fastify**.

---

## 7. Controller

Depois criamos os controllers.

Responsabilidade:

> Fazer a comunicação entre HTTP e a camada de aplicação.

O controller recebe:

```text
request
params
query
body
```

e chama o service.

Exemplo:

```text
HTTP Request
     ↓
Controller
     ↓
peopleService.getPerson(id)
     ↓
HTTP Response
```

O controller deve cuidar de coisas como:

* Status HTTP.
* Dados da requisição.
* Dados da resposta.
* Tratamento da entrada/saída HTTP.

Não deve fazer consultas diretamente no Prisma.

---

## 8. Route

Por último conectamos a rota ao controller.

Exemplo:

```text
GET /api/people/:id
```

A rota define:

```text
HTTP Method
URL
Schema
Controller
```

Fluxo:

```text
Route
  ↓
Controller
```

---

# 9. Estratégia de implementação

Não é recomendado implementar todas as entidades de uma vez.

Comece com uma pequena parte do sistema.

### Primeiro exemplo

Implementar:

```text
Planet
Person
```

Com o relacionamento:

```text
Planet 1 ───── N Person
```

Depois construir:

```text
GET /api/people/:id
```

Até conseguir executar:

```text
GET /api/people/1
```

e receber:

```json
{
  "id": 1,
  "name": "Luke Skywalker",
  "homeworld": {
    "id": 1,
    "name": "Tatooine"
  }
}
```

---

# 10. Primeiro vertical slice

Embora a implementação seja feita de baixo para cima, o objetivo deve ser construir uma funcionalidade completa.

### Banco

```text
planets
people
```

### Prisma

```text
Person
Planet
Person.homeworld
```

### Repository

```text
peopleRepository.findById()
```

### Service

```text
peopleService.getPerson()
```

### Controller

```text
peopleController.getPerson()
```

### Route

```text
GET /api/people/:id
```

Resultado:

```text
Client
  ↓
GET /api/people/1
  ↓
Route
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
Prisma
  ↓
PostgreSQL
```

Esse primeiro fluxo funcionando servirá como base para as próximas funcionalidades.

---

# 11. Ordem geral do projeto

Depois do primeiro fluxo, podemos evoluir nesta ordem:

```text
1. PostgreSQL
2. Prisma
3. People + Planets
4. Repository
5. Service
6. Controller
7. Routes
8. Testes
9. ETL da SWAPI
10. Films
11. Species
12. Starships
13. Vehicles
14. Relacionamentos N:N
15. Paginação
16. Filtros
17. Busca
18. Ordenação
19. Include de relacionamentos
20. Swagger/OpenAPI
21. Rate limiting
22. Cache/Redis
23. CI/CD
```

A ordem pode ser alterada conforme as necessidades do projeto, mas a regra principal permanece:

> **Construa primeiro a estrutura de dados, depois o acesso aos dados, depois a lógica, e finalmente a interface HTTP.**

---

# 12. Regra rápida para consultar durante o desenvolvimento

Quando estiver em dúvida sobre onde começar uma funcionalidade, pense:

```text
Preciso mudar os dados?
        ↓
    PostgreSQL
        ↓
Preciso representar isso no código?
        ↓
      Prisma
        ↓
Preciso consultar/salvar dados?
        ↓
    Repository
        ↓
Existe alguma regra de negócio?
        ↓
      Service
        ↓
Preciso lidar com HTTP?
        ↓
    Controller
        ↓
Preciso criar/alterar um endpoint?
        ↓
       Route
```

## Regra principal

**Fluxo da requisição:**

```text
Request → Route → Controller → Service → Repository → Prisma → PostgreSQL
```

**Ordem recomendada de implementação:**

```text
PostgreSQL → Prisma → Repository → Service → Controller → Route
```

Não é necessário criar todas as camadas de todas as entidades de uma vez. Prefira implementar uma funcionalidade pequena de ponta a ponta e, depois que ela estiver funcionando, expandir o sistema.
