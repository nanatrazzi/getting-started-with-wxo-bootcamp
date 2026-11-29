# Adicionando Agentes Externos e Orquestradores com watsonx Orchestrate

## Índice

- [Adicionando Agentes Externos e Orquestradores com watsonx Orchestrate](#adicionando-agentes-externos-e-orquestradores-com-watsonx-orchestrate)
  - [Índice](#índice)
  - [Visão Geral](#visão-geral)
  - [Parte 1: Conectar Agente de Busca de Terceiros](#parte-1-conectar-agente-de-busca-de-terceiros)
    - [Criando o Agente de Busca](#criando-o-agente-de-busca)
    - [Importando o agente externo via A2A](#importando-o-agente-externo-via-a2a)
    - [Criando a conexão com o agente externo](#criando-a-conexão-com-o-agente-externo)
    - [Ensinando o Agente de Busca a usar o colaborador](#ensinando-o-agente-de-busca-a-usar-o-colaborador)
    - [Testando o Agente de Busca](#testando-o-agente-de-busca)
  - [Parte 2: Criar o Agente Orquestrador](#parte-2-criar-o-agente-orquestrador)
    - [Criando o Assistente de Compra de Veículos](#criando-o-assistente-de-compra-de-veículos)
    - [Conectando os agentes especializados](#conectando-os-agentes-especializados)
    - [Definindo as regras de roteamento](#definindo-as-regras-de-roteamento)
    - [Teste 1: consulta híbrida com catálogo e web](#teste-1-consulta-híbrida-com-catálogo-e-web)
    - [Rastreando o caminho da resposta](#rastreando-o-caminho-da-resposta)
    - [Verificando a fonte da resposta](#verificando-a-fonte-da-resposta)
    - [Teste 2: quando o agente decide *não* buscar na web](#teste-2-quando-o-agente-decide-não-buscar-na-web)
  - [Resumo](#resumo)
    - [Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate](#sou-desenvolvedor-e-quero-me-aprofundar-no-watsonx-orchestrate)
  - [Próximos Passos](#próximos-passos)

## Visão Geral

Neste laboratório, você vai explorar como conectar e orquestrar múltiplos agentes no **watsonx Orchestrate** para criar experiências mais completas e inteligentes.

Você vai aprender conceitos fundamentais de arquiteturas multiagentes, integração de um agente externo, descoberta de capacidades e tomada de decisão baseada em contexto, permitindo que cada agente contribua com sua especialidade para resolver as solicitações dos usuários.

> [!NOTE]
> **Pré-requisito:** este laboratório assume que você já concluiu o [laboratório 1](Step_by_Step_Lab1.md) e criou o **Agente de suporte ao revendedor**, com a base de conhecimento do catálogo de veículos. Esse agente será reutilizado aqui como o responsável pelas consultas ao catálogo.

![watsonx Orchestrate](../../Assets_for_BuildBooks/lab-external-agents-orchestrator.PNG)

> [!IMPORTANT]
> Este laboratório utiliza um agente externo, ou seja, esse agente não foi desenvolvido no **watsonx Orchestrate.** Para as atividades deste exercício, será utilizado um agente criado com o Langflow, integrado ao Orchestrate por meio do protocolo **A2A (Agent to Agent)**.
>
> Para estabelecer a comunicação entre os agentes, você vai precisar da **URL do agente** e da respectiva **API Key**. Essas credenciais serão fornecidas pelo instrutor. Obtenha-as antes de começar, para que todas as etapas possam ser executadas corretamente.
> 
> Para saber mais sobre o protocolo de comunicação A2A, clique [aqui](https://www.ibm.com/br-pt/think/topics/agent2agent-protocol).

## Parte 1: Conectar Agente de Busca de Terceiros

Nesta parte, você vai criar o **Agente de Busca** e conectar a ele um agente externo que pesquisa na web informações sobre carros, como avaliações de proprietários e dados de mercado. 

### Criando o Agente de Busca

Para criar um novo agente, volte à lista de agentes clicando na seta de voltar, no canto superior esquerdo da tela.

![Seta de voltar no editor do Agente de suporte ao revendedor](../../Assets_for_BuildBooks/labs/lab02/lab02_01.png)

Na tela **Build agents and tools**, clique em **Create agent +**, no canto superior direito.

![Build agents and tools, botão Create agent](../../Assets_for_BuildBooks/labs/lab02/lab02_02.png)

Na janela **Create an agent**, em **Other ways to start**, escolha **Create from scratch**, a mesma opção usada no laboratório anterior para montar um agente do zero.

![Create an agent, Create from scratch](../../Assets_for_BuildBooks/labs/lab02/lab02_03.png)

O editor do novo agente se abre com o nome provisório **Untitled Agent 1** e o painel **Behavior** selecionado.

![Editor do novo agente, ainda como Untitled Agent 1](../../Assets_for_BuildBooks/labs/lab02/lab02_04.png)

Preencha o perfil:

**1.** Em **Agent name**, informe `Agente de Busca`.

**2.** Em **Model**, mantenha `GPT-OSS 120B — OpenAI (via Groq)`.

**3.** Em **Description**, copie e cole o texto abaixo:

```
Este agente pesquisa no Google informações em tempo real, como avaliações de usuários, classificações e comparações de mercado, mas apenas para carros que estão em nosso catálogo. Não deve fornecer informações sobre veículos não vendidos pela nossa concessionária.
```

**4.** Clique na aba **Agents**. É nela que você vai conectar o colaborador externo.

![Perfil do Agente de Busca preenchido](../../Assets_for_BuildBooks/labs/lab02/lab02_05.png)

**5.** A aba ainda está vazia (*Start by adding an agent*). Clique em **Add Agents**.

![Aba Agents vazia, botão Add Agents](../../Assets_for_BuildBooks/labs/lab02/lab02_06.png)

### Importando o agente externo via A2A

**6.** A janela **Add Agents** mostra três formas de adicionar um colaborador: **Catalog** (agentes pré-construídos), **Local instance** (agentes que já existem na sua instância) e **Import** (registrar um agente externo). Escolha **Import**, já que o agente de busca foi construído em outra plataforma.

![Add Agents, opção Import](../../Assets_for_BuildBooks/labs/lab02/lab02_07.png)

A janela **Import agent** se abre na etapa **Agent type**, com quatro tipos de agente:

**External agent:** permite registrar um agente hospedado por você ou por terceiros. O provedor mais comum é o `external_chat`, que integra qualquer agente capaz de expor um endpoint. Além dele, há suporte ao protocolo A2A e a integrações específicas com watsonx AI Agent Builder, watsonx Assistant e Salesforce Agentforce.

Agentes externos e agentes baseados em A2A podem ser desenvolvidos em qualquer framework, como BeeAI, LangGraph ou CrewAI, e hospedados na infraestrutura de sua escolha, por exemplo no Code Engine. Nesse modelo, o watsonx Orchestrate conhece apenas o endpoint e as credenciais de acesso; modelos, guardrails, observabilidade e logs permanecem sob responsabilidade da plataforma que hospeda o agente.

**LangGraph agent** (marcado como *Preview*): o agente é importado e executado nativamente no runtime do watsonx Orchestrate. Diferentemente dos agentes externos, que continuam hospedados em sua própria infraestrutura, o agente LangGraph passa a fazer parte da plataforma. Com isso, ele herda recursos como identidade, autenticação, monitoramento e políticas de governança do ambiente.

**watsonx Orchestrate assistant:** adiciona um assistente criado diretamente no Assistant Builder do watsonx Orchestrate. Como o assistente permanece dentro do próprio tenant, não há necessidade de comunicação com serviços externos.

**External watsonx Assistant:** permite importar um assistente criado no IBM watsonx Assistant. Nesse caso, o assistente permanece em uma instância separada, com seu próprio perímetro de segurança, endpoint e credenciais de acesso.

**7.** Mantenha selecionada a opção **External agent**, que registra um agente construído com um provedor externo.

**8.** Clique em **Next**.

![Import agent, etapa Agent type](../../Assets_for_BuildBooks/labs/lab02/lab02_08.png)

Você chega à etapa **Register**, onde ficam os detalhes técnicos da conexão.

**9.** Em **External protocol**, mantenha `External agent via A2A standard`.

**10.** Em **A2A protocol version**, abra o menu e escolha `0.3.0`, a versão do protocolo usada neste laboratório.

![Register, protocolo A2A e versão 0.3.0](../../Assets_for_BuildBooks/labs/lab02/lab02_09.png)

**11.** Em **External agent's URL**, cole o endereço do agente externo que o instrutor compartilhou. É por essa URL que o watsonx Orchestrate busca o *Agent Card*, o documento que descreve as capacidades do agente no padrão A2A, e envia as requisições em tempo de execução.

**12.** Na seção **Define new agent**, em **Display name**, informe `Agente Langflow de Buscas`. Esse é o nome pelo qual o agente vai aparecer dentro do Orchestrate, independentemente de como foi construído. Use exatamente esse nome, porque as instruções que você vai escrever mais adiante se referem a ele.

**13.** Em **Description of agent capabilities**, cole o texto abaixo. 

```
Este agente se conecta ao serviço Tavily para realizar uma busca na web e retornar os principais resultados
```

![URL do agente, display name e descrição de capacidades](../../Assets_for_BuildBooks/labs/lab02/lab02_10.png)

Role até **Advanced settings**. Essas opções controlam como o agente externo se comunica com o Orchestrate:

- **Support streaming** Permite que as respostas sejam enviadas gradualmente, à medida que são geradas, em vez de aguardar a resposta completa.
- **Support push notifications** Habilita o envio de notificações assíncronas pelo agente para informar atualizações ou resultados posteriores.
- **Send conversation history** Envia ao agente externo o histórico da conversa, fornecendo contexto adicional para a interação.

Neste laboratório, nenhuma dessas funcionalidades será utilizada, pois o agente apenas recebe uma solicitação, faz a busca na web e devolve o resultado. **Mantenha as três opções em `Off`.**

**14.** Clique em **Next**.

![Advanced settings desabilitados e botão Next](../../Assets_for_BuildBooks/labs/lab02/lab02_11.png)

### Criando a conexão com o agente externo

Na etapa **Connect**, vamos definir como o Orchestrate vai se autenticar no agente externo. 

> [!NOTE]
> No exemplo, a lista está vazia (*No connections*). Em um ambiente compartilhado, ela pode exibir conexões criadas por outras pessoas. Isso é normal. Como você vai criar uma credencial dedicada para este agente, não é necessário reaproveitar nenhuma delas.

**15.** Clique em **Add connection**. Se a lista já tiver outras conexões, use o botão **Add A2A agent connection**, no canto superior direito da lista.

![Connect, lista de conexões vazia](../../Assets_for_BuildBooks/labs/lab02/lab02_12.png)

A janela **Add connection** tem três etapas: **Define connection details**, **Configure draft environment** e **Configure live environment**.

**16.** Em **Connection ID (Required)**, informe `apikey_external_agent`. Esse campo aceita apenas letras, números, underscores (`_`) e hífens (`-`), porque é o identificador técnico usado internamente e pela CLI ou ADK.

**17.** Em **Display name**, repita `apikey_external_agent`, o nome amigável que aparece nas telas do produto.

O campo **Connection description** é opcional e serve para descrever a finalidade da credencial. Neste laboratório, você pode deixá-lo em branco.

**18.** Clique em **Save and continue**.

![Define connection details](../../Assets_for_BuildBooks/labs/lab02/lab02_13.png)

**19.** O Orchestrate avisa que, depois de criada, a conexão não pode ser renomeada nem excluída. Confira o ID e o nome informados e clique em **Continue**.

![Aviso antes de criar a conexão](../../Assets_for_BuildBooks/labs/lab02/lab02_14.png)

Na etapa **Configure draft environment**, você define as credenciais usadas quando testa o agente no **Draft Preview**, antes de publicá-lo. Em seguida, vai repetir a configuração para o ambiente **live**. Manter os dois separados permite, por exemplo, usar uma chave de teste no draft e a chave de produção no live.

Mantenha **Single sign-on (SSO)** em `Off`.

**20.** Abra a lista **Authentication type**. Ela mostra os padrões suportados: **API Key** (uma chave fixa enviada em cada requisição), **Basic Auth** (usuário e senha em Base64), **Bearer Token** (um token no cabeçalho `Authorization`) e variações de **OAuth2**, para fluxos com consentimento do usuário ou máquina a máquina. Selecione **API Key**.

![Authentication type, opção API Key](../../Assets_for_BuildBooks/labs/lab02/lab02_15.png)

Com **API Key** selecionado, novos campos aparecem.

**21.** Confira o campo **Server URL**. Ele já vem preenchido com a URL do agente que você informou na etapa **Register**, e o link **Reset** restaura esse valor caso você o altere. Se o campo estiver vazio, cole a mesma URL fornecida pelo instrutor.

**22.** Em **API Key Location**, mantenha `header`, o local onde o agente externo espera receber a chave. Deixe **API key name** em branco; também não é necessário adicionar **Runtime Parameters**.

**23.** Em **Credential type**, defina quem fornece a credencial:

- **Member credentials:** cada usuário informa a própria chave. Indicado quando o acesso deve ser individualizado.
- **Team credentials:** uma única credencial, fornecida por você, é compartilhada por todos os usuários do ambiente.

Selecione **Team credentials**, já que todos vão usar a mesma chave do agente de busca.

![Server URL, API Key Location e Team credentials](../../Assets_for_BuildBooks/labs/lab02/lab02_16.png)

**24.** No campo **API Key**, cole a chave fornecida pelo instrutor. Ela autentica as requisições enviadas ao agente externo.

**25.** Clique em **Next**.

![API Key preenchida e botão Next](../../Assets_for_BuildBooks/labs/lab02/lab02_17.png)

A notificação **Configuration added successfully** confirma o draft, e você chega à etapa **Configure live environment**. Repare que ela começa vazia, com **Member credentials** pré-selecionado.

**26.** Para não repetir todo o preenchimento, clique em **Paste draft configuration**. Isso copia as definições do draft (tipo de autenticação, Server URL, localização da chave, tipo de credencial e a própria chave) para o ambiente live.

> [!WARNING]
> Esta configuração é adequada para este laboratório, mas não é recomendado utilizar as mesmas decrendiais para ambientes de produção e desenvolvido. Em cenários reais, cada ambiente deve utilizar credenciais, permissões e configurações apropriadas, seguindo as políticas de segurança da organização.

Neste exercício, utilize a mesma configuração apresentada e prossiga normalmente.

![Configure live environment, Paste draft configuration](../../Assets_for_BuildBooks/labs/lab02/lab02_18.png)

Revise o resultado: **Authentication type** deve estar como `API Key`, **API Key Location** como `header`, **Credential type** como `Team credentials`, e o campo **API Key** deve estar preenchido.

**27.** Clique em **Finish**.

![Live environment configurado e botão Finish](../../Assets_for_BuildBooks/labs/lab02/lab02_19.png)

De volta à etapa **Connect** da janela **Import agent**, a nova entrada **apikey_external_agent** aparece na lista, com os ambientes **Draft** e **Live** configurados.

**28.** Selecione o *radio button* à esquerda de **apikey_external_agent** para indicar que é essa credencial que o Orchestrate deve usar ao se comunicar com o agente externo.

**29.** Clique em **Done**.

Você volta à aba **Agents** do **Agente de Busca**, e a notificação **New Connection added!** confirma que a conexão foi criada. A lista de colaboradores pode levar alguns segundos para ser atualizada.

![Notificação New Connection added!](../../Assets_for_BuildBooks/labs/lab02/lab02_21.png)

Quando a notificação **Agents updated** aparecer, o **Agente Langflow de Buscas** estará na lista de colaboradores, com a descrição que você definiu ao importá-lo.

Com o agente externo importado, o **Agente de Busca** ganhou um especialista à disposição. O **watsonx Orchestrate** passa a atuar como orquestrador: interpreta o pedido do usuário, identifica que a tarefa é de busca na web e delega ao **Agente Langflow de Buscas**, de forma transparente, mesmo esse agente tendo sido construído em outra plataforma.

### Ensinando o Agente de Busca a usar o colaborador

Agora vamos ensinar ao agente quando e como usar esse novo colaborador.

**30.** Clique na aba **Behavior**.

![Agente Langflow de Buscas listado como colaborador](../../Assets_for_BuildBooks/labs/lab02/lab02_22.png)

**31.** Localize o campo **Instructions**, que ainda está vazio.

![Campo Instructions vazio](../../Assets_for_BuildBooks/labs/lab02/lab02_23.png)

Cole no campo as instruções abaixo. Elas fazem o agente validar, antes de qualquer busca, se o veículo mencionado pelo usuário pertence ao catálogo, mesmo diante de nomes incompletos, apelidos ou pequenos erros de digitação:

```
# VALIDAÇÃO DE VEÍCULO

Antes de atender qualquer solicitação, identifique qual veículo do catálogo o usuário está tentando mencionar.

A identificação deve ser flexível e tolerar:

- Nomes incompletos
- Pequenas variações de escrita
- Erros de digitação
- Apelidos e abreviações comuns
- Omissão da marca ou da versão

Exemplos válidos:

- "Versa" → Nissan Versa
- "Nissan Versa" → Nissan Versa
- "Kona" → Hyundai Kona Electric
- "Hyundai Kona" → Hyundai Kona Electric
- "Spider" → Alfa Romeo Spider
- "Alfa Spider" → Alfa Romeo Spider
- "911" → Porsche 911 Carrera GTS
- "Porsche 911" → Porsche 911 Carrera GTS
- "Carrera GTS" → Porsche 911 Carrera GTS
- "Niro" → Kia Niro
- "Kia Nero" → Kia Niro
- "Kia Niro" → Kia Niro

Se houver alta confiança de que o veículo mencionado corresponde a um item do catálogo, chame o agente **Agente Langflow de Buscas** para ele tratar da solicitação. Todas as solicitações do usuário devem ir para o **Agente Langflow de Buscas**, a pergunta deve ser enviada para ele, e retornada.

Somente rejeite a solicitação quando não for possível associar o veículo informado a nenhum dos modelos do catálogo.

Se o veículo NÃO pertencer ao catálogo, responda exatamente:

"Desculpe, eu só posso fornecer informações sobre os seguintes veículos: Nissan Versa, Hyundai Kona Electric, Alfa Romeo Spider, Porsche 911 Carrera GTS e Kia Niro."
```

O campo passa a exibir o início das instruções, a partir de `# VALIDAÇÃO DE VEÍCULO`.

![Instruções de validação de veículo preenchidas](../../Assets_for_BuildBooks/labs/lab02/lab02_24.png)

### Testando o Agente de Busca

Teste o agente no **Draft Preview**. Digite a pergunta abaixo e envie:

```
pesquisa sobre o Alfa Romeo Spider
```

![Pergunta sobre o Alfa Romeo Spider no Draft Preview](../../Assets_for_BuildBooks/labs/lab02/lab02_25.png)

Como a pesquisa é feita pelo agente externo, a resposta pode levar alguns instantes. Enquanto isso, o chat exibe **Thinking...** e mensagens de progresso, como *Preparing your response...* e *The agent is processing your request...*.

![Agente processando a solicitação](../../Assets_for_BuildBooks/labs/lab02/lab02_26.png)

![Mensagens de progresso durante o processamento](../../Assets_for_BuildBooks/labs/lab02/lab02_27.png)

O agente reconhece o veículo, delega a pesquisa ao colaborador externo e devolve um resumo organizado em seções. A **História** conta que o Spider foi produzido de 1966 a 1993 e novamente de 1994 a 2010, e que o primeiro modelo, o "Duetto", foi apresentado no Salão de Genebra de 1966. Depois vêm **Evolução**, **Características** e **Modelos**, com as gerações Duetto, Series 2, Series 3, Spider 916 e Spider 939.

![Início da resposta sobre o Alfa Romeo Spider](../../Assets_for_BuildBooks/labs/lab02/lab02_29.png)

Na sequência aparecem **Desempenho**, **Conclusão** e **Especificações**, com motor, potência, velocidade máxima, aceleração, peso e dimensões.

![Desempenho, conclusão e especificações do Alfa Romeo Spider](../../Assets_for_BuildBooks/labs/lab02/lab02_30.png)

A resposta termina com as dimensões do carro e um convite para novas perguntas.

![Final da resposta sobre o Alfa Romeo Spider](../../Assets_for_BuildBooks/labs/lab02/lab02_31.png)

**Conferindo quem respondeu**

A resposta não diz de onde veio a informação. Para confirmar que o agente externo foi acionado, clique em **Show Reasoning**, ao lado do nome do agente e do horário da mensagem.

![Show Reasoning na resposta do Agente de Busca](../../Assets_for_BuildBooks/labs/lab02/lab02_32.png)

O painel se expande e mostra um único passo. Clique em **Step 1** para abrir os detalhes.

![Step 1 do raciocínio do Agente de Busca](../../Assets_for_BuildBooks/labs/lab02/lab02_33.png)

O **Step 1** mostra a ferramenta `chat_with_collaborator_Agente_Langflow_de_Buscas`, usada pelo Agente de Busca para conversar com o colaborador externo. O **Input** é a sua pergunta, repassada sem alterações:

```json
{
  "message": "pesquisa sobre o Alfa Romeo Spider"
}
```

O **Output** confirma a transferência: `Transferring to - chat_with_collaborator_Agente_Langflow_de_Buscas_5018gH`. O sufixo no final do nome identifica a instância do agente externo importado e pode ser diferente no seu ambiente.

![Step 1 com a chamada ao Agente Langflow de Buscas](../../Assets_for_BuildBooks/labs/lab02/lab02_34.png)

**Fazendo uma pergunta de acompanhamento**

Na mesma conversa, envie uma pergunta de acompanhamento, sem citar o nome do carro:

```
há pessoas comparando os dois na web?
```

![Pergunta de acompanhamento sobre comparações na web](../../Assets_for_BuildBooks/labs/lab02/lab02_35.png)

Repare que a pergunta não diz quem são "os dois". O agente precisa usar o contexto da conversa para entender que o assunto continua sendo o Alfa Romeo Spider. A resposta confirma que há muitas pessoas comparando o Spider com outros esportivos e lista exemplos: **Fiat Spider**, **Mazda MX-5 Miata**, **Porsche 911** e **Ferrari**.

Clique em **Show Reasoning** nessa nova resposta.

![Resposta sobre comparações e Show Reasoning](../../Assets_for_BuildBooks/labs/lab02/lab02_37.png)

Expanda o **Step 1**. A ferramenta é a mesma, mas o **Input** agora tem quatro linhas. Além da mensagem, aparece o campo `thread_id`, que não existia na primeira chamada:

```json
{
  "message": "há pessoas comparando os dois na web?",
  "thread_id": "<identificador da conversa>"
}
```

O `thread_id` identifica a conversa em andamento com o agente externo. É ele que permite ao **Agente Langflow de Buscas** relacionar a nova pergunta à pesquisa anterior sobre o Spider, mesmo sem o nome do carro na mensagem. O **Output** mostra novamente a transferência para `chat_with_collaborator_Agente_Langflow_de_Buscas_5018gH`.

![Step 1 da pergunta de acompanhamento, com thread_id](../../Assets_for_BuildBooks/labs/lab02/lab02_38.png)

Logo abaixo do raciocínio está a resposta, que começa pelas comparações encontradas na web.

![Raciocínio e início da resposta sobre comparações](../../Assets_for_BuildBooks/labs/lab02/lab02_39.png)

No final, o agente aponta onde essas comparações aparecem: fóruns (Reddit r/cars, Autotrader, Car and Driver), sites de avaliação de carros (Car and Driver, Motor Trend, Autocar) e redes sociais (Instagram, Facebook, Twitter). Nada disso está no catálogo da concessionária. É o agente externo pesquisando na web em tempo real, e não apenas repetindo informações internas.

![Final da resposta sobre comparações na web](../../Assets_for_BuildBooks/labs/lab02/lab02_40.png)

## Parte 2: Criar o Agente Orquestrador

Agora que o **Agente de Busca** já delega tarefas de pesquisa externa para o **Agente Langflow de Buscas**, vamos criar um terceiro agente: um orquestrador que recebe a pergunta do usuário e decide, sozinho, qual dos dois especialistas deve responder (o agente de catálogo do laboratório 1 ou o agente de busca que você acabou de configurar), ou se os dois precisam ser consultados juntos.

### Criando o Assistente de Compra de Veículos

Volte à lista de agentes clicando na seta de voltar (**All agents**), no canto superior esquerdo.

![Seta de voltar, All agents](../../Assets_for_BuildBooks/labs/lab02/lab02_41.png)

A lista agora mostra três agentes: **Agente de Busca**, **Agente de suporte ao revendedor** e **AskOrchestrate**. Clique em **Create agent +**.

![Lista de agentes com Create agent em destaque](../../Assets_for_BuildBooks/labs/lab02/lab02_42.png)

Em **Other ways to start**, clique em **Create from scratch**.

![Create an agent, Create from scratch](../../Assets_for_BuildBooks/labs/lab02/lab02_43.png)

O editor abre um novo **Untitled Agent 1**.

![Editor do novo agente orquestrador](../../Assets_for_BuildBooks/labs/lab02/lab02_44.png)

Preencha o perfil do novo agente:

**1.** Em **Agent name**, informe `Assistente de Compra de Veículos`.

**2.** Em **Model**, mantenha `GPT-OSS 120B — OpenAI (via Groq)`.

**3.** Em **Description**, copie e cole:

```
Assistente inteligente de compra de carros que roteia consultas para agentes especializados. Fornece informações abrangentes tanto do nosso catálogo quanto de pesquisas externas de mercado.
```

**4.** Clique na aba **Agents**.

![Perfil do Assistente de Compra de Veículos](../../Assets_for_BuildBooks/labs/lab02/lab02_45.png)

### Conectando os agentes especializados

**5.** Clique em **Add Agents**.

![Aba Agents vazia do orquestrador](../../Assets_for_BuildBooks/labs/lab02/lab02_46.png)

**6.** Na janela **Add Agents**, escolha **Local instance**, já que os dois agentes que você vai conectar agora, o de catálogo e o de busca, já existem nesta mesma instância do **watsonx Orchestrate.**

![Add Agents, opção Local instance](../../Assets_for_BuildBooks/labs/lab02/lab02_47.png)

A janela **Add agents to 'Assistente de Compra de Veículos'** lista os agentes disponíveis na sua instância, inclusive o **Agente Langflow de Buscas**, identificado com a etiqueta **External agent**.

**7.** Marque o **Agente de Busca**.

**8.** Marque o **Agente de suporte ao revendedor**. O contador **Selected agents (2)** confirma a seleção.

> [!NOTE]
> Não marque o **Agente Langflow de Buscas** nem o **AskOrchestrate**. O agente externo já é acionado pelo **Agente de Busca**, que valida o veículo antes de cada pesquisa. Conectá-lo direto ao orquestrador pularia essa validação.

**9.** Clique em **Add to agent**.

![Seleção dos dois agentes especializados](../../Assets_for_BuildBooks/labs/lab02/lab02_48.png)

A notificação **Agents updated** confirma a inclusão, e a aba **Agents** passa a listar os dois colaboradores, cada um com sua descrição. Repare que o card do **Agente de Busca** indica **Agents 1**: é o colaborador externo que ele já carrega.

### Definindo as regras de roteamento

Agora vamos ensinar ao orquestrador como decidir, a cada pergunta, para qual colaborador encaminhar a solicitação.

**10.** Clique na aba **Behavior**.

![Dois colaboradores listados na aba Agents](../../Assets_for_BuildBooks/labs/lab02/lab02_49.png)

**11.** No campo **Instructions**, copie e cole a lógica de roteamento abaixo. Ela cobre três cenários: consultas que dependem só do catálogo, consultas que dependem só de pesquisa externa e consultas híbridas, que precisam dos dois agentes ao mesmo tempo:

```
Você é o Assistente de Compra de Veículos. Sua função é identificar a intenção do usuário e encaminhar a solicitação para o agente especializado correto.

# REGRAS DE ROTEAMENTO

## 1. CONSULTAS SOBRE CATÁLOGO → Agente de suporte ao revendedor

Encaminhe para o agente **Agente de suporte ao revendedor** quando o usuário pedir:

- Preço
- Especificações
- Disponibilidade
- Versões
- Comparação entre veículos do catálogo
- Informações da concessionária
- Informações de estoque

Exemplos:

- "Qual o preço do Versa?"
- "Me mostre os SUVs disponíveis"
- "Compare o Versa e o Kona"
- "Quais são as especificações do Porsche 911?"

## 2. PESQUISA EXTERNA → Agente de Busca

Encaminhe para o agente **Agente de Busca** quando o usuário pedir:

- Avaliações de proprietários
- Reviews
- Opiniões de usuários
- Reclamações comuns
- Notícias
- Recalls
- Comparações de mercado
- Análises especializadas

Exemplos:

- "O que os donos falam do Porsche 911?"
- "Existem recalls do Kona?"
- "Quais são os principais problemas do Niro?"
- "Busque avaliações do Versa"

Observação:
- Esta regra se aplica tanto para veículos do catálogo quanto para veículos que não fazem parte do catálogo.

## 3. CONSULTAS HÍBRIDAS → AMBOS OS AGENTES

Quando a pergunta exigir informações internas do catálogo e pesquisa externa.

Exemplos:

- "O que os avaliadores dizem sobre o Porsche 911 e quais são suas especificações?"
- "Compare o Versa com seus concorrentes e mostre os dados técnicos."

Fluxo:

1. Consultar o agente **Agente de suporte ao revendedor**
2. Consultar o agente **Agente de Busca**
3. Consolidar os resultados em uma única resposta.

# REGRAS ADICIONAIS

- Sempre determine primeiro se o veículo pertence ao catálogo, consultando o agente **Agente de suporte ao revendedor.**
- Nunca rejeite uma consulta apenas porque o usuário informou um nome parcial.
- Sempre prefira interpretar o veículo pretendido quando houver alta confiança.
- Somente peça esclarecimentos quando houver ambiguidade real.
- Para pesquisas externas, utilize exclusivamente o agente **Agente de Busca**
```

![Regras de roteamento no campo Instructions](../../Assets_for_BuildBooks/labs/lab02/lab02_50.png)

### Teste 1: consulta híbrida com catálogo e web

Com o **Assistente de Compra de Veículos** conectado aos seus colaboradores, agora vamos verificar se eles realmente conversam entre si. Os dois testes a seguir respondem a três perguntas:

- O agente orquestrador consegue identificar sozinho **qual** especialista deve atender cada trecho de uma pergunta?
- Ele consegue **combinar** dados internos (catálogo da concessionária) com dados externos (pesquisa na web) em uma única resposta?
- E, quando a pergunta não exige busca externa, ele tem juízo de **não** acionar o agente de busca à toa?

No painel **Draft Preview**, envie a consulta abaixo:

```
Busque sobre o Kia Niro com o Hyundai Kona Electric e faça uma comparação
```

Repare que essa pergunta é propositalmente ambígua quanto à origem da informação. Ela não diz "consulte o catálogo" nem "pesquise na internet". Quem precisa tomar essa decisão é o agente orquestrador, com base nas regras de roteamento definidas no campo **Instructions**.

![Consulta híbrida no Draft Preview](../../Assets_for_BuildBooks/labs/lab02/lab02_51.png)

A resposta chega com o título **Comparativo Kia Niro vs. Hyundai Kona Electric**. O primeiro bloco, **Dados internos (catálogo)**, é uma tabela com ano e cor, preço, motor, torque, bateria, autonomia (EPA), tração, capacidade de passageiros, recarga e itens de segurança dos dois modelos.

![Tabela de dados internos do catálogo](../../Assets_for_BuildBooks/labs/lab02/lab02_52.png)

Guarde os preços, porque eles voltam a aparecer mais adiante:

| Modelo | Preço (catálogo) |
|---|---|
| Kia Niro | R$ 168.324,10 |
| Hyundai Kona Electric | R$ 139.834,10 |

A linha **Disponibilidade** aparece como *Consulte a concessionária* para os dois modelos, seguida da observação *"A base não traz estoque em tempo real; entre em contato com a ABC Dealership para confirmar."* Esse é um comportamento desejável, em vez de inventar um dado que não existe na base, o agente declara a ausência dele.

O segundo bloco muda de fonte. Em **Avaliações de proprietários & análises especializadas**, o agente lista pontos fortes e pontos fracos de cada veículo, informação que não está no catálogo da concessionária e só poderia ter vindo de uma busca na web.

![Disponibilidade e avaliações do Kia Niro](../../Assets_for_BuildBooks/labs/lab02/lab02_53.png)

A resposta termina com **Qual escolher?**: o Kona se destaca para quem prioriza autonomia e desempenho elétrico, e o Niro para quem precisa de mais espaço interno. O agente também sugere verificar incentivos locais e fazer um test-drive, e fecha com uma pergunta para refinar a escolha.

![Avaliações do Kona Electric e recomendações](../../Assets_for_BuildBooks/labs/lab02/lab02_54.png)

> [!NOTE]
> Compare as duas partes da resposta. O catálogo descreve o Kia Niro como elétrico (150 kW), mas as avaliações da web falam em eficiência de combustível de um modelo híbrido/plug-in. O Niro existe em versões híbridas e elétricas, e o agente juntou as duas fontes sem conciliá-las. É um bom exemplo de por que vale rastrear a origem de cada informação, como você vai fazer a seguir.

### Rastreando o caminho da resposta

A resposta ficou boa, mas ainda é uma caixa-preta. Para entender quem foi acionado, clique em **Show Reasoning**, ao lado do nome do agente e do horário da mensagem.

![Show Reasoning na resposta do orquestrador](../../Assets_for_BuildBooks/labs/lab02/lab02_55.png)

O painel se expande e mostra **quatro** passos numerados. Cada passo traz a ferramenta chamada, o **Input** que o agente enviou e o **Output** que recebeu de volta. Clique em **Step 1**.

![Os quatro passos do raciocínio](../../Assets_for_BuildBooks/labs/lab02/lab02_56.png)

**Step 1: o orquestrador chama o especialista interno**

O primeiro passo aciona a ferramenta `chat_with_collaborator_agente_de_suporte_ao_revendedor`. Repare no conteúdo do **Input**:

```json
{
  "message": "Quais são as especificações técnicas, preço e disponibilidade dos veículos Kia Niro e Hyundai Kona Electric?",
  "thread_id": null
}
```

Esse texto **não** foi escrito por você. O orquestrador leu a pergunta original, entendeu que parte dela dependia de dados da concessionária e formulou uma sub-pergunta específica para o colaborador certo. O **Output** confirma a transferência: `Transferring to - chat_with_collaborator_agente_de_suporte_ao_revendedor`.

Clique em **Step 2**.

![Step 1, chamada ao Agente de suporte ao revendedor](../../Assets_for_BuildBooks/labs/lab02/lab02_57.png)

**Step 2: o especialista consulta a base de conhecimento**

Já dentro do Agente de suporte ao revendedor, o segundo passo chama a ferramenta `Catálogo_de_Carro_com_preços` com uma consulta enxuta:

```json
{
  "query": "Kia Niro"
}
```

O **Output** tem 38 linhas e vem do documento `Catalog_with_prices_clean.pdf`, com trechos do catálogo e preços. É daqui que sai o bloco de dados internos da resposta.

> [!NOTE]
> No início do Output aparece o texto *Fotografia do Kia Nero amarelo*. O catálogo de origem escreve o modelo como **Nero**, enquanto o carro da Kia se chama **Niro**. Mesmo com a divergência de grafia, o agente conseguiu casar a consulta "Kia Niro" com o registro do catálogo.

Clique em **Step 3**.

![Step 2, consulta à base de conhecimento](../../Assets_for_BuildBooks/labs/lab02/lab02_58.png)

**Step 3: o orquestrador chama o especialista de busca**

Com os dados internos em mãos, o orquestrador parte para a segunda metade da pergunta e aciona `chat_with_collaborator_agente_de_busca`, novamente com uma sub-pergunta que ele mesmo formulou:

```json
{
  "message": "Busque avaliações de proprietários e análises especializadas sobre o Kia Niro e o Hyundai Kona Electric, incluindo pontos fortes e fracos.",
  "thread_id": null
}
```

O **Output** confirma a transferência: `Transferring to - chat_with_collaborator_agente_de_busca`. Clique em **Step 4**.

![Step 3, chamada ao Agente de Busca](../../Assets_for_BuildBooks/labs/lab02/lab02_59.png)

**Step 4: o segundo salto, até o agente externo**

Este é o passo mais interessante do laboratório. O Agente de Busca **não** responde sozinho, ele repassa a mesma mensagem para `chat_with_collaborator_Agente_Langflow_de_Buscas`, e o **Output** mostra a transferência para `chat_with_collaborator_Agente_Langflow_de_Buscas_5018gH`, o mesmo agente externo que você importou via protocolo A2A e testou na Parte 1.

![Step 4, repasse ao Agente Langflow de Buscas](../../Assets_for_BuildBooks/labs/lab02/lab02_60.png)

Colocando os quatro passos lado a lado, o desenho da execução fica assim:

```
Usuário
  └─ Assistente de Compra de Veículos (orquestrador)
       ├─ Agente de suporte ao revendedor          ← dados internos
       │    └─ Catálogo_de_Carro_com_preços        (base de conhecimento / PDF)
       └─ Agente de Busca                          ← dados externos
            └─ Agente Langflow de Buscas           (agente externo via A2A)
```

### Verificando a fonte da resposta

Falta um último detalhe. Role até o fim da resposta. Logo abaixo da última frase há um pequeno botão de seta. Clique nele.

![Botão de seta abaixo da resposta](../../Assets_for_BuildBooks/labs/lab02/lab02_61.png)

O painel exibe o card do documento `Catalog_with_prices_clean.pdf`, com o trecho que fundamentou a resposta e um link **View source**. O contador `1/5` no rodapé indica que cinco trechos da base foram recuperados para montar aquela mensagem, e as setas `<` e `>` permitem navegar entre eles. Este primeiro trecho traz as especificações do Hyundai Kona Electric.

Clique no ícone de expandir, no canto inferior direito do card.

![Card da citação com o ícone de expandir](../../Assets_for_BuildBooks/labs/lab02/lab02_62.png)

Uma janela exibe o trecho completo do PDF, com a parte usada na resposta destacada. Repare que, logo depois do destaque, o documento ainda traz o `Cupom: ALFA20OFF` que você investigou no laboratório 1. Feche a janela no **X**, no canto superior direito.

![Trecho completo do catálogo, com a parte citada em destaque](../../Assets_for_BuildBooks/labs/lab02/lab02_63.png)

Enquanto o **Show Reasoning** responde *"por onde a resposta passou"*, as citações respondem *"em que documento ela se apoia"*. São duas perguntas diferentes e igualmente importantes quando você precisa auditar um agente:

- A resposta veio de uma fonte controlada por você ou de uma busca externa livre?
- O trecho recuperado sustenta mesmo a afirmação que o agente fez?

### Teste 2: quando o agente decide *não* buscar na web

Se o orquestrador sempre chamasse todos os colaboradores, o roteamento não teria valor nenhum. Vamos verificar se ele sabe se conter.

Clique no ícone **Reset chat**, no canto superior direito do painel **Draft Preview**, para começar uma conversa limpa. Isso é importante: sem o reset, o agente pode reaproveitar o contexto da comparação anterior e o teste perde a validade.

![Botão Reset chat](../../Assets_for_BuildBooks/labs/lab02/lab02_64.png)

Com o chat zerado, envie a consulta abaixo:

```
me apresente as opções disponíveis que vocês tem no catálogo e os preços
```

![Consulta sobre o catálogo no chat zerado](../../Assets_for_BuildBooks/labs/lab02/lab02_65.png)

Desta vez a resposta é uma tabela única com os cinco veículos do catálogo, trazendo ID, marca, modelo, ano, cor e preço:

| ID | Marca | Modelo | Ano | Cor | Preço (R$) |
|---|---|---|---|---|---|
| VEH-001 | Nissan | Versa | 2024 | Azul | 95.778,20 |
| VEH-002 | Hyundai | Kona Electric | 2022 | Preto | 139.834,10 |
| VEH-003 | Alfa Romeo | Spider | 1991 | Vermelho | 103.082,00 |
| VEH-004 | Porsche | 911 Carrera GTS | não informado | Cinza | 776.974,10 |
| VEH-005 | Kia | Nero | 2026 | Amarelo | 168.324,10 |

O agente fecha dizendo que esses são todos os modelos da base de conhecimento e faz uma **Pergunta de aprofundamento** sobre critérios como uso urbano, economia de combustível ou preferência por carro elétrico.

Note que o registro VEH-005 aparece como **Kia Nero**, exatamente como está impresso no catálogo, confirmando a divergência de grafia vista no Step 2 do teste anterior. E o preço de R$ 139.834,10 do Kona Electric é o mesmo que apareceu na comparação, o que prova que aquele bloco realmente veio da base interna.

Clique em **Show Reasoning** para conferir o caminho.

![Tabela do catálogo e Show Reasoning](../../Assets_for_BuildBooks/labs/lab02/lab02_66.png)

Agora são apenas **dois** passos, e não quatro. Clique em **Step 1**.

![Os dois passos do raciocínio](../../Assets_for_BuildBooks/labs/lab02/lab02_67.png)

O Step 1 encaminha para o Agente de suporte ao revendedor. Desta vez o orquestrador praticamente repassa a pergunta original, sem dividi-la em partes, porque ela inteira é sobre o catálogo:

```json
{
  "message": "Me apresente as opções disponíveis que vocês tem no catálogo e os preços"
}
```

Clique em **Step 2**.

![Step 1, encaminhamento ao Agente de suporte ao revendedor](../../Assets_for_BuildBooks/labs/lab02/lab02_68.png)

O Step 2 consulta a base de conhecimento pela ferramenta `Catálogo_de_Carro_com_preços`, com a query `list all models and prices`, e recebe 38 linhas do `Catalog_with_prices_clean.pdf`.

![Step 2, consulta ao catálogo](../../Assets_for_BuildBooks/labs/lab02/lab02_69.png)

Logo abaixo dos dois passos está a tabela da resposta. O Agente de Busca e o agente externo do Langflow **não foram acionados**, e esse é o resultado esperado. A pergunta era sobre o estoque próprio, um dado que existe internamente, então não havia razão para uma busca na web. Roteamento seletivo é o que separa um sistema multiagente de um sistema que apenas encarece e atrasa cada resposta.

![Raciocínio com dois passos e a tabela da resposta](../../Assets_for_BuildBooks/labs/lab02/lab02_70.png)

> [!NOTE]
> Cada colaborador acionado é uma chamada de modelo a mais, com latência e consumo próprios. Comparar os quatro passos do primeiro teste com os dois passos do segundo é a forma mais direta de mostrar, na prática, o custo de um roteamento mal calibrado.

**Conferindo a fonte do Teste 2**

Abra as citações pela seta abaixo da resposta, como no teste anterior. Desta vez, o primeiro trecho (`1/5`) é a página do **Porsche 911 Carrera GTS**. Clique no ícone de expandir do card.

![Citação da página do Porsche 911 Carrera GTS](../../Assets_for_BuildBooks/labs/lab02/lab02_71.png)

A janela mostra a página 4 do catálogo, com o registro **VEH-004** destacado: Marca, modelo, ano "não informado na origem", cor e preço. Repare no texto que vem antes do destaque, ainda da página anterior: o próprio catálogo avisa que aquelas especificações devem ser tratadas como **NÃO VERIFICADAS** e que só marca, modelo, ano, cor e preço são confiáveis. Avisos como esse só aparecem quando você abre a fonte, mais um motivo para conferir as citações.

Feche a janela no **X**.

![Trecho completo da página 4 do catálogo](../../Assets_for_BuildBooks/labs/lab02/lab02_72.png)

De volta ao chat, o card continua aberto. Use as setas `<` e `>` para navegar pelos outros trechos recuperados.

![Card da citação após fechar a janela](../../Assets_for_BuildBooks/labs/lab02/lab02_73.png)

-----

## Resumo

Parabéns! 🎉

Você concluiu o Laboratório 2. Além de reforçar tudo o que já sabia sobre criação de agentes, você deu um passo importante. Aprendeu a conectar um agente construído fora do **watsonx Orchestrate** por meio do protocolo A2A e a montar um agente orquestrador capaz de decidir, sozinho, para qual especialista encaminhar cada pergunta, seja o catálogo interno, a busca externa ou os dois ao mesmo tempo.

Esse é o tipo de arquitetura multiagente que sustenta soluções reais de produção. 

### Sou desenvolvedor e quero me aprofundar no watsonx Orchestrate

Todas as operações realizadas também estão disponíveis em uma experiência utilizando o ADK (Agent Development Kit). [Clique aqui](https://developer.watson-orchestrate.ibm.com/) para saber mais sobre como criar agentes, tools, bases de conhecimento e muito mais.

## Próximos Passos

<b>➜</b> [Clique aqui para acessar o próximo laboratório, Realizando avaliação de Agentes com watsonx Orchestrate](./Step_by_Step_Lab3.md)
