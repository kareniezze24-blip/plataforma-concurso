const editalDados = [
  {
    id: 1,
    area: "Gerais",
    materia: "Português",
    nivel: "medio",
    titulo: "1. Uso da Crase",
    resumo: "A crase é a fusão da preposição 'a' com o artigo definido feminino 'a'. Regra prática: substitua a palavra feminina por uma masculina; se aparecer 'ao', ocorre crase (Ex: Vou à praia -> Vou ao clube). Nunca use crase antes de verbos, palavras masculinas ou pronomes pessoais.",
    videoEmbed: "",
    questao: {
      enunciado: "(Banca Exemplo) Assinale a alternativa em que o sinal indicativo de crase foi empregado CORRETAMENTE:",
      alternativas: [
        "A) O candidato começou à estudar ontem.",
        "B) Entregamos o relatório à diretora da empresa.",
        "C) Ele viajou à cavalo pelo interior.",
        "D) Não me refiro à você nesta reunião."
      ],
      correta: 1,
      explicacao: "Correto! 'Diretora' é palavra feminina que admite artigo, e quem entrega, entrega algo 'a' alguém (preposição + artigo = à)."
    }
  },
  {
    id: 2,
    area: "Gerais",
    materia: "Raciocínio Lógico",
    nivel: "medio",
    titulo: "2. Lógica Proposicional",
    resumo: "Proposição é toda oração declarativa que pode ser valorada como Verdadeira (V) ou Falsa (F). Conectivos principais: Conjunção (E) só é V se ambas forem V; Disjunção (OU) só é F se ambas forem F; Condicional (SE... ENTÃO) só é F no caso V -> F.",
    videoEmbed: "",
    questao: {
      enunciado: "(Banca Exemplo) A proposição composta 'Se estuda, então passa' (P -> Q) será FALSA apenas quando:",
      alternativas: [
        "A) P for Falsa e Q for Falsa.",
        "B) P for Falsa e Q for Verdadeira.",
        "C) P for Verdadeira e Q for Falsa.",
        "D) P for Verdadeira e Q for Verdadeira."
      ],
      correta: 2,
      explicacao: "Correto! Na condicional (Se... então), o único caso falso ocorre quando o antecedente é Verdadeiro e o consequente é Falso."
    }
  },
  {
    id: 3,
    area: "TI",
    materia: "Programação",
    nivel: "medio",
    titulo: "3. Algoritmos e Variáveis",
    resumo: "Algoritmo é uma sequência finita de passos para resolver um problema. Variáveis armazenam dados na memória (tipos primitivos: inteiro, real, caractere, lógico). Estruturas condicionais (if/else) desviam o fluxo conforme uma condição booleana.",
    videoEmbed: "",
    questao: {
      enunciado: "(Banca Exemplo) Qual tipo de dado primitivo é mais adequado para armazenar o resultado de um teste lógico (Verdadeiro ou Falso)?",
      alternativas: [
        "A) Inteiro (Integer)",
        "B) Booleano (Boolean)",
        "C) Cadeia de Caracteres (String)",
        "D) Ponto Flutuante (Float)"
      ],
      correta: 1,
      explicacao: "Correto! O tipo Booleano armazena exclusivamente dois estados lógicos: verdadeiro (true) ou falso (false)."
    }
  },
  {
    id: 4,
    area: "TI",
    materia: "Redes",
    nivel: "medio",
    titulo: "4. Modelo OSI e TCP/IP",
    resumo: "O Modelo OSI possui 7 camadas (Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação). Já o TCP/IP possui 4 camadas. Switches operam na camada 2 (Enlace) e Roteadores na camada 3 (Rede).",
    videoEmbed: "",
    questao: {
      enunciado: "(Banca Exemplo) Em qual camada do Modelo OSI operam os roteadores tradicionais e o protocolo IP?",
      alternativas: [
        "A) Camada Física (Camada 1)",
        "B) Camada de Enlace (Camada 2)",
        "C) Camada de Rede (Camada 3)",
        "D) Camada de Transporte (Camada 4)"
      ],
      correta: 2,
      explicacao: "Correto! O endereçamento lógico (IP) e o roteamento de pacotes pertencem à Camada 3 (Rede) do Modelo OSI."
    }
  },
  {
    id: 5,
    area: "TI",
    materia: "Governança",
    nivel: "superior",
    titulo: "5. COBIT 2019 e ITIL v4",
    resumo: "O ITIL v4 foca no gerenciamento de serviços de TI (operação, incidentes, mudanças). O COBIT 2019 foca na governança e gestão corporativa de TI, alinhando os objetivos de TI aos do negócio.",
    videoEmbed: "",
    questao: {
      enunciado: "(Banca Exemplo) Qual framework diferencia claramente Governança (avaliar, dirigir, monitorar) de Gestão (planejar, construir, executar, monitorar)?",
      alternativas: [
        "A) Scrum",
        "B) COBIT",
        "C) Extreme Programming (XP)",
        "D) Modelagem BPMN"
      ],
      correta: 1,
      explicacao: "Correto! Essa separação entre Governança e Gestão é o pilar central do COBIT."
    }
  }
];

