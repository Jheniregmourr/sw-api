# Arquitetura — Responsabilidades das Camadas

Este documento define a responsabilidade de cada camada da aplicação e deve ser consultado antes de adicionar lógica em uma camada.

## Fluxo da aplicação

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

---

## Routes

**Responsabilidade:** definir os endpoints da API.

Cuida de:

* Definir método HTTP e URL.
* Associar uma rota ao controller.
* Configurar middlewares/hooks específicos da rota.
* Configurar schemas da requisição e resposta.

Não deve:

* Conter regra de negócio.
* Fazer consultas diretamente no banco.
* Conter lógica complexa.

Exemplo:

```ts
GET /api/people/:id
```

---

## Controllers

**Responsabilidade:** lidar com a camada HTTP.

Cuida de:

* Receber `request`.
* Ler `params`, `query`, `body` e `headers`.
* Chamar o service apropriado.
* Definir status HTTP.
* Retornar a resposta.

Não deve:

* Fazer consultas diretamente no Prisma.
* Conter regras de negócio.
* Conhecer detalhes de SQL/PostgreSQL.

Fluxo:

```text
Request → Controller → Service → Response
```

---

## Services

**Responsabilidade:** conter as regras e lógica da aplicação.

Cuida de:

* Executar regras de negócio.
* Coordenar diferentes repositories.
* Validar regras que não pertencem ao schema HTTP.
* Coordenar operações que envolvem múltiplos dados.
* Decidir o que deve acontecer em cada situação.

Não deve:

* Depender diretamente do `request` ou `reply` do Fastify.
* Controlar status HTTP.
* Fazer SQL diretamente.

Exemplo:

```text
peopleService.getPerson(id)
```

pode:

1. Buscar a pessoa.
2. Verificar se ela existe.
3. Buscar o planeta natal.
4. Montar os dados necessários.
5. Retornar o resultado.

---

## Repositories

**Responsabilidade:** acesso e persistência dos dados.

Cuida de:

* Consultar o banco.
* Inserir dados.
* Atualizar dados.
* Remover dados.
* Executar queries através do Prisma.
* Buscar relacionamentos no banco.

Exemplos:

```ts
peopleRepository.findById(id)

peopleRepository.findMany()

peopleRepository.create(data)
```

Não deve:

* Conhecer HTTP.
* Definir status codes.
* Conter regras de negócio.
* Saber detalhes sobre `request` ou `reply`.

---

## Schemas

**Responsabilidade:** validar e definir o formato dos dados.

Cuida de:

* Validar `params`.
* Validar `query`.
* Validar `body`.
* Definir o formato das respostas.
* Garantir tipos e formatos esperados.

Exemplo:

```text
GET /api/people/:id

id → deve ser um identificador válido
```

Não deve:

* Consultar o banco.
* Executar regras de negócio.
* Fazer operações de persistência.

---

## Database

**Responsabilidade:** configuração e acesso ao Prisma.

Cuida de:

* Instanciar/configurar o Prisma Client.
* Centralizar a conexão com o banco.
* Configurações relacionadas ao banco.

O modelo das tabelas fica em:

```text
prisma/schema.prisma
```

As alterações estruturais do banco ficam em:

```text
prisma/migrations/
```

---

## Scripts / ETL

**Responsabilidade:** processos executados fora do fluxo normal da API.

No projeto, será utilizado principalmente para importar os dados da SWAPI.

Fluxo:

```text
SWAPI
  ↓
Download
  ↓
Validação
  ↓
Transformação
  ↓
Resolução dos relacionamentos
  ↓
Upsert
  ↓
PostgreSQL
```

O ETL não deve depender dos controllers da API.

---

## Tests

Os testes devem verificar o comportamento da aplicação.

### Unit

Testam partes isoladas:

```text
Service
Utils
Regras de negócio
```

### Integration

Testam a integração entre componentes:

```text
Service
Repository
Prisma
PostgreSQL
```

### E2E

Testam o fluxo completo:

```text
HTTP Request
    ↓
Route
    ↓
Controller
    ↓
Service
    ↓
Repository
    ↓
Database
    ↓
HTTP Response
```

---

# Regra rápida para decidir onde colocar algo

Quando surgir uma dúvida, pergunte:

| Pergunta                                             | Camada      |
| ---------------------------------------------------- | ----------- |
| Qual endpoint/URL será chamado?                      | Route       |
| Preciso lidar com HTTP?                              | Controller  |
| Existe uma regra da aplicação?                       | Service     |
| Preciso acessar o banco?                             | Repository  |
| Preciso validar formato/tipo dos dados?              | Schema      |
| É configuração do banco/Prisma?                      | Database    |
| É um processo de importação ou script externo à API? | Scripts/ETL |

## Regra principal

> **Cada camada deve conhecer apenas o que precisa conhecer para cumprir sua responsabilidade.**

Evite colocar lógica de uma camada em outra apenas porque é mais rápido.

Exemplo:

```text
❌ Controller → Prisma → Database

✅ Controller → Service → Repository → Prisma → Database
```

O objetivo dessa separação não é criar mais arquivos, mas **manter as responsabilidades claras e facilitar manutenção, testes e evolução do projeto**.
