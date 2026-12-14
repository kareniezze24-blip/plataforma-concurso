const editalMestre = [
  {
    id: 1,
    fase: "Fase 1: Base Geral (Todos os Editais)",
    materia: "Língua Portuguesa",
    nivel: "medio",
    titulo: "Tópico 01: Interpretação, Crase e Pontuação",
    focoEdital: "Cebraspe, FGV e Cesgranrio (100% dos concursos)",
    editaisComuns: ["Banco do Brasil (TI)", "Caixa (TI)", "Serpro", "Tribunais (TRT/TRE/TJ)", "TCU"],
    dicaPratica: "Substitua a palavra feminina por uma masculina: se exigir 'ao', ocorre crase. Nunca use crase antes de verbos, palavras masculinas ou pronomes pessoais.",
    fundamentos: [
      "A crase é a fusão da preposição 'a' com o artigo definido feminino 'a' ou com o 'a' inicial de pronomes demonstrativos (aquele, aquela, aquilo).",
      "Pontuação: nunca separe o sujeito do verbo nem o verbo do seu complemento por vírgula única.",
      "Conjunções: domine o valor semântico das adversativas (mas, porém, contudo, todavia) e conclusivas (portanto, logo, pois posposto ao verbo)."
    ],
    videoEmbed: "https://www.youtube.com/embed/5b5w0wZ2h2w",
    roteiroEstudo: [
      "Passo 1: Ler o resumo de regras proibidas e obrigatórias da crase.",
      "Passo 2: Assistir à aula de revisão na aba Videoaula.",
      "Passo 3: Resolver as questões de fixação estilo banca na aba Exercícios.",
      "Passo 4: Baixar 10 questões da banca FGV ou Cesgranrio no PCI Concursos."
    ],
    questoes: [
      {
        enunciado: "(Estilo Cesgranrio) Assinale a frase em que o acento grave indicativo de crase está empregado corretamente:",
        alternativas: [
          "A) O analista começou à desenvolver o sistema ontem.",
          "B) Entregamos a documentação técnica à gerente de projetos.",
          "C) O servidor foi promovido à analista sênior.",
          "D) Não fizemos referência à nenhuma cláusula do edital."
        ],
        correta: 1,
        explicacao: "Correto! 'Gerente' admite artigo feminino ('a gerente') e o verbo entregar exige preposição 'a'."
      },
      {
        enunciado: "(Estilo Cebraspe - Certo ou Errado) Na frase 'O sistema ficou fora do ar devido à falhas na rede', o uso do sinal indicativo de crase está gramaticalmente correto.",
        alternativas: [
          "Certo",
          "Errado"
        ],
        correta: 1,
        explicacao: "Errado! Quando o 'a' está no singular diante de uma palavra feminina no plural ('falhas'), não ocorre crase."
      }
    ]
  },
  {
    id: 2,
    fase: "Fase 1: Base Geral (Todos os Editais)",
    materia: "Raciocínio Lógico e Matemática",
    nivel: "medio",
    titulo: "Tópico 02: Lógica Proposicional e Tabela-Verdade",
    focoEdital: "Base direta para programação (if/else) e provas de RLM",
    editaisComuns: ["Banco do Brasil", "Caixa", "Serpro", "Dataprev", "Polícia Federal / Perito"],
    dicaPratica: "Na condicional (Se P, então Q), o único caso Falso é a 'Vera Fischer' (V -> F = F). A negação de 'P -> Q' é 'P e não Q' (mantém a primeira E nega a segunda).",
    fundamentos: [
      "Proposição: sentença declarativa fechada que pode ser julgada como Verdadeira (V) ou Falsa (F). Perguntas, exclamações e sentenças abertas (ex: x + 2 = 5) não são proposições.",
      "Conjunção (P ^ Q - 'E'): só é Verdadeira se todas as partes forem Verdadeiras.",
      "Disjunção Inclusiva (P v Q - 'OU'): só é Falsa se todas as partes forem Falsas.",
      "Equivalência Lógica da Condicional (P -> Q): equivale a (~Q -> ~P) [contrapositiva] ou (~P v Q) [regra do NEYMAR: Nega a primeira, OU Mantém a segunda]."
    ],
    videoEmbed: "",
    roteiroEstudo: [
      "Passo 1: Memorizar a tabela-verdade dos 5 conectivos lógicos.",
      "Passo 2: Praticar negação e equivalência da condicional (cai em quase toda prova).",
      "Passo 3: Relacionar os operadores lógicos com os operadores AND (&&), OR (||) e NOT (!) da programação."
    ],
    questoes: [
      {
        enunciado: "(Estilo FGV) A negação lógica da afirmação 'Se o servidor reinicia, então o sistema volta' é:",
        alternativas: [
          "A) Se o servidor não reinicia, então o sistema não volta.",
          "B) O servidor reinicia e o sistema não volta.",
          "C) O servidor não reinicia ou o sistema volta.",
          "D) Se o sistema não volta, então o servidor reinicia."
        ],
        correta: 1,
        explicacao: "Correto! Negação de 'Se P então Q' é 'P e não Q' (Mané: Mantém a primeira E Nega a segunda)."
      }
    ]
  },
  {
    id: 3,
    fase: "Fase 2: Núcleo Comum de TI",
    materia: "Redes de Computadores",
    nivel: "medio",
    titulo: "Tópico 03: Modelo OSI, TCP/IP, VLANs e Roteamento",
    focoEdital: "Infraestrutura de Redes (Cebraspe, Cesgranrio, FGV)",
    editaisComuns: ["Banco do Brasil (TI)", "Caixa (TI)", "Tribunais (Técnico e Analista)", "Petrobras"],
    dicaPratica: "Switch tradicional = Camada 2 (Enlace / MAC / VLAN 802.1Q). Roteador = Camada 3 (Rede / IP / Roteamento). TCP = confiável (handshake 3 vias); UDP = rápido sem confirmação.",
    fundamentos: [
      "Modelo OSI (7 camadas): 1-Física, 2-Enlace, 3-Rede, 4-Transporte, 5-Sessão, 6-Apresentação, 7-Aplicação.",
      "Arquitetura TCP/IP (4 camadas): Acesso à Rede, Internet (IP, ICMP), Transporte (TCP, UDP) e Aplicação (HTTP, DNS, DHCP, SNMP, SSH).",
      "VLAN (IEEE 802.1Q): segmenta logicamente uma rede local (LAN) na camada 2, isolando domínios de broadcast. Portas Access pertencem a uma VLAN; portas Trunk transportam múltiplas VLANs marcadas com tag de 4 bytes.",
      "Endereçamento IPv4 e Sub-redes: saiba calcular máscara de sub-rede (/24, /25, /26, /27, /28), endereço de rede e broadcast."
    ],
    videoEmbed: "",
    roteiroEstudo: [
      "Passo 1: Revisar os protocolos de cada camada TCP/IP e suas portas padrão (HTTP 80, HTTPS 443, SSH 22, DNS 53).",
      "Passo 2: Praticar cálculo de sub-redes IPv4.",
      "Passo 3: Revisar conceitos de VLAN Access vs. Trunk (802.1Q) e roteamento estático vs. dinâmico (OSPF/BGP)."
    ],
    questoes: [
      {
        enunciado: "(Estilo Cebraspe) Sobre VLANs e o padrão IEEE 802.1Q, assinale a opção correta:",
        alternativas: [
          "A) Uma VLAN aumenta o tamanho do domínio de broadcast de um switch.",
          "B) O padrão IEEE 802.1Q insere uma tag de 4 bytes no quadro Ethernet para identificar a VLAN em enlaces trunk.",
          "C) Switches de camada 2 realizam roteamento entre VLANs diferentes sem necessidade de roteador.",
          "D) Portas configuradas em modo Access transportam tráfego de todas as VLANs simultaneamente."
        ],
        correta: 1,
        explicacao: "Correto! O padrão 802.1Q adiciona um cabeçalho (tag) de 4 bytes ao quadro Ethernet para identificar a qual VLAN o tráfego pertence em links trunk."
      }
    ]
  },
  {
    id: 4,
    fase: "Fase 2: Núcleo Comum de TI",
    materia: "Programação e Estrutura de Dados",
    nivel: "medio",
    titulo: "Tópico 04: Algoritmos, Estruturas de Dados e Python/Java",
    focoEdital: "Desenvolvimento de Software (Nível Médio e Superior)",
    editaisComuns: ["Banco do Brasil (TI)", "Caixa (TI)", "Serpro", "Dataprev", "BNDES"],
    dicaPratica: "Pilha (Stack) = LIFO (Último a entrar é o primeiro a sair). Fila (Queue) = FIFO (Primeiro a entrar é o primeiro a sair). Em Orientação a Objetos, lembre-se dos 4 pilares: Abstração, Encapsulamento, Herança e Polimorfismo.",
    fundamentos: [
      "Estruturas de Dados Lineares: Vetores (arrays de tamanho fixo), Listas Encadeadas, Pilhas (LIFO - push/pop) e Filas (FIFO - enqueue/dequeue).",
      "Orientação a Objetos (POO): Classe é o molde; Objeto é a instância. Encapsulamento protege atributos (private/public); Herança permite reutilizar código; Polimorfismo permite que métodos tenham comportamentos distintos.",
      "Python para Concursos: tipagem dinâmica e forte; listas são mutáveis [1, 2], tuplas são imutáveis (1, 2) e dicionários armazenam pares chave-valor {'a': 1}."
    ],
    videoEmbed: "",
    roteiroEstudo: [
      "Passo 1: Entender a diferença entre Pilha (LIFO) e Fila (FIFO).",
      "Passo 2: Praticar leitura de código em Python e Java (laços for/while e condicionais).",
      "Passo 3: Revisar os conceitos de Orientação a Objetos."
    ],
    questoes: [
      {
        enunciado: "(Estilo Cesgranrio) Em estruturas de dados, qual estrutura segue rigorosamente a política LIFO (Last In, First Out)?",
        alternativas: [
          "A) Fila (Queue)",
          "B) Pilha (Stack)",
          "C) Árvore Binária",
          "D) Tabela Hash"
        ],
        correta: 1,
        explicacao: "Correto! Na Pilha (Stack), o último elemento inserido é sempre o primeiro a ser removido (LIFO)."
      }
    ]
  },
  {
    id: 5,
    fase: "Fase 2: Núcleo Comum de TI",
    materia: "Banco de Dados",
    nivel: "medio",
    titulo: "Tópico 05: Modelagem Relacional, Normalização e SQL",
    focoEdital: "Presente em praticamente 100% das provas de TI",
    editaisComuns: ["Banco do Brasil", "Caixa", "Serpro", "Tribunais", "Fiscos"],
    dicaPratica: "DDL (Define estrutura: CREATE, ALTER, DROP). DML (Manipula dados: SELECT, INSERT, UPDATE, DELETE). DCL (Controle: GRANT, REVOKE). Lembre-se: WHERE filtra linhas antes do GROUP BY; HAVING filtra grupos após o GROUP BY.",
    fundamentos: [
      "Chaves: Chave Primária (PK) identifica unicamente cada registro e não aceita nulo. Chave Estrangeira (FK) referencia a PK de outra tabela garantindo integridade referencial.",
      "Formas Normais: 1FN (elimina atributos multivalorados/repetitivos); 2FN (elimina dependências parciais da chave composta); 3FN (elimina dependências transitivas entre atributos não-chave).",
      "Propriedades ACID das Transações: Atomicidade (tudo ou nada), Consistência, Isolamento e Durabilidade."
    ],
    videoEmbed: "",
    roteiroEstudo: [
      "Passo 1: Diferenciar comandos DDL, DML, DCL e TCL.",
      "Passo 2: Praticar consultas SQL com INNER JOIN, LEFT JOIN, GROUP BY e HAVING.",
      "Passo 3: Memorizar as 3 primeiras Formas Normais e o conceito ACID."
    ],
    questoes: [
      {
        enunciado: "(Estilo FGV) Em linguagem SQL, qual cláusula deve ser utilizada para filtrar resultados gerados por funções de agregação (como COUNT ou SUM) após um agrupamento?",
        alternativas: [
          "A) WHERE",
          "B) ORDER BY",
          "C) HAVING",
          "D) DISTINCT"
        ],
        correta: 2,
        explicacao: "Correto! A cláusula HAVING é utilizada para filtrar grupos criados pelo GROUP BY com base em funções agregadas."
      }
    ]
  },
  {
    id: 6,
    fase: "Fase 3: Nível Superior e Especialização",
    materia: "Segurança da Informação",
    nivel: "superior",
    titulo: "Tópico 06: Criptografia, Certificação Digital e ISO 27001",
    focoEdital: "Segurança Cibernética e LGPD",
    editaisComuns: ["TCU", "CGU", "Perito Criminal", "Serpro (Analista)", "Tribunais (Analista)"],
    dicaPratica: "Criptografia Simétrica = mesma chave para cifrar e decifrar (rápida, ex: AES). Assimétrica = par de chaves Pública e Privada (ex: RSA). Hash = via única, garante integridade (ex: SHA-256).",
    fundamentos: [
      "Pilares CID: Confidencialidade (acesso apenas autorizado), Integridade (dado não alterado indevidamente) e Disponibilidade (sistema acessível quando necessário). Adicionais: Autenticidade e Não-repúdio (irretratabilidade).",
      "Assinatura Digital: utiliza criptografia assimétrica. O emissor assina com sua Chave Privada; qualquer pessoa verifica com a Chave Pública do emissor (garante autenticidade, integridade e não-repúdio).",
      "Normas: ISO/IEC 27001 (requisitos do Sistema de Gestão de Segurança da Informação - SGSI) e ISO/IEC 27002 (código de prática com controles de segurança)."
    ],
    videoEmbed: "",
    roteiroEstudo: [
      "Passo 1: Dominar o fluxo da Assinatura Digital vs. Criptografia para Sigilo (em sigilo, cifra com a pública do destinatário).",
      "Passo 2: Estudar os principais tipos de malware (Ransomware, Worm, Trojan, Rootkit) e ataques (Phishing, DDoS, SQL Injection).",
      "Passo 3: Ler os princípios da LGPD (Lei 13.709/2018)."
    ],
    questoes: [
      {
        enunciado: "(Estilo Cebraspe) Para garantir a confidencialidade (sigilo) de uma mensagem enviada a um destinatário usando criptografia assimétrica, o remetente deve cifrar a mensagem utilizando:",
        alternativas: [
          "A) A chave privada do próprio remetente.",
          "B) A chave pública do destinatário.",
          "C) A chave privada do destinatário.",
          "D) Uma função hash SHA-256."
        ],
        correta: 1,
        explicacao: "Correto! Para garantir sigilo, cifra-se com a chave pública do destinatário, pois apenas ele possui a chave privada correspondente para decifrar."
      }
    ]
  },
  {
    id: 7,
    fase: "Fase 3: Nível Superior e Especialização",
    materia: "Engenharia e Governança de TI",
    nivel: "superior",
    titulo: "Tópico 07: Métodos Ágeis (Scrum), ITIL v4 e COBIT 2019",
    focoEdital: "Gestão e Governança (Diferencial para Analista)",
    editaisComuns: ["TCU", "Tribunais (TRT/TRE/TJ)", "Receita Federal (TI)", "BNDES", "Petrobras"],
    dicaPratica: "Scrum: 3 papéis (Product Owner, Scrum Master, Developers), 3 artefatos (Product Backlog, Sprint Backlog, Incremento) e 5 eventos (Sprint, Planning, Daily, Review, Retrospective).",
    fundamentos: [
      "Scrum: framework ágil iterativo e incremental. Sprints têm duração fixa (1 a 4 semanas). Daily Scrum dura no máximo 15 minutos.",
      "ITIL v4: foca no Gerenciamento de Serviços de TI (GTS). Conceito central: Sistema de Valor de Serviço (SVS) e as 4 dimensões (Organizações e Pessoas, Informação e Tecnologia, Parceiros e Fornecedores, Fluxos de Valor e Processos).",
      "COBIT 2019: foca na Governança e Gestão de TI corporativa. Separa Governança (domínio EDM: Avaliar, Dirigir e Monitorar) de Gestão (domínios APO, BAI, DSS, MEA)."
    ],
    videoEmbed: "",
    roteiroEstudo: [
      "Passo 1: Decorar os eventos, papéis e artefatos do Scrum.",
      "Passo 2: Diferenciar o foco do ITIL (gestão de serviços) e do COBIT (governança corporativa).",
      "Passo 3: Estudar noções de contratação de TI no setor público (IN SGD/ME nº 94/2022)."
    ],
    questoes: [
      {
        enunciado: "(Estilo FGV) No framework Scrum, qual evento tem duração máxima de 15 minutos e serve para a equipe de desenvolvedores inspecionar o progresso em direção à meta da Sprint?",
        alternativas: [
          "A) Sprint Planning",
          "B) Sprint Review",
          "C) Daily Scrum",
          "D) Sprint Retrospective"
        ],
        correta: 2,
        explicacao: "Correto! A Daily Scrum (reunião diária) tem time-box fixo de 15 minutos."
      }
    ]
  }
];

