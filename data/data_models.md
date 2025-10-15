# Modelos de Dados (Entidades)

Para o protótipo da Plataforma de Diagnóstico de Saúde com IA, utilizaremos os seguintes modelos de dados principais, que seriam mapeados para tabelas em um banco de dados como PostgreSQL ou coleções em MongoDB.

## 1. Usuário (`User`)

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | UUID/ObjectID | Identificador único do usuário. |
| `name` | String | Nome completo do usuário. |
| `email` | String | Email do usuário (único). |
| `password_hash` | String | Hash da senha para segurança. |
| `role` | Enum (user, doctor) | Define o tipo de acesso e funcionalidades. |
| `created_at` | Timestamp | Data de criação do registro. |

## 2. Sintoma (`Symptom`)

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | UUID/ObjectID | Identificador único do sintoma. |
| `name` | String | Nome do sintoma (ex: "Febre", "Dor de Cabeça"). |
| `description` | String | Descrição detalhada do sintoma. |

## 3. Diagnóstico (`Diagnosis`)

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | UUID/ObjectID | Identificador único do diagnóstico. |
| `user_id` | UUID/ObjectID | Referência ao usuário que realizou o diagnóstico. |
| `symptoms_input` | Array de Strings | Lista dos sintomas inseridos pelo usuário. |
| `suggested_condition` | String | Condição médica sugerida pelo modelo de IA. |
| `confidence_score` | Float | Pontuação de confiança do modelo (0.0 a 1.0). |
| `explanation` | String | Explicação do porquê a condição foi sugerida. |
| `timestamp` | Timestamp | Data e hora do diagnóstico. |

## 4. Clínica/Especialista (`ClinicOrSpecialist`)

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | UUID/ObjectID | Identificador único. |
| `name` | String | Nome da clínica ou do especialista. |
| `specialty` | String | Especialidade médica (ex: "Cardiologia", "Clínica Geral"). |
| `address` | String | Endereço completo. |
| `latitude` | Float | Coordenada de latitude para geolocalização. |
| `longitude` | Float | Coordenada de longitude para geolocalização. |
| `contact` | String | Telefone ou email de contato. |

---

Com esses modelos definidos, a próxima fase será a criação da estrutura do backend e a implementação dos primeiros endpoints.
