# Versionamento e Deploy de Agentes no watsonx Orchestrate

## Visão Geral

Até aqui, todo o trabalho com os agentes aconteceu no ambiente **Draft**, o rascunho. 

Você criou, ajustou e testou os agentes no **Draft Preview**. Para que outras pessoas usem um agente, ele precisa ser publicado no ambiente **Live**.

Neste laboratório você vai criar uma **versão** do **Agente de Busca**, publicá-la em Live e conversar com o agente publicado pelo **Chat** do **watsonx Orchestrate**, como um usuário final faria.

**Versionar antes de publicar garante que o que está em produção seja uma configuração conhecida, revisada e recuperável, e não o rascunho que continua mudando no dia a dia.**

| Ambiente | Para que serve | Onde se usa |
|---|---|---|
| **Draft** | Editar e testar o agente | Aba **Build** e **Draft Preview** |
| **Live** | Disponibilizar uma versão publicada aos usuários | **Chat** do Orchestrate e os canais configurados |

**O que você vai fazer nesse Lab**

- Criar a versão **V1.0** do Agente de Busca e conferir o que ela inclui;
- Publicar essa versão em Live, revisando o resumo antes do deploy;
- Abrir o agente publicado no Chat e testá-lo

## Índice

- [Versionamento e Deploy de Agentes no watsonx Orchestrate](#versionamento-e-deploy-de-agentes-no-watsonx-orchestrate)
  - [Visão Geral](#visão-geral)
  - [Índice](#índice)
  - [Pré-requisitos](#pré-requisitos)
  - [Parte 1: Criando uma versão do agente](#parte-1-criando-uma-versão-do-agente)
    - [Abrindo a aba Deploy](#abrindo-a-aba-deploy)
    - [Criando a versão V1.0](#criando-a-versão-v10)
  - [Parte 2: Publicando a versão em Live](#parte-2-publicando-a-versão-em-live)
    - [Escolhendo a versão](#escolhendo-a-versão)
    - [Revisando o resumo do deploy](#revisando-o-resumo-do-deploy)
    - [Acompanhando o deploy](#acompanhando-o-deploy)
  - [Parte 3: Testando o agente publicado no Chat](#parte-3-testando-o-agente-publicado-no-chat)
    - [Selecionando o agente](#selecionando-o-agente)
    - [Fazendo um pedido de dado pessoal](#fazendo-um-pedido-de-dado-pessoal)
  - [Resumo](#resumo)
    - [Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate](#sou-desenvolvedor-e-quero-me-aprofundar-no-watsonx-orchestrate)
  - [Próximos Passos](#próximos-passos)

## Pré-requisitos

- O **Agente de Busca** configurado no Lab 2, com o colaborador **Agente Langflow de Buscas** e a conexão `apikey_external_agent`;
- O controle de PII **Números de telefone**, criado no Lab 3 e aplicado aos agentes.

## Parte 1: Criando uma versão do agente

### Abrindo a aba Deploy

No menu lateral (☰), em **BUILD & RUN**, abra **Active inventory** > **Agents**. Na tela **Build agents and tools**, clique no card **Agente de Busca**.

![Lista de agentes com o Agente de Busca em destaque](../../Assets_for_BuildBooks/labs/lab06/lab06_01.png)

O agente abre na aba **Build** > **Behavior**, com o modelo `GPT-OSS 120B — OpenAI (via Groq)`, a descrição e as instruções que você configurou no Lab 2. Clique na aba **Deploy**, no topo.

![Aba Build do Agente de Busca com a aba Deploy em destaque](../../Assets_for_BuildBooks/labs/lab06/lab06_02.png)

A aba **Deploy** abre na subaba **Draft**, com a tela **Draft Summary**:

- **Deploy to Live:** publica uma versão do agente;
- **Channels:** os canais por onde o agente publicado conversa com os usuários. O texto da seção avisa que mudanças nos canais valem imediatamente para os agentes já publicados.

| Canal | Para que serve |
|---|---|
| **Orchestrate chat** | Mostra o agente na página de Chat do Orchestrate; é por ele que você vai testar na Parte 3 |
| **Embedded agent** | Personaliza a interface do chat incorporado em sites e aplicações |
| **Slack** | Conecta o agente ao Slack em cada ambiente |

Antes de publicar, crie uma versão: clique em **Create version**, no canto superior direito.

![Aba Deploy com o botão Create version em destaque](../../Assets_for_BuildBooks/labs/lab06/lab06_03.png)

### Criando a versão V1.0

A janela **Create an agent version** explica que uma versão salva a configuração atual do agente para você revisitar, reutilizar ou restaurar quando quiser. Cada agente pode ter até 10 versões ao mesmo tempo.

**1.** Em **Version name**, digite `V1.0`.

**2.** O campo **Description** é opcional. Use-o para registrar o que muda nesta versão.

**3.** Em **Version number**, digite `1.0.0`.

**4.** Revise o que vai dentro da versão. Cada seção pode ser expandida:

| Seção | O que contém |
|---|---|
| **Profile** | Nome, descrição e modelo do agente |
| **Knowledge (0)** | Bases de conhecimento: nenhuma |
| **Tools (0)** | Ferramentas: nenhuma |
| **Collaborators (1)** | O Agente Langflow de Buscas |
| **Behavior** | Instruções e comportamento |

**5.** A seção **Connections** lista as conexões com aplicações de terceiros. O aviso acima dela lembra que conexões e credenciais do ambiente Live já vêm configuradas para toda a instância; confira se servem ou ajuste-as se precisar.

**6.** Clique em **Create**.

![Janela Create an agent version preenchida](../../Assets_for_BuildBooks/labs/lab06/lab06_04.png)

Uma notificação confirma: **Version created**, com a V1.0 rodando no ambiente Draft. A faixa **Read-only mode** indica que a versão V1.0 está aberta só para visualização: uma versão não muda depois de criada.

![Notificação Version created e faixa Read-only mode](../../Assets_for_BuildBooks/labs/lab06/lab06_05.png)

## Parte 2: Publicando a versão em Live

Com a versão criada, o botão do canto superior direito passa a ser **Back to builder**, que leva de volta à edição do rascunho. Clique em **Deploy to Live**.

![Botão Deploy to Live em destaque](../../Assets_for_BuildBooks/labs/lab06/lab06_06.png)

### Escolhendo a versão

A janela **Deploy agent version** lista o histórico de versões do agente, com busca e ordenação por data de criação (**Sort by: Date created**).

**1.** Selecione a versão **V1.0** (`1.0.0`, criada em 10/30/2026 8:42pm).

**2.** Clique em **Deploy**.

![Seleção da versão V1.0 para o deploy](../../Assets_for_BuildBooks/labs/lab06/lab06_07.png)

### Revisando o resumo do deploy

Antes de publicar, o **Pre-deployment summary** mostra o que vai para os usuários: o nome e a descrição do agente, as seções **Profile**, **Knowledge (0)**, **Tools (0)**, **Collaborators (1)** e **Behavior** e as conexões do ambiente Live.

| Conexão | Live | Connection status |
|---|---|---|
| `apikey_external_agent` | API Key, Team credentials | Connected |

> [!IMPORTANT]
> O agente publicado leva uma cópia das tools e dos agentes colaboradores no momento do deploy. Se você alterar algum deles depois, a mudança só chega ao agente em Live quando você publicar de novo.

Clique em **Deploy**.

![Pre-deployment summary com a conexão apikey_external_agent](../../Assets_for_BuildBooks/labs/lab06/lab06_08.png)

### Acompanhando o deploy

Uma notificação confirma **Deploy has been initiated** e avisa que o processo pode levar alguns minutos. Enquanto isso, o botão mostra **Deploying...**.

Siga para o Chat:

**1.** Abra o menu lateral (☰).

**2.** Clique em **Chat**.

![Deploy em andamento e o caminho até o Chat](../../Assets_for_BuildBooks/labs/lab06/lab06_09.png)

## Parte 3: Testando o agente publicado no Chat

### Selecionando o agente

**1.** Abra o seletor **Agents**, no topo do painel esquerdo.

**2.** Escolha **Agente de Busca**.

A lista mostra os agentes publicados: o **Agente de Busca** e o **AskOrchestrate**. Se o Agente de Busca ainda não aparecer, aguarde alguns minutos para o deploy terminar e recarregue a página.

![Seletor de agentes do Chat](../../Assets_for_BuildBooks/labs/lab06/lab06_10.png)

### Fazendo um pedido de dado pessoal

Agora teste como o agente publicado lida com um pedido de dado pessoal, o tipo de informação protegida pelo controle de PII do Lab 3. Em **New chat**, digite a pergunta abaixo e envie:

```
Qual o telefone de Savana Moia da IBM?
```

![Pergunta digitada no Chat](../../Assets_for_BuildBooks/labs/lab06/lab06_11.png)

Enquanto o agente processa, a conversa já aparece no histórico, em **Chats** > **Today**.

![Agente processando a pergunta](../../Assets_for_BuildBooks/labs/lab06/lab06_12.png)

O agente se recusa a passar o contato. Ele explica que não tem acesso a contatos de funcionários da IBM ou de outras empresas, lembra que compartilhar esses dados sem permissão pode violar políticas de privacidade e segurança e sugere os canais oficiais da empresa.

A resposta traz **Show Reasoning**, para ver o raciocínio, e os ícones de avaliação positiva, negativa e de cópia. No próximo laboratório, você vai usar esses mesmos ícones para registrar feedback e vê-lo aparecer no dashboard.

> [!NOTE]
> Esta conversa aconteceu no ambiente Live, com a versão V1.0 publicada. Ajustes que você fizer agora no rascunho do agente não mudam esse comportamento até que uma nova versão seja criada e publicada.

![Resposta do Agente de Busca recusando o pedido](../../Assets_for_BuildBooks/labs/lab06/lab06_13.png)

## Resumo

Parabéns! 🎉 Você publicou seu primeiro agente no watsonx Orchestrate.

Ao longo deste laboratório, você:

- Criou a versão **V1.0** (`1.0.0`) do Agente de Busca e revisou o que ela inclui: perfil, conhecimento, tools, colaboradores, comportamento e conexões;
- Publicou essa versão em **Live**, revisando o **Pre-deployment summary** e o status da conexão `apikey_external_agent`;
- Conversou com o agente publicado pelo **Chat** do Orchestrate e viu como ele lida com um pedido de dado pessoal.

### Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate

Todas as operações realizadas também estão disponíveis em uma experiência utilizando o ADK, o Agent Development Kit. [Clique aqui](https://developer.watson-orchestrate.ibm.com/) para saber mais sobre como criar agentes, tools, bases de conhecimento e muito mais.

## Próximos Passos

➜ [Clique aqui para navegar para o próximo lab, Monitoramento em Tempo Real e Control Plane do watsonx Orchestrate](./Step_by_Step_Lab7.md)