let currentTopicId = 1;
let currentTab = "fundamentos";
let completedTopics = [];

try {
  const saved = localStorage.getItem("concurso_ti_v2");
  if (saved) completedTopics = JSON.parse(saved);
} catch (e) {
  completedTopics = [];
}

function renderSidebar() {
  const nivelFilter = document.getElementById("filterNivel").value;
  const navEl = document.getElementById("sidebarNav");
  navEl.innerHTML = "";

  const filtrados = editalMestre.filter(item => {
    return nivelFilter === "TODOS" || item.nivel === nivelFilter;
  });

  // Agrupar por fase
  const fases = [...new Set(filtrados.map(item => item.fase))];

  fases.forEach(fase => {
    const phaseHeader = document.createElement("div");
    phaseHeader.className = "phase-label";
    phaseHeader.innerText = fase;
    navEl.appendChild(phaseHeader);

    const itensFase = filtrados.filter(i => i.fase === fase);
    itensFase.forEach(item => {
      const isDone = completedTopics.includes(item.id);
      const navItem = document.createElement("div");
      navItem.className = `nav-item ${item.id === currentTopicId ? "active" : ""}`;
      navItem.onclick = () => selectTopic(item.id);

      navItem.innerHTML = `
        <span>${item.titulo}</span>
        ${isDone ? '<span class="check-mark">✓</span>' : ""}
      `;
      navEl.appendChild(navItem);
    });
  });
}