let currentTopicId = 1;
let completedTopics = [];

try {
  const saved = localStorage.getItem('concurso_progresso');
  if (saved) completedTopics = JSON.parse(saved);
} catch (e) {
  completedTopics = [];
}

function renderTopBar() {
  const areaFilter = document.getElementById('filterArea').value;
  const nivelFilter = document.getElementById('filterNivel').value;
  const listEl = document.getElementById('topicList');
  listEl.innerHTML = '';

  const filtrados = editalDados.filter(item => {
    const matchArea = areaFilter === 'TODOS' || item.area === areaFilter;
    const matchNivel = nivelFilter === 'TODOS' || item.nivel === nivelFilter;
    return matchArea && matchNivel;
  });

  filtrados.forEach(item => {
    const isDone = completedTopics.includes(item.id);
    const card = document.createElement('div');
    card.className = `topic-card ${item.id === currentTopicId ? 'active' : ''}`;
    card.onclick = () => selectTopic(item.id);

    card.innerHTML = `
      <div class="topic-header">
        <span>${item.materia}</span>
        <span class="tag ${item.nivel}">${item.nivel === 'medio' ? 'Médio' : 'Superior'}</span>
      </div>
      <div class="topic-title">
        ${isDone ? '<span class="done-icon">✔</span>' : '<span>○</span>'}
        <span>${item.titulo}</span>
      </div>
    `;
    listEl.appendChild(card);
  });

  updateProgressBar();
}

function selectTopic(id) {
  currentTopicId = id;
  renderTopBar();
  const item = editalDados.find(t => t.id === id);
  const isDone = completedTopics.includes(item.id);
  const mainEl = document.getElementById('studyArea');

  const videoHtml = item.videoEmbed
    ? `<div class="video-wrapper"><iframe src="${item.videoEmbed}" allowfullscreen></iframe></div>`
    : `<p style="color: var(--text-muted); font-size: 0.9rem;">🎥 Espaço reservado para incorporar a videoaula do YouTube deste tópico.</p>`;

  let optionsHtml = '';
  item.questao.alternativas.forEach((alt, index) => {
    optionsHtml += `<button class="option-btn" onclick="checkAnswer(this, ${index}, ${item.questao.correta}, '${item.questao.explicacao}')">${alt}</button>`;
  });

  mainEl.innerHTML = `
    <div class="study-header">
      <div>
        <span class="tag ${item.nivel}">${item.nivel === 'medio' ? 'Nível Médio / Base' : 'Nível Superior'}</span>
        <h2 style="margin-top: 0.5rem;">${item.titulo}</h2>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Disciplina: ${item.materia} (${item.area})</p>
      </div>
      <button class="btn-complete ${isDone ? 'completed' : ''}" onclick="toggleComplete(${item.id})">
        ${isDone ? '✔ Tópico Concluído' : 'Marcar como Estudado'}
      </button>
    </div>

    <div class="section-box">
      <h3>📖 Resumo Teórico (Seu Caderno)</h3>
      <p class="resumo-text">${item.resumo}</p>
    </div>

    <div class="section-box">
      <h3>🎬 Videoaula de Apoio</h3>
      ${videoHtml}
    </div>

    <div class="section-box">
      <h3>✍️ Exercício de Fixação (Estilo Concurso)</h3>
      <p class="question-text">${item.questao.enunciado}</p>
      ${optionsHtml}
      <div class="feedback" id="feedbackMsg"></div>
    </div>
  `;
}

function checkAnswer(btn, selectedIndex, correctIndex, explanation) {
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach(b => b.disabled = true);
  const feedbackEl = document.getElementById('feedbackMsg');

  if (selectedIndex === correctIndex) {
    btn.classList.add('correct');
    feedbackEl.style.color = 'var(--success)';
    feedbackEl.innerText = '✅ ' + explanation;
  } else {
    btn.classList.add('wrong');
    buttons[correctIndex].classList.add('correct');
    feedbackEl.style.color = 'var(--danger)';
    feedbackEl.innerText = '❌ Resposta incorreta. ' + explanation;
  }
}

function toggleComplete(id) {
  if (completedTopics.includes(id)) {
    completedTopics = completedTopics.filter(item => item !== id);
  } else {
    completedTopics.push(id);
  }
  localStorage.setItem('concurso_progresso', JSON.stringify(completedTopics));
  selectTopic(id);
}

function updateProgressBar() {
  const percent = Math.round((completedTopics.length / editalDados.length) * 100);
  document.getElementById('progressFill').style.width = percent + '%';
  document.getElementById('progressText').innerText = `${percent}% (${completedTopics.length}/${editalDados.length})`;
}

selectTopic(1);
