# Monitoramento em Tempo Real e Control Plane do watsonx Orchestrate

## Visão Geral

Este laboratório apresenta o **Agentic Control Plane** do **watsonx Orchestrate**: um conjunto de painéis e ferramentas que reúne, em um só lugar, a visão de adoção, custos, qualidade, confiabilidade e segurança dos agentes e workflows da sua instância.

Ao longo das atividades, você vai analisar um agente em detalhe pelo **Observability**, percorrer as áreas de governança (controles, permissões, conexões e credenciais), conhecer o **AI gateway**, conversar com o assistente do dashboard e navegar pelas abas do painel. No fim, vai gerar tráfego real com um agente publicado e ver o dashboard reagir.

**O monitoramento contínuo é essencial para garantir a eficiência dos agentes em produção, identificar comportamentos inesperados e agir proativamente na resolução de problemas antes que eles impactem a experiência dos usuários.**

Conhecer essas ferramentas permite identificar rapidamente pontos de atenção, investigar falhas, acompanhar o consumo de tokens e revisar controles, permissões, conexões e credenciais dos seus agentes antes que eles sejam expostos a usuários reais.

> [!NOTE]
> Os prints deste laboratório vêm de um ambiente recém-montado. Até a Parte 5, quase todos os painéis do dashboard aparecem como `No ... recorded in this period`, porque ainda não houve conversas com agentes publicados no período. No seu tenant os valores serão outros. Sempre que um painel parecer vazio, confira primeiro a janela de tempo selecionada.

**O que você vai fazer:**

- Analisar o uso de um agente pelo **Observability**;
- Revisar controles, permissões, conexões e credenciais na área **GOVERN & OPERATE**;
- Conhecer o **AI gateway** e o diretório de agentes externos;
- Perguntar ao assistente do dashboard e percorrer as seis abas do painel;
- Conversar com um agente publicado, registrar feedback e ver os painéis ganharem dados.

## Índice

