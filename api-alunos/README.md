# API de Alunos e Escolas - .NET

## Configuração e Execução

### Pré-requisitos
- .NET 8 SDK ou superior
- Visual Studio ou Visual Studio Code

### Passos para Executar

1. Navegue até a pasta do projeto:
```bash
cd api-alunos
```

2. Restaure as dependências:
```bash
dotnet restore
```

3. Execute a API:
```bash
dotnet run
```

A API estará disponível em:
- HTTP: `http://localhost:5000`
- HTTPS: `https://localhost:5001`

O Swagger estará disponível em: `https://localhost:5001/swagger/ui.html`

## Endpoints da API

### Autenticação

#### POST `/api/auth/login`
Realiza login do usuário e retorna um token JWT.

**Body:**
```json
{
  "sNome": "TESTE",
  "sSenha": "123"
}
```

**Response (200):**
```json
{
  "bSucesso": true,
  "sToken": "eyJhbGc...",
  "sMensagem": "Login realizado com sucesso"
}
```

### Alunos

#### GET `/api/alunos`
Retorna lista de todos os alunos (requer autenticação).

#### GET `/api/alunos/{id}`
Retorna um aluno específico por ID (requer autenticação).

#### POST `/api/alunos`
Cria um novo aluno (requer autenticação).

**Body:**
```json
{
  "sNome": "João Silva",
  "dNascimento": "2005-03-15T00:00:00",
  "sCPF": "123.456.789-00",
  "sEndereco": "Rua A, 123",
  "sCelular": "(11) 98765-4321",
  "iCodEscola": 1
}
```

#### PUT `/api/alunos/{id}`
Atualiza um aluno existente (requer autenticação).

#### DELETE `/api/alunos/{id}`
Deleta um aluno (requer autenticação).

#### GET `/api/alunos/search/{searchTerm}`
Busca alunos por nome ou CPF (requer autenticação).

### Escolas

#### GET `/api/escolas`
Retorna lista de todas as escolas (requer autenticação).

#### GET `/api/escolas/{id}`
Retorna uma escola específica por ID (requer autenticação).

#### POST `/api/escolas`
Cria uma nova escola (requer autenticação).

**Body:**
```json
{
  "sDescricao": "Escola Municipal Básica"
}
```

#### PUT `/api/escolas/{id}`
Atualiza uma escola existente (requer autenticação).

#### DELETE `/api/escolas/{id}`
Deleta uma escola (requer autenticação).

#### GET `/api/escolas/search/{searchTerm}`
Busca escolas por descrição (requer autenticação).

## Credenciais de Teste

- **Usuário:** TESTE
- **Senha:** 123

## Notas

- Todos os dados são armazenados em memória (não persistem após reiniciar a aplicação)
- A API utiliza JWT para autenticação
- O token de autenticação é válido por 24 horas
