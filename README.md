# Flyfar

Protótipo de uma plataforma web para gestão de viagens corporativas: viagens, itinerários, reservas, despesas e documentos em um só lugar.

![Painel do Flyfar com métricas de gastos, viagens e aprovações](docs/painel.png)

## O que faz

O Flyfar reúne em uma única interface as informações de uma viagem a trabalho, que costumam ficar espalhadas entre e-mails, planilhas e comprovantes.

Criei este projeto para consolidar, na prática, o que venho aprendendo em desenvolvimento web.

| Página | O que dá para fazer |
|---|---|
| **Painel** | Ver o gasto total, as viagens cadastradas e as despesas pendentes |
| **Viagens** | Cadastrar, excluir, buscar e filtrar por situação |
| **Itinerário** | Organizar eventos por dia e exportar tudo em JSON |
| **Hospedagem** | Registrar e excluir reservas de hotel |
| **Transporte** | Registrar e excluir voos e outros deslocamentos |
| **Despesas** | Lançar gastos e acompanhar os totais aprovado e pendente |
| **Documentos** | Guardar dados de passaportes, vistos e seguros |
| **Configurações** | Editar o perfil e as preferências de viagem |

## Tecnologias

- **Interface:** React 18 e React Router 6
- **Estilo:** Tailwind CSS 3 e ícones Lucide
- **API simulada:** json-server, com os dados em `db.json`
- **Build:** Vite 5

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 18 ou superior.

```bash
git clone https://github.com/EnzoGabrielPereira/Flyfar.git
cd Flyfar
npm install
npm run dev:full
```

O último comando inicia a interface em `http://localhost:3000` e a API em `http://localhost:3001`. Sem a API, as páginas abrem vazias.

O que você cadastra ou exclui fica gravado no `db.json`. Para voltar aos dados originais, use `git restore db.json`.

## Como funciona

```text
Página → hook → src/services/api.js → json-server → db.json
```

- **Páginas** (`src/pages`): cuidam da exibição.
- **Hooks** (`src/hooks`): cada área tem o seu, com os dados, os formulários e as ações.
- **Cliente da API** (`src/services/api.js`): concentra todas as requisições, o que facilita trocar o json-server por um back-end real.
- **Animações** (`src/components/reactbits`): componentes inspirados no React Bits.

## Limitações

Este é um projeto de estudo, com dados fictícios:

- O login é só uma demonstração: não valida a conta nem protege as páginas.
- Parte do painel usa valores fixos, como os gastos por categoria e os destinos em destaque.
- O filtro de período do painel ainda não altera os números.
- A emissão de voucher de hotel é simulada.

## O que aprendi

- **React:** construir a interface com componentes, páginas e hooks.
- **Vite:** configurar o ambiente de desenvolvimento e gerar o build.
- **Tailwind CSS:** estilizar as telas com classes utilitárias.

## Próximos passos

- [ ] Criar um back-end com banco de dados e autenticação
- [ ] Calcular todos os números do painel a partir dos dados
- [ ] Exportar o itinerário em PDF
- [ ] Publicar uma demonstração online

## Autor

Feito por [Enzo Gabriel Pereira](https://github.com/EnzoGabrielPereira).