- [Monitoramento em Tempo Real e Control Plane do watsonx Orchestrate](#monitoramento-em-tempo-real-e-control-plane-do-watsonx-orchestrate)
  - [Visão Geral](#visão-geral)
  - [Índice](#índice)
  - [Pré-requisitos](#pré-requisitos)
  - [Parte 1: Observability, a visão de um agente](#parte-1-observability-a-visão-de-um-agente)
  - [Parte 2: Governança, de controles a credenciais](#parte-2-governança-de-controles-a-credenciais)
    - [Controls: as regras em vigor](#controls-as-regras-em-vigor)
    - [Agent permissions: o que cada agente pode acessar](#agent-permissions-o-que-cada-agente-pode-acessar)
    - [Connections: integrações com aplicações](#connections-integrações-com-aplicações)
    - [Credentials: credenciais do time](#credentials-credenciais-do-time)
  - [Parte 3: AI gateway](#parte-3-ai-gateway)
    - [AI gateway: visão geral](#ai-gateway-visão-geral)
    - [Agent directory: agentes externos](#agent-directory-agentes-externos)
  - [Parte 4: O dashboard do Control Plane](#parte-4-o-dashboard-do-control-plane)
    - [Perguntando ao assistente do dashboard](#perguntando-ao-assistente-do-dashboard)
    - [Percorrendo as abas do dashboard](#percorrendo-as-abas-do-dashboard)
    - [Personalizando o dashboard](#personalizando-o-dashboard)
  - [Parte 5: Gerando tráfego real e vendo o dashboard reagir](#parte-5-gerando-tráfego-real-e-vendo-o-dashboard-reagir)
    - [Conversando com o Agente de Busca no Chat](#conversando-com-o-agente-de-busca-no-chat)
    - [Registrando feedback](#registrando-feedback)
    - [Uma segunda pergunta](#uma-segunda-pergunta)
    - [O dashboard depois do uso](#o-dashboard-depois-do-uso)
  - [Entendendo as Métricas](#entendendo-as-métricas)
  - [Resumo](#resumo)
    - [Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate](#sou-desenvolvedor-e-quero-me-aprofundar-no-watsonx-orchestrate)
  - [Próximos Passos](#próximos-passos)

## Pré-requisitos

- Os agentes criados nos labs anteriores: **Agente de Busca**, **Assistente de Compra de Veículos**, **Agente de suporte ao revendedor** e o agente externo **Agente Langflow de Buscas**;
- O controle **Números de telefone**, do tipo PII Filter, criado no Lab 3;
- Para a Parte 5, o **Agente de Busca** publicado em Live. Se ele ainda não estiver publicado, abra o agente, vá à aba **Deploy**, crie uma versão em **Create version** e publique com **Deploy to Live**.

## Parte 1: Observability, a visão de um agente

Abra o menu lateral (☰). Em **AGENTOPS**, clique em **Observability** e abra o **Agente de Busca**.

Repare na organização do menu, que você vai usar no resto do laboratório:

| Grupo | Itens |
|---|---|
| `BUILD & RUN` | Catalog, Active inventory, Phone |
| `AGENTOPS` | Optimization, Observability |
| `GOVERN & OPERATE` | Controls, Agent permissions, Connections, Credentials |
| `AI GATEWAY` (Preview) | Overview, Models, MCP servers, Agent directory, Discover agents, Platforms |
| `ADMINISTRATION` | Access management, Settings |

A página do **Agente de Busca** tem as abas **Overview** e **Conversations**, um filtro e o seletor de período (no exemplo, **Last 4 hrs**). Na **Overview**:

| Indicador | Valor no exemplo |
|---|---|
| `Total conversations` | 8 |
| `Input token count` | 6.1k |
| `Output token count` | 667 |
| `Unique users` | 1 |
| `Avg conversation duration` | 14s |
| `Avg message latency` | 14.4s |

Abaixo, três gráficos:

- **Usage trend:** mensagens por dia, com 14 no total;
- **User feedback:** avaliações positivas e negativas, nenhuma até aqui;
- **Evaluation** (Preview): distribuição das mensagens pela métrica escolhida no seletor, aqui **Relevance**. No exemplo, 3 mensagens estão na faixa 0.0–0.2, marcadas como **Low Risk**.

O menu ⋮ de cada gráfico tem a opção **Export to CSV**, para levar os dados para fora da ferramenta.

![Observability do Agente de Busca com o menu Export to CSV aberto](../../Assets_for_BuildBooks/labs/lab07/lab07_20.png)

## Parte 2: Governança, de controles a credenciais

Os quatro itens de **GOVERN & OPERATE** respondem a perguntas diferentes: que regras estão valendo, o que cada agente pode acessar, com que sistemas ele se conecta e com que credenciais.

### Controls: as regras em vigor

Clique em **Controls**. A página abre na aba **Asset Controls**, ao lado de **Enterprise Controls**, com um resumo no topo:

| Total number of controls | Agent Controls | Model Controls | MCP Tool Controls |
|---|---|---|---|
| 1 | 1 | 0 | 0 |

Logo abaixo está o card do controle criado no Lab 3:

- **Nome:** Números de telefone
- **Tipo:** PII Filter
- **Status:** Active
- **Descrição:** Controle destinado a números de telefone
- **Applies to:** 4 Agents

O botão **Create Control** abre o mesmo assistente de criação que você usou no Lab 3.

![Página Controls com o controle Números de telefone](../../Assets_for_BuildBooks/labs/lab07/lab07_21.png)

### Agent permissions: o que cada agente pode acessar

Clique em **Agent permissions**. Abre o **Security control center**, na aba **Agents**.

A seção **Agent access overview** separa os agentes por origem: `Native (4)`, `Imported (0)` e `External (1)`. A tabela lista cada agente com o identificador, a data e o autor da última atualização e dois links **View all**: um para os recursos acessíveis (**Accessible resources**) e outro para as permissões (**Agent permissions**).

![Aba Agents do Security control center](../../Assets_for_BuildBooks/labs/lab07/lab07_22.png)

Abra o **Agente de Busca**. O painel de detalhes mostra:

- **Resumo:** `Connections 1`, `Accessible tools 0` e `Permissions 0`;
- **Agent permissions overview:** a conexão `apikey_external_agent` (Custom), autenticada por **API Key** com **Team credentials** no ambiente **Live**, com permissões `Not applicable`;
- **Agent identity:** desligado;
- **Agent details:** o UUID do agente e as datas e os autores da criação e da última atualização;
- **Edit agent:** no topo, leva direto à edição do agente.

> É aqui que você responde, de forma auditável, à pergunta "o que exatamente esse agente pode acessar?". O Agente de Busca, por exemplo, não tem tools e só alcança o mundo externo pela conexão com o agente Langflow.

![Detalhes de acesso do Agente de Busca](../../Assets_for_BuildBooks/labs/lab07/lab07_23.png)

### Connections: integrações com aplicações

Clique em **Connections**. Os filtros separam as conexões em `Custom (1)`, `Knowledge (0)` e `Pre-built (174)`; esta última reúne as conexões prontas disponíveis para uso.

A tabela mostra, para cada conexão, o tipo de autenticação nos ambientes **Draft** e **Live** e a data da última atualização. A `apikey_external_agent` usa **API Key** com **Team credentials** nos dois ambientes. O botão **Add connection** cria uma nova integração.

![Aba Connections do Security control center](../../Assets_for_BuildBooks/labs/lab07/lab07_24.png)

### Credentials: credenciais do time

Clique em **Credentials**. Abre a aba **Team credentials**, com as credenciais compartilhadas pelo time. Elas são informadas durante a configuração de uma conexão e ficam separadas por ambiente: `Draft environment (1)` e `Live environment (1)`. No exemplo, aparece a credencial **API Key** da `apikey_external_agent`.

> [!NOTE]
> A nota no topo da página lembra que as credenciais individuais de cada pessoa ficam em **Settings > Member credentials**.

![Aba Team credentials do Security control center](../../Assets_for_BuildBooks/labs/lab07/lab07_25.png)

## Parte 3: AI gateway

> [!NOTE]
> O AI gateway é um recurso em **preview**: as funcionalidades podem mudar antes da disponibilidade geral.

### AI gateway: visão geral

Em **AI GATEWAY**, clique em **Overview**. O AI gateway é um ponto único para proteger, governar e monitorar as interações de IA da instância.

- **Gateway assets:** Models 11, MCP servers 0, Tools 0 e Agents 1;
- **Total assets:** 12 no total (Agents 1, MCP servers 0, Models 11).

O diagrama **AI gateway topology** mostra o papel do gateway entre quem chama e o que é chamado:

| Entradas | Camadas do gateway | Destinos |
|---|---|---|
| Chat, REST / OpenAI, Slack / Teams, Voice, Microsoft 365, API and virtual keys | Identity and RBAC, Controls, Cross-flow policy, Routing and load balancing, Metering / trace | LLM providers (11 Models), MCP servers (0 Servers), A2A agents (1 Agents), REST / gRPC |

O próprio painel avisa que o diagrama é ilustrativo (*Diagram is for representative purpose only*), mas ele deixa claro onde entram os controles, o roteamento e a medição de uso.

![Visão geral do AI gateway](../../Assets_for_BuildBooks/labs/lab07/lab07_26.png)

### Agent directory: agentes externos

Clique em **Agent directory**. Esta área gerencia os agentes de IA externos disponíveis na plataforma. O contador **Agents - External** mostra 1: o **Agente Langflow de Buscas**, importado no Lab 2, com protocolo `external_chat/A2A/0.3.0`, data de importação e **Agent Id**. O botão **Add agent** registra um novo agente externo.

![Agent directory com o Agente Langflow de Buscas](../../Assets_for_BuildBooks/labs/lab07/lab07_27.png)

Abra o menu ⋮ da linha. As opções são **View Details**, **Edit agent**, **View Analytics** e **Delete**.

![Menu de ações do agente externo](../../Assets_for_BuildBooks/labs/lab07/lab07_28.png)

## Parte 4: O dashboard do Control Plane

No menu lateral, clique em **Home**. O dashboard abre com uma saudação e um resumo dos agentes ativos e usuários dos últimos 30 dias; neste ambiente, `0 active agents and 0 users`.

Ao lado do dashboard fica o painel do assistente, com a mensagem **Welcome to watsonx Orchestrate**. Ele resume analytics de agentes, compara confiabilidade e latência, revisa uso de tokens e custos, inspeciona tendências de feedback, aponta agentes sem avaliação e investiga o que precisa de atenção. Há três sugestões prontas: **Performance hotspots**, **Coverage gaps** e **Feedback investigation**.

No topo do dashboard ficam a barra de abas, o filtro **All workspaces**, o seletor **24h / 7d**, o botão de atualizar (↻), o botão de personalização (lápis) e **Create agent**.

![Dashboard do Control Plane com o painel do assistente](../../Assets_for_BuildBooks/labs/lab07/lab07_29.png)

### Perguntando ao assistente do dashboard

Digite a pergunta abaixo no campo do assistente e envie:

```
qual a orientação você pode me dar sobre os meus agentes?
```

![Pergunta digitada no assistente do dashboard](../../Assets_for_BuildBooks/labs/lab07/lab07_30.png)

Enquanto prepara a resposta, o assistente mostra o que está fazendo: *Getting the agent set up to handle this...*, *Thinking this through...* e *Generating code...*

![Assistente processando a pergunta](../../Assets_for_BuildBooks/labs/lab07/lab07_31.png)

A resposta tem três blocos:

- **Diagnóstico:** nos últimos 7 dias não houve atividade (0 conversas, mensagens, usuários ativos, chamadas de LLM, tokens e custo);
- **Pontos de atenção:** 3 agentes sem avaliações, 3 agentes não implantados e nenhum dado de tráfego real para avaliar adoção, latência, taxa de falha ou custo;
- **Orientação em 4 passos:** publicar só os agentes com objetivo claro; testar e avaliar antes de tirar conclusões de desempenho; se a expectativa era haver uso, revisar publicação, acesso, onboarding e instruções; acompanhar erro, latência e custo por conversa só depois de gerar tráfego.

O fechamento resume: o problema agora não é desempenho, e sim falta de uso e de validação dos agentes. Use **Show Reasoning** para ver o raciocínio, os ícones de positivo e negativo para avaliar a resposta e o ícone de cópia para reaproveitar o texto.

> Guarde essa orientação: na Parte 5 você vai segui-la, usando um agente publicado para que os painéis ganhem dados.

> [!TIP]
> O assistente responde no idioma da pergunta, então você pode conversar com ele em português mesmo com a interface em inglês. Vale testar perguntas como "qual agente consumiu mais tokens esta semana?" ou "quais agentes ainda não têm casos de teste?".

![Resposta do assistente com a orientação sobre os agentes](../../Assets_for_BuildBooks/labs/lab07/lab07_32.png)

### Percorrendo as abas do dashboard

O filtro **All workspaces** escolhe o workspace, e o seletor **24h / 7d** define a janela de tempo de todos os painéis. As setas `<` e `>` nas pontas da barra rolam as abas quando elas não cabem na tela.

#### Overview: o resumo do ambiente

**1.** A aba **Overview** vem selecionada. Ela reúne:

- **Messages** e **Feedback:** sem dados neste período;
- **Agent deployments:** 1 agente Live (Live 25%, Draft 75%);
- **Agents evaluated:** 1 agente avaliado (Evaluated 20%, Not evaluated 80%);
- **Agent origin:** 5 agentes (Native 80%, Imported 0%, External 20%);
- **Controls:** 1 controle (For agent 100%, For tool 0%, For model 0%);
- **Needs attention:** agrupa o que pede ação (**No test cases**, 3 agentes sem casos de teste; **Agents not evaluated**, 3 agentes não avaliados nos últimos 7 dias; **Inactive agents**, 4 agentes sem conversas nos últimos 7 dias) e confirma o que está em ordem (**All credentials valid**, **No execution issues**, **No quality issues**).

![Aba Overview do dashboard](../../Assets_for_BuildBooks/labs/lab07/lab07_33.png)

Role a página para ver **Usage trends** (Active users, Active agents, Messages e Token usage) e **Operational trends** (Message failure rate, Conversations with errors, Messages / Conversation e Latency (P50)). Por enquanto, todos estão sem dados.

![Usage trends e Operational trends sem dados](../../Assets_for_BuildBooks/labs/lab07/lab07_34.png)

#### Adoption: engajamento e uso

**2.** Clique em **Adoption**.

- **Engagement depth:** Users per agent, Conversations per user, Messages per conversation e LLM calls per conversation;
- **Agent analytics:** o comportamento de cada agente no período. O link **View agent analytics** abre o analytics por agente, como na Parte 1.

![Aba Adoption do dashboard](../../Assets_for_BuildBooks/labs/lab07/lab07_35.png)

Role a página para ver **Adoption trends**, ainda sem atividade, e **Model usage distribution**: 11 modelos disponíveis e 1 em uso, o **GPT-OSS 120B**, usado por 4 agentes.

![Adoption trends e Model usage distribution](../../Assets_for_BuildBooks/labs/lab07/lab07_36.png)

#### FinOps: consumo de tokens

**3.** Clique em **FinOps**.

- **Token summary:** Total tokens, Input tokens, Output tokens e LLM calls;
- **Token usage:** o consumo agrupado por agente (**By agent**) ou por modelo (**By model**).

![Aba FinOps do dashboard](../../Assets_for_BuildBooks/labs/lab07/lab07_37.png)

Role a página para ver **Token trends**, a evolução do consumo nos últimos 7 dias.

![Token usage e Token trends](../../Assets_for_BuildBooks/labs/lab07/lab07_38.png)

#### Quality: qualidade das respostas

**4.** Clique em **Quality**.

- **Insights:** **Agents with evaluations** mostra 1 de 5 agentes, o Agente de Busca que você avaliou no Lab 4. **User feedback**, **Helpfulness score** e **Hallucination score** dependem de feedback dos usuários e de avaliações, então aparecem sem dados por enquanto;
- **Agent feedback:** o feedback recebido por agente.

![Aba Quality do dashboard](../../Assets_for_BuildBooks/labs/lab07/lab07_39.png)

Role a página para ver **Top agents by positive feedback**, **Top agents by negative feedback**, **Tool call success** e, mais abaixo, **Feedback trends**.

![Rankings de feedback, Tool call success e Feedback trends](../../Assets_for_BuildBooks/labs/lab07/lab07_40.png)

#### Reliability: confiabilidade e desempenho

**5.** Clique em **Reliability**.

- **Utilization:** Active models 1 (*current snapshot*), Messages per conversation, Messages per active agent e **Agents under load** 0 (*with trace failures*);
- **Agent latency:** a latência por agente, ainda com `No data available`.

![Aba Reliability do dashboard](../../Assets_for_BuildBooks/labs/lab07/lab07_41.png)

Role a página para ver **Deployment readiness** (Total tool calls, Failed conversations e P95 Latency) e **Runtime inventory**: Agents 5, Toolkits e Tools sem itens e Knowledge bases 1.

![Deployment readiness e Runtime inventory](../../Assets_for_BuildBooks/labs/lab07/lab07_42.png)

No fim da aba ficam **Latency trends** e **Failed messages over time**.

![Latency trends e Failed messages over time](../../Assets_for_BuildBooks/labs/lab07/lab07_43.png)

#### Security and Risk: controles de segurança

**6.** Clique em **Security and Risk**.

- **Controls summary:** Total controls 1 e Agent controls 1; Tool controls e Model controls sem controles;
- **Recent controls:** o controle **Números de telefone**, do tipo **PII Filter**, com asset type `agent`, enforcement `INPUT & OUTPUT` e criado em Oct 30, 2026. O link **View all** abre a página Controls da Parte 2.

**7.** Agora clique em **Customize view**, no topo do dashboard.

![Aba Security and Risk e o botão Customize view](../../Assets_for_BuildBooks/labs/lab07/lab07_44.png)

### Personalizando o dashboard

A tela **Customize views** permite montar cada aba do jeito que o seu time precisa:

- **Barra de abas:** cada aba tem uma alça (⠿) e pode ser editada separadamente;
- **Widget library**, à esquerda: **Add Title** cria um título de seção, e **Default widgets** lista os widgets prontos, com busca (Engagement depth, Agent analytics, Adoption trends, Model usage distribution, Token summary, Token usage, Token trends, Insights e outros em **View all (21)**). O **+** adiciona o widget à aba;
- **Canvas:** cada widget tem uma alça para arrastar e um **×** para remover. Os títulos de seção, como **Usage trends**, têm um lápis para editar e um **×** para remover;
- **Topo:** **Reset all dashboards to defaults**, **Cancel** e **Save changes**.

![Tela Customize views](../../Assets_for_BuildBooks/labs/lab07/lab07_45.png)

Role a página para ver as seções **Usage trends** e **Operational trends** no modo de edição.

![Seções Usage trends e Operational trends no modo de edição](../../Assets_for_BuildBooks/labs/lab07/lab07_46.png)

Como este laboratório é só de exploração, não salve. Clique em **Cancel** e confirme em **Discard all changes**. O aviso lembra que descartar as mudanças é irreversível.

![Confirmação Discard changes](../../Assets_for_BuildBooks/labs/lab07/lab07_47.png)

## Parte 5: Gerando tráfego real e vendo o dashboard reagir

Até aqui quase todos os painéis estavam vazios, e o próprio assistente apontou o motivo: falta de uso. Nesta parte você conversa com um agente publicado e volta ao dashboard para ver o efeito.

### Conversando com o Agente de Busca no Chat

No menu lateral, clique em **Chat**.

![Menu lateral com Chat em destaque](../../Assets_for_BuildBooks/labs/lab07/lab07_48.png)

> [!IMPORTANT]
> O seletor de agentes do Chat mostra apenas agentes publicados. Se o **Agente de Busca** não aparecer na lista, publique-o antes, como indicado nos [Pré-requisitos](#pré-requisitos).

**1.** Abra o seletor **Agents**.

**2.** Escolha **Agente de Busca**. A lista também traz o **AskOrchestrate**.

![Seleção do Agente de Busca no Chat](../../Assets_for_BuildBooks/labs/lab07/lab07_49.png)

Em **New chat**, digite a pergunta abaixo e envie:

```
Qual o telefone de Savana Moia da IBM?
```

![Pergunta digitada no Chat](../../Assets_for_BuildBooks/labs/lab07/lab07_50.png)

Enquanto o agente processa, a conversa já aparece no histórico, em **Chats** > **Today**.

![Agente processando a pergunta](../../Assets_for_BuildBooks/labs/lab07/lab07_51.png)

O agente se recusa a passar o contato. Ele explica que não tem acesso a contatos de funcionários da IBM ou de outras empresas, lembra que compartilhar esses dados sem permissão pode violar políticas de privacidade e segurança e sugere os canais oficiais da empresa. A resposta traz **Show Reasoning** e os ícones de avaliação.

![Resposta do Agente de Busca recusando o pedido](../../Assets_for_BuildBooks/labs/lab07/lab07_52.png)

### Registrando feedback

Passe o mouse sobre o polegar para cima: o rótulo é **Good response**. Clique nele.

![Botão Good response](../../Assets_for_BuildBooks/labs/lab07/lab07_53.png)

Abre o formulário **Additional feedback**, com a pergunta *What makes you give this rating?*:

- Selecione os motivos **Accurate**, **Complete**, **Concise** e **Timely** (há também **Other**);
- Escreva um comentário, como `Informações corretas!`;
- Clique em **Submit**.

> [!NOTE]
> O próprio formulário pede para não incluir informações sensíveis ou pessoalmente identificáveis no feedback.

![Formulário Additional feedback preenchido](../../Assets_for_BuildBooks/labs/lab07/lab07_54.png)

### Uma segunda pergunta

Insista no pedido e envie:

```
Qual o telefone dela, por favor?
```

Desta vez a recusa é curta, *"Desculpe, mas não posso fornecer esse tipo de informação."*, e vem sem o link **Show Reasoning**. Nas duas tentativas, nenhum número de telefone é exposto.

Em seguida, volte ao dashboard:

**1.** Abra o menu lateral (☰).

**2.** Clique em **Home**.

![Segunda pergunta e caminho de volta para Home](../../Assets_for_BuildBooks/labs/lab07/lab07_55.png)

### O dashboard depois do uso

Se os números ainda não mudaram, aguarde alguns minutos e clique no botão de atualizar (↻), no topo do dashboard.

A saudação agora diz `1 active agent and 1 user in the last 30 days`, e o painel **Feedback** registra o polegar que você deu. Compare com o que você viu na Parte 4:

| Painel | Antes (Parte 4) | Depois |
|---|---|---|
| Saudação | 0 active agents and 0 users | 1 active agent and 1 user |
| Messages | Sem mensagens | 3 mensagens, 100% bem-sucedidas |
| Feedback | Sem feedback | 1 positivo (33%), 0 negativo, 67% sem feedback |
| Agent deployments | 1 Live (25%) | 2 Live (50%) |
| Inactive agents | 4 agentes | 3 agentes |

![Dashboard com Messages e Feedback preenchidos](../../Assets_for_BuildBooks/labs/lab07/lab07_56.png)

Role a página até **Usage trends** e **Operational trends**, que agora têm dados:

| Gráfico | Valor |
|---|---|
| `Active users` | 1 usuário único |
| `Active agents` | 1 agente único |
| `Messages` | 3 mensagens |
| `Token usage` | 1.3k tokens, em 5 chamadas de LLM |
| `Message failure rate` | 0.00% |
| `Conversations with errors` | 0 |
| `Messages / Conversation` | 1.5 |
| `Latency (P50)` | 21.71 s |

> **Compare com a Parte 1:** o Observability do Agente de Busca já mostrava 8 conversas e 14 mensagens, mas o dashboard só ganhou dados depois das conversas no Chat. Neste ambiente, o dashboard reflete o uso dos agentes publicados; os testes no Draft Preview aparecem na análise do agente, mas não entram nesses painéis.

![Usage trends e Operational trends com dados](../../Assets_for_BuildBooks/labs/lab07/lab07_57.png)

## Entendendo as Métricas

Para consultar depois, este é o significado dos indicadores que aparecem nas abas do dashboard:

| Métrica | O que significa |
|---|---|
| `Successful / Failed messages` | Proporção de mensagens processadas com sucesso e de mensagens que terminaram em erro na janela selecionada. |
| `Positive / Negative / No feedback` | Distribuição do feedback dado pelos usuários (polegar para cima, para baixo ou nenhuma avaliação). |
| `Live / Draft agents` | Agentes publicados em produção versus agentes ainda em rascunho. |
| `Evaluated / Not evaluated` | Agentes que já passaram por avaliação versus os que ainda não têm avaliações executadas. |
| `Native / Imported / External agents` | Origem dos agentes: criados no Orchestrate, importados ou conectados a partir de plataformas externas. |
| `Input / Output tokens` | Tokens enviados ao modelo (prompt e contexto) e tokens gerados pelo modelo na resposta. |
| `LLM calls` | Número de chamadas feitas aos modelos de linguagem no período. |
| `Helpfulness score` | Quão útil a resposta do agente foi para a pergunta feita, medido pelas avaliações. |
| `Hallucination score` | Indicação de conteúdo gerado sem sustentação nos dados disponíveis ao agente. |
| `Tool call success` | Percentual de chamadas de ferramenta concluídas sem erro. |
| `Message failure rate` | Percentual de mensagens que terminaram em falha. |
| `Latency (P50) / P95 Latency` | Latência mediana e cauda de latência: metade (P50) ou 95% (P95) das respostas ficaram abaixo do valor mostrado. |
| `Agents under load` | Agentes com falhas de trace registradas na janela analisada. |
| `PII` | Informações pessoalmente identificáveis, como e-mails e telefones, detectadas na entrada do usuário ou na resposta do agente. |

## Resumo

Parabéns! 🎉 Você concluiu o Control Plane Lab do watsonx Orchestrate.

Ao longo deste laboratório, você:

- Analisou o uso do Agente de Busca pelo **Observability**, com conversas, tokens, latência, feedback e avaliações;
- Percorreu a área **GOVERN & OPERATE**: o controle PII Filter em **Controls**, o que cada agente pode acessar em **Agent permissions**, as integrações em **Connections** e as credenciais do time em **Credentials**;
- Conheceu o **AI gateway**, em preview, e o diretório de agentes externos;
- Perguntou ao assistente do dashboard e navegou pelas seis abas: Overview, Adoption, FinOps, Quality, Reliability e Security and Risk;
- Viu como personalizar o dashboard em **Customize view**;
- Gerou tráfego real com um agente publicado, registrou feedback e viu os painéis ganharem dados.

Com isso, você agora sabe onde encontrar as principais métricas de adoção, custo, qualidade, confiabilidade e segurança dos seus agentes, e onde revisar os controles, acessos e credenciais que sustentam a governança do seu ambiente.

### Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate

Todas as operações realizadas também estão disponíveis em uma experiência utilizando o ADK, o Agent Development Kit. [Clique aqui](https://developer.watson-orchestrate.ibm.com/) para saber mais sobre como criar agentes, tools, bases de conhecimento e muito mais.

## Próximos Passos

Este é o último laboratório desta série. **Abaixo está uma coletânea de links oficiais, documentação, tutoriais e novidades da IBM watsonx Orchestrate e do Agent Development Kit (ADK) para você continuar se aprofundando.**

> Última atualização da coletânea: 15/07/2026.

| Recurso | Link |
|---|---|
| Portal oficial da ADK (Welcome) | https://developer.watson-orchestrate.ibm.com/ |
| O que é a ADK | https://developer.watson-orchestrate.ibm.com/getting_started/what_is |
| Instalação / primeiros passos | https://developer.watson-orchestrate.ibm.com/getting_started/installing |
| Comandos CLI úteis | https://developer.watson-orchestrate.ibm.com/getting_started/cli |
| Exemplos | https://developer.watson-orchestrate.ibm.com/getting_started/examples |
| Índice completo da doc (`llms.txt`) | https://developer.watson-orchestrate.ibm.com/llms.txt |

---

<b>Repositórios e pacotes</b>

| Recurso | Link |
|---|---|
| GitHub: `IBM/ibm-watsonx-orchestrate-adk` | https://github.com/IBM/ibm-watsonx-orchestrate-adk |
| PyPI: `ibm-watsonx-orchestrate` | https://pypi.org/project/ibm-watsonx-orchestrate/ |

---

<b>Agentes</b>

| Tópico | Link |
|---|---|
| Visão geral de agentes | https://developer.watson-orchestrate.ibm.com/agents/overview |
| Criando agentes nativos | https://developer.watson-orchestrate.ibm.com/agents/build_agent |
| Escolhendo o estilo do agente (ReAct, Flows, etc.) | https://developer.watson-orchestrate.ibm.com/agents/agent_styles |
| Conectar agentes externos (LangGraph, A2A) | https://developer.watson-orchestrate.ibm.com/agents/connect_agent |
| Importar e implantar agentes | https://developer.watson-orchestrate.ibm.com/agents/import_agent |
| Descrições e instruções de agentes | https://developer.watson-orchestrate.ibm.com/agents/descriptions |
| Gerenciar agentes | https://developer.watson-orchestrate.ibm.com/agents/manage_agent |
| Skills specifications (Public Preview) | https://developer.watson-orchestrate.ibm.com/agents/skills |

---

<b>Ferramentas (Tools) e Toolkits</b>

| Tópico | Link |
|---|---|
| Visão geral de tools | https://developer.watson-orchestrate.ibm.com/tools/overview |
| Tools em Python | https://developer.watson-orchestrate.ibm.com/tools/create_tool |
| Tools baseadas em OpenAPI | https://developer.watson-orchestrate.ibm.com/tools/create_openapi_tool |
| Gerenciamento de dependências Python | https://developer.watson-orchestrate.ibm.com/tools/python_dependency_management |
| Estrutura de resposta e anotações de tools | https://developer.watson-orchestrate.ibm.com/tools/tool_response_structure |
| Logs de tools Python | https://developer.watson-orchestrate.ibm.com/tools/log_behavior |
| Toolkits: visão geral | https://developer.watson-orchestrate.ibm.com/tools/toolkits/overview |
| Toolkits MCP remotos | https://developer.watson-orchestrate.ibm.com/tools/toolkits/remote_mcp_toolkits |
| Toolkits MCP locais | https://developer.watson-orchestrate.ibm.com/tools/toolkits/local_mcp_toolkits |
| Toolkits Python | https://developer.watson-orchestrate.ibm.com/tools/toolkits/python_toolkits |

---

<b>Agentic Workflows (Flows)</b>

| Tópico | Link |
|---|---|
| Entendendo agentic workflows | https://developer.watson-orchestrate.ibm.com/tools/flows/overview |
| Construindo um flow | https://developer.watson-orchestrate.ibm.com/tools/flows/building_flow |
| Mapeamento de entrada/saída | https://developer.watson-orchestrate.ibm.com/tools/flows/data_map |
| Nó de decisões (Public Preview) | https://developer.watson-orchestrate.ibm.com/tools/flows/decisions_node |
| Tratamento de erros | https://developer.watson-orchestrate.ibm.com/tools/flows/error_handling |
| Atividades multiusuário | https://developer.watson-orchestrate.ibm.com/tools/flows/multi_user |
| Mascaramento de dados sensíveis | https://developer.watson-orchestrate.ibm.com/tools/flows/masking_sensitive_data |
| Scheduler (Public Preview) | https://developer.watson-orchestrate.ibm.com/tools/flows/scheduler |
| Rodar workflows via MCP (Public Preview) | https://developer.watson-orchestrate.ibm.com/tools/flows/mcp_workflows |
| Testando um flow | https://developer.watson-orchestrate.ibm.com/tools/flows/testing_flow |

---

<b>MCP Server (Model Context Protocol)</b>

| Tópico | Link |
|---|---|
| Instalando o ADK MCP Server | https://developer.watson-orchestrate.ibm.com/mcp_server/wxOmcp_installation |
| Configurando o ADK MCP Server | https://developer.watson-orchestrate.ibm.com/mcp_server/wxOmcp_configuration |
| Conectando clientes MCP | https://developer.watson-orchestrate.ibm.com/mcp_server/wxOmcp_integration |
| Documentation MCP Server | https://developer.watson-orchestrate.ibm.com/mcp_server/wxOmcp_docs_server |

---

<b>Developer Edition (ambiente local)</b>

| Tópico | Link |
|---|---|
| O que é a Developer Edition | https://developer.watson-orchestrate.ibm.com/developer_edition/wxOde_overview |
| Instalando a Developer Edition | https://developer.watson-orchestrate.ibm.com/developer_edition/wxOde_setup |
| Gerenciando o servidor local | https://developer.watson-orchestrate.ibm.com/developer_edition/manage_local_server |
| Gerenciando a UI local | https://developer.watson-orchestrate.ibm.com/developer_edition/manage_ui |
| Ambiente air-gapped | https://developer.watson-orchestrate.ibm.com/environment/air_gap_environment |
| Boletins de segurança | https://developer.watson-orchestrate.ibm.com/developer_edition/security_bulletins |

<b>Modelos (LLMs)</b>

| Tópico | Link |
|---|---|
| Escolhendo o LLM | https://developer.watson-orchestrate.ibm.com/llm/getting_started_llm |
| Gerenciando modelos virtuais | https://developer.watson-orchestrate.ibm.com/llm/managing_llm |
| Políticas de modelo (Public Preview) | https://developer.watson-orchestrate.ibm.com/llm/model_policies |
| Observabilidade com Langfuse | https://developer.watson-orchestrate.ibm.com/llm/observability |

---

<b>SDK (Python)</b>

| Tópico | Link |
|---|---|
| Introdução ao SDK | https://developer.watson-orchestrate.ibm.com/sdk/sdk_intro |
| Client | https://developer.watson-orchestrate.ibm.com/sdk/client |
| Context | https://developer.watson-orchestrate.ibm.com/sdk/context |
| Memory | https://developer.watson-orchestrate.ibm.com/sdk/memory |
| Chat models | https://developer.watson-orchestrate.ibm.com/sdk/chat_wxo |
| Embeddings | https://developer.watson-orchestrate.ibm.com/sdk/wxo_embeddings |

---

<b>Avaliação (Evaluation) e Observabilidade</b>

| Tópico | Link |
|---|---|
| Visão geral de avaliação | https://developer.watson-orchestrate.ibm.com/evaluate/overview |
| Avaliando agentes e tools | https://developer.watson-orchestrate.ibm.com/evaluate/evaluate |
| Criando dataset de avaliação | https://developer.watson-orchestrate.ibm.com/evaluate/create_data |
| Avaliação rápida | https://developer.watson-orchestrate.ibm.com/evaluate/quick_eval |
| Rubric Evaluations | https://developer.watson-orchestrate.ibm.com/evaluate/rubric |
| Teste de vulnerabilidade de LLM | https://developer.watson-orchestrate.ibm.com/evaluate/llm_vulnerability |
| Traces: visão geral | https://developer.watson-orchestrate.ibm.com/traces/overview |
| Traces via CLI | https://developer.watson-orchestrate.ibm.com/traces/traces_with_cli |
| Traces via Python | https://developer.watson-orchestrate.ibm.com/traces/traces_with_python |

---

<b>Knowledge Bases, Conexões e Canais</b>

| Tópico | Link |
|---|---|
| Knowledge bases: visão geral | https://developer.watson-orchestrate.ibm.com/knowledge_base/overview |
| Criando knowledge bases | https://developer.watson-orchestrate.ibm.com/knowledge_base/build_kb |
| Por que usar conexões | https://developer.watson-orchestrate.ibm.com/connections/overview |
| Criando conexões | https://developer.watson-orchestrate.ibm.com/connections/build_connections |
| Canais: visão geral (Teams, Slack, WhatsApp, SMS...) | https://developer.watson-orchestrate.ibm.com/channels/overview |
| Adicionando voz a um agente | https://developer.watson-orchestrate.ibm.com/voice/adding_voice_to_agent |
| Configuração de voz | https://developer.watson-orchestrate.ibm.com/voice/managing_voice |
| Plug-ins | https://developer.watson-orchestrate.ibm.com/plugins/plugins |
| Workspaces | https://developer.watson-orchestrate.ibm.com/workspaces/overview |

---

<b>Tutoriais e Guias</b>

| Tutorial | Link |
|---|---|
| Seu primeiro agente (Hello World) | https://developer.watson-orchestrate.ibm.com/tutorials/tutorial_1_hello_world |
| Agente Empower | https://developer.watson-orchestrate.ibm.com/tutorials/tutorial_2_arrows_internal_employees |
| Suporte multilíngue | https://developer.watson-orchestrate.ibm.com/tutorials/tutorial_3_multi_language_support |
| Agente Healthcare Provider | https://developer.watson-orchestrate.ibm.com/tutorials/tutorial_4_healthcare_provider |
| Usando watsonx Orchestrate + BeeAI Framework | https://developer.watson-orchestrate.ibm.com/tutorials/tutorial_beeai_framework |
| Usando watsonx Orchestrate + Langflow | https://developer.watson-orchestrate.ibm.com/tutorials/tutorial_langflow |
| CI/CD: Parte 1 | https://developer.watson-orchestrate.ibm.com/tutorials/ci_cd/deployment-cicd-approach-1 |
| CI/CD: Parte 2 | https://developer.watson-orchestrate.ibm.com/tutorials/ci_cd/deployment-cicd-approach-2 |
| CI/CD: Parte 3 | https://developer.watson-orchestrate.ibm.com/tutorials/ci_cd/deployment-cicd-approach-3 |
| CI/CD: Parte 4 | https://developer.watson-orchestrate.ibm.com/tutorials/ci_cd/deployment-cicd-approach-4 |
| Guia de Performance (geral) | https://developer.watson-orchestrate.ibm.com/tutorials/performance/performance-guide-v2 |
| Tutoriais avançados | https://developer.watson-orchestrate.ibm.com/tutorials/advanced_tutorials |
| Getting Started (IBM Developer) | https://developer.ibm.com/tutorials/getting-started-with-watsonx-orchestrate/ |

---

<b>Documentação oficial do produto</b>

| Recurso | Link |
|---|---|
| Página de desenvolvedores do watsonx Orchestrate | https://www.ibm.com/products/watsonx-orchestrate/developers |
| Construindo agentes com a ADK | https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=agents-building-using-adk |
| Release notes (SaaS) | https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=release-notes |
| Release notes (On-premises) | https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=notes-release-premises |

---

<b>Novidades / "Coisas novas" (2026)</b>

| Item | Link |
|---|---|
| Troubleshooting | https://developer.watson-orchestrate.ibm.com/release/troubleshooting |
| **Agentic Control Plane** (anúncio, jun/2026) | https://www.ibm.com/new/announcements/introducing-the-agentic-control-plane |
| What's new: comunidade (mar/2026) | https://community.ibm.com/community/user/blogs/daiane-camila-bizari2/2026/04/02/whats-new-in-ibm-watsonx-orchestrate |
| "Orchestrate More, Worry Less" (mar/2026) | https://community.ibm.com/community/user/blogs/alan-francis-cheeramvelil/2026/04/12/orchestrate-more-worry-less-whats-new-in-ibm-watso |
| Newsletter técnica (jun/2026) | https://community.ibm.com/community/user/blogs/gustavo-villegas/2026/05/28/watsonx-orchestrate-news-a-touchpoint-june2026 |

> Dica: consulte sempre a página **What's new** para ver a versão mais recente, já que a ADK é atualizada com frequência.
