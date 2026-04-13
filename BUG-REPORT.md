# Bug Report — Smart To-Do List

---

## [BUG-001] API permite atualização de tarefa com título vazio
Severidade: Alta  
Prioridade: P1  
Componente: API / Backend

Descrição  
A API de atualização (PATCH) permite enviar o campo `title` vazio (`""`), persistindo a alteração. Isso resulta em tarefas sendo exibidas sem título na interface.

Passos para Reproduzir  
1. Criar uma tarefa  
2. Enviar requisição PATCH para o endpoint da tarefa com `"title": ""`  
3. Atualizar a interface  

Resultado Esperado  
O sistema deve rejeitar títulos vazios e retornar erro (ex: HTTP 400).

Resultado Obtido  
A tarefa é atualizada com título vazio e exibida sem identificação na UI.

Evidência  
[A ser preenchido]

Sugestão de Correção  
Implementar validação no backend para impedir valores vazios ou inválidos no campo `title`.

---

## [BUG-002] Sistema permite criação de tarefas duplicadas
Severidade: Média  
Prioridade: P2  
Componente: Backend / UX

Descrição  
O sistema permite criar tarefas com títulos idênticos, inclusive quando uma tarefa já foi gerada pela IA.

Passos para Reproduzir  
1. Gerar tarefas via IA  
2. Criar manualmente uma tarefa com o mesmo título  
3. Verificar a lista  

Resultado Esperado  
O sistema deve impedir duplicidade ou alertar o usuário.

Resultado Obtido  
Tarefas duplicadas são criadas e exibidas normalmente.

Evidência  
[A ser preenchido]

Sugestão de Correção  
Implementar validação de duplicidade (case insensitive) ou aviso ao usuário.

---

## [BUG-003] IA gera tarefas irrelevantes para inputs inválidos
Severidade: Média  
Prioridade: P2  
Componente: Backend / IA

Descrição  
Ao inserir textos sem sentido (ex: "sddasdad"), o sistema gera tarefas genéricas e as adiciona à lista sem validação.

Passos para Reproduzir  
1. Inserir texto aleatório no campo de IA  
2. Acionar geração de tarefas  

Resultado Esperado  
O sistema deve validar o input ou alertar o usuário.

Resultado Obtido  
Tarefas genéricas são geradas e persistidas.

Evidência  
[A ser preenchido]

Sugestão de Correção  
Adicionar validação semântica mínima antes de enviar para IA.

---

## [BUG-004] Repetição de tarefas ao submeter o mesmo input múltiplas vezes
Severidade: Média  
Prioridade: P2  
Componente: Backend / IA

Descrição  
Ao submeter o mesmo input várias vezes, o sistema adiciona repetidamente as mesmas tarefas, sem qualquer controle de duplicidade.

Passos para Reproduzir  
1. Inserir um objetivo (ex: "teste")  
2. Gerar tarefas  
3. Repetir a ação  

Resultado Esperado  
O sistema deve evitar duplicação de tarefas.

Resultado Obtido  
As mesmas tarefas são adicionadas múltiplas vezes.

Evidência  
[A ser preenchido]

Sugestão de Correção  
Implementar deduplicação ou bloqueio de requisições idênticas.

---

## [BUG-005] Falta de destaque para tarefas recém-geradas
Severidade: Baixa  
Prioridade: P3  
Componente: UX

Descrição  
Novas tarefas são adicionadas à lista sem qualquer destaque visual, dificultando a identificação em listas extensas.

Passos para Reproduzir  
1. Gerar tarefas via IA  
2. Observar a lista  

Resultado Esperado  
Novas tarefas devem ser destacadas visualmente.

Resultado Obtido  
As tarefas são inseridas sem indicação de novidade.

Evidência  
[A ser preenchido]

Sugestão de Correção  
Adicionar highlight, animação ou indicador visual para novas tarefas.

---

## [BUG-006] Lista de tarefas não escala para múltiplos contextos
Severidade: Média  
Prioridade: P3  
Componente: UX

Descrição  
Todas as tarefas são exibidas em uma lista única, sem contexto de origem (objetivo/projeto), dificultando a organização.

Passos para Reproduzir  
1. Criar múltiplas tarefas de diferentes objetivos  
2. Observar a listagem  

Resultado Esperado  
As tarefas deveriam possuir contexto ou agrupamento.

Resultado Obtido  
Lista única sem identificação de origem.

Evidência  
[A ser preenchido]

Sugestão de Correção  
Adicionar agrupamento por objetivo ou metadados visuais.