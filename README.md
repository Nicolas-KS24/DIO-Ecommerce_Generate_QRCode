# 🛠️ E-Commerce Utility Kit (QR Code & Password Generator)

Desafio de projeto focado na criação de um kit de ferramentas utilitárias CLI (Interface de Linha de Comando) para e-commerces. O projeto original, escrito em JavaScript funcional, foi totalmente refatorado utilizando **TypeScript** e padronizado sob o padrão arquitetural **MVC/MVP (Model-View-Controller/Presenter)** para garantir legibilidade, desacoplamento e facilidade de manutenção.

---

## 🏗️ Nova Arquitetura do Sistema

Para tornar o utilitário robusto e extensível para novas funcionalidades futuras, o ecossistema foi modularizado com uma separação clara de responsabilidades:

```text
src/
├── config/         # Validação e tipagem estrita do arquivo .env utilizando Zod.
├── services/       # Camada de lógica de negócios (geração de QR Code e algoritmos de senhas).
├── view/           # Camada de interface puramente visual (exibição de cabeçalhos e formatação de saídas).
├── controllers/    # Maestro do fluxo, orquestrando as perguntas (Inquirer) e coordenando as ações.
└── index.ts        # Ponto de entrada limpo e tratamento de interrupções globais (Ctrl+C).

```

---

## 🚀 Melhorias de Engenharia Implementadas

Além da migração obrigatória para TypeScript, o projeto recebeu melhorias profundas em relação ao código base:

1. **Substituição pelo `@inquirer/prompts`:** O sistema de menus baseado em esquemas estáticos e callbacks antigos foi substituído por uma interface moderna e assíncrona baseada em `async/await`, permitindo navegação por setas do teclado e validação inline dinâmica.
2. **Infraestrutura Segura com Zod:** As variáveis de ambiente do arquivo `.env` são parseadas e validadas imediatamente na inicialização. Strings como `"true"` ou `"false"` são convertidas em booleanos legítimos, impedindo falhas silenciosas na aplicação.
3. **Algoritmo de Senhas Corrigido (Fisher-Yates Shuffling):** O gerador antigo não garantia que a senha conteria pelo menos um caractere de cada categoria ativa no `.env`. O novo algoritmo assegura matematicamente a presença dos tipos escolhidos e embaralha o resultado de forma criptograficamente segura.
4. **Isolamento da Camada View:** O controlador não gerencia mais strings estéticas ou limpezas de tela via `console.log`. Essa responsabilidade foi delegada para funções dedicadas na camada visual (`view/`), facilitando mudanças visuais futuras no terminal.

---

## 🛠️ Tecnologias Utilizadas

* **Linguagem:** TypeScript (Ambiente rígido com `"strict": true` e `"noUncheckedIndexedAccess": true`).
* **Runtime:** Node.js configurado com ES Modules nativos (`"type": "module"` e resolução `nodenext`).
* **Bibliotecas Principais:**
* `@inquirer/prompts` (Prompts modernos e interativos).
* `zod` (Validação de esquemas e tipagem estrita de ambiente).
* `chalk` (Estilização de cores no terminal).
* `qrcode-terminal` (Geração de QR Codes diretamente no console).


* **Execução:** Configurado nativamente com **`tsx`** (TypeScript Execute).

---

## 🏃 Como Instalar e Rodar

1. Certifique-se de que possui o **Node.js** instalado na sua máquina.
2. Crie e configure o seu arquivo `.env` na raiz do projeto (conforme as chaves do gerador de senhas).
3. Instale todas as dependências necessárias para a aplicação:
```bash
npm install

```


4. Execute o utilitário em tempo de execução:
```bash
npm start

```


5. (Opcional) Para compilar os arquivos e gerar código JavaScript puro em `./dist`:
```bash
npm run build

```