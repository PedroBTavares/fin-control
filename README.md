# Controle de Despesas Pessoais

Aplicação de linha de comando (CLI), desenvolvida em **Node.js**, para gerenciamento de receitas e despesas pessoais. O sistema permite registrar movimentações financeiras, consultar o histórico e acompanhar o saldo disponível.

## Objetivo

Este projeto tem como principal objetivo praticar os conceitos de **Programação Orientada a Objetos (POO) em JavaScript**, especialmente classes, encapsulamento, campos privados, getters, setters, métodos estáticos e polimorfismo.

A aplicação também permite exercitar a manipulação de arquivos JSON e a interação com o terminal utilizando recursos nativos do Node.js.

## Funcionalidades

- Registrar receitas e despesas.
- Listar todas as movimentações.
- Consultar uma movimentação pelo identificador.
- Editar movimentações existentes.
- Excluir movimentações.
- Consultar resumo financeiro (total de receitas, despesas e saldo).
- Filtrar movimentações por tipo ou categoria.
- Armazenar e recuperar os dados em um arquivo JSON.

## Dados das movimentações

Cada movimentação possui as seguintes informações:

| Propriedade | Descrição |
|---|---|
| `id` | Identificador único da movimentação. |
| `description` | Descrição da operação financeira. |
| `value` | Valor da movimentação. |
| `category` | Categoria à qual a movimentação pertence. |
| `date` | Data em que a movimentação ocorreu. |
| `type` | Tipo da operação: receita ou despesa. |

## Regras de negócio

- O valor deve ser um número válido e maior que zero.
- A descrição não pode estar vazia.
- O tipo deve ser `REVENUE` ou `EXPENSE`.
- O identificador deve ser único e não pode ser alterado após a criação.
- O saldo deve ser calculado a partir das movimentações registradas.
- Movimentações excluídas não devem ser consideradas nos cálculos financeiros.

## Classes e responsabilidades

### `Movement`

Representa uma operação financeira individual.

Responsabilidades:
- Armazenar os dados da movimentação.
- Proteger propriedades internas por meio de campos privados.
- Validar informações durante a criação e alteração.
- Disponibilizar métodos para consultar e alterar informações.
- Permitir a conversão dos dados para um formato compatível com JSON.

### `FinancialControl`

Responsável por gerenciar as movimentações financeiras.

Responsabilidades:
- Adicionar e remover movimentações.
- Consultar movimentações pelo identificador.
- Listar e filtrar registros.
- Calcular receitas, despesas e saldo.

### `Storage`

Responsável pela persistência dos dados.

Responsabilidades:
- Ler os dados do arquivo JSON.
- Salvar as movimentações no arquivo.
- Reconstruir os objetos a partir dos dados recuperados.

## Conceitos praticados

- Classes e instâncias.
- Construtores e propriedades.
- Encapsulamento.
- Campos e métodos privados (`#`).
- Getters e setters.
- Validação de dados.
- Métodos estáticos (`static`).
- Polimorfismo.
- Manipulação de objetos e arrays.
- Serialização e desserialização de JSON.

## Tecnologias

- **Node.js:** ambiente de execução JavaScript.
- **JavaScript:** linguagem utilizada no desenvolvimento.
- **JSON:** formato de armazenamento dos dados.
- **Node.js `fs`:** leitura e escrita de arquivos.

Não são utilizadas bibliotecas externas ou bancos de dados.

## Execução

É necessário ter o [Node.js](https://nodejs.org/) instalado.

Clone o repositório:

```bash
git clone https://github.com/PedroBTavares/fin-control
```

Entre na pasta do projeto:

```bash
cd fin-control
```

Execute a aplicação:

```bash
node src/index.js
```

## Estrutura

```text
controle-despesas/
├── src/
│   ├── models/
│   │   └── Movement.js
│   ├── services/
│   │   └── FinancialControl.js
│   ├── storage/
│   │   └── Storage.js
│   └── index.js
├── data/
│   └── movements.json
├── .gitignore
├── package.json
└── README.md
```

A estrutura é apenas uma sugestão inicial e poderá ser adaptada durante o desenvolvimento.

## Persistência dos dados

As movimentações serão armazenadas localmente em um arquivo JSON dentro da pasta `data/`.

Os dados deverão ser carregados quando a aplicação iniciar e atualizados sempre que ocorrer uma operação que modifique os registros.

## Escopo do projeto

Este projeto é um exercício de fixação de conceitos de JavaScript e POO.

Não faz parte do escopo:

- API HTTP ou comunicação com frontend.
- Banco de dados.
- Autenticação de usuários.
- Deploy ou hospedagem.
- Interface gráfica.

---

**Projeto desenvolvido para fins educacionais e prática de programação com JavaScript e Node.js.**