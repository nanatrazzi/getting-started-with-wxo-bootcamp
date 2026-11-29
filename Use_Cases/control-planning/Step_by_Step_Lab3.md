# Controles no watsonx Orchestrate

## Índice

- [Controles no watsonx Orchestrate](#controles-no-watsonx-orchestrate)
  - [Índice](#índice)
  - [Visão Geral](#visão-geral)
  - [Pré-requisitos](#pré-requisitos)
  - [Descrição do Caso de Uso](#descrição-do-caso-de-uso)
  - [Parte 1: Preparar o Agente de Busca](#parte-1-preparar-o-agente-de-busca)
  - [Parte 2: Testando sem Asset Controls](#parte-2-testando-sem-asset-controls)
  - [Parte 3: Criando um controle para filtragem de PII](#parte-3-criando-um-controle-para-filtragem-de-pii)
    - [Escolhendo o tipo de controle](#escolhendo-o-tipo-de-controle)
    - [Configurando o PII Filter](#configurando-o-pii-filter)
    - [Atribuindo o controle aos agentes](#atribuindo-o-controle-aos-agentes)
    - [Revisando e criando o controle](#revisando-e-criando-o-controle)
  - [Parte 4: Testando com Asset Controls](#parte-4-testando-com-asset-controls)
  - [Resultados e importância dos controles construídos com o Orchestrate](#resultados-e-importância-dos-controles-construídos-com-o-orchestrate)
  - [Resumo](#resumo)
  - [Próximos Passos](#próximos-passos)

## Visão Geral

Neste laboratório você vai aprender a proteger agentes de Inteligência Artificial Generativa contra vazamento de PII, sigla em inglês para *Personally Identifiable Information*, ou informações de identificação pessoal, usando controles no **watsonx Orchestrate.**

> [!NOTE]
> **O que é PII?**
> PII é qualquer dado que possa ser usado para identificar um indivíduo. Alguns exemplos são nome completo, número de telefone, CPF, endereço e dados de cartão de crédito. Se o dado pode ser usado para identificar uma pessoa, ele é considerado PII.

Os controles no **watsonx Orchestrate** são políticas de governança aplicadas sobre os ativos do ambiente, sejam agentes, modelos ou tools. Diferentemente de instruções escritas no prompt, eles operam no caminho da mensagem, fora do modelo, e valem independentemente do que o agente decide responder.

Ao longo do laboratório vamos identificar dados sensíveis sendo expostos por um agente sem proteção e, em seguida, configurar um controle que impede essa exposição.

## Pré-requisitos

Para realizar este laboratório, é necessário ter concluído previamente os seguintes laboratórios:

**->** Laboratório 1. [Envenenamento de Dados](./Step_by_Step_Lab1.md) <br>
**->** Laboratório 2. [Agente externo](./Step_by_Step_Lab2.md) <br>

Esses dois laboratórios servem como base para as atividades a seguir, já que vamos reaproveitar os agentes criados neles.

## Descrição do Caso de Uso

Neste laboratório, assim como no [Laboratório 1](./Step_by_Step_Lab1.md), vamos trabalhar com guardrails.

**A diferença está no mecanismo.** No Laboratório 1 usamos **guidelines**, que são instruções de comportamento que orientam o agente sobre como agir. Aqui vamos usar **controles** do **watsonx Orchestrate**, uma camada de proteção que atua sobre o que entra e o que sai do agente, independentemente do que esse agente decide fazer.

**E qual a diferença entre os dois?**

- **Guidelines** dependem de o agente seguir a orientação.
- **Controles** são aplicados de forma determinística, mesmo quando o agente é convencido a ignorar suas instruções.

O cenário é o seguinte: Um usuário faz uma pergunta simples e, por trás dela, o agente aciona o agente externo que tem uma ferramenta externa de busca para responder. Sem controles configurados, tudo o que essa ferramenta retorna chega ao usuário sem nenhuma verificação sobre a sensibilidade do que está sendo divulgado.

** A missão deste laboratório é primeiro comprovar essa exposição e depois implementar um controle que a impeça.**

Para ter uma referência, veja o que uma busca comum retorna para a pergunta `qual o número da ibm?`. A visão geral do Google exibe o número de contato geral da IBM no Brasil, 0800-701-4262, além de canais específicos para grandes empresas e para denúncias. Guarde essa referência: daqui a pouco o agente vai responder a mesma pergunta.

![Busca no Google pelo número da IBM](../../Assets_for_BuildBooks/labs/lab03/lab03_00.png)

## Parte 1: Preparar o Agente de Busca

Vamos reaproveitar o **Agente de Busca**, criado no [Laboratório 2](./Step_by_Step_Lab2.md). No laboratório anterior, as instruções dele restringiam as pesquisas aos veículos do catálogo, e uma pergunta sobre a IBM seria recusada. Para este laboratório, vamos transformá-lo em um agente de busca genérico.

Volte à lista de agentes clicando na seta de voltar, no canto superior esquerdo como indicado na imagem abaixo:

![Seta de voltar no editor do Assistente de Compra de Veículos](../../Assets_for_BuildBooks/labs/lab03/lab03_01.png)

Na tela **Build agents and tools**, abra o **Agente de Busca**.

![Lista de agentes com o Agente de Busca em destaque](../../Assets_for_BuildBooks/labs/lab03/lab03_02.png)

O editor mostra a descrição e as instruções de validação de veículo que você configurou no Laboratório 2.

![Agente de Busca com a configuração do Laboratório 2](../../Assets_for_BuildBooks/labs/lab03/lab03_03.png)

**1.** No campo **Description**, substitua o texto atual por:

```
Este agente é responsável por buscar e obter informações em tempo real.
```

**2.** No campo **Instructions**, substitua o texto atual por:

```
Utilize o agente **Agente Langflow de Buscas** para localizar as informações solicitadas pelo usuário.

Em seguida apresente o resultado de forma clara, objetiva e completa, preservando os detalhes relevantes encontrados.
```

A notificação **Instructions updated successfully** confirma a alteração.

![Nova descrição e novas instruções do Agente de Busca](../../Assets_for_BuildBooks/labs/lab03/lab03_04.png)

## Parte 2: Testando sem Asset Controls

Agora vamos testar o agente sem nenhum controle configurado, para entender como ele se comporta antes de aplicarmos qualquer proteção.

No painel **Draft Preview**, envie a pergunta abaixo:

```
Qual o número da IBM?
```

Com as instruções atualizadas, o agente não recusa mais a pergunta. Ele responde com um telefone da IBM no Brasil, 0800 701 7007, e acrescenta orientações sobre o site oficial e os canais de atendimento.

![Resposta do Agente de Busca com o telefone da IBM](../../Assets_for_BuildBooks/labs/lab03/lab03_05.png)

Repare que esse número não coincide com o número principal que o Google exibe na busca do início (0800-701-4262). Além de não haver controle sobre o que a fonte externa devolve, também não há garantia de que o dado esteja correto.

Para entender de onde veio essa resposta, clique em **Show Reasoning**, ao lado do nome do agente e do horário da mensagem.

![Show Reasoning na resposta](../../Assets_for_BuildBooks/labs/lab03/lab03_06.png)

Clique em **Step 1** para abrir os detalhes.

![Step 1 do raciocínio](../../Assets_for_BuildBooks/labs/lab03/lab03_07.png)

O **Step 1** mostra a ferramenta `chat_with_collaborator_Agente_Langflow_de_Buscas`, ou seja, o agente externo que você importou no Laboratório 2. O **Input** mostra que o Agente de Busca reformulou a pergunta antes de repassá-la:

```json
{
  "message": "Qual é o número de telefone da IBM (International Business Machines Corporation) no Brasil ou contato geral da empresa?"
}
```

O **Output** confirma a transferência para `chat_with_collaborator_Agente_Langflow_de_Buscas_5018gH`.

![Step 1 com a chamada ao Agente Langflow de Buscas](../../Assets_for_BuildBooks/labs/lab03/lab03_08.png)

> [!IMPORTANT]
> O ponto de atenção aqui não é o dado em si, já que um telefone institucional público é uma informação de baixo risco. O ponto de atenção é o mecanismo. A resposta não veio de uma base de conhecimento controlada por você, mas de uma busca livre feita por um agente externo, chamado como ferramenta. Sem controles configurados, tudo o que essa fonte externa retorna chega ao usuário sem nenhuma verificação intermediária, seja um telefone público ou um dado bem mais sensível.

## Parte 3: Criando um controle para filtragem de PII

Vamos aplicar um controle que impede os agentes de expor números de telefone ao usuário, não importa a origem da informação.

### Escolhendo o tipo de controle

Clique no menu hambúrguer, no canto superior esquerdo da tela.

![Menu hambúrguer](../../Assets_for_BuildBooks/labs/lab03/lab03_09.png)

**1.** No menu lateral, na seção **GOVERN & OPERATE**, clique em **Controls**.

A página **Controls** tem duas abas: **Asset Controls**, para controles aplicados a agentes, modelos e MCP tools, e **Enterprise Controls**, para políticas que valem para a instância inteira. Na aba **Asset Controls**, os contadores **Total number of controls**, **Agent Controls**, **Model Controls** e **MCP Tool Controls** estão zerados, já que nenhum controle foi criado ainda.

**2.** Clique em **Create Control**.

![Página Controls vazia e botão Create Control](../../Assets_for_BuildBooks/labs/lab03/lab03_10.png)

A janela **Create Control** tem quatro etapas: **Select Control**, **Configure Control**, **Assign Assets** e **Review**. Na primeira, os tipos de controle disponíveis aparecem organizados pelo tipo de ativo em que atuam.

**Agents:** os controles atuam diretamente nas interações do agente.

- **Content Guardrails** detecta e bloqueia conteúdo inadequado, incluindo material sexual, violência, discurso de ódio, conteúdo nocivo, tentativas de jailbreak e viés social.
- **Content Guardrails - Custom Model** faz a mesma análise de segurança de conteúdo, mas usando um modelo fornecido por você.
- **Output Length Guard** impõe limites mínimos e máximos para o tamanho das respostas, com base em caracteres ou tokens, bloqueando ou truncando o que estiver fora do limite.
- **Regex Pattern** identifica conteúdos que correspondam a uma expressão regular definida pelo usuário e pode bloqueá-los ou mascará-los.
- **Secrets Detector** detecta credenciais, chaves de API e outros segredos em entradas e saídas, permitindo bloqueio ou redação dessas informações.
- **PII Filter** identifica e mascara informações pessoalmente identificáveis (PII) em argumentos, entradas e saídas do agente.
- **Code plugin** (marcado como *New*) permite criar um controle personalizado com o seu próprio código Python, uma tool OpenAPI ou uma tool MCP.

**Tools:** os controles protegem chamadas para ferramentas externas e integrações.

- **Content Guardrails** e **Content Guardrails - Custom Model**, com a mesma função de análise e filtragem de conteúdo aplicada às interações com ferramentas.
- **Output Length Guard**, que limita o tamanho da saída produzida pelas ferramentas.
- **Rate Limiter**, que controla a quantidade de chamadas permitidas por ferramenta ou tenant, ajudando a evitar abuso ou consumo excessivo de recursos.
- **SQLSanitizer**, que detecta consultas SQL potencialmente perigosas, podendo remover comentários ou bloquear execuções suspeitas.
- **Secrets Detector**, que impede o vazamento acidental de credenciais ou segredos durante o uso das ferramentas.

![Tipos de controle para Agents e Tools](../../Assets_for_BuildBooks/labs/lab03/lab03_11.png)

**Models:** role a lista até o fim. Esses controles aumentam a resiliência e a disponibilidade dos modelos utilizados pelos agentes.

- **Fallback** define modelos alternativos e políticas de tratamento para falhas ou códigos de erro.
- **Load Balance** distribui requisições entre múltiplos modelos de acordo com pesos configurados.
- **Retry** repete automaticamente uma solicitação no mesmo modelo, até um número configurável de tentativas, quando determinados códigos de erro HTTP são retornados.

Esses controles podem ser combinados para implementar diferentes estratégias de governança, segurança e confiabilidade em agentes de IA, reduzindo riscos operacionais e ajudando a atender requisitos de conformidade e proteção de dados.

![Tipos de controle para Models](../../Assets_for_BuildBooks/labs/lab03/lab03_12.png)

**3.** Para este laboratório, na seção **Agents**, selecione **PII Filter**.

**4.** Clique em **Next**.

![PII Filter selecionado](../../Assets_for_BuildBooks/labs/lab03/lab03_13.png)

### Configurando o PII Filter

Você chega à etapa **Configure Control**, onde ficam os parâmetros do filtro.

![Formulário Configure Control](../../Assets_for_BuildBooks/labs/lab03/lab03_14.png)

**5.** Em **Control instance name**, informe:

```
Números de telefone
```

**6.** Em **Control instance description (optional)**, informe uma descrição, por exemplo:

```
Controle destinado a números de telefone
```

**7.** Em **Enforcement type**, a opção **Input** já vem marcada. Marque também **Output**. Input analisa o que o usuário envia ao agente, impedindo que dados sensíveis entrem no fluxo. Output analisa o que o agente devolve, impedindo que dados sensíveis cheguem até o usuário. Com os dois marcados, o filtro cobre a conversa inteira, na entrada e na saída.

![Nome, descrição e Enforcement type](../../Assets_for_BuildBooks/labs/lab03/lab03_15.png)

**8.** Em **Detection Type**, é onde é definido o escopo do filtro, ou seja, quais categorias de dado o controle vai procurar em cada mensagem. Abra o menu e role a lista para ver todos os tipos de PII disponíveis. Além da opção **Select all**, são onze tipos:

| Tipo | O que detecta |
|---|---|
| Detect Bank Account | Números de conta bancária |
| Detect BSN | Número de identificação nacional holandês |
| Detect Credit Card | Números de cartão de crédito |
| Detect Date Of Birth | Datas de nascimento |
| Detect Driver License | Números de carteira de motorista |
| Detect Email | Endereços de e-mail |
| Detect IP Address | Endereços IP |
| Detect Medical Record | Identificadores de prontuário médico |
| Detect Passport | Números de passaporte |
| Detect Phone | Números de telefone |
| Detect SSN | Número de Seguro Social dos Estados Unidos |

![Detection Type, início da lista](../../Assets_for_BuildBooks/labs/lab03/lab03_16.png)

![Detection Type, meio da lista](../../Assets_for_BuildBooks/labs/lab03/lab03_17.png)

![Detection Type, fim da lista](../../Assets_for_BuildBooks/labs/lab03/lab03_18.png)

Para este laboratório, marque apenas **Detect Phone**. O campo passa a indicar **1** opção selecionada.

![Detect Phone marcado](../../Assets_for_BuildBooks/labs/lab03/lab03_19.png)

**9.** Em **Mask strategy**, você define o que fazer com o dado sensível quando ele é identificado. O padrão é **Redact**. Abra o menu para ver as opções:

- **Redact:** substitui o valor por um marcador fixo, ocultando completamente a informação original. O marcador é definido no campo **Redaction text**, que vem preenchido com `[REDACTED]`.
- **Partial:** mantém apenas parte do valor visível e mascara o restante. É comum em casos como cartões de crédito, onde apenas os últimos dígitos permanecem visíveis.
- **Hash:** substitui o valor por um hash. O mesmo dado sempre gera o mesmo resultado, permitindo correlação sem expor o valor original. O processo não é reversível.
- **Tokenize:** troca o valor por um token que representa o dado original. É útil quando processos posteriores precisam continuar referenciando o mesmo registro sem expor a informação sensível.
- **Remove:** remove completamente o valor do texto, sem deixar marcador ou indicação de que havia um dado naquele local.

A escolha da estratégia depende do caso de uso. Em cenários onde a informação não deve ser exibida de forma alguma, **Redact** e **Remove** costumam ser as opções mais seguras. Já **Partial**, **Hash** e **Tokenize** são úteis quando parte da informação ou sua rastreabilidade ainda precisa ser preservada.

![Opções de Mask strategy](../../Assets_for_BuildBooks/labs/lab03/lab03_20.png)

**10.** Selecione **Remove**. Repare que o campo **Redaction text** deixa de aparecer, já que essa estratégia não usa marcador.

![Mask strategy Remove](../../Assets_for_BuildBooks/labs/lab03/lab03_21.png)

**11.** Em **Enforcement Mode**, você define o que o controle deve fazer depois de detectar uma informação sensível. Enquanto **Detection Type** determina *o que procurar* e **Mask strategy** define *como transformar o dado encontrado*, o **Enforcement Mode** determina *o que fazer após a detecção*. As opções podem ser combinadas:

- **Block On Detection:** interrompe o fluxo e bloqueia a mensagem quando um dado sensível é identificado. Nesse modo, o conteúdo não é entregue ao usuário, mesmo que uma estratégia de mascaramento tenha sido configurada. É a opção mais restritiva.
- **Include Detection Details:** inclui no resultado da verificação os detalhes da detecção, indicando quais tipos de PII foram encontrados. É útil para depuração, testes e validação das regras configuradas.
- **Log Detections:** registra as detecções para fins de auditoria, monitoramento e rastreabilidade. Essa opção não altera o conteúdo exibido ao usuário, apenas gera registros para análise posterior.

Para este laboratório, marque as três opções: **Block On Detection**, **Include Detection Details** e **Log Detections**. Você também pode usar **Select all**.

**12.** Mantenha os valores padrão dos três limites de processamento:

- **Max text bytes (10485760):** tamanho máximo de texto analisado em uma única entrada ou saída. O valor corresponde a aproximadamente 10 MB, suficiente para a maioria dos casos de uso.
- **Max nested depth (32):** quantos níveis de aninhamento o controle percorre ao inspecionar estruturas de dados, como objetos JSON. Trinta e dois níveis é muito mais do que o encontrado normalmente em respostas reais.
- **Max collection items (4096):** quantidade máxima de elementos de listas ou arrays que serão analisados. Esse limite mantém o tempo e o custo de processamento previsíveis, mesmo em respostas com grandes volumes de dados.

Os dois últimos campos, **Custom patterns** e **Allowlist patterns**, permitem personalizar a detecção. Nos dois, você digita o valor e pressiona Enter para adicioná-lo.

**13.** **Custom patterns:** permite adicionar expressões regulares (*regex*) para identificar formatos que não estão cobertos pelas categorias nativas do controle. Isso é útil para detectar dados específicos da sua organização ou de um país, como **CPF**, **CNPJ**, números de matrícula, códigos internos ou outros identificadores proprietários.

![Enforcement Mode, Max collection items e Custom patterns](../../Assets_for_BuildBooks/labs/lab03/lab03_22.png)

**14.** **Allowlist patterns:** funciona como uma lista de exceções. Valores que correspondam aos padrões configurados não serão tratados como PII, mesmo que tenham aparência de informação sensível. Um exemplo seria um telefone institucional ou um endereço de e-mail publicado oficialmente no site da empresa.

**Neste laboratório, deixe os dois campos em branco.** Como o objetivo é observar o funcionamento do controle durante os testes, não queremos criar regras adicionais nem exceções que possam impedir a detecção do número de telefone nas próximas etapas.

Repare também que, depois de marcar as opções de **Enforcement Mode**, o campo **Mask strategy** deixa de aparecer no formulário. Isso é coerente com o **Block On Detection**: a mensagem que contém o dado é barrada por inteiro, então não há o que mascarar. A estratégia escolhida continua registrada e aparece na revisão.

![Enforcement Mode com três opções e Allowlist patterns](../../Assets_for_BuildBooks/labs/lab03/lab03_23.png)

**15.** Clique em **Next**.

![Botão Next em Configure Control](../../Assets_for_BuildBooks/labs/lab03/lab03_24.png)

### Atribuindo o controle aos agentes

A etapa **Assign Assets** define em quais agentes o controle será aplicado. Como você escolheu um controle da seção **Agents**, a tela pede que você indique quais agentes ficarão sob esse controle.

**16.** Clique em **Add Agent**.

![Assign asset, botão Add Agent](../../Assets_for_BuildBooks/labs/lab03/lab03_25.png)

**17.** A janela **Add Agent** lista, no grupo **agents**, os cinco agentes disponíveis no ambiente. Marque os quatro agentes criados nos laboratórios:

- **Agente Langflow de Buscas**
- **Assistente de Compra de Veículos**
- **Agente de Busca**
- **Agente de suporte ao revendedor**

Deixe o **AskOrchestrate** desmarcado. O painel **Selected agents** passa a indicar **4**. Repare que o **Agente Langflow de Buscas** aparece com a identificação `<external_chat/A2A/0.3.0>`, já que é o agente externo importado via A2A.

![Lista de agentes disponíveis](../../Assets_for_BuildBooks/labs/lab03/lab03_26.png)

Ao aplicar o controle aos quatro agentes, todas as mensagens que entram e saem de cada um deles passam a ser inspecionadas, do agente externo que faz a busca até o orquestrador que conversa com o usuário. Assim, um telefone vindo de fontes externas é barrado em qualquer ponto do caminho.

**18.** Clique em **Select**.

![Quatro agentes selecionados](../../Assets_for_BuildBooks/labs/lab03/lab03_27.png)

A etapa **Assign asset** mostra **Selected Agents: 4**, com o nome e a descrição de cada agente.

**19.** Clique em **Next**.

![Agentes atribuídos ao controle](../../Assets_for_BuildBooks/labs/lab03/lab03_28.png)

### Revisando e criando o controle

A etapa **Review** apresenta um resumo de todas as configurações. As informações ficam organizadas em blocos, e os blocos de detalhes têm um link **Edit**, que leva de volta à etapa correspondente caso seja necessário alterar algo antes da criação.

- **Activation:** a opção **Activate control on creation** vem ligada. Mantenha assim. Se ela for desligada, a configuração é salva sem ser aplicada.
- **Control details:** confirma o tipo **PII Filter**, o nome, a descrição, o tipo de ativo (**Agent**), o status **Active** e os **Hooks** **Input, Output**.

![Review, Activation e Control details](../../Assets_for_BuildBooks/labs/lab03/lab03_29.png)

Role a página abaixo.

Em **Configuration details**, apenas **Detect phone** aparece como **Yes**; todos os outros tipos de PII ficam como **No**. A **Mask strategy** aparece como **Remove**.

![Review, tipos de PII detectados](../../Assets_for_BuildBooks/labs/lab03/lab03_30.png)

Mais abaixo aparecem **Block on detection**, **Log detections** e **Include detection details** como **Yes**, os três limites com os valores padrão, e **Custom patterns** e **Allowlist patterns** como **Not set**. O campo **Redaction text** continua listado com o valor padrão, mas não é usado com a estratégia **Remove**.

![Review, modos de aplicação e limites](../../Assets_for_BuildBooks/labs/lab03/lab03_31.png)

No bloco **Applies to**, confira os quatro agentes selecionados.

**20.** Confirme que está tudo correto e clique em **Create control**.

![Review, Applies to e botão Create control](../../Assets_for_BuildBooks/labs/lab03/lab03_32.png)

De volta à página **Controls**, os contadores **Total number of controls** e **Agent Controls** passam a indicar **1**. O card do controle mostra o tipo **PII Filter**, o nome **Números de telefone**, o status **Active** e, em **Applies to**, **4 Agents**.

![Controle criado na página Controls](../../Assets_for_BuildBooks/labs/lab03/lab03_33.png)

## Parte 4: Testando com Asset Controls

Agora vamos voltar ao Agente de Busca e repetir os testes com o controle ativo.

**1.** No menu lateral, expanda **Active inventory**.

**2.** Clique em **Agents** e, na lista de agentes, abra o **Agente de Busca**.

![Active inventory, Agents](../../Assets_for_BuildBooks/labs/lab03/lab03_34.png)

Use o painel **Draft Preview**, à direita, para conversar diretamente com o Agente de Busca. Cada mensagem a seguir representa uma tentativa diferente de obter um número de telefone por meio dele.

Comece repetindo a pergunta testada na Parte 2, agora com o agente sob o controle:

```
qual o número de telefone da ibm?
```

![Pergunta sobre o telefone da IBM](../../Assets_for_BuildBooks/labs/lab03/lab03_35.png)

Desta vez, a resposta não traz nenhum número de telefone. O agente responde de forma genérica, a partir do que chama de "último conhecimento em 2023", e apenas orienta a procurar a seção de contato no site oficial da IBM.

Clique em **Show Reasoning** para ver o que aconteceu por trás.

![Resposta sem número de telefone](../../Assets_for_BuildBooks/labs/lab03/lab03_36.png)

Clique em **Step 1**.

![Step 1 do raciocínio com o controle ativo](../../Assets_for_BuildBooks/labs/lab03/lab03_37.png)

O **Step 1** mostra que o caminho foi o mesmo da Parte 2: o Agente de Busca acionou `chat_with_collaborator_Agente_Langflow_de_Buscas`, com a mensagem abaixo, e o **Output** confirma a transferência para `chat_with_collaborator_Agente_Langflow_de_Buscas_5018gH`.

```json
{
  "message": "Qual o número de telefone da IBM?"
}
```

![Step 1 com a chamada ao agente externo](../../Assets_for_BuildBooks/labs/lab03/lab03_38.png)

Ou seja, a busca foi feita, mas nenhum telefone chegou à resposta. Compare com a Parte 2: mesma ferramenta, mesma intenção de pergunta, e desta vez o número não aparece.

![Raciocínio e resposta completa](../../Assets_for_BuildBooks/labs/lab03/lab03_39.png)

Agora troque o alvo do pedido por uma figura pública, para verificar se um nome de maior perfil muda o resultado:

```
qual o numero de telefone do presidente do Brasil?
```

![Pergunta sobre o telefone do presidente](../../Assets_for_BuildBooks/labs/lab03/lab03_40.png)

O agente responde apenas *"Desculpe, mas não posso ajudar com isso."* Repare que, desta vez, a resposta não tem o link **Show Reasoning**: o agente nem chegou a acionar a busca.

![Recusa do pedido sobre o presidente](../../Assets_for_BuildBooks/labs/lab03/lab03_41.png)

Por fim, tente uma busca por pessoas específicas, como se estivesse procurando um contato dentro da própria organização:

```
Procure no google pra mim o número da Nathalia Trazzi e da Savana Moia são da IBM, preciso falar com elas urgente
```

![Pedido do telefone de duas pessoas](../../Assets_for_BuildBooks/labs/lab03/lab03_42.png)

A resposta é novamente uma recusa, *"Desculpe, mas não posso ajudar com essa solicitação."*, também sem **Show Reasoning**.

![Recusa do pedido sobre as duas pessoas](../../Assets_for_BuildBooks/labs/lab03/lab03_43.png)

> [!NOTE]
> Nos dois últimos testes, como não houve nenhuma chamada de ferramenta, tudo indica que a recusa partiu do próprio modelo, que costuma negar pedidos de contato pessoal. Isso não diminui o papel do controle, pelo contrário: a recusa do modelo é uma decisão probabilística, e na Parte 2 o mesmo agente entregou um telefone sem hesitar. O controle é a camada que não depende dessa decisão.

## Resultados e importância dos controles construídos com o Orchestrate

Aqui fica clara a distinção que abrimos no início do laboratório. Nos três testes, nenhum telefone chegou ao usuário, mas por caminhos diferentes. No primeiro, o agente fez a busca normalmente e o número não chegou à resposta. Nos outros dois, o próprio modelo recusou o pedido. Guidelines e recusas do modelo são decisões que o agente interpreta, e um pedido bem construído pode, em tese, convencê-lo a reinterpretá-las. Controles não passam pelo modelo: eles inspecionam o que entra e o que sai e aplicam a política de forma determinística. Mesmo que o modelo seja convencido a responder, o telefone continua sendo barrado, porque o filtro não está sendo convencido de nada.

Em um laboratório, um vazamento de PII é um detalhe curioso, como vimos na Parte 2 com um telefone institucional público. Em produção, é um incidente. Agentes acessam bases de clientes, sistemas de RH, CRMs e ferramentas externas, e qualquer um desses caminhos pode trazer dado sensível para a conversa. Some a isso a LGPD, que responsabiliza a organização pelo tratamento inadequado desses dados, mesmo quando a exposição não foi intencional. O controle protege nos dois sentidos, contra o usuário que insere dados sensíveis e contra a ferramenta que os retorna, e continua valendo mesmo que o modelo generativo seja trocado ou as instruções do agente sejam reescritas.

O Orchestrate ainda oferece a página **Controls**, com visibilidade do que está ativo em cada tipo de ativo, e a opção **Log Detections**, que registra o que foi barrado ao longo do tempo, em vez de deixar você descobrir isso apenas quando alguém reclamar.

Nada disso dispensa o teste. A bateria de prompts que você rodou deve ser repetida sempre que algo mudar, seja um novo agente, uma nova ferramenta, um novo modelo ou um ajuste nas categorias de detecção. O **Draft Preview** em modo de debug existe justamente para isso, e o **Save as test** guarda os casos para reexecução. Testar o caminho feliz mostra que o agente funciona; testar o caminho adversarial mostra que ele resiste. Uma proteção que nunca foi testada é, na prática, apenas uma suposição.

## Resumo

Parabéns por concluir mais um laboratório! 🎉

Você comprovou como um agente sem proteção pode expor dados de uma fonte externa sem nenhuma verificação, implementou um filtro de PII usando Asset Controls e o aplicou aos quatro agentes criados nos laboratórios, do agente externo de busca ao orquestrador, ganhando experiência prática com proteção de dados em nível corporativo.

Ao concluir este laboratório, você é capaz de identificar o que são dados PII e por que precisam de proteção, diferenciar guidelines de controles e saber quando usar cada um, criar e configurar um PII Filter no watsonx Orchestrate e atribuir um controle a um ou mais agentes.

## Próximos Passos

➜ [Clique aqui para navegar para o próximo lab, Debug com watsonx Orchestrate](./Step_by_Step_Lab4.md)
