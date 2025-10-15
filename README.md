# 🧠 HealthAI: Plataforma de Diagnóstico de Saúde com IA

## 🚀 Visão Geral do Projeto

O **HealthAI** é um protótipo de uma plataforma web inovadora projetada para auxiliar usuários a identificar possíveis condições médicas com base em sintomas relatados, utilizando a estrutura para integração futura de um modelo de Machine Learning (ML). Além do diagnóstico, a plataforma oferece recursos essenciais como geolocalização de clínicas e um dashboard administrativo para médicos.

Este projeto demonstra proficiência em desenvolvimento Full-Stack moderno, combinando um frontend reativo com um backend robusto e escalável.

### ✨ Funcionalidades Principais

| Funcionalidade | Descrição | Status no Protótipo |
| :--- | :--- | :--- |
| **Formulário Inteligente de Sintomas** | Interface para inserção de sintomas. | ✅ Implementado |
| **Sugestões de Diagnóstico com IA** | Recebe sugestões de condições e explicações. | ✅ Simulado (Pronto para ML real) |
| **Cadastro e Login** | Separação de perfis (Usuário e Médico). | ✅ Simulado (JWT/Sessão) |
| **Mapa com Clínicas Próximas** | Exibe especialistas e clínicas com base na localização. | ✅ Simulado (Dados em memória) |
| **Histórico de Consultas** | Armazena o histórico de diagnósticos do usuário. | ✅ Implementado |
| **Dashboard para Médicos** | Área administrativa com estatísticas e histórico de pacientes. | ✅ Implementado |

### 🛠️ Tecnologias Utilizadas

| Camada | Tecnologia | Descrição |
| :--- | :--- | :--- |
| **Frontend** | **React** | Biblioteca JavaScript para construção da interface de usuário. |
| **Estilização** | **Tailwind CSS** | Framework CSS utilitário para design rápido e responsivo. |
| **Backend** | **Node.js** | Ambiente de execução JavaScript no lado do servidor. |
| **Framework Web** | **Express** | Framework minimalista e flexível para construir a API RESTful. |
| **Comunicação** | **Axios** | Cliente HTTP para comunicação entre Frontend e Backend. |
| **Autenticação** | **JWT (Simulado)** | Estrutura para autenticação baseada em tokens. |
| **ML/IA** | **Lógica de Simulação** | Estrutura pronta para integração com TensorFlow.js ou APIs médicas. |

## 🏗️ Arquitetura do Projeto

O projeto segue uma arquitetura de microsserviços simples, separando o Frontend e o Backend em diretórios distintos, comunicando-se via API RESTful.

```
health-ai-platform/
├── backend/                  # Servidor Node.js/Express
│   ├── node_modules/
│   ├── src/
│   │   └── routes/           # Rotas da API (auth, diagnosis, location, doctor)
│   ├── .env.example          # Variáveis de ambiente
│   ├── index.js              # Arquivo principal do servidor
│   └── package.json
├── frontend/                 # Aplicação React/Vite
│   ├── node_modules/
│   ├── src/
│   │   ├── components/       # Componentes reutilizáveis (Navbar, Footer)
│   │   ├── pages/            # Páginas principais (Home, Diagnosis, Login, etc.)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js        # Configuração do proxy para o backend
└── README.md
```

## ⚙️ Configuração e Execução

### Pré-requisitos

*   Node.js (versão 18+)
*   npm (gerenciador de pacotes)

### 1. Configuração do Backend

1.  Navegue até o diretório `backend`:
    ```bash
    cd health-ai-platform/backend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Crie um arquivo `.env` na pasta `backend` e copie o conteúdo de `.env.example` para ele.
    ```bash
    cp .env.example .env
    ```
    > **Nota:** Para este protótipo, as variáveis de ambiente não são estritamente necessárias, mas o arquivo `.env` é essencial para um projeto real.

4.  Inicie o servidor:
    ```bash
    node index.js
    # O servidor estará rodando em http://localhost:5000
    ```

### 2. Configuração do Frontend

1.  Navegue até o diretório `frontend`:
    ```bash
    cd ../frontend
    ```
2.  Instale as dependências:
    ```bash
    npm install
    ```
3.  Inicie a aplicação React com Vite:
    ```bash
    npm run dev
    # A aplicação estará rodando em http://localhost:3000
    ```

**Certifique-se de que o Backend (porta 5000) esteja rodando antes de iniciar o Frontend (porta 3000).**

## 💡 Próximos Passos e Expansão

O projeto foi estruturado para ser facilmente expandido e transformado em uma aplicação de produção.

### 1. Implementação Real de IA/ML

O arquivo `backend/src/routes/diagnosisRoutes.js` contém a lógica de simulação. Para a implementação real:

*   **Opção 1 (TensorFlow.js):** Treine um modelo de classificação de sintomas e integre-o diretamente no Node.js ou no Frontend (se for um modelo leve).
*   **Opção 2 (API Externa):** Utilize uma API médica de diagnóstico (como a **Infermedica API**) ou crie um microserviço Python (Flask/Django) para hospedar seu modelo de ML e faça a chamada HTTP a partir do `diagnosisRoutes.js`.

### 2. Banco de Dados e Autenticação

*   **Banco de Dados:** Substitua as estruturas de dados em memória (arrays) no backend por uma conexão real com **PostgreSQL** ou **MongoDB**.
*   **Autenticação OAuth:** Implemente a estratégia de autenticação OAuth com bibliotecas como **Passport.js** no Node.js para Google e Facebook, utilizando as variáveis de ambiente já definidas no `.env.example`.

### 3. Geolocalização (Google Maps/OpenStreetMap)

*   No arquivo `frontend/src/pages/Clinics.jsx`, substitua a lista simulada de clínicas por uma chamada real a uma API de geolocalização (ex: **Google Maps Places API** ou **OpenStreetMap Nominatim**).
*   Utilize bibliotecas React como `react-google-maps` ou `react-leaflet` para renderizar um mapa interativo, exibindo os marcadores das clínicas.

---

**Autor:** Manus AI
**Licença:** MIT (Sugestão)
**Data:** Outubro de 2025