function selectTopic(id) {
  currentTopicId = id;
  renderSidebar();
  renderMain();
}

function setTab(tabName) {
  currentTab = tabName;
  renderMain();
}

function renderMain() {
  const item = editalMestre.find(t => t.id === currentTopicId) || editalMestre[0];
  const isDone = completedTopics.includes(item.id);
  const mainEl = document.getElementById("mainContent");

  const editaisBadges = item.editaisComuns
    .map(ed => `<span class="edital-badge">${ed}</span>`)
    .join("");

  let tabContentHtml = "";

  if (currentTab === "fundamentos") {
    const listaPontos = item.fundamentos.map(p => `<li>${p}</li>`).join("");
    tabContentHtml = `
      <div class="callout-box">
        <div class="callout-title">Ponto-Chave de Prova</div>
        ${item.dicaPratica}
      </div>
      <div class="content-card">
        <h3>Resumo Teórico Alinhado aos Editais</h3>
        <ul>${listaPontos}</ul>
      </div>
      <div class="content-card">
        <h3>Editais onde este assunto é cobrado</h3>
        <div style="margin-top: 0.5rem;">${editaisBadges}</div>
      </div>
    `;
  } else if (currentTab === "videoaula") {
    const videoHtml = item.videoEmbed
      ? `<div class="video-box"><iframe src="${item.videoEmbed}" allowfullscreen></iframe></div>`
      : `<p style="color: var(--text-muted);">Nenhuma aula incorporada neste tópico ainda. Para adicionar, cole o link <code>https://www.youtube.com/embed/ID_DO_VIDEO</code> no campo <code>videoEmbed</code> do arquivo <code>app.js</code>.</p>`;

    tabContentHtml = `
      <div class="content-card">
        <h3>Aula de Apoio: ${item.materia}</h3>
        ${videoHtml}
      </div>
    `;
  } else if (currentTab === "passoapasso") {
    const passosHtml = item.roteiroEstudo.map(s => `<li>${s}</li>`).join("");
    tabContentHtml = `
      <div class="callout-box">
        <div class="callout-title">Método de Estudo Ativo</div>
        Não apenas leia a teoria: assista à aula, escreva suas próprias anotações no código e resolva questões reais da banca.
      </div>
      <div class="content-card">
        <h3>Roteiro de Execução do Tópico</h3>
        <ul>${passosHtml}</ul>
      </div>
    `;
  } else if (currentTab === "exercicios") {
    let qHtml = "";
    item.questoes.forEach((q, qIdx) => {
      let opts = "";
      q.alternativas.forEach((alt, oIdx) => {
        opts += `<button class="option-btn" onclick="checkQuiz(this, ${qIdx}, ${oIdx}, ${q.correta}, '${q.explicacao.replace(/'/g, "\'")}')">${alt}</button>`;
      });
      qHtml += `
        <div class="quiz-item" id="quiz-box-${qIdx}">
          <div class="quiz-question">${qIdx + 1}. ${q.enunciado}</div>
          <div>${opts}</div>
          <div class="quiz-feedback" id="feedback-${qIdx}"></div>
        </div>
      `;
    });

    tabContentHtml = `
      <div class="content-card">
        <h3>Questões Comentadas (Estilo Banca)</h3>
        ${qHtml}
      </div>
    `;
  }

  mainEl.innerHTML = `
    <div class="breadcrumb">${item.fase} • ${item.materia}</div>
    <h1 class="topic-heading">${item.titulo}</h1>

    <div class="progress-row">
      <div class="progress-stats">
        ${completedTopics.length} de ${editalMestre.length} tópicos do edital concluídos (${Math.round((completedTopics.length / editalMestre.length) * 100)}%)
      </div>
      <button class="btn-status ${isDone ? "done" : ""}" onclick="toggleComplete(${item.id})">
        ${isDone ? "✓ Concluído" : "Marcar tópico como concluído"}
      </button>
    </div>

    <div class="tabs-bar">
      <button class="tab-btn ${currentTab === "fundamentos" ? "active" : ""}" onclick="setTab('fundamentos')">Fundamentos</button>
      <button class="tab-btn ${currentTab === "videoaula" ? "active" : ""}" onclick="setTab('videoaula')">Videoaula</button>
      <button class="tab-btn ${currentTab === "passoapasso" ? "active" : ""}" onclick="setTab('passoapasso')">Passo a passo</button>
      <button class="tab-btn ${currentTab === "exercicios" ? "active" : ""}" onclick="setTab('exercicios')">Exercícios</button>
    </div>

    <div class="pill-group-container">
      <div class="pill-row">
        <span class="pill-label">Nível:</span>
        <button class="pill-btn ${item.nivel === "medio" ? "active" : ""}" onclick="filterByPill('medio')">Base e Nível Médio</button>
        <button class="pill-btn ${item.nivel === "superior" ? "active" : ""}" onclick="filterByPill('superior')">Nível Superior (Analista)</button>
        <button class="pill-btn" onclick="filterByPill('TODOS')">Ver Tudo</button>
      </div>
      <div class="pill-row">
        <span class="pill-label">Foco:</span>
        <span style="font-size: 0.85rem; color: var(--text-muted);">${item.focoEdital}</span>
      </div>
    </div>

    ${tabContentHtml}
  `;
}

