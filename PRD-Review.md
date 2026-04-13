## [PRD-008] Falta de validação semântica do input para geração por IA
Requisito afetado: RF-05  
Categoria: Ambiguidade

Problema identificado  
O PRD define que o usuário pode descrever um objetivo em linguagem natural para geração de tarefas por IA, porém não estabelece critérios mínimos de qualidade ou validação semântica do input.

Atualmente, qualquer entrada — incluindo textos sem sentido (ex: "sddasdad") — é aceita e processada pela IA, resultando em geração de tarefas inconsistentes ou irrelevantes.

Por que isso é um risco  
- Geração de conteúdo sem valor para o usuário  
- Percepção de baixa qualidade da funcionalidade de IA  
- Redução da confiança do usuário na plataforma  
- Possível aumento de custo com chamadas desnecessárias à API de IA  

Além disso, considerando a persona Marina (baixa tolerância para erros silenciosos), esse comportamento pode levar ao abandono da funcionalidade.

Sugestão de melhoria  
Definir critérios de validação antes do envio para IA, como:

- Validação mínima de conteúdo (ex: número mínimo de palavras ou caracteres significativos)
- Detecção básica de texto inválido ou sem sentido
- Exibição de mensagem orientativa ao usuário (ex: "Descreva melhor seu objetivo para gerar tarefas relevantes")
- Possibilidade de sugerir exemplos de inputs válidos (ex: "Lançar um produto", "Organizar evento")

Opcionalmente:
- Implementar validação semântica mais avançada (ex: heurísticas ou modelo leve)
- Permitir edição do input antes da geração


## [PRD-010] Ausência de feedback visual para novas tarefas geradas
Requisito afetado: RF-05  
Categoria: Critério de aceitação incompleto

Problema identificado  
O PRD não define como novas tarefas geradas por IA devem ser destacadas na interface.

Atualmente, novas tarefas são simplesmente adicionadas à lista, o que dificulta a identificação do que acabou de ser criado, especialmente em listas longas.

Por que isso é um risco  
- Baixa usabilidade em listas extensas  
- Usuário pode não perceber que novas tarefas foram adicionadas  
- Confusão e retrabalho (gerar novamente sem necessidade)  
- Impacto direto na experiência da persona Marina (baixa tolerância a falhas silenciosas)

Sugestão de melhoria  
Adicionar feedback visual claro para novas tarefas, como:

- Highlight temporário (ex: cor de fundo diferente)
- Badge "novo"
- Animação de entrada
- Scroll automático para novas tarefas
- Indicador visual persistente até interação do usuário (hover ou clique)

Opcional:
- Botão "ver novas tarefas"
- Agrupamento das tarefas recém-geradas


## [PRD-011] Ausência de regra para duplicidade de tarefas
Requisito afetado: RF-02, RF-05  
Categoria: Requisito ausente

Problema identificado  
O PRD não define regras para prevenção ou tratamento de tarefas duplicadas.

Atualmente, o sistema permite a criação de tarefas com o mesmo título, inclusive quando:
- uma tarefa é gerada pela IA
- o usuário cria manualmente uma tarefa com o mesmo conteúdo

Por que isso é um risco  
- Poluição da lista de tarefas  
- Dificuldade de organização e acompanhamento  
- Possível confusão sobre progresso (qual tarefa marcar como concluída?)  
- Experiência degradada em listas maiores  

Sugestão de melhoria  
Definir regras claras para duplicidade, como:

- Bloquear criação de tarefas com título idêntico (case insensitive)
- Exibir mensagem ao usuário: "Essa tarefa já existe"
- Destacar tarefas similares existentes
- Permitir duplicidade apenas com confirmação explícita (ex: "Deseja duplicar?")

Opcional:
- Implementar detecção de similaridade (não apenas igualdade exata)
- Sugerir mesclagem de tarefas duplicadas

## [PRD-012] Ausência de validação de dados na atualização de tarefas (PATCH)
Requisito afetado: RF-02, RF-03  
Categoria: Segurança

Problema identificado  
A API de atualização de tarefas (PATCH) permite o envio de um payload com `title` vazio (`""`), e a alteração é persistida com sucesso.

Isso resulta em tarefas sendo exibidas sem título na interface, comprometendo a usabilidade.

Por que isso é um risco  
- Inconsistência de dados persistidos no sistema  
- Quebra de experiência do usuário (tarefas sem identificação)  
- Possível impacto em outras funcionalidades que dependem do título  
- Indica ausência de validação no backend (fonte da verdade)  

Além disso, confiar apenas na validação do frontend expõe o sistema a entradas inválidas via chamadas diretas à API.

Sugestão de melhoria  
- Implementar validação obrigatória no backend para o campo `title`:
  - Não permitir valores vazios ou apenas espaços
  - Definir tamanho mínimo (ex: 3 caracteres)
- Retornar erro apropriado (HTTP 400) com mensagem clara
- Garantir consistência com validações do frontend  

## [PRD-014] Ausência de organização de tarefas por contexto (projeto/objetivo)
Requisito afetado: RF-01  
Categoria: Requisito ausente

Problema identificado  
O sistema apresenta todas as tarefas em uma lista unificada, sem qualquer tipo de agrupamento, categorização ou associação ao objetivo original que gerou as tarefas.

Considerando a persona Lucas, que gerencia múltiplos projetos simultaneamente para diferentes clientes, não há suporte para organizar tarefas por contexto (ex: projeto, cliente ou objetivo).

Por que isso é um risco  
- Baixa escalabilidade da funcionalidade com aumento do volume de tarefas  
- Dificuldade de navegação e organização para usuários com múltiplos projetos  
- Perda de contexto das tarefas (não é possível identificar a origem)  
- Experiência inconsistente com as necessidades da persona principal  

Isso pode impactar diretamente o engajamento e a retenção, especialmente para usuários com uso mais avançado da plataforma.

Sugestão de melhoria  
- Permitir associação de tarefas a um "objetivo" ou "projeto"
- Exibir agrupamento visual por contexto (ex: seção por objetivo)
- Adicionar metadados visíveis (ex: "Gerado a partir de: Lançar produto X")
- Permitir filtros ou visualização segmentada

Opcional:
- Implementar tags ou categorias
- Permitir múltiplos projetos por usuário
- Histórico de objetivos gerados pela IA