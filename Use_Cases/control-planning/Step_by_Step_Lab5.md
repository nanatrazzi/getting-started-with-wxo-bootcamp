# Debug com watsonx Orchestrate

## Visão Geral

Quando um agente responde de maneira inesperada, a pergunta que importa não é o que ele respondeu, e sim **por que** ele chegou até ali.

O modo de debug do **watsonx Orchestrate** registra cada passo da execução, mostra o caminho percorrido no fluxo e expõe os dados brutos que trafegaram entre o usuário, os controles, o modelo, os agentes e as bases de conhecimento.

Neste laboratório o cenário é **multiagente**:

```
Usuário → Assistente de Compra de Veículos (agente orquestrador)
              ├─→ Agente de Busca (colaborador)
              └─→ Agente de suporte ao revendedor (colaborador)
                      └─→ Catálogo de Carro com preços (base de conhecimento)
```

O orquestrador tem dois colaboradores, mas a pergunta deste lab só precisa de um deles. O debug mostra qual caminho foi seguido, qual ficou de fora e por quê.

**O que você vai fazer nesse Lab**


![Aba Evaluate do Agente de Busca com a seta de voltar destacada](../../Assets_for_BuildBooks/labs/lab05/lab05_00.png)

## Índice

- [Debug com watsonx Orchestrate](#debug-com-watsonx-orchestrate)
  - [Visão Geral](#visão-geral)
  - [Índice](#índice)
  - [Passo 1: Abra o Assistente de Compra de Veículos](#passo-1-abra-o-assistente-de-compra-de-veículos)
  - [Passo 2: Envie a pergunta e abra o Debug](#passo-2-envie-a-pergunta-e-abra-o-debug)
  - [Passo 3: Conheça a janela de Debug](#passo-3-conheça-a-janela-de-debug)
  - [Passo 4: Use a barra de ferramentas](#passo-4-use-a-barra-de-ferramentas)
  - [Passo 5: As propriedades do colaborador](#passo-5-as-propriedades-do-colaborador)
  - [Passo 6: Ajuste o espaço de trabalho](#passo-6-ajuste-o-espaço-de-trabalho)
  - [Passo 7: Base de conhecimento, guidelines e modelo](#passo-7-base-de-conhecimento-guidelines-e-modelo)
  - [Passo 8: Entrada e saída do colaborador](#passo-8-entrada-e-saída-do-colaborador)
  - [Passo 9: O log detalhado (Node logs)](#passo-9-o-log-detalhado-node-logs)
  - [Resumo](#resumo)
  - [Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate](#sou-desenvolvedor-e-quero-me-aprofundar-no-watsonx-orchestrate)
  - [Próximos Passos](#próximos-passos)

---

## Passo 1: Abra o Assistente de Compra de Veículos

Se você acabou de concluir o Lab 4, ainda está na aba **Evaluate** do **Agente de Busca**. Clique na seta de voltar (**←**), ao lado do nome do agente.

![Aba Evaluate do Agente de Busca com a seta de voltar destacada](../../Assets_for_BuildBooks/labs/lab05/lab05_01.png)

Na tela **Build agents and tools**, clique no card **Assistente de Compra de Veículos**.

![Card do Assistente de Compra de Veículos na lista de agentes](../../Assets_for_BuildBooks/labs/lab05/lab05_02.png)

O agente abre na aba **Build** > **Behavior**. Antes de testar, repare em dois pontos que voltarão a aparecer no debug:

- **Model:** `GPT-OSS 120B — OpenAI (via Groq)`
- **Instructions:** depois da apresentação do agente vem o bloco `# REGRAS DE ROTEAMENTO`, que define para qual colaborador vai cada tipo de pergunta

No **Draft Preview**, a faixa **Running in debug mode** indica que a pré-visualização roda em modo de debug, o que habilita o ícone de debug em cada resposta. Digite a pergunta abaixo no campo de mensagem:

```
qual o carro mais caro que vcs tem?
```

![Pergunta digitada no Draft Preview em modo de debug](../../Assets_for_BuildBooks/labs/lab05/lab05_03.png)

---

## Passo 2: Envie a pergunta e abra o Debug

Envie a mensagem e leia a resposta:

- **Veículo:** Porsche 911 Carrera GTS
- **Valor:** R$ 776 974,10 (valor convertido do dólar americano)
- **Fechamento:** uma pergunta de aprofundamento, *"Você tem interesse em algum tipo específico de carro, como desempenho esportivo ou conforto de luxo?"*
- **Abaixo da resposta:** 4 ícones → positivo, negativo, copiar e **inseto** (debug)

> [!NOTE]
> O link **Show Reasoning**, ao lado do nome do agente, mostra um resumo das chamadas feitas antes da resposta. Para ver dados brutos, tempos e configurações, use o debug.

![Resposta do agente com o Porsche 911 Carrera GTS](../../Assets_for_BuildBooks/labs/lab05/lab05_04.png)

Passe o mouse sobre o inseto para confirmar o rótulo **Debug** e clique nele.

![Ícone de inseto com o rótulo Debug](../../Assets_for_BuildBooks/labs/lab05/lab05_05.png)

> [!IMPORTANT]
> O modo debug está disponível no watsonx Orchestrate tanto pela interface (UI) quanto por APIs e é destinado a quem desenvolve e mantém agentes e workflows na plataforma.
> Usuários finais e clientes não têm acesso a essa visão por padrão. O acesso só pode ser concedido quando fizer parte do caso de uso definido, com as permissões e os controles de segurança apropriados.

---

## Passo 3: Conheça a janela de Debug

A janela **Debug: Assistente de Compra de Veículos** abre por cima da tela de edição do agente.

> [!WARNING]
> A faixa amarela avisa: *This view shows the latest agent version. It might be different from the version that was used when this run was executed.* As propriedades exibidas são as da versão **atual** do agente. Se alguém editou o agente depois da execução, o que você lê aqui pode não ser o que valia quando a resposta foi gerada.

**Entendendo a divisão da tela**

| Área | Conteúdo |
|---|---|
| Esquerda | `Agent flow`: mapa dos nós do agente, com o seletor `Legends` no rodapé e o minimapa com zoom (`+`, `−`, ajustar à tela) no canto |
| Direita | Barra de ferramentas, `Execution timeline`, `Variables` e `Node properties` |
| Canto superior direito | `X` (**Close**): fecha o debug e volta para a tela do agente |

**Estrutura visível no canvas:**

- `User input` → `Assistente de Comp...` (`AGENT`)
- O orquestrador se liga a um nó de modelo `groq/openai/gpt-os...` (`LLM`), aos dois colaboradores e a um nó `Answer`
- `Agente de Busca` (`AGENT` + `COLLAB`) → modelo e `Answer`
- `Agente de suporte a...` (`AGENT` + `COLLAB`) → modelo, base `Catálogo de Carro c...` (`KNOWLEDGE`) e `Answer`

**Etiquetas dos nós:** `AGENT` é um agente; `COLLAB` marca o agente que atua como colaborador; `LLM` é uma chamada ao modelo; `KNOWLEDGE` é uma base de conhecimento; `ANSWER` é o nó de resposta final.

**A linha do tempo: 28 passos em 8.027s**

O passo `User input` vem selecionado, e o bloco `Variables` > `Summary` mostra a pergunta: `qual o carro mais caro que vcs tem?`. Abaixo dele aparecem os primeiros passos:

| Passo | Tempo | O que representa |
|---|---|---|
| `POST /orchestrate/runs` | 860 | A chamada que inicia a execução |
| `POST /v1/controls/enforce/:tenantID` → `Controls.execute` | 6 → 0 | A verificação dos controles do tenant, como o PII Filter criado no Lab 3, antes de a mensagem chegar ao agente |
| `LangGraph` | 6452 | A execução do agente |
| `Agent Reasoning` | 1537 | O orquestrador decide o que fazer com a pergunta |
| `WatsonxChatModel.chat` (`Model invoked`) | 539 | A chamada ao modelo: *Calling openai/gpt-oss-120b for reasoning* |
| `POST /v1/chat/completions` | 201 | A requisição HTTP ao modelo |
| `Preparing collaborator call: chat_with_collabo...` | 54 | A preparação da chamada ao colaborador |
| `Calling collaborator: chat_with_collaborator_a...` | 1 | O disparo da chamada |

> [!NOTE]
> Os tempos de cada passo aparecem com o sufixo `s`, mas estão em **milissegundos**: compare com o total de `8.027s` no topo da linha do tempo. No Passo 9 você confirma isso pelo próprio log.

![Janela de Debug com o Agent flow e a linha do tempo](../../Assets_for_BuildBooks/labs/lab05/lab05_06.png)

---

## Passo 4: Use a barra de ferramentas

A barra acima da linha do tempo reúne as setas de navegação (`<`, `>`, `∨`, `∧`) e quatro botões de visualização.

**4.1 — Restart (`⌘ + R`)**

Volta a seleção para o primeiro passo da linha do tempo.

![Botão Restart com o atalho ⌘ + R](../../Assets_for_BuildBooks/labs/lab05/lab05_07.png)

**4.2 — Highlight all nodes used in this run**

Realça no diagrama os nós que participaram da execução.

![Botão Highlight all nodes used in this run](../../Assets_for_BuildBooks/labs/lab05/lab05_08.png)

Clique no botão. Ele fica marcado (fundo cinza) e o canvas entra no modo de realce: os nós ficam esmaecidos, e o destaque passa a acompanhar o caminho da execução conforme você avança pelos passos.

![Canvas em modo de realce, com os nós esmaecidos](../../Assets_for_BuildBooks/labs/lab05/lab05_09.png)

**4.3 — Ocultar os nós não usados**

Clique no terceiro botão. O canvas passa a mostrar só os nós que participaram da execução e os desenha à medida que você avança pela linha do tempo. Com `User input` selecionado, aparece apenas o nó de entrada.

O rótulo do botão passa a ser **Show unused nodes**: é por ele que você traz o mapa completo de volta.

![Canvas com apenas o nó User input e o rótulo Show unused nodes](../../Assets_for_BuildBooks/labs/lab05/lab05_10.png)

Avance com a seta `>`. A seleção vai para `Controls.execute` e o canvas desenha o caminho usado:

- O `Assistente de Comp...` aparece em destaque, ligado ao `User input` por uma linha tracejada
- O ramo do `Agente de suporte a...` aparece com o modelo, a base `Catálogo de Carro c...` e o `Answer`
- **O `Agente de Busca` sumiu:** ele existe no agente, mas não foi acionado nesta conversa

O bloco `Variables` ganha a aba `Node logs`. Para `Controls.execute`, o `Summary` informa `No summary information available for this step`.

![Canvas com apenas os nós usados e o passo Controls.execute selecionado](../../Assets_for_BuildBooks/labs/lab05/lab05_11.png)

**4.4 — Navegue até o colaborador**

Use as setas para percorrer a linha do tempo e recolha os grupos que já leu com a seta ao lado de cada nome. Selecione **`Collaborator: Agente de suporte ao revendedor`** (4526).

- **No canvas:** o caminho tracejado vai do `User input` ao orquestrador e dele ao `Agente de suporte a...`, e os dois aparecem em destaque
- **Na linha do tempo:** depois do colaborador vêm `Answer` (2, *Preparing answer*) e uma nova verificação de controles (`POST /v1/controls/enforce/:tenantID` → `Controls.execute`), agora na saída
- **Em `Summary`:** `Input request` traz a pergunta e `Output response` traz a resposta do colaborador

> **Onde investigar primeiro:** o colaborador sozinho consumiu 4526 ms dos 8.027s da execução. É ali que está o trabalho pesado.

![Passo Collaborator: Agente de suporte ao revendedor selecionado](../../Assets_for_BuildBooks/labs/lab05/lab05_12.png)

**4.5 — Download trace data**

O último botão baixa os dados do rastreamento, para você analisar fora da ferramenta ou anexar a uma investigação.

![Botão Download trace data](../../Assets_for_BuildBooks/labs/lab05/lab05_13.png)

Repare que o botão **Show unused nodes** continua marcado: o canvas segue mostrando só o caminho usado. Clique nele quando quiser ver de novo o mapa completo, com o `Agente de Busca`.

![Botão Show unused nodes ainda marcado](../../Assets_for_BuildBooks/labs/lab05/lab05_14.png)

---

## Passo 5: As propriedades do colaborador

Com o passo do colaborador selecionado, arraste para cima o divisor (as reticências `...`) entre a linha do tempo e o bloco `Variables`. A linha do tempo encolhe, ganha barra de rolagem própria e sobra espaço para o resto:

- **`Summary`:** o `Output response` mostra a resposta completa do colaborador, com o Porsche, o valor e a pergunta de aprofundamento
- **`Node properties`:** quatro abas, `About` · `Knowledge Base` · `Guidelines` · `LLM Model`

Em `About`:

| Campo | Valor |
|---|---|
| `Name` | `Untitled_Agent_1_8792mN` (nome interno) |
| `Display name` | `Agente de suporte ao revendedor` |
| `Description` | Responde a perguntas e qualifica vendas para a concessionária, usando bases de conhecimento internas e externas |
| `Instructions` | Começam com *"Você é um Agente Virtual de Vendas da ABC Automóveis"* |

![Summary do colaborador e aba About em Node properties](../../Assets_for_BuildBooks/labs/lab05/lab05_15.png)

Recolha o bloco `Variables` (seta ao lado do nome) para ler as instruções com mais espaço:

- **Objetivo:** auxiliar clientes com informações claras, precisas e úteis para a decisão de compra
- **Bloco `# FONTE DE CONHECIMENTO`:** usar **exclusivamente** a base "Catálogo de Carros com Preços", não inventar preços, versões ou disponibilidade, avisar quando o dado não existir e nunca fazer suposições

![Instruções do colaborador com o bloco FONTE DE CONHECIMENTO](../../Assets_for_BuildBooks/labs/lab05/lab05_16.png)

Role até o fim das propriedades:

- A regra de fazer **no máximo UMA pergunta de aprofundamento** depois de responder, com exemplos
- O bloco `# RESTRIÇÕES`: não inventar, não citar processos presenciais fora da base, não afirmar estoque sem informação explícita e responder somente em Português do Brasil

| Campo | Valor |
|---|---|
| `Chat with doc` | `Disabled` |
| `Memory enabled` | `Disabled` |
| `Agent style` | `React_intrinsic` |
| `Node type` | **`Collaborator`** |
| `Agent type` | `native` |

> **Ligando comportamento e instrução:** a pergunta que fecha a resposta (*"Você tem interesse em algum tipo específico de carro...?"*) não é improviso do modelo. Ela vem da regra de fazer uma pergunta de aprofundamento. Quando um comportamento surpreende, confira primeiro se ele foi pedido nas instruções.

> [!TIP]
> Quando um agente parece ignorar o contexto de mensagens anteriores, confira o `Memory enabled`. É aqui que se descobre que a memória simplesmente não estava ligada.

![Fim das instruções e campos Memory enabled, Agent style e Node type](../../Assets_for_BuildBooks/labs/lab05/lab05_17.png)

---

## Passo 6: Ajuste o espaço de trabalho

Passe o mouse sobre o círculo com a seta, na divisa entre o `Agent flow` e o painel da direita. O rótulo é **Collapse**. Clique nele.

![Alça Collapse entre o canvas e o painel](../../Assets_for_BuildBooks/labs/lab05/lab05_18.png)

O painel da direita se recolhe e o canvas ocupa a largura toda. A barra de ferramentas passa a flutuar no canto superior direito do diagrama, com uma alça (`⠿`) para reposicioná-la.

> **Quando usar:** em agentes com muitos colaboradores e ferramentas, quando o diagrama for mais importante que os logs.

![Canvas em largura total com a barra de ferramentas flutuante](../../Assets_for_BuildBooks/labs/lab05/lab05_19.png)

Para trazer o painel de volta, clique no círculo na borda direita. O rótulo é **Expand**.

![Botão Expand na borda direita do canvas](../../Assets_for_BuildBooks/labs/lab05/lab05_20.png)

---

## Passo 7: Base de conhecimento, guidelines e modelo

Volte às abas de `Node properties` do colaborador.

**7.1 — Aba `Knowledge Base`**

| Campo | Valor |
|---|---|
| `Name` | `Cat_logo_de_Carro_com_pre_os_6747KA` |
| `Display name` | `Catálogo de Carro com preços` |
| `Description` | Informações sobre vários carros, com especificações e preços |
| `Created by` | `IBMid-691000KKI2` |
| `Updated at` | `2026-10-30T14:33:41.762848Z` |

- O nome interno troca os caracteres acentuados (`á`, `ç`) por `_`
- O `Updated at` diz quando a base mudou pela última vez. No Passo 9 você compara essa data com o horário da execução

> **Detalhe que o debug revela:** as instruções do colaborador citam "Catálogo de Carros com Preços", mas a base se chama "Catálogo de Carro com preços". Nesta execução a diferença não atrapalhou, porque a resposta veio do catálogo. Quando a busca falha, é esse tipo de divergência que vale conferir.

![Aba Knowledge Base com os dados do catálogo](../../Assets_for_BuildBooks/labs/lab05/lab05_21.png)

**7.2 — Aba `Guidelines`**

`No guidelines configured`: o comportamento do colaborador vem só das instruções.

![Aba Guidelines sem guidelines configuradas](../../Assets_for_BuildBooks/labs/lab05/lab05_22.png)

**7.3 — Aba `LLM Model`**

| Campo | Valor |
|---|---|
| `Id` | `groq/openai/gpt-oss-120b` |
| `Label` | `GPT-OSS 120B — OpenAI (via Groq)` |
| `Description` | Modelo open-weight da OpenAI para raciocínio, tarefas agênticas e usos variados de desenvolvimento |
| `Type` | `Groq` |
| `Tags` | 3 itens |

O colaborador usa o mesmo modelo do orquestrador, visto no Passo 1. Isso não é obrigatório: cada agente pode rodar em um modelo diferente, o que explica diferenças de comportamento entre as camadas. Esta aba é onde você confirma qual modelo respondeu em cada uma.

![Aba LLM Model com o modelo GPT-OSS 120B](../../Assets_for_BuildBooks/labs/lab05/lab05_23.png)

Expanda **Tags: 3 items**: `groq`, `recommended` e `default`.

![Tags do modelo expandidas](../../Assets_for_BuildBooks/labs/lab05/lab05_24.png)

---

## Passo 8: Entrada e saída do colaborador

Reabra o bloco `Variables`.

**8.1 — Aba `Input`**

| Campo | Valor |
|---|---|
| `Request` | `qual o carro mais caro que vcs tem?` |
| `Async flag` | `false` |
| `In async execution` | `0` |
| `Is Collaborator` | `false` |
| `Use supervisor interrupt handoff` | `false` |
| `Agent depth` | `1` |
| `Code act is question` | `false` |

- O `Request` é exatamente a pergunta do usuário: o orquestrador repassou a mensagem sem reescrevê-la
- `Async flag` `false` e `In async execution` `0`: execução síncrona, sem nada rodando em paralelo
- `Agent depth` `1`: o nível do agente na hierarquia de chamadas

![Aba Input do passo do colaborador](../../Assets_for_BuildBooks/labs/lab05/lab05_25.png)

**8.2 — Aba `Output`**

O `Response` traz a resposta do colaborador. Compare com o chat do Passo 2: o texto é **idêntico**. Nesta execução, o orquestrador entregou ao usuário exatamente o que o colaborador escreveu.

> Quando o tom ou o conteúdo final destoam do esperado, compare o `Output` do colaborador com a resposta que chegou ao usuário. É assim que se descobre em qual camada a alteração aconteceu.

![Aba Output com a resposta do colaborador](../../Assets_for_BuildBooks/labs/lab05/lab05_26.png)

---

## Passo 9: O log detalhado (Node logs)

Abra a aba `Node logs`. O `Detailed span` traz o registro completo do passo em JSON. O botão `Raw` alterna entre a versão formatada e o JSON puro, e o ícone de cópia, à direita, copia o conteúdo.

**9.1 — Cabeçalho do span**

| Campo | Valor | O que indica |
|---|---|---|
| `type` | `CHAIN` | O tipo do span |
| `environment` | `development` | A execução veio do ambiente de desenvolvimento (Draft Preview) |
| `startTime` | `2026-10-30T22:53:51.930Z` | O início do passo |
| `endTime` | `2026-10-30T22:53:56.456Z` | O fim do passo |
| `name` | `collaborator` | O nome do nó |
| `metadata.attributes` | IDs de sessão, thread, workspace e usuário, `workflow.name` `react_intrinsic` e o contexto da chamada | A rastreabilidade da execução |

> **Amarrando as pontas:**
> - `endTime` − `startTime` = **4,526 s**, o mesmo `4526` da linha do tempo. É a confirmação de que os tempos por passo estão em milissegundos.
> - A execução aconteceu às 22:53 (UTC) de 30/10, e a base foi atualizada às 14:33 do mesmo dia. Ou seja, a base não mudou depois da execução.

> [!WARNING]
> O contexto da chamada registra dados do usuário, como `wxo_email_id` e `wxo_user_name`. Trate logs copiados ou baixados como informação sensível.

![Node logs com o cabeçalho do span em JSON](../../Assets_for_BuildBooks/labs/lab05/lab05_27.png)

**9.2 — O histórico de mensagens**

Role até `messages`. É a conversa que o orquestrador tinha montado até chamar o colaborador:

1. A mensagem do usuário (`type: "human"`), com `content` igual à pergunta
2. A resposta do modelo, com `content` vazio e, em `additional_kwargs`, o raciocínio: **`"reasoning": "We need route to support reseller agent."`**

Esse `reasoning` é a resposta mais direta para *"por que ele chamou esse colaborador e não o outro"*.

> **A comparação que importa:** coloque esse raciocínio lado a lado com as `# REGRAS DE ROTEAMENTO` do orquestrador. Quando o roteamento sai errado, é essa comparação que mostra se o problema está na **instrução mal escrita** ou na **interpretação do modelo**.

![Histórico de mensagens com o raciocínio do roteamento](../../Assets_for_BuildBooks/labs/lab05/lab05_28.png)

**9.3 — A chamada ao colaborador**

| Campo | Valor | O que indica |
|---|---|---|
| `x-gateway-provider` | `groq` | O provedor que atendeu a chamada |
| `x-gateway-retry-attempt-count` / `retry_count` | `0` | Nenhuma nova tentativa |
| `configured_model` / `actual_model` | Iguais | O gateway usou o modelo configurado, sem trocar por outro |
| `finish_reason` | `tool_calls` | O modelo parou para chamar uma ferramenta, não para responder |
| `type` / `name` | `ai` / `Untitled_Agent_1_9587KL` | A mensagem é do modelo, em nome do orquestrador (nome interno) |
| `tool_calls[0].name` | `chat_with_collaborator_agente_de_suporte_ao_revendedor` | O colaborador escolhido |
| `tool_calls[0].args.message` | `qual o carro mais caro que vcs tem?` | A pergunta repassada intacta |

![Chamada de ferramenta para o colaborador no log](../../Assets_for_BuildBooks/labs/lab05/lab05_29.png)

**9.4 — Consumo e resultado da transferência**

| Campo | Valor |
|---|---|
| `input_tokens` | `804` |
| `output_tokens` | `58` |
| `total_tokens` | `862` |
| `output_token_details.reasoning` | `9` |

Em seguida vem a mensagem da ferramenta (`type: "tool"`), com o `content` `Transferring to - chat_with_collaborator_agente_de_suporte_ao_revendedor` e `status` `success`: a transferência para o colaborador deu certo.

No fim do trecho, o `current_agent_id` é `d2e3593f-5f3a-4d32-8375-6193eaf0465c`, o mesmo ID que aparece na URL do navegador para o Assistente de Compra de Veículos. É assim que se liga o nome interno `Untitled_Agent_1_9587KL` ao agente que você vê na tela.

> [!NOTE]
> O watsonx Orchestrate não faz cobrança por token e sim por **MAUs** (Monthly Active Users).
> Saiba mais sobre MAUs [nesta documentação](https://www.ibm.com/docs/en/watsonx/watson-orchestrate/base?topic=entitlements-licenses-cloud) ou com o time comercial responsável pela sua conta.

![Consumo de tokens e mensagem de transferência no log](../../Assets_for_BuildBooks/labs/lab05/lab05_30.png)

---

## Resumo

Parabéns!

Você concluiu o laboratório de debug de agentes no watsonx Orchestrate.

**O que você fez:**

- Enviou uma pergunta no Draft Preview em modo de debug e abriu o rastreamento pelo ícone de inseto
- Leu a linha do tempo de 28 passos, dos controles de entrada à chamada ao colaborador
- Realçou o caminho percorrido e ocultou os nós que ficaram de fora
- Conferiu as instruções, a base de conhecimento, as guidelines e o modelo do colaborador
- Comparou a saída do colaborador com a resposta entregue ao usuário
- Encontrou no log em JSON o raciocínio do roteamento, a chamada ao colaborador e o consumo de tokens

**O método de investigação em arquitetura multiagente:**

| # | Verificação | Onde olhar |
|---|---|---|
| 1 | O roteamento foi para o colaborador esperado? | Canvas com os nós não usados ocultos |
| 2 | Por que o orquestrador escolheu esse caminho? | `reasoning` no `Node logs` × `# REGRAS DE ROTEAMENTO` |
| 3 | O colaborador tinha as instruções, a base e o modelo esperados? | Abas de `Node properties` |
| 4 | A resposta foi alterada no caminho? | `Output` do colaborador × resposta no chat |
| 5 | Onde foi o tempo e quantos tokens foram usados? | Tempos da linha do tempo e `usage_metadata` no log |

Na maioria dos casos o problema aparece em um desses cinco pontos. Lembre que as propriedades exibidas são as da versão atual do agente.

---

## Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate

Todas as operações realizadas também estão disponíveis em uma experiência utilizando o ADK, o Agent Development Kit. [Clique aqui](https://developer.watson-orchestrate.ibm.com/) para saber mais sobre como criar agentes, tools, bases de conhecimento e muito mais.

## Próximos Passos

➜ [Clique aqui para navegar para o próximo lab, fazendo Deploy de Agentes com o watsonx Orchestrate](./Step_by_Step_Lab6.md)
