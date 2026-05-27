# Projeto DevOps - Na Prática

## 1. Descrição do Projeto

O projeto TaskFlow API consiste em uma API REST desenvolvida em Node.js, Express e TypeScript, com o objetivo de permitir o gerenciamento de tarefas. A aplicação possui funcionalidades básicas como criação, listagem, atualização e remoção de tarefas.

O objetivo principal do projeto é aplicar práticas DevOps, incluindo versionamento de código, integração contínua, execução de testes automatizados e provisionamento de infraestrutura como código.

Repositório: [Clique aqui para ir ao repo ↗](https://github.com/gabpkg/taskflow-api)

## 2. Objetivos

- Criar um projeto versionado no GitHub.
- Configurar um pipeline de integração contínua usando GitHub Actions.
- Automatizar a execução de testes.
- Garantir que o código seja validado a cada push ou pull request.
- Criar scripts de infraestrutura como código usando Terraform.

## 3. Requisitos do Projeto

### Requisitos funcionais

- Permitir o cadastro de tarefas.
- Permitir a listagem de tarefas.
- Permitir a atualização de tarefas.
- Permitir a remoção de tarefas.

### Requisitos não funcionais

- O código deve estar versionado no GitHub.
- O projeto deve possuir testes automatizados.
- O pipeline de CI deve executar instalação, testes e build.
- A infraestrutura deve ser descrita por meio de scripts Terraform.

## 4. Plano de Integração Contínua

O pipeline de integração contínua será executado automaticamente sempre que houver um push ou pull request para a branch main.

As etapas do pipeline são:

1. Baixar o código-fonte do repositório.
2. Configurar o ambiente Node.js.
3. Instalar as dependências do projeto.
4. Executar a verificação de lint.
5. Executar os testes automatizados.
6. Gerar o build da aplicação.

Essa automação permite identificar erros rapidamente, garantindo maior qualidade e segurança no processo de desenvolvimento.

## 5. Especificação da Infraestrutura

A infraestrutura será definida utilizando Terraform. Para esta fase, será provisionado um bucket S3 na AWS, que poderá ser utilizado futuramente para armazenar artefatos, arquivos estáticos ou evidências do processo de build.

A infraestrutura contém:

- Provider AWS.
- Região configurável.
- Bucket S3.
- Bloqueio de acesso público no bucket.
- Output com o nome do bucket criado.

## 6. Pipeline de CI Configurado

O pipeline foi configurado com GitHub Actions no arquivo:

- [ci.yml ↗](.github/workflows/ci.yml)

Ele executa automaticamente as etapas de instalação, lint, testes e build.

## 7. Scripts de Infraestrutura como Código

Os scripts Terraform estão localizados na pasta infra/ do repositório:

- [main.tf ↗](infra/main.tf)
- [variables.tf ↗](infra/variables.tf)
- [outputs.tf ↗](infra/outputs.tf)

Esses arquivos descrevem os recursos necessários para o provisionamento inicial da infraestrutura.

## 8. Testes Automatizados

Os testes automatizados foram implementados utilizando Jest e Supertest. Eles validam os principais endpoints da API, garantindo que a aplicação funcione corretamente antes da integração do código na branch principal.

## 9. Conclusão

A primeira fase do projeto permitiu aplicar conceitos fundamentais de DevOps, como integração contínua, automação de testes e infraestrutura como código. Com isso, o projeto passa a possuir uma base mais confiável, automatizada e preparada para futuras etapas de entrega contínua.