function filterByPill(nivel) {
  document.getElementById("filterNivel").value = nivel;
  renderSidebar();
  const filtrados = editalMestre.filter(item => nivel === "TODOS" || item.nivel === nivel);
  if (filtrados.length > 0 && !filtrados.some(i => i.id === currentTopicId)) {
    currentTopicId = filtrados[0].id;
    renderSidebar();
    renderMain();
  }
}

function checkQuiz(btn, qIdx, selected, correct, explanation) {
  const container = document.getElementById(`quiz-box-${qIdx}`);
  const buttons = container.querySelectorAll(".option-btn");
  buttons.forEach(b => (b.disabled = true));

  const fb = document.getElementById(`feedback-${qIdx}`);
  if (selected === correct) {
    btn.classList.add("correct");
    fb.style.color = "var(--success)";
    fb.innerText = "✓ " + explanation;
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
    fb.style.color = "var(--danger)";
    fb.innerText = "✕ Incorreto. " + explanation;
  }
}

function toggleComplete(id) {
  if (completedTopics.includes(id)) {
    completedTopics = completedTopics.filter(i => i !== id);
  } else {
    completedTopics.push(id);
  }
  localStorage.setItem("concurso_ti_v2", JSON.stringify(completedTopics));
  renderSidebar();
  renderMain();
}

selectTopic(1);
