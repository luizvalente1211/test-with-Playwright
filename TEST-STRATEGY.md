# Test Strategy — Smart To-Do List

---

## 1. Análise de Risco

### Alto risco
- Geração de tarefas por IA (core do produto)
  - Dependência externa (OpenRouter)
  - Respostas inconsistentes
  - Latência variável
- Persistência de dados (SQLite)
  - Risco de inconsistência (ex: título vazio)
- API (contrato e validação)
  - Falta de validação backend

### Médio risco
- UX em listas grandes
- Duplicidade de tarefas
- Feedback visual

### Baixo risco
- Marcar como concluído
- Exclusão simples

---

## 2. Pirâmide de Testes

### Unitários
- Validação de campos (title)
- Regras de negócio (duplicidade)
- Parsing da resposta da IA

### Integração
- Integração API + banco (TypeORM)
- Fluxo de criação e persistência de tarefas
- Integração com provedor de IA (mockado)

### E2E (Cypress)
- Fluxo completo:
  - Criar tarefa manual
  - Gerar tarefas por IA
  - Marcar como concluída
  - Excluir tarefa
- Testes negativos:
  - Input inválido
  - API key ausente

### Contrato (API)
- Validar schema das requisições/respostas
- Garantir que API não aceita dados inválidos
- Testar PATCH com payload parcial

---

## 3. Processo de Qualidade

### Melhorias sugeridas

- Introduzir validação backend obrigatória
- Definir critérios claros para respostas da IA
- Implementar testes automatizados para fluxos críticos
- Adicionar testes de contrato na pipeline

### CI/CD

- Executar testes unitários e integração a cada PR
- Rodar E2E em ambiente de staging
- Bloquear merge com falhas críticas

### Observabilidade

- Logs estruturados para chamadas de IA
- Monitoramento de erros da API
- Métricas de uso da feature de IA

---

## 4. Estratégia para IA

- Mock da IA para testes previsíveis
- Testes exploratórios com inputs variados
- Validação de qualidade mínima do output
- Testes de fallback (timeout / erro)

---

## 5. Conexão com PRD

Os principais riscos identificados na aplicação estão diretamente relacionados a lacunas no PRD:

- Falta de validação de input/output da IA
- Ausência de regras de duplicidade
- Falta de definição de comportamento em falhas

Isso reforça a necessidade de envolver QA desde a fase de definição de requisitos.