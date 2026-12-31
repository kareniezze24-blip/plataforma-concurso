window.LESSONS={
"fund0":{q:[["Qual é o valor decimal de 1101 em binário?",["11","13","15"],1,"8+4+0+1 = 13."],["Qual a faixa de um inteiro de 8 bits em complemento de dois?",["0 a 255","-128 a 127","-127 a 128"],1,"Em n bits: de -2^(n-1) a 2^(n-1)-1. Com 8 bits, -128 a 127."],["O hexadecimal F equivale a quais 4 bits?",["1010","1110","1111"],2,"F = 15 = 1111."]],b:`## Ideia central
Computadores guardam tudo em **binário** (base 2): só existem 0 e 1. Outras bases comuns: octal (8), decimal (10) e **hexadecimal** (16, com dígitos 0-9 e A-F, onde A=10 ... F=15).

## Binário para decimal
Cada posição vale uma potência de 2 (da direita para a esquerda: 1, 2, 4, 8, 16...). Some as posições com bit 1.
- 1011 = 8 + 0 + 2 + 1 = **11**

## Decimal para binário
Divida por 2 repetidamente e leia os restos **de baixo para cima**.
- 13 ÷ 2 = 6 resto 1; 6 ÷ 2 = 3 resto 0; 3 ÷ 2 = 1 resto 1; 1 ÷ 2 = 0 resto 1 → **1101**

## Hexadecimal e binário
Cada dígito hexadecimal vale exatamente **4 bits**. Por isso a conversão é direta: 2F = 0010 1111.

## Unidades
- 1 byte = 8 bits.
- Em base 2: 1 KiB = 1024 bytes. No Sistema Internacional: 1 KB = 1000 bytes. Provas costumam explorar essa diferença.

## Números negativos
Usa-se **complemento de dois**: inverta todos os bits e some 1. Exemplo em 8 bits: 5 = 00000101; -5 = 11111011.
- Sem sinal, 8 bits: 0 a 255. Com sinal (complemento de dois): -128 a 127.

## Pontos que mais caem
- Conversões entre bases e faixa de valores por número de bits.
- Ponto flutuante IEEE 754: sinal, expoente e mantissa. Float: 32 bits (1+8+23). Double: 64 bits (1+11+52).
- Texto: ASCII usa 7 bits (128 símbolos). UTF-8 usa de 1 a 4 bytes por caractere e é compatível com ASCII.`},
"fund1":{q:[["Quais portas são consideradas universais?",["AND e OR","NAND e NOR","XOR e XNOR"],1,"Qualquer circuito lógico pode ser construído só com NAND ou só com NOR."],["Quanto vale 1 XOR 1?",["0","1","Indefinido"],0,"XOR dá 1 apenas quando as entradas são diferentes."],["Pela lei de De Morgan, NOT(A AND B) é igual a:",["NOT A AND NOT B","NOT A OR NOT B","A OR B"],1,"Nega-se cada termo e troca-se AND por OR."]],b:`## Ideia central
A álgebra booleana trabalha com variáveis de valor 0 ou 1 e três operações básicas: **AND** (E), **OR** (OU) e **NOT** (NÃO). É a base de todos os circuitos digitais.

## Portas lógicas
- **AND**: saída 1 só se todas as entradas forem 1.
- **OR**: saída 1 se pelo menos uma entrada for 1.
- **NOT**: inverte a entrada.
- **NAND** e **NOR**: AND e OR seguidos de NOT.
- **XOR**: saída 1 quando as entradas são **diferentes**. **XNOR** é o contrário.

## Portas universais
NAND e NOR são **universais**: qualquer circuito pode ser feito usando apenas um dos dois tipos.

## Leis de De Morgan
- NOT(A AND B) = (NOT A) OR (NOT B)
- NOT(A OR B) = (NOT A) AND (NOT B)

## Simplificações úteis
- A + 0 = A; A + 1 = 1; A · 1 = A; A · 0 = 0
- A + A·B = A (absorção)

## Circuitos que aparecem em prova
- **Meio somador**: soma = A XOR B; vai-um = A AND B.
- **Multiplexador**: escolhe uma de várias entradas conforme os bits de seleção.
- **Flip-flop**: guarda 1 bit. É a base de registradores e da memória SRAM.`},
"fund2":{q:[["Qual registrador guarda o endereço da próxima instrução?",["IR","PC","MAR"],1,"O PC (contador de programa) aponta para a próxima instrução."],["Qual componente executa somas e comparações?",["Unidade de controle","ULA","Cache"],1,"A ULA faz as operações aritméticas e lógicas."],["Qual é a ordem correta do ciclo básico?",["Executar, buscar, decodificar","Buscar, decodificar, executar","Decodificar, buscar, executar"],1,"Busca (fetch), decodificação e execução."]],b:`## Componentes da CPU
- **Unidade de Controle (UC)**: busca e decodifica instruções e comanda os demais componentes.
- **ULA**: executa operações aritméticas (soma, subtração) e lógicas (AND, OR, comparações).
- **Registradores**: memória mínima e muito rápida dentro da CPU.

## Registradores clássicos
- **PC** (contador de programa): endereço da próxima instrução.
- **IR** (registrador de instrução): instrução em execução.
- **MAR**: endereço que será acessado na memória. **MBR/MDR**: dado lido ou a escrever.
- **Acumulador**: guarda resultados da ULA. **Flags**: indicam zero, negativo, overflow, etc.

## Ciclo de instrução
1. **Busca (fetch)**: lê a instrução da memória no endereço do PC e incrementa o PC.
2. **Decodificação**: a UC identifica a operação e os operandos.
3. **Execução**: a ULA ou outro componente realiza a operação. Se preciso, grava o resultado.

## Desempenho
- Tempo de CPU = número de instruções × CPI × período do clock. CPI é o número médio de ciclos por instrução.
- Clock mais alto, CPI menor ou menos instruções melhoram o desempenho.
- Processadores atuais têm vários núcleos e executam threads em paralelo.`},
"fund3":{q:[["Que tipo de memória costuma ser usada na cache?",["DRAM","SRAM","ROM"],1,"A SRAM é mais rápida e cara. A DRAM é usada na memória principal."],["Quando o dado procurado está na cache, ocorre:",["Cache miss","Cache hit","Page fault"],1,"Encontrar o dado na cache é um acerto (hit)."],["Qual a política de escrita que grava na cache e só depois na memória?",["Write-through","Write-back","Write-around"],1,"No write-back a memória é atualizada depois, quando o bloco é substituído."]],b:`## Hierarquia de memória
Do mais rápido ao mais lento: **registradores → cache (L1, L2, L3) → memória principal (RAM) → SSD/HD → armazenamento externo**. Quanto mais rápida, menor, mais cara e volátil.

## Tipos de memória
- **SRAM**: usa flip-flops, é muito rápida e cara. Usada em cache.
- **DRAM**: usa capacitores e precisa de **refresh** periódico. Mais barata. Usada na RAM.
- **ROM/Flash**: não voláteis (mantêm dados sem energia).

## Por que a cache funciona
O **princípio da localidade**:
- **Temporal**: o que foi usado há pouco tende a ser usado de novo.
- **Espacial**: endereços próximos aos usados tendem a ser usados em seguida.

## Termos de prova
- **Hit**: dado encontrado na cache. **Miss**: não encontrado, é preciso buscar na memória.
- **Mapeamento**: direto, totalmente associativo ou associativo por conjunto.
- **Substituição**: LRU (menos recentemente usado), FIFO, aleatória.
- **Escrita**: **write-through** (grava cache e memória juntos) e **write-back** (grava só na cache e atualiza a memória depois).

## Memória virtual
O sistema operacional usa o disco como extensão da RAM. Quando a página não está na RAM, ocorre um **page fault**.`},
"fund4":{q:[["Com 16 linhas de endereço, quantas posições podem ser endereçadas?",["16","1.024","65.536"],2,"2^16 = 65.536."],["Qual técnica de E/S libera a CPU para transferir blocos direto à memória?",["Polling","DMA","Interrupção"],1,"O DMA move dados entre periférico e memória sem usar a CPU em cada byte."],["A largura do barramento de dados determina:",["O espaço endereçável","Quantos bits trafegam por vez","O clock da CPU"],1,"Quanto mais largo, mais bits são transferidos por operação."]],b:`## Barramentos
Conjunto de linhas que ligam CPU, memória e dispositivos. Tem três partes:
- **Dados**: transporta as informações. Sua largura define quantos bits trafegam por vez.
- **Endereços**: indica a posição acessada. Com **n** linhas, endereça **2^n** posições (16 linhas = 65.536).
- **Controle**: sinais de leitura, escrita, interrupção e clock.

## Formas de fazer E/S
- **Programada (polling)**: a CPU consulta o dispositivo repetidamente. Gasta tempo de CPU.
- **Por interrupção**: o dispositivo avisa quando precisa de atenção.
- **DMA (acesso direto à memória)**: um controlador transfere blocos entre o dispositivo e a memória e só avisa a CPU no fim.

## Interfaces comuns
- **SATA**: discos e SSDs. **NVMe/PCIe**: SSDs rápidos e placas de vídeo.
- **USB**: periféricos diversos, com versões cada vez mais rápidas.
- **HDMI/DisplayPort**: vídeo.

## Dica de prova
Diferencie **interrupção** (evento assíncrono que desvia a CPU) de **DMA** (transferência de dados sem a CPU).`},
"fund5":{q:[["Qual característica é típica de RISC?",["Instruções de tamanho variável","Instruções simples de tamanho fixo","Microcódigo extenso"],1,"RISC usa instruções simples, de tamanho fixo, com acesso à memória só por load/store."],["Qual é um exemplo de arquitetura CISC?",["ARM","x86","RISC-V"],1,"O x86 é o exemplo clássico de CISC."],["Um desvio condicional que atrasa o pipeline é um hazard de:",["Dados","Controle","Estrutural"],1,"Hazard de controle vem de desvios, que mudam o fluxo de instruções."]],b:`## CISC x RISC
- **CISC** (Complex Instruction Set Computer): muitas instruções complexas, tamanho variável, vários modos de endereçamento, uso de microcódigo. Exemplo: **x86**.
- **RISC** (Reduced Instruction Set Computer): poucas instruções simples, **tamanho fixo**, acesso à memória só por **load/store**, muitos registradores. Exemplos: **ARM, MIPS, RISC-V**.

## Pipeline
Divide a execução em estágios (por exemplo: busca, decodificação, execução, acesso à memória, escrita). Várias instruções ficam em estágios diferentes ao mesmo tempo, como uma linha de montagem. O ideal é terminar **uma instrução por ciclo**.

## Hazards (conflitos)
- **Estruturais**: duas instruções precisam do mesmo recurso.
- **De dados**: uma instrução depende do resultado de outra ainda não pronta.
- **De controle**: desvios condicionais mudam o fluxo.

## Soluções
- **Forwarding**: repassa o resultado antes da escrita final.
- **Bolhas (stall)**: espera alguns ciclos.
- **Predição de desvio**: tenta adivinhar o caminho do desvio.

## Outros termos
- **Superescalar**: várias instruções iniciadas por ciclo.
- **Multithreading** e **multinúcleo**: paralelismo em nível de thread.`},
"fund6":{q:[["Quantos discos podem falhar no RAID 5 sem perda de dados?",["Nenhum","Um","Dois"],1,"O RAID 5 tolera a falha de 1 disco por causa da paridade."],["RAID 5 com 4 discos de 2 TB tem capacidade útil de:",["4 TB","6 TB","8 TB"],1,"Capacidade = (n-1) × tamanho = 3 × 2 = 6 TB."],["O RAID 0 oferece:",["Redundância","Desempenho sem redundância","Dupla paridade"],1,"O RAID 0 divide os dados (striping) e não tolera falhas."]],b:`## HD x SSD
- **HD**: discos magnéticos giratórios. O tempo de acesso soma o **seek** (mover a cabeça) e a **latência rotacional**. É mais barato por GB.
- **SSD**: memória flash NAND, sem partes móveis. Muito mais rápido, mas tem **limite de gravações** por célula (desgaste).

## RAID
Agrupa vários discos para ganhar desempenho e/ou tolerância a falhas.
- **RAID 0** (striping): divide os dados entre os discos. Mais desempenho, **nenhuma** tolerância a falhas. Mínimo 2 discos.
- **RAID 1** (espelhamento): cópia idêntica. Tolera falha de um disco, usa 50% da capacidade. Mínimo 2.
- **RAID 5**: paridade distribuída. Tolera **1** falha. Capacidade = (n-1) discos. Mínimo 3.
- **RAID 6**: dupla paridade. Tolera **2** falhas. Capacidade = (n-2). Mínimo 4.
- **RAID 10** (1+0): espelhamento com striping. Bom desempenho e redundância. Mínimo 4.

## Regra de ouro
**RAID não substitui backup.** Ele protege contra falha de disco, mas não contra exclusão acidental, ransomware ou incêndio.`}
,"nucleo1_0":{q:[
["Qual o valor de 17 mod 5?",["3","2","4"],1,"17 dividido por 5 dá 3 e sobra 2. O mod devolve o resto, que é 2."],
["Qual o resultado de 17 div 5 (divisão inteira)?",["3","2","3,4"],0,"A divisão inteira descarta a parte decimal: 5 cabe 3 vezes em 17."],
["A condicional P → Q (se P então Q) é falsa somente quando:",["P é falsa e Q é verdadeira","P é verdadeira e Q é falsa","P e Q são falsas"],1,"Uma promessa só é quebrada quando a condição acontece (P verdadeira) e a consequência não (Q falsa)."],
["Qual a negação de 'Todo aluno passou'?",["Nenhum aluno passou","Algum aluno não passou","Todo aluno não passou"],1,"A negação de 'todo' é 'existe pelo menos um que não'. Basta um contraexemplo para derrubar o 'todo'."],
["Qual a negação de (A e B), pela lei de De Morgan?",["não A e não B","não A ou não B","A ou B"],1,"De Morgan: não (A e B) = (não A) ou (não B). Troca e por ou e nega cada parte."],
["O que será impresso?\n    s = 0\n    para i de 1 até 4:\n        s = s + i\n    escreva s",["4","10","24"],1,"s acumula 1+2+3+4 = 10."],
["O que será impresso?\n    x = 10\n    enquanto x > 3:\n        x = x - 4\n    escreva x",["2","3","-2"],0,"x vai de 10 para 6, depois 2. Com 2 a condição x > 3 é falsa e o laço para. Imprime 2."],
["Na recursão fatorial(n) = n * fatorial(n-1), o que acontece se não existir caso base?",["Retorna 1 sempre","As chamadas não terminam (estouro de pilha)","O resultado fica 0"],1,"Sem o caso base (por exemplo n = 0 devolve 1), a função chama a si mesma indefinidamente até estourar a pilha."],
["Quantas linhas de saída tem este trecho?\n    para i de 1 até 3:\n        para j de 1 até 4:\n            escreva i, j",["7","12","3"],1,"O laço interno roda 4 vezes para cada uma das 3 voltas do externo: 3 x 4 = 12."],
["Qual o resultado da expressão 2 + 3 * 4 ^ 2 ?",["400","50","98"],1,"Precedência: potência primeiro (4^2 = 16), depois multiplicação (3*16 = 48), depois soma (2+48 = 50)."]
],b:`## Para que serve este tema
Todo concurso de TI cobra, de um jeito ou de outro, a sua capacidade de **pensar passo a passo**: ler um trecho de código ou de pseudocódigo e dizer o que ele imprime, escolher a estrutura certa para um problema, avaliar proposições lógicas. Aqui você aprende do zero, sem precisar saber programar antes. Leia na ordem, faça os exemplos à mão (papel e caneta) e só depois vá aos exercícios.

## 1. O que é um algoritmo
Um **algoritmo** é uma sequência finita e ordenada de instruções que resolve um problema. Uma receita de bolo é um algoritmo: tem entradas (ingredientes), passos em ordem e uma saída (o bolo).

Um bom algoritmo tem estas propriedades (caem em prova):
- **Finito**: termina depois de um número limitado de passos.
- **Bem definido**: cada passo é claro, sem ambiguidade.
- **Entrada**: zero ou mais valores fornecidos.
- **Saída**: pelo menos um resultado.
- **Efetivo**: cada passo é simples o bastante para ser executado.

**Exemplo em linguagem natural** (trocar uma lâmpada):
1. Desligue o interruptor.
2. Se a lâmpada estiver quente, espere.
3. Remova a lâmpada queimada.
4. Rosqueie a nova.
5. Ligue o interruptor.

Repare que o passo 2 tem uma decisão ("se"). Isso é uma **estrutura condicional**, que veremos adiante.

## 2. Como um computador "pensa": entrada, processamento, saída
Todo programa segue o ciclo **entrada → processamento → saída**:
- **Entrada**: dados que chegam (teclado, arquivo, sensor).
- **Processamento**: cálculos e decisões.
- **Saída**: resultado mostrado ou gravado.

Para escrever algoritmos usamos **pseudocódigo**, uma escrita parecida com português estruturado, sem a rigidez de uma linguagem real. Nesta aula usaremos estas palavras: **leia** (entrada), **escreva** (saída), **se / senão**, **enquanto**, **para**, **função / retorne**.

## 3. Variáveis e tipos de dados
Uma **variável** é um nome que guarda um valor na memória. Pense numa **caixa etiquetada**: a etiqueta é o nome, o conteúdo é o valor, e o conteúdo pode mudar.

    idade = 17
    nome = "Maria"
    altura = 1.62
    ativo = verdadeiro

O sinal **=** na programação é de **atribuição**: "guarde o valor da direita na variável da esquerda". Não é igualdade matemática. Por isso isto é válido:

    x = 5
    x = x + 1
    escreva x

Leia a linha 2 como: "pegue o valor atual de x (5), some 1 e guarde de volta em x". Imprime **6**.

### Tipos de dados primitivos
- **Inteiro** (int): números sem parte decimal, como 7, 0, -12.
- **Real** (float/double): números com parte decimal, como 3.14.
- **Caractere / texto** (char, string): "A", "olá mundo".
- **Lógico** (booleano): apenas **verdadeiro** ou **falso**.

O **tipo** define que valores a variável aceita e que operações são permitidas. Somar dois números dá um número; "somar" dois textos normalmente os **concatena**: "ab" + "cd" = "abcd".

**Constante** é um valor que não muda durante a execução (como PI = 3.14159).

### Regras para nomes de variáveis
Em geral: começam com letra ou sublinhado, não têm espaço, não podem ser uma palavra reservada. Linguagens como Java e C diferenciam maiúsculas de minúsculas: nota e Nota são variáveis diferentes.

## 4. Operadores
### Aritméticos
- \`+\` soma, \`-\` subtração, \`*\` multiplicação, \`/\` divisão.
- **div**: divisão inteira (17 div 5 = 3).
- **mod** (ou % em C/Java/Python): resto da divisão (17 mod 5 = 2).
- \`^\` ou \`**\`: potência.

O **mod** é muito cobrado. Usos clássicos:
- Testar se um número é par: n mod 2 = 0.
- Testar se é múltiplo de 3: n mod 3 = 0.
- Ciclos: o dia da semana "depois de 10 dias" é (dia + 10) mod 7.

### Precedência
Ordem de execução, do primeiro para o último:
1. Parênteses
2. Potência
3. Multiplicação, divisão, div e mod (da esquerda para a direita)
4. Soma e subtração (da esquerda para a direita)

Exemplo: 2 + 3 * 4 = **14** (e não 20). Já (2 + 3) * 4 = **20**.

### Relacionais (comparam e devolvem lógico)
\`=\` (ou \`==\`) igual, \`<>\` (ou \`!=\`) diferente, \`<\`, \`>\`, \`<=\`, \`>=\`.
Exemplo: 5 > 3 é **verdadeiro**; 5 = 3 é **falso**.

### Lógicos
- **e** (and): verdadeiro só se os dois lados forem verdadeiros.
- **ou** (or): verdadeiro se pelo menos um lado for verdadeiro.
- **não** (not): inverte o valor.

Exemplo: (idade >= 18 e possuiCNH) só é verdadeiro se a pessoa for maior de idade **e** tiver CNH.

### Curto-circuito
Em A e B, se A é falso, o resultado já é falso e B **nem é avaliado**. Em A ou B, se A é verdadeiro, B nem é avaliado. Isso evita erros como: \`se (x <> 0 e 10 / x > 2)\`. Se x for 0, a divisão não chega a ocorrer.

## 5. Lógica proposicional (parte cobrada em provas)
Uma **proposição** é uma frase declarativa que pode ser classificada como **verdadeira (V)** ou **falsa (F)**, nunca as duas. "Brasília é a capital do Brasil" é proposição. "Que horas são?" e "Feche a porta" não são (pergunta e ordem).

### Conectivos e tabelas-verdade
Sejam P e Q proposições.

| P | Q | não P | P e Q | P ou Q | P → Q | P ↔ Q | P ou exclusivo Q |
|---|---|---|---|---|---|---|---|
| V | V | F | V | V | V | V | F |
| V | F | F | F | V | F | F | V |
| F | V | V | F | V | V | F | V |
| F | F | V | F | F | V | V | F |

Como memorizar:
- **e**: só é V quando os dois são V.
- **ou**: só é F quando os dois são F.
- **→ (se... então)**: só é F quando P é V e Q é F. (Promessa quebrada.)
- **↔ (se e somente se)**: V quando os dois têm o **mesmo** valor.
- **ou exclusivo**: V quando os valores são **diferentes**.

### Equivalências importantes
- **Contrapositiva**: P → Q é equivalente a **não Q → não P**.
- **Condicional como "ou"**: P → Q é equivalente a **não P ou Q**.
- **Dupla negação**: não (não P) = P.

Exemplo: "Se chove, a rua molha" é equivalente a "Se a rua não molha, não chove" e a "Não chove ou a rua molha".

### Negações (as mais cobradas)
- não (P e Q) = **não P ou não Q** (De Morgan).
- não (P ou Q) = **não P e não Q** (De Morgan).
- não (P → Q) = **P e não Q**.
- não (Todo A é B) = **Algum A não é B**.
- não (Algum A é B) = **Nenhum A é B**.
- não (Nenhum A é B) = **Algum A é B**.

Exemplo: negar "Maria é médica e João é engenheiro" dá "Maria **não** é médica **ou** João **não** é engenheiro".

### Tautologia, contradição e contingência
- **Tautologia**: sempre verdadeira, qualquer que seja o valor das proposições. Ex.: P ou não P.
- **Contradição**: sempre falsa. Ex.: P e não P.
- **Contingência**: às vezes V, às vezes F.

### Como montar uma tabela-verdade
Com **n** proposições simples, há **2^n** linhas. Para 3 proposições, são 8 linhas. Monte colunas intermediárias, uma para cada pedaço da expressão, e resolva de dentro para fora.

## 6. Estruturas de um algoritmo
Todo algoritmo, por mais complexo, é feito de apenas três ideias combinadas: **sequência, decisão e repetição**.

### 6.1 Sequência
Instruções executadas uma após a outra, de cima para baixo.

    leia a
    leia b
    soma = a + b
    escreva soma

### 6.2 Decisão (condicional)
Executa um bloco **só se** a condição for verdadeira.

    leia nota
    se nota >= 7:
        escreva "Aprovado"
    senão:
        escreva "Reprovado"

Com várias faixas, encadeamos:

    se nota >= 9:
        escreva "A"
    senão se nota >= 7:
        escreva "B"
    senão:
        escreva "C"

**Atenção à ordem**: as condições são testadas de cima para baixo e **só o primeiro bloco verdadeiro roda**. Se você testar nota >= 7 antes de nota >= 9, quem tirou 10 cairia no "B".

Existe ainda o **escolha/caso** (switch), que compara uma variável com vários valores fixos.

### 6.3 Repetição (laços)
Repete um bloco. Há três formas.

**enquanto** (testa antes; pode não executar nenhuma vez):

    n = 1
    enquanto n <= 3:
        escreva n
        n = n + 1

Imprime 1, 2, 3. Se n começasse em 5, não imprimiria nada.

**repita... até** / **faça... enquanto** (testa depois; executa **pelo menos uma vez**).

**para** (quando sabemos quantas voltas):

    para i de 1 até 5:
        escreva i * i

Imprime 1, 4, 9, 16, 25.

#### Os três cuidados clássicos com laços
1. **Laço infinito**: a condição nunca fica falsa (esqueceu de atualizar a variável).
2. **Erro de um** (off-by-one): rodar uma volta a mais ou a menos. Teste com o menor caso.
3. **Variável sem inicializar**: acumuladores precisam começar com um valor definido (soma = 0, produto = 1).

### Padrões que aparecem sempre
**Acumulador (soma)**:

    soma = 0
    para i de 1 até 10:
        soma = soma + i
    escreva soma

Resultado: 55.

**Contador**:

    pares = 0
    para i de 1 até 20:
        se i mod 2 = 0:
            pares = pares + 1
    escreva pares

Resultado: 10.

**Maior valor**:

    maior = v[0]
    para i de 1 até n-1:
        se v[i] > maior:
            maior = v[i]

**Laços aninhados**: um laço dentro de outro. O interno completa **todas** as voltas a cada volta do externo. Total de execuções = voltas externas x voltas internas.

## 7. Vetores e matrizes
Um **vetor** (array) guarda vários valores do mesmo tipo, acessados por um **índice**. Na maioria das linguagens (Java, C, Python, JavaScript) o índice **começa em 0**.

    v = [10, 20, 30, 40]
    v[0] vale 10
    v[3] vale 40
    tamanho = 4

Acessar v[4] é erro (fora dos limites).

Percorrer um vetor:

    para i de 0 até tamanho-1:
        escreva v[i]

Uma **matriz** é um vetor de vetores (linhas e colunas). m[1][2] é a linha 1, coluna 2 (contando a partir de 0). Percorrer exige dois laços aninhados.

## 8. Funções (sub-rotinas)
Uma **função** é um bloco com nome que recebe **parâmetros**, faz algo e pode **retornar** um valor. Serve para reaproveitar e organizar.

    função quadrado(x):
        retorne x * x

    escreva quadrado(5)

Imprime 25. Conceitos:
- **Parâmetro**: variável da definição (x).
- **Argumento**: valor passado na chamada (5).
- **Escopo**: onde a variável existe. Variável criada dentro da função é **local** e não existe fora dela.
- **Passagem por valor**: a função recebe uma **cópia** do valor; mudar a cópia não altera o original.
- **Passagem por referência**: recebe o próprio endereço; alterações afetam o original. (Em Java, objetos e vetores são passados por cópia da referência, então mexer no conteúdo afeta o original.)

## 9. Recursão
**Recursão** é quando uma função **chama a si mesma** para resolver uma versão menor do mesmo problema. Toda função recursiva precisa de:
1. **Caso base**: situação mais simples, que retorna direto e **encerra** as chamadas.
2. **Passo recursivo**: chamada a si mesma com um problema **menor**, caminhando para o caso base.

**Fatorial**: n! = n x (n-1) x ... x 1, com 0! = 1.

    função fatorial(n):
        se n = 0:
            retorne 1
        retorne n * fatorial(n - 1)

Execução de fatorial(3), em ordem:
- fatorial(3) pede 3 * fatorial(2)
- fatorial(2) pede 2 * fatorial(1)
- fatorial(1) pede 1 * fatorial(0)
- fatorial(0) retorna **1** (caso base)
- volta: fatorial(1) = 1 * 1 = 1
- volta: fatorial(2) = 2 * 1 = 2
- volta: fatorial(3) = 3 * 2 = **6**

As chamadas ficam empilhadas na **pilha de execução** (call stack). Sem caso base, a pilha enche e ocorre **estouro de pilha** (stack overflow).

**Fibonacci**: 0, 1, 1, 2, 3, 5, 8, 13...

    função fib(n):
        se n <= 1:
            retorne n
        retorne fib(n - 1) + fib(n - 2)

A versão recursiva simples é **muito lenta** porque recalcula os mesmos valores várias vezes (cresce de forma exponencial). A versão iterativa (com laço) é linear.

Recursão x iteração: tudo que se faz com um, faz-se com o outro. Recursão deixa o código mais curto em problemas como árvores; iteração costuma gastar menos memória.

## 10. Como "rodar o código na cabeça" (teste de mesa)
Em provas é comum aparecer um trecho e a pergunta "o que é impresso?". O método é o **teste de mesa**: desenhe uma tabela com uma coluna por variável e uma linha por passo.

    a = 2
    b = 5
    enquanto a < b:
        a = a + 1
        b = b - 1
    escreva a, b

| passo | a | b | a < b? |
|---|---|---|---|
| início | 2 | 5 | V |
| 1ª volta | 3 | 4 | V |
| 2ª volta | 4 | 3 | F |

Imprime **4 e 3**. Faça sempre assim, sem tentar adivinhar de cabeça.

## 11. Fluxogramas
Representação gráfica do algoritmo. Símbolos básicos:
- **Elipse (terminador)**: início e fim.
- **Paralelogramo**: entrada e saída de dados.
- **Retângulo**: processamento (cálculo, atribuição).
- **Losango**: decisão, com duas saídas (sim/não).
- **Setas**: sentido do fluxo.

## 12. Do código-fonte à execução
- **Compilador**: traduz o programa inteiro para linguagem de máquina **antes** de executar (C, C++). Gera um executável.
- **Interpretador**: lê e executa **linha a linha** (Python, JavaScript em geral).
- **Híbrido**: Java compila para **bytecode**, que a **JVM** (máquina virtual) interpreta/compila em tempo de execução, o que permite rodar em várias plataformas.

Erros: **de sintaxe** (código mal escrito, não compila), **de execução** (acontecem rodando, como dividir por zero) e **de lógica** (roda, mas faz a coisa errada, os mais difíceis de achar).

## 13. Paradigmas, em uma linha cada
- **Estruturado**: sequência, decisão e repetição, sem saltos desordenados.
- **Orientado a objetos**: o programa é um conjunto de objetos com dados e comportamentos (veremos em Java).
- **Funcional**: baseia-se em funções puras, sem alterar estado.

## 14. Resumo para revisar antes da prova
- Algoritmo: finito, bem definido, com entrada e saída.
- "=" é atribuição; mod é resto; div é divisão inteira.
- P → Q só é falso em V → F; contrapositiva é equivalente; negação de "todo" é "algum não".
- De Morgan: troca e/ou e nega os dois lados.
- Laços: enquanto (pode não rodar), repita (roda ao menos uma vez), para (nº conhecido).
- Vetores começam no índice 0.
- Recursão exige caso base e passo que se aproxima dele.
- Para saber o que o código imprime: teste de mesa.

## 15. Faça você mesmo (antes do quiz)
1. Escreva um algoritmo que leia 3 números e mostre o maior.
2. Escreva um algoritmo que leia n e some os números pares de 1 a n.
3. Faça o teste de mesa de: \`x = 1; enquanto x < 20: x = x * 2; escreva x\`. (Resposta: 32.)
4. Negue: "Se o servidor cai, então o backup é acionado." (Resposta: o servidor cai e o backup não é acionado.)
5. Monte a tabela-verdade de (P ou Q) → R e diga em quais linhas é falsa.`},
"nucleo6_0":{q:[["Qual destas características NÃO é exigida de um algoritmo?", ["Ser finito", "Ser escrito em Java", "Ter passos precisos"], 1, "Um algoritmo é independente de linguagem. Ele pode ser escrito em português, em fluxograma ou em qualquer linguagem. O que ele precisa é ser finito, preciso e ordenado."], ["No algoritmo 'leia A; leia B; escreva A + B', o que é a ENTRADA?", ["O valor A + B mostrado", "Os valores A e B lidos", "A palavra escreva"], 1, "A entrada são os dados que chegam ao algoritmo: os valores de A e B. A soma é a saída."], ["Qual símbolo de fluxograma representa uma DECISÃO?", ["Retângulo", "Losango", "Elipse"], 1, "O losango tem duas saídas (sim e não). O retângulo é processamento e a elipse marca início e fim."], ["Um programa roda sem mostrar erro, mas calcula a média somando as notas e esquece de dividir. Que tipo de erro é esse?", ["Erro de sintaxe", "Erro de lógica", "Erro de execução"], 1, "O programa funciona, mas faz a coisa errada. Isso é erro de lógica, o mais difícil de achar."], ["Qual é a primeira coisa a fazer ao receber um problema para resolver?", ["Escrever o código direto", "Entender o que se pede e identificar entradas e saídas", "Pesquisar a linguagem mais rápida"], 1, "Sem entender o problema e separar entrada e saída, é fácil resolver a coisa errada."], ["Por que a ORDEM dos passos de um algoritmo importa?", ["Porque o computador executa um passo depois do outro, na sequência escrita", "Porque o computador escolhe o melhor passo sozinho", "Não importa, o resultado é sempre o mesmo"], 0, "O computador segue as instruções na ordem. Trocar a ordem muda o resultado, como servir o café antes de passar a água."], ["Quais são as três ideias que formam qualquer algoritmo?", ["Entrada, saída e erro", "Sequência, decisão e repetição", "Variável, constante e função"], 1, "Todo algoritmo combina sequência (um passo depois do outro), decisão (se/senão) e repetição (enquanto/para)."], ["'Repita somar 1 para sempre' viola qual característica de um algoritmo?", ["Ser finito", "Ser preciso", "Ter entrada"], 0, "Um algoritmo precisa terminar em algum momento. Repetir para sempre não termina."], ["Qual a diferença entre compilador e interpretador?", ["O compilador traduz o programa inteiro antes de executar; o interpretador traduz e executa linha por linha", "O compilador só serve para Java", "O interpretador cria o algoritmo"], 0, "São duas formas de traduzir o código para a máquina. A compilação é feita antes; a interpretação, durante a execução."], ["O programa deveria mostrar 'Aprovado' para média 6 ou mais, mas usa 'media > 6'. Com média exatamente 6, o que acontece?", ["Mostra Aprovado", "Mostra Reprovado", "Dá erro de sintaxe"], 1, "6 > 6 é falso, então cai no senão. É um erro de lógica no caso de fronteira: o certo era >=."]],e:[["Escreva, em passos numerados, um algoritmo para **trocar uma lâmpada queimada** que inclua uma decisão (um 'se').", "Uma resposta possível:\n1. Desligue o interruptor.\n2. Pegue uma lâmpada nova.\n3. Se a lâmpada queimada estiver quente, espere esfriar.\n4. Desrosqueie a lâmpada queimada.\n5. Rosqueie a lâmpada nova.\n6. Ligue o interruptor.\n7. Se a lâmpada acender, termine. Senão, verifique se a lâmpada é a correta e repita a partir do passo 4.\n\nO importante é ter passos claros, em ordem, e pelo menos uma decisão (os passos 3 e 7)."], ["Para o problema 'ler dois números e mostrar a soma', diga qual é a entrada, o processamento e a saída.", "Entrada: os dois números. Processamento: somar os dois. Saída: o resultado da soma."], ["Para o problema 'calcular o preço final de uma compra com frete', diga uma possível entrada, processamento e saída.", "Entrada: o valor da compra e o valor do frete. Processamento: somar os dois. Saída: o preço final."], ["Escreva em pseudocódigo o algoritmo que lê o **valor de um produto** e a **quantidade comprada** e mostra o **total a pagar**.", "    leia valor\n    leia quantidade\n    total = valor * quantidade\n    escreva total\n\nTeste: valor 12 e quantidade 3 dão total 36."], ["Escreva em pseudocódigo o algoritmo que lê a idade de uma pessoa e mostra 'Maior de idade' se ela tiver 18 anos ou mais, ou 'Menor de idade' caso contrário.", "    leia idade\n    se idade >= 18:\n        escreva \"Maior de idade\"\n    senão:\n        escreva \"Menor de idade\"\n\nTeste com 18: é maior de idade (a condição usa >=). Teste com 17: menor."], ["Este algoritmo tem um erro de lógica. Qual?\n    leia nota1\n    leia nota2\n    media = nota1 + nota2 / 2\n    escreva media", "O erro é a falta de parênteses. A divisão por 2 é feita primeiro, só na nota2, e depois somada à nota1. O certo é media = (nota1 + nota2) / 2. Exemplo: com 8 e 6, o código errado dá 8 + 3 = 11, e o certo dá 14 / 2 = 7. Repare que o programa roda sem avisar: é um erro de lógica."], ["Escreva o algoritmo que lê o **raio de um círculo** e mostra sua área (área = 3.14 * raio * raio).", "    leia raio\n    area = 3.14 * raio * raio\n    escreva area\n\nTeste: raio 2 dá 3.14 * 2 * 2 = 12.56."], ["Escreva um algoritmo que lê a **quantidade de pessoas** e o **valor total da conta** de um restaurante e mostra quanto cada um paga (dividindo igualmente).", "    leia pessoas\n    leia conta\n    cada = conta / pessoas\n    escreva cada\n\nTeste: 4 pessoas e conta 120 dão 30 cada. Atenção a um caso extremo: se pessoas for 0, a divisão é impossível. Um algoritmo melhor testaria: se pessoas > 0."], ["Escreva um algoritmo que lê um número e mostra se ele é **positivo ou negativo** (considere zero como positivo, para simplificar).", "    leia n\n    se n >= 0:\n        escreva \"Positivo\"\n    senão:\n        escreva \"Negativo\"\n\nTeste com 5, 0 e -3."], ["Descreva em linguagem comum o algoritmo para **fazer um sanduíche**, incluindo uma decisão e uma repetição.", "Uma resposta possível:\n1. Lave as mãos.\n2. Pegue duas fatias de pão.\n3. Se quiser queijo, coloque uma fatia de queijo.\n4. Enquanto houver tomate para colocar (até 3 fatias), coloque uma fatia de tomate.\n5. Feche o sanduíche com a segunda fatia.\n6. Sirva.\n\nO passo 3 é a decisão e o passo 4 é a repetição."]],b:`## Antes de começar
Esta aula é para quem **nunca programou**. Não vamos usar nenhuma linguagem de programação ainda. Vamos aprender a **pensar em passos**, que é a base de tudo o que vem depois. Se você entender bem esta aula, o resto do curso fica muito mais fácil.

Como estudar: leia com calma, **pare em cada exemplo e execute-o de cabeça ou no papel**, e só depois siga adiante. No fim há exercícios com resposta. Faça todos antes de olhar a resposta. Programar se aprende fazendo, e não só lendo.

## 1. O que é um algoritmo
Um **algoritmo** é uma lista de passos, em ordem, que leva de um ponto de partida a um resultado. Você já usa algoritmos todos os dias sem perceber.

**Exemplo 1: fazer um café**
1. Ferva a água.
2. Coloque o pó no filtro.
3. Despeje a água quente sobre o pó.
4. Espere escorrer.
5. Sirva.

Repare em três coisas:
- Tem **entradas**: água e pó de café.
- Tem uma **sequência**: se você servir (passo 5) antes de despejar a água (passo 3), o resultado fica errado. A **ordem importa**.
- Tem uma **saída**: o café pronto.

**Exemplo 2: sacar dinheiro no caixa eletrônico**
1. Insira o cartão.
2. Digite a senha.
3. Escolha "Saque".
4. Digite o valor.
5. Se o saldo for suficiente, retire as notas. Senão, mostre a mensagem "Saldo insuficiente".
6. Retire o cartão.

Aqui apareceu algo novo no passo 5: uma **decisão**. O caminho muda conforme uma condição.

**Exemplo 3: atravessar a rua**
1. Pare na calçada.
2. Olhe para os dois lados.
3. Enquanto vier carro, espere.
4. Quando a rua estiver livre, atravesse.

Aqui apareceu outra ideia nova: uma **repetição** ("enquanto vier carro, espere"). Você fica repetindo o passo 3 até a condição mudar.

Guarde isto, porque é o coração de toda a programação: **todo algoritmo, por mais complexo que seja, é feito de três ideias combinadas**:
- **Sequência**: fazer um passo depois do outro.
- **Decisão**: escolher um caminho conforme uma condição (se... senão).
- **Repetição**: repetir passos enquanto uma condição valer.

Até um programa gigante como um banco online ou um jogo é só isso, combinado milhares de vezes.

## 2. Por que o computador precisa de passos tão detalhados
Uma pessoa entende "faça um café". Um computador **não entende nada sozinho**. Ele só faz exatamente o que mandamos, instrução por instrução, e **não adivinha**. Se faltar um passo, ele erra ou trava.

Uma brincadeira ajuda a sentir isso. Imagine que você precisa dar instruções a um robô muito obediente, mas muito literal, para ele **passar manteiga no pão**. Se você disser "passe manteiga no pão", ele pode ficar parado, porque não sabe o que é manteiga, onde está, nem como "passar". Você teria que dizer:
1. Vá até a geladeira.
2. Abra a porta.
3. Pegue o pote de manteiga.
4. Feche a porta.
5. Coloque o pote sobre a mesa.
6. Pegue a faca.
7. Retire um pouco de manteiga com a faca.
8. Espalhe a manteiga na superfície do pão.

E ainda assim o robô poderia perguntar: "abrir a porta como?". Esse é o desafio de escrever algoritmos: **dividir o problema em passos tão pequenos que não restem dúvidas**.

Veja um exemplo de computador: "diga qual é o maior entre dois números". Uma pessoa olha e responde. Para o computador você precisa dizer:
1. Receba o primeiro número e chame-o de A.
2. Receba o segundo número e chame-o de B.
3. Se A for maior que B, o resultado é A.
4. Senão, o resultado é B.
5. Mostre o resultado.

Parece óbvio, mas é exatamente esse nível de detalhe que o computador exige.

## 3. Entrada, processamento e saída
Quase todo algoritmo segue este ciclo:
- **Entrada**: os dados que chegam (digitados, lidos de um arquivo, vindos de um sensor).
- **Processamento**: o que fazemos com eles (contas, comparações, decisões).
- **Saída**: o resultado mostrado ou guardado.

Exemplos para você identificar:

| situação | entrada | processamento | saída |
|---|---|---|---|
| calculadora | dois números e a operação | fazer a conta | o resultado |
| caixa eletrônico | cartão, senha e valor | verificar senha e saldo | notas e extrato |
| GPS | origem e destino | calcular o melhor caminho | a rota |
| média escolar | as notas | somar e dividir | a média |

Quando for resolver qualquer problema, faça sempre estas três perguntas: **o que entra? o que preciso fazer? o que deve sair?** Isso já resolve metade do problema.

## 4. Características de um bom algoritmo
- **Finito**: termina em algum momento. Um algoritmo que nunca acaba não serve. Exemplo de algoritmo que **não** é finito: "some 1 ao número, e repita isso para sempre".
- **Preciso**: cada passo é claro, sem duplo sentido. "Coloque sal a gosto" não é preciso; "coloque 1 colher de chá de sal" é.
- **Ordenado**: os passos têm uma ordem definida.
- **Correto**: para as mesmas entradas, dá o resultado certo.
- **Geral**: serve para qualquer valor de entrada, e não só para um caso específico. Um algoritmo que só calcula 2 + 3 é pouco útil. Um que lê dois números quaisquer e soma é geral.

## 5. As formas de escrever um algoritmo
### 5.1 Descrição narrativa
É escrever em português comum, como nos exemplos acima. É fácil, mas pode ficar vago e longo.

### 5.2 Fluxograma
É um desenho com formas ligadas por setas. Cada forma tem um significado:
- **Elipse (oval)**: início e fim.
- **Paralelogramo**: entrada e saída de dados (leitura e escrita).
- **Retângulo**: um cálculo ou ação (processamento).
- **Losango**: uma decisão. Sai uma seta para "sim" e outra para "não".
- **Setas**: mostram a ordem.

Para o problema "ler um número e dizer se é maior que 10", o fluxograma, descrito em texto, seria:
1. [Elipse] Início
2. [Paralelogramo] Ler N
3. [Losango] N > 10?
4. Se sim: [Paralelogramo] Escrever "Maior que 10"
5. Se não: [Paralelogramo] Escrever "Não é maior que 10"
6. [Elipse] Fim

### 5.3 Pseudocódigo
É um texto parecido com um programa, mas em português e sem as regras rígidas de uma linguagem. **É o que usaremos.** O mesmo problema fica assim:

    leia N
    se N > 10:
        escreva "Maior que 10"
    senão:
        escreva "Não é maior que 10"

Leia assim: "leia um valor e guarde em N; se N for maior que 10, mostre 'Maior que 10'; senão, mostre 'Não é maior que 10'".

As palavras **leia** e **escreva** são entrada e saída. O **recuo** (as linhas empurradas para a direita) mostra o que pertence ao se e ao senão. Em muitas linguagens, esse recuo é só para organizar; em Python ele é obrigatório.

## 6. Algoritmo, programa e linguagem
- **Algoritmo**: a ideia, a receita. Independe de tecnologia.
- **Linguagem de programação** (Java, Python, JavaScript, C...): a forma de escrever a receita para o computador entender.
- **Programa**: o algoritmo escrito em uma linguagem.

Quem sabe pensar o algoritmo consegue escrevê-lo em qualquer linguagem. Por isso começamos por aqui. Veja o mesmo algoritmo (somar dois números) em três formas:

    Pseudocódigo:   leia a, leia b, escreva a + b
    Python:         print(int(input()) + int(input()))
    Java:           System.out.println(a + b);

A ideia é a mesma. Só muda a escrita.

## 7. Como o computador executa o programa
O computador executa **uma instrução de cada vez, de cima para baixo**, na ordem em que estão escritas, a não ser que uma decisão ou uma repetição mude o caminho. Ele não "olha o todo" como nós. É como seguir uma receita com o dedo, linha por linha.

Como o computador só entende código de máquina (zeros e uns), o programa que escrevemos precisa ser traduzido:
- **Compilador**: traduz o programa **inteiro** antes de executar (C, C++).
- **Interpretador**: traduz e executa **linha por linha** (Python, JavaScript em geral).
- **Java**: compila para um formato intermediário (bytecode), que a JVM (máquina virtual) executa. Por isso o mesmo programa roda em Windows, Linux e Mac.

## 8. Três tipos de erro (cai em prova)
- **Erro de sintaxe**: escrever fora das regras da linguagem, como esquecer um símbolo ou digitar errado uma palavra. O programa nem começa a rodar, e a linguagem avisa onde está o erro.
- **Erro de execução**: o programa começa, mas quebra no meio, por exemplo ao dividir um número por zero ou abrir um arquivo que não existe.
- **Erro de lógica**: o programa roda sem reclamar, mas **faz a coisa errada**. É o mais difícil de achar, porque o computador não avisa. Exemplo: somar em vez de multiplicar, ou usar > onde deveria ser >=.

Chamamos o ato de procurar e corrigir erros de **depuração** (debug). A palavra "bug" (inseto) vem de um defeito real, quando um inseto travou um computador antigo.

## 9. Como resolver um problema (método em 6 passos)
1. **Leia** o problema com calma, duas vezes se precisar, e entenda o que se pede.
2. Identifique as **entradas** e as **saídas**.
3. Resolva **à mão** um exemplo pequeno e anote os passos que você fez.
4. **Generalize**: troque os números do exemplo por variáveis.
5. **Escreva** o algoritmo.
6. **Teste** com valores diferentes, inclusive os "extremos" (zero, negativo, números iguais).

## 10. Três exemplos completos, passo a passo
### Exemplo A: desconto
**Problema:** ler o preço de um produto e mostrar o preço com 10% de desconto.
- Entrada: preço. Saída: preço com desconto.
- À mão, com preço 200: o desconto é 10% de 200 = 20. Preço final = 200 - 20 = 180.
- Generalizando: desconto = preço x 0,10; final = preço - desconto.

    leia preco
    desconto = preco * 0.10
    final = preco - desconto
    escreva final

- Teste com 50: desconto 5, final 45. Teste com 0: final 0. Faz sentido.

### Exemplo B: troco
**Problema:** ler o valor de uma compra e o valor pago, e mostrar o troco.
- Entrada: compra e pago. Saída: troco.
- À mão: compra 37, pago 50. Troco = 50 - 37 = 13.

    leia compra
    leia pago
    troco = pago - compra
    escreva troco

- Dúvida: e se pago for menor que compra? O troco seria negativo. Um algoritmo melhor trata isso com uma decisão:

    leia compra
    leia pago
    se pago >= compra:
        escreva pago - compra
    senão:
        escreva "Valor insuficiente"

Repare como **testar um caso extremo nos levou a melhorar o algoritmo**.

### Exemplo C: aprovado ou reprovado
**Problema:** ler duas notas e dizer "Aprovado" se a média for 6 ou mais, senão "Reprovado".
- Entrada: nota1 e nota2. Processamento: média = (nota1 + nota2) / 2 e depois a comparação. Saída: o texto.

    leia nota1
    leia nota2
    media = (nota1 + nota2) / 2
    se media >= 6:
        escreva "Aprovado"
    senão:
        escreva "Reprovado"

- Teste: 5 e 7 dão média 6, que é aprovado (a condição usa >=). 4 e 6 dão média 5, que é reprovado.

## 11. Erros de iniciante para evitar
- **Querer escrever antes de entender.** Sempre resolva um exemplo à mão primeiro.
- **Passos grandes demais.** "Calcule tudo" não é um passo. Quebre em partes.
- **Esquecer um caso especial** (zero, número negativo, valores iguais).
- **Não testar.** Todo algoritmo deve ser testado com pelo menos três valores diferentes.
- **Achar que o computador entende o que você quis dizer.** Ele só faz o que está escrito.

## 12. Glossário da aula
- **Algoritmo**: sequência finita e ordenada de passos para resolver um problema.
- **Pseudocódigo**: algoritmo escrito em texto, parecido com código.
- **Fluxograma**: algoritmo desenhado com formas e setas.
- **Entrada / saída**: dados que chegam / resultado que sai.
- **Sintaxe**: as regras de escrita de uma linguagem.
- **Depuração (debug)**: achar e corrigir erros.
- **Compilador / interpretador**: tradutores do código para o computador.

## 13. Resumo
- Algoritmo é uma sequência finita, precisa e ordenada de passos.
- Todo algoritmo é feito de sequência, decisão e repetição.
- Todo algoritmo tem entrada, processamento e saída.
- Pode ser escrito em texto, fluxograma ou pseudocódigo.
- O computador executa uma instrução por vez, de cima para baixo, e não adivinha nada.
- Erros podem ser de sintaxe, de execução ou de lógica.
- Para resolver: entender, separar entrada e saída, fazer um exemplo à mão, generalizar, escrever e testar.`},
"nucleo6_1":{q:[["Depois de 'x = 4' e 'x = x * 3', quanto vale x?", ["4", "12", "7"], 1, "Primeiro calcula-se o lado direito: 4 * 3 = 12. Depois o 12 é guardado em x."], ["Qual destes valores é do tipo TEXTO?", ["25", "\"25\"", "25.0"], 1, "Tudo o que está entre aspas é texto, mesmo que pareça número."], ["Qual é o tipo mais adequado para guardar 'verdadeiro' ou 'falso'?", ["Inteiro", "Real", "Lógico"], 2, "O tipo lógico (booleano) só aceita dois valores: verdadeiro ou falso."], ["O que o sinal = faz na programação?", ["Compara se dois valores são iguais", "Guarda o valor da direita na variável da esquerda", "Soma os dois lados"], 1, "É a atribuição. A comparação de igualdade usa outro símbolo, como == em várias linguagens."], ["Qual nome de variável é INVÁLIDO na maioria das linguagens?", ["nota2", "total_final", "2nota"], 2, "Nomes não podem começar com número."], ["Depois de 'a = 5', 'b = 9', 'a = b', 'b = a', quanto valem a e b?", ["a = 9 e b = 9", "a = 5 e b = 9", "a = 9 e b = 5"], 0, "Depois de a = b, a vale 9 e o 5 foi perdido. Depois b = a, b recebe 9. Os dois valem 9."], ["No pseudocódigo, 'escreva \"7\" + \"3\"' mostra o quê?", ["10", "73", "Erro"], 1, "Com aspas são textos. Somar textos significa juntar um depois do outro: 73."], ["Em Java, qual o resultado de 7 / 2 quando os dois números são inteiros?", ["3.5", "3", "4"], 1, "A divisão entre dois inteiros em Java e C é inteira: 7 / 2 = 3, descartando a parte decimal."], ["Depois de 'x = 10' e 'x += 5', quanto vale x?", ["10", "15", "5"], 1, "x += 5 equivale a x = x + 5. Logo, 10 + 5 = 15."], ["O que acontece com o valor de uma variável quando você atribui um novo valor?", ["O valor antigo é guardado junto", "O valor antigo é sobrescrito e perdido", "O computador dá erro"], 1, "Uma variável guarda um valor por vez. O novo substitui o antigo."]],e:[["Qual o valor final de y?\n    y = 10\n    y = y - 4\n    y = y * 2", "y = 10. Depois y = 10 - 4 = 6. Depois y = 6 * 2 = **12**."], ["Escreva um algoritmo que leia o **lado de um quadrado** e mostre sua **área**.", "    leia lado\n    area = lado * lado\n    escreva area\n\nTeste: lado 5 dá área 25."], ["Escreva um algoritmo que leia uma **temperatura em Celsius** e mostre em Fahrenheit. Fórmula: F = C * 9 / 5 + 32.", "    leia c\n    f = c * 9 / 5 + 32\n    escreva f\n\nTeste: 100 graus Celsius dão 212 Fahrenheit. A multiplicação e a divisão vêm antes da soma."], ["Faça o teste de mesa da troca de valores com a = 3 e b = 8, usando aux. Quanto valem a e b no final?", "aux = a (aux=3). a = b (a=8). b = aux (b=3). No final, **a = 8 e b = 3**."], ["Escreva um algoritmo que leia o **nome** e a **idade** de uma pessoa e mostre a frase 'Maria tem 20 anos' (com os valores lidos).", "    leia nome\n    leia idade\n    escreva nome, \" tem \", idade, \" anos\"\n\nSe digitarem Maria e 20, aparece: Maria tem 20 anos."], ["Qual o valor final de saldo?\n    saldo = 200\n    saldo = saldo - 50\n    saldo = saldo + saldo / 2\n    escreva saldo", "saldo = 200. Depois 150. Depois saldo / 2 = 75 e saldo = 150 + 75 = **225**."], ["Escreva um algoritmo que leia o **preço de um produto** e a **porcentagem de aumento** e mostre o novo preço. (Exemplo: 200 com 15% dá 230.)", "    leia preco\n    leia perc\n    novo = preco + preco * perc / 100\n    escreva novo\n\nTeste: 200 e 15 dão 200 + 200 * 15 / 100 = 200 + 30 = 230."], ["Escreva um algoritmo que leia **três notas** e mostre a média.", "    leia n1\n    leia n2\n    leia n3\n    media = (n1 + n2 + n3) / 3\n    escreva media\n\nTeste: 6, 8 e 10 dão 24 / 3 = 8."], ["Em Java, x e y são inteiros: x = 9 e y = 4. Quanto valem x / y e x % y?", "x / y = 2 (divisão inteira) e x % y = 1 (o resto). Conferindo: 4 x 2 + 1 = 9."], ["Explique por que este trecho não troca os valores corretamente: a = b; b = a.", "Depois de a = b, o valor antigo de a foi sobrescrito e perdido. Em seguida b = a copia o novo a (que já é igual a b), e as duas ficam com o mesmo valor. Precisa de uma variável auxiliar: aux = a; a = b; b = aux."]],b:`## Antes de começar
Se você chegou aqui sem nunca ter programado, **respire**: tudo o que vamos ver é mais simples do que parece. Programar é, no fundo, dar ordens muito claras a uma máquina muito obediente e muito literal. E quase todas essas ordens giram em torno de uma ideia: **guardar informação em algum lugar para usar depois**. Esse "algum lugar" é a variável.

Esta aula é longa de propósito. Vamos devagar, com muitas comparações com a vida real e muitos exemplos resolvidos. Dica de estudo: leia um pedaço, feche os olhos e tente explicar com suas palavras. Se conseguir, vá para o próximo. Se não, releia.

Ao final você será capaz de:
- explicar o que é uma variável e para que serve;
- entender o sinal de igual da programação (que não é o da matemática);
- escolher o tipo certo para cada informação;
- dar bons nomes às variáveis;
- ler e mostrar dados;
- acompanhar, linha por linha, o que acontece com os valores.

## 1. O problema que as variáveis resolvem
Imagine que você vai ao mercado e o caixa pede: "some o preço dos três produtos". Você pega o primeiro (R$ 4), guarda de cabeça. Pega o segundo (R$ 7), soma: 11. Guarda de cabeça o 11. Pega o terceiro (R$ 5), soma: 16. Você usou **a memória para guardar resultados parciais**.

O computador faz o mesmo, mas não tem "cabeça". Ele precisa de **um lugar para guardar** cada valor, e de um **nome** para poder falar desse lugar depois. Sem isso, cada conta que fizéssemos seria esquecida no instante seguinte, e seria impossível fazer qualquer programa que dependa de mais de um passo.

Outra comparação: pense num **caderno de anotações**. Você escreve "total das compras: 16" em uma linha. Mais tarde, outra compra acontece, você risca o 16 e escreve 23. A linha tem um **título** ("total das compras") e um **conteúdo** (o número), e o conteúdo muda. A variável é exatamente essa linha do caderno.

## 2. O que é uma variável
Uma **variável** é um **espaço reservado na memória do computador**, que tem:
1. um **nome** (como o título da linha do caderno);
2. um **valor** (o conteúdo);
3. um **tipo** (que tipo de informação cabe ali, e que veremos adiante).

A palavra "variável" vem de **variar**: o valor pode mudar durante a execução do programa. O nome continua o mesmo, mas o conteúdo pode ser trocado.

### Analogia 1: a caixa com etiqueta
Imagine uma estante cheia de caixas. Cada caixa tem uma **etiqueta** colada do lado de fora ("idade", "nome", "preco"), e dentro dela há **uma única coisa** de cada vez. Para saber a idade, você procura a caixa com a etiqueta "idade" e olha dentro. Para mudar a idade, tira o que estava lá e põe outra coisa.

### Analogia 2: o armário de academia
Na academia, cada armário tem um número. Você guarda sua mochila no armário 27. Você não precisa saber onde fica o armário 27 no prédio: basta o número. A memória do computador funciona assim. Os "números dos armários" são os **endereços de memória**. Seria impraticável decorar endereços, então damos **nomes** às variáveis, e o computador faz a ponte entre o nome e o endereço.

### Analogia 3: o placar do jogo
O placar de um jogo mostra "Time A: 2". Esse número muda a cada gol. O rótulo ("Time A") não muda, e o número, sim. Um programa que controla o placar teria uma variável chamada golsTimeA, começando em 0 e aumentando de 1 em 1.

### Em código
Em pseudocódigo (a escrita simplificada que usamos nas aulas):

    idade = 17
    nome = "Maria"
    altura = 1.62
    maiorDeIdade = falso

Cada linha cria uma variável e guarda um valor nela. Leia a primeira linha em voz alta como: "**idade recebe 17**". Depois dessa linha, sempre que o programa mencionar idade, o computador vai olhar na caixa e encontrar 17.

## 3. O sinal de igual NÃO é "igual"
Esta é a parte que mais confunde quem vem da matemática, então vamos com calma.

Na matemática, quando se escreve x = 5, lê-se "x **é** igual a 5". É uma afirmação sobre um fato. Na programação, o sinal = significa **atribuição**, que é uma **ordem**: "**guarde** o valor da direita na caixa da esquerda". Leia sempre como "**recebe**".

    x = 5

Leia: "x recebe 5". Não é uma afirmação, é uma ação, algo que acontece naquele momento.

### A linha que parece impossível
Veja esta linha:

    x = x + 1

Se fosse matemática, seria um absurdo, porque nenhum número é igual a ele mesmo mais 1. Na programação, ela é perfeitamente normal e extremamente comum. Para entender, existe uma regra que você deve gravar:

> **O computador sempre calcula primeiro o lado direito. Só depois guarda o resultado no lado esquerdo.**

Vamos ver passo a passo. Suponha que x vale 5.
1. O computador olha o lado direito: x + 1.
2. Para calcular, ele **consulta a caixa x** e encontra 5. A conta fica 5 + 1 = 6.
3. Agora ele pega o 6 e **guarda na caixa x**, jogando fora o 5 que estava lá.
4. Resultado: x vale 6.

Compare com uma situação do dia a dia: você tem R$ 50 na carteira e ganha mais R$ 10. Sua carteira passa a ter R$ 60. Você pegou o valor atual (50), somou (10) e **atualizou** o total. É isso que x = x + 1 faz.

### Mais três exemplos desse tipo
- **Contador de pessoas na porta de um evento:** a cada pessoa que entra, o segurança faz contador = contador + 1.
- **Saldo de conta:** ao depositar 100: saldo = saldo + 100. Ao sacar 30: saldo = saldo - 30.
- **Vida em um jogo:** ao levar dano de 10: vida = vida - 10.

### Tabela de acompanhamento
Vamos acompanhar este programa, linha por linha, com uma tabela:

    a = 3
    b = 4
    a = a + b
    b = a * 2
    escreva a, b

| linha executada | valor de a | valor de b | o que acontece |
|---|---|---|---|
| a = 3 | 3 | (vazio) | cria a e guarda 3 |
| b = 4 | 3 | 4 | cria b e guarda 4 |
| a = a + b | 7 | 4 | calcula 3 + 4 = 7 e guarda em a |
| b = a * 2 | 7 | 14 | calcula 7 * 2 = 14 e guarda em b |
| escreva a, b | 7 | 14 | mostra 7 e 14 |

Repare em duas coisas: o valor antigo de a (3) **sumiu** quando a recebeu 7, e na linha b = a * 2 o computador usou o **novo** a (7), e não o antigo.

### Uma variável guarda só UM valor por vez
Quando você guarda um valor novo, o antigo é **apagado para sempre**. Se você precisar dele depois, deve guardá-lo antes em outra variável. Essa ideia é a base do problema clássico da troca, que veremos adiante.

## 4. Tipos de dados
Nem toda informação é igual. Um nome é diferente de uma idade, que é diferente de "sim ou não". Por isso, cada variável tem um **tipo**, que diz que tipo de coisa cabe nela e quais operações fazem sentido.

### Analogia: recipientes
Pense nos recipientes da sua cozinha. A caixa de ovos só serve para ovos. A jarra serve para líquidos. O pote de sal serve para sal. Você não coloca suco na caixa de ovos. Do mesmo modo, uma variável do tipo "número" não deve receber uma palavra.

### Os quatro tipos básicos

**1. Inteiro** (em Java e C: int)
Números **sem parte decimal**, positivos, negativos ou zero. Exemplos: 7, 0, -12, 2026.
Use para: idade, quantidade de itens, número de páginas, anos, contadores.

**2. Real** (em Java: double ou float)
Números **com parte decimal**. Exemplos: 3.14, -0.5, 1.62, 1000.0. Nas linguagens, o separador decimal é o **ponto**, e não a vírgula.
Use para: preços, alturas, médias, temperaturas.

**3. Texto** (em Java: String; em Python: str)
Sequências de caracteres: letras, números, símbolos, espaços. Sempre **entre aspas**. Exemplos: "Maria", "Rio de Janeiro", "abc123", "" (texto vazio).
Use para: nomes, endereços, mensagens, CPF (como texto, porque não fazemos conta com CPF).

**4. Lógico ou booleano** (em Java: boolean)
Só aceita dois valores: **verdadeiro** ou **falso**. É como um **interruptor** de luz: ligado ou desligado. O nome vem de George Boole, matemático que criou a álgebra desses valores.
Use para: "o usuário está logado?", "o pagamento foi aprovado?", "é maior de idade?".

### Por que o tipo importa
O tipo define **o que o computador faz** com o valor. Veja:
- 7 + 3 com números dá **10** (soma).
- "7" + "3" com textos dá **"73"** (junção, chamada de **concatenação**).

Os dois parecem iguais, mas se comportam de modo diferente, porque o tipo é diferente. As **aspas** são o sinal: tudo o que está entre aspas é texto, mesmo que pareça número.

Outro exemplo: 10 / 4 com inteiros em Java dá 2 (divisão inteira). Com reais, 10.0 / 4.0 dá 2.5. O tipo muda o resultado.

### Pequeno teste de reconhecimento
Qual é o tipo de cada valor?
- 42: inteiro.
- 42.0: real.
- "42": texto.
- verdadeiro: lógico.
- "verdadeiro": texto (por causa das aspas!).
- -3: inteiro.
- 0.5: real.

### Outros tipos (só para você saber que existem)
- **Caractere** (char): uma única letra, entre aspas simples em várias linguagens, como 'A'.
- **Vetor ou lista**: guarda vários valores juntos (veremos em aula própria).
- **Data**, **objeto** e outros tipos mais elaborados, em linguagens como Java.

## 5. Nomes de variáveis
O nome é a **etiqueta da caixa**. Um bom nome faz o programa ser entendido por qualquer pessoa, inclusive por você daqui a seis meses.

### Regras (valem para a maioria das linguagens)
- Começa com **letra** ou sublinhado (_). Nunca com número: 2nota é inválido; nota2 é válido.
- Pode ter letras, números e sublinhado. **Sem espaços** e sem símbolos como - ou @.
- Não pode ser uma **palavra reservada** da linguagem (como se, enquanto, para, int, class).
- Em Java, C e JavaScript, **maiúsculas e minúsculas fazem diferença**: Nota e nota são duas variáveis distintas.

### Boas práticas
- **O nome diz o conteúdo.** precoProduto é muito melhor do que p, x ou aaa.
- **Evite abreviações obscuras.** qtd é aceitável; qtdPrdtVnd não é.
- **Convenção de escrita**: em Java e JavaScript usa-se o **camelCase**, que junta as palavras e põe maiúscula nas seguintes (notaFinal, valorTotal). Em Python, o **snake_case** (nota_final, valor_total).
- **Constantes** costumam ir em MAIÚSCULAS: TAXA_JUROS.

### Para treinar
Quais destes nomes são válidos?
- idade: válido.
- 1aNota: inválido (começa com número).
- nota final: inválido (tem espaço).
- nota_final: válido.
- total$: inválido (símbolo $ não permitido na maioria das linguagens, embora Java aceite).
- para: inválido (palavra reservada).

## 6. Constantes
Uma **constante** é como uma variável, mas depois de receber o valor, **ele não pode mais mudar**. É como o número do seu CPF: é seu, e não muda.

    PI = 3.14159
    DIAS_NA_SEMANA = 7
    TAXA_JUROS = 0.02

Por que usar? Primeiro, **segurança**: ninguém muda por engano um valor que não devia mudar. Segundo, **manutenção**: se a taxa de juros mudar, você altera em um único lugar, em vez de procurar o número 0.02 espalhado pelo programa.

## 7. Entrada e saída: conversando com o usuário
Um programa que não recebe nem mostra nada seria inútil. Por isso há dois comandos básicos.

### Saída: escreva
**escreva** mostra algo na tela.

    escreva "Olá, mundo!"
    escreva 2 + 3
    escreva "A soma é ", 2 + 3

O primeiro mostra o texto. O segundo mostra 5. O terceiro mostra: A soma é 5. Para mostrar uma variável, basta escrever o nome dela: escreva idade mostra o valor guardado, e **não** a palavra "idade".

**Pegadinha de iniciante:** escreva "idade" mostra a palavra idade (porque está entre aspas). escreva idade, sem aspas, mostra o **valor** da variável.

### Entrada: leia
**leia** espera o usuário digitar algo e **guarda na variável**.

    escreva "Qual é o seu nome?"
    leia nome
    escreva "Prazer, ", nome

Uma comparação que ajuda: o programa é um **garçom**. Ele pergunta ("o que você deseja?"), **anota** a resposta (guarda em uma variável) e depois usa a anotação para fazer o pedido. Se o usuário digita Ana, o programa mostra: Prazer, Ana.

### Entrada chega como texto
Em muitas linguagens, tudo o que o usuário digita chega como **texto**, mesmo que sejam números. Se o programa precisar fazer contas, é preciso **converter**. Em Python: int(input()). Em Java: nextInt() do Scanner, ou Integer.parseInt(texto).

## 8. Conversões de tipo
A conversão transforma um valor de um tipo em outro.
- Texto para inteiro: "42" vira 42.
- Inteiro para real: 5 vira 5.0.
- Real para inteiro: 3.9 vira **3**. A parte decimal é **cortada** (truncada), e não arredondada.
- Número para texto: 42 vira "42", útil para juntar com outras mensagens.

Nem toda conversão é possível: "abc" não vira número. Isso causa **erro de execução**.

## 9. Atribuição abreviada
Atualizar uma variável com base no seu próprio valor é tão comum que há atalhos:

| escrita longa | atalho | significa |
|---|---|---|
| x = x + 1 | x++ ou x += 1 | soma 1 |
| x = x - 1 | x-- ou x -= 1 | subtrai 1 |
| x = x * 2 | x *= 2 | dobra o valor |
| x = x + 5 | x += 5 | soma 5 |

Em Python não existe ++, só +=. Em provas, é comum perguntar "qual o valor de x depois de x += 3".

## 10. Exemplos resolvidos, do mais simples ao mais elaborado
### Exemplo 1: mostrar uma mensagem personalizada
**Problema:** perguntar o nome e a cidade e mostrar uma frase.

    escreva "Qual seu nome?"
    leia nome
    escreva "Qual sua cidade?"
    leia cidade
    escreva nome, " mora em ", cidade

Se o usuário digitar Carlos e Nova Friburgo: **Carlos mora em Nova Friburgo**.

### Exemplo 2: média de duas notas
**Raciocínio:** entrada são duas notas, processamento é somar e dividir por 2, saída é a média.

    leia nota1
    leia nota2
    media = (nota1 + nota2) / 2
    escreva media

| comando | nota1 | nota2 | media |
|---|---|---|---|
| leia nota1 (usuário digita 8) | 8 | | |
| leia nota2 (usuário digita 6) | 8 | 6 | |
| media = (nota1 + nota2) / 2 | 8 | 6 | 7 |
| escreva media | | | mostra 7 |

Os **parênteses** são essenciais. Sem eles, nota1 + nota2 / 2 calcularia nota2 / 2 primeiro (3), e somaria 8 (resultando em 11).

### Exemplo 3: área e perímetro de um retângulo

    leia base
    leia altura
    area = base * altura
    perimetro = 2 * (base + altura)
    escreva area, perimetro

Com base 5 e altura 3: área 15 e perímetro 16.

### Exemplo 4: IMC
**Fórmula:** peso dividido pelo quadrado da altura.

    leia peso
    leia altura
    imc = peso / (altura * altura)
    escreva imc

Com 70 kg e 1.75 m: altura x altura = 3.0625; 70 / 3.0625 = cerca de 22,86.

### Exemplo 5: conversão de moeda

    leia reais
    leia cotacao
    dolares = reais / cotacao
    escreva dolares

Com 500 reais e cotação 5, dá 100 dólares.

### Exemplo 6: preço com aumento percentual

    leia preco
    leia percentual
    aumento = preco * percentual / 100
    novoPreco = preco + aumento
    escreva novoPreco

Com preço 200 e percentual 15: aumento = 30; novo preço = 230.

### Exemplo 7: acompanhar o saldo de uma conta

    saldo = 100
    saldo = saldo + 50
    saldo = saldo - 30
    saldo = saldo * 2
    escreva saldo

| linha | saldo |
|---|---|
| saldo = 100 | 100 |
| saldo = saldo + 50 | 150 |
| saldo = saldo - 30 | 120 |
| saldo = saldo * 2 | 240 |

Mostra 240. Essa técnica de acompanhar os valores linha por linha se chama **teste de mesa**, e você vai usá-la muito.

## 11. O problema clássico da troca de valores
**Situação:** a = 10 e b = 20. Queremos que a fique com 20 e b com 10.

**Tentativa errada:**

    a = b
    b = a

Vamos acompanhar:

| linha | a | b |
|---|---|---|
| início | 10 | 20 |
| a = b | 20 | 20 |
| b = a | 20 | 20 |

Depois de a = b, o 10 **foi apagado**. Quando b = a executa, copia o 20 de volta. Resultado: as duas valem 20. O valor original de a foi perdido.

**A solução: uma terceira variável, a auxiliar.**

    aux = a
    a = b
    b = aux

| linha | a | b | aux |
|---|---|---|---|
| início | 10 | 20 | |
| aux = a | 10 | 20 | 10 |
| a = b | 20 | 20 | 10 |
| b = aux | 20 | 10 | 10 |

**Analogia:** você tem um copo de suco e um copo de leite e quer trocar o conteúdo deles. Não dá para despejar um no outro direto. Você pega um **terceiro copo** (o auxiliar), despeja o suco nele, depois passa o leite para o copo de suco, e por fim passa o suco do copo auxiliar para o copo de leite.

## 12. Erros comuns de quem está começando
1. **Usar uma variável antes de dar valor a ela.** Em algumas linguagens dá erro; em outras, o valor é imprevisível. Sempre inicialize.
2. **Escrever o nome errado.** totall em vez de total. Algumas linguagens acusam erro; outras criam uma variável nova, vazia.
3. **Confundir maiúscula com minúscula** em Java, C e JavaScript.
4. **Esquecer as aspas** em um texto. Sem aspas, o computador acha que é o nome de uma variável.
5. **Colocar aspas em um número** e depois tentar fazer conta.
6. **Ler a atribuição ao contrário.** Lembre: a direita é calculada e guardada na esquerda.
7. **Dividir inteiros** esperando casas decimais (em Java e C, 7 / 2 dá 3).
8. **Esquecer que o valor antigo some** quando uma variável recebe outro.

## 13. Perguntas que todo iniciante faz
**"Posso dar qualquer nome à variável?"** Quase. Siga as regras e evite palavras reservadas. Mas dê nomes claros.

**"E se eu usar uma variável sem criá-la?"** Depende da linguagem. Em Java, é erro de compilação. Em outras, pode ser erro de execução ou criar uma variável nova sem avisar.

**"Quantas variáveis posso ter?"** Muitas, enquanto houver memória. Programas reais têm milhares.

**"A variável existe para sempre?"** Não. Ela vive só enquanto o programa (ou a parte dele em que foi criada) está sendo executado. Ao terminar, a memória é liberada. Para guardar dados definitivamente, é preciso gravar em arquivo ou banco de dados.

**"Qual a diferença entre = e ==?"** O = guarda um valor (atribuição). O == compara dois valores (veremos nas próximas aulas). Confundir os dois é um dos erros mais frequentes.

## 14. Resumo
- Variável é um espaço na memória com **nome**, **valor** e **tipo**.
- O sinal = é **atribuição**: calcula o lado direito e guarda no lado esquerdo. Leia "recebe".
- Uma variável guarda **um valor por vez**; o antigo é apagado.
- Tipos básicos: inteiro, real, texto (entre aspas) e lógico (verdadeiro/falso).
- Bons nomes explicam o conteúdo; sem espaço, sem começar com número.
- Constantes têm valor fixo.
- **leia** recebe dados; **escreva** mostra dados.
- Para trocar duas variáveis, usa-se uma terceira, a auxiliar.
- O teste de mesa acompanha os valores das variáveis linha por linha.`},
"nucleo6_2":{q:[["Qual o resultado de 23 mod 5?", ["4", "3", "18"], 1, "23 dividido por 5 dá 4 e sobram 3 (5 x 4 = 20). O mod devolve o resto, 3."], ["Qual o resultado de 23 div 5?", ["3", "4", "4.6"], 1, "A divisão inteira ignora a parte decimal. 5 cabe 4 vezes em 23."], ["Qual o resultado de 5 + 2 * 3 ^ 2?", ["63", "23", "41"], 1, "Potência primeiro: 3 ^ 2 = 9. Depois 2 * 9 = 18. Depois 5 + 18 = 23."], ["Qual expressão verifica se n é ÍMPAR?", ["n mod 2 = 1", "n div 2 = 1", "n / 2 = 0"], 0, "Número ímpar deixa resto 1 na divisão por 2."], ["Qual o resultado de (4 > 2) e (7 < 3)?", ["Verdadeiro", "Falso", "Erro"], 1, "O primeiro é verdadeiro, o segundo é falso. Com e, os dois precisam ser verdadeiros, então o resultado é falso."], ["Qual o resultado de (4 > 2) ou (7 < 3)?", ["Verdadeiro", "Falso", "Erro"], 0, "Com ou, basta um lado ser verdadeiro."], ["Quanto é 4827 div 10?", ["7", "482", "48"], 1, "Dividir por 10 e descartar o resto remove o último dígito: 482."], ["Se a variável x vale 0, por que a expressão 'x <> 0 e 10 / x > 2' não gera erro de divisão por zero?", ["Porque o computador troca o 0 por 1", "Porque x <> 0 é falso e, com e, o segundo lado nem é calculado (curto-circuito)", "Porque a divisão por zero dá 0"], 1, "No curto-circuito, se o primeiro lado de um 'e' é falso, o resultado já é falso e o resto não é avaliado."], ["No troco de R$ 87 do exemplo (notas de 50, 20, 10, 5 e 2), quantas notas de 10 são usadas?", ["0", "1", "2"], 1, "Depois de 1 nota de 50 e 1 de 20, sobram 17. 17 div 10 = 1 nota de 10, e sobram 7."], ["Qual a forma correta de escrever 'x está entre 1 e 10 (exclusive)' na maioria das linguagens?", ["1 < x < 10", "(x > 1) e (x < 10)", "x > 1 ou x < 10"], 1, "É preciso dois testes ligados por e. 'x > 1 ou x < 10' é sempre verdadeiro, pois todo número satisfaz ao menos um."], ["Agora são 22 horas. Que horas serão daqui a 5 horas, no relógio de 24 horas?", ["27", "3", "2"], 1, "(22 + 5) mod 24 = 27 mod 24 = 3."]],e:[["Calcule: 18 mod 4 + 7 div 2.", "18 mod 4 = 2 (4 x 4 = 16, sobram 2). 7 div 2 = 3. Soma: 2 + 3 = **5**."], ["Calcule: (10 - 4) * 3 - 2 ^ 2.", "Parênteses: 10 - 4 = 6. Potência: 2 ^ 2 = 4. Multiplicação: 6 * 3 = 18. Subtração: 18 - 4 = **14**."], ["Escreva um algoritmo que leia um valor em **segundos** e mostre quantos **minutos e segundos** ele representa (por exemplo, 200 segundos são 3 minutos e 20 segundos).", "    leia total\n    minutos = total div 60\n    segundos = total mod 60\n    escreva minutos, \" min e \", segundos, \" s\"\n\nTeste com 200: minutos = 3, segundos = 20."], ["Escreva uma expressão que seja verdadeira se um número n for **múltiplo de 3 e também par**.", "(n mod 3 = 0) e (n mod 2 = 0)\n\nTeste: n = 12 dá verdadeiro e verdadeiro, então verdadeiro. n = 9 dá verdadeiro e falso, então falso. (Isso equivale a ser múltiplo de 6.)"], ["Escreva um algoritmo que leia um número de 3 dígitos (por exemplo, 482) e mostre o **último dígito**.", "    leia n\n    ultimo = n mod 10\n    escreva ultimo\n\nPara 482 mostra 2."], ["Hoje é quarta-feira, o dia 3 da semana (domingo = 0). Que dia da semana será daqui a 100 dias?", "(3 + 100) mod 7 = 103 mod 7. Como 7 x 14 = 98, o resto é 5. O dia 5 é **sexta-feira**."], ["Com a = 6, b = 3 e c = 10, avalie: (a div b = 2) e ((c mod b = 1) ou (a > c)).", "a div b = 2, então a div b = 2 é verdadeiro. c mod b = 10 mod 3 = 1, então verdadeiro. a > c: 6 > 10 é falso. (verdadeiro ou falso) é verdadeiro. verdadeiro e verdadeiro dá **verdadeiro**."], ["Escreva um algoritmo que leia um valor em **reais inteiros** e mostre quantas notas de 100, 50 e 10 são necessárias (use o menor número possível, e ignore o que sobrar). Exemplo: 270 dá 2 de 100, 1 de 50 e 2 de 10.", "    leia valor\n    n100 = valor div 100\n    resto = valor mod 100\n    n50 = resto div 50\n    resto = resto mod 50\n    n10 = resto div 10\n    escreva n100, n50, n10\n\nTeste com 270: n100 = 2, resto 70; n50 = 1, resto 20; n10 = 2."], ["Escreva uma expressão que seja verdadeira se um ano n for divisível por 4 **e** não for divisível por 100.", "(n mod 4 = 0) e (n mod 100 <> 0)\n\nTeste: 2024 dá verdadeiro e verdadeiro, então verdadeiro. 1900 dá verdadeiro e falso, então falso."], ["Monte a tabela-verdade de (não A) ou B e diga em quais linhas ela é falsa.", "A=V,B=V: não A = F; F ou V = V.\nA=V,B=F: F ou F = **F**.\nA=F,B=V: V ou V = V.\nA=F,B=F: V ou F = V.\n\nSó é falsa quando A é verdadeiro e B é falso. (É a tabela de A → B, a condicional.)"], ["Quantas horas e minutos são 305 minutos?", "305 div 60 = 5 horas (5 x 60 = 300) e 305 mod 60 = 5 minutos. Resultado: **5h05**."]],b:`## Antes de começar
Na aula anterior aprendemos a **guardar** informação em variáveis. Agora vamos aprender a **trabalhar** com ela: fazer contas, comparar valores e combinar condições. Para isso o computador usa os **operadores**, que são símbolos que indicam uma operação. Você já conhece muitos: +, -, *, /. Vamos conhecer outros menos famosos, mas muito importantes em provas de concurso, como o **div** e o **mod**.

Esta aula tem três grandes partes:
1. **Operadores aritméticos**: fazem contas.
2. **Operadores relacionais**: comparam valores e respondem "verdadeiro" ou "falso".
3. **Operadores lógicos**: combinam respostas verdadeiro/falso (e, ou, não).

E uma ideia que atravessa todas elas: a **precedência**, que é a ordem em que as operações são resolvidas.

## 1. O que é um operador
**Operador** é um símbolo que manda o computador fazer uma operação sobre um ou mais valores, chamados **operandos**.

Em 7 + 2, o operador é o + e os operandos são 7 e 2. O resultado é 9.

**Analogia:** pense nos operadores como **ferramentas** de uma caixa. A chave de fenda aperta parafusos, o martelo bate pregos, a trena mede. Cada ferramenta (operador) faz um tipo de trabalho com o material (os operandos). Você escolhe a ferramenta certa para o serviço.

## 2. Operadores aritméticos
Fazem as contas que você já conhece da escola, e mais duas importantes.

| operador | significa | exemplo | resultado |
|---|---|---|---|
| + | soma | 7 + 2 | 9 |
| - | subtração | 7 - 2 | 5 |
| * | multiplicação | 7 * 2 | 14 |
| / | divisão | 7 / 2 | 3.5 |
| div | divisão inteira (só o quociente) | 7 div 2 | 3 |
| mod (ou %) | resto da divisão | 7 mod 2 | 1 |
| ^ ou ** | potência | 2 ^ 3 | 8 |

Detalhes que enganam iniciantes:
- A multiplicação é o asterisco (*), e **não** a letra x.
- A divisão é a barra (/).
- O resultado de uma divisão pode ter casas decimais; o do div, não.

## 3. Divisão inteira (div) e resto (mod): o par mais cobrado
Antes de ver os símbolos, lembre-se da **divisão que você aprendeu nos primeiros anos da escola**, aquela de armar a conta. Dividir 17 por 5:

    17 | 5
    15   3      (quociente 3)
     2           (resto 2)

Nessa conta temos duas respostas:
- O **quociente**: quantas vezes o 5 **cabe inteiro** no 17. Cabe 3 vezes. Esse é o resultado de **17 div 5 = 3**.
- O **resto**: o que **sobra**. Sobraram 2. Esse é o resultado de **17 mod 5 = 2**.

Para conferir: divisor x quociente + resto = dividendo. Aqui: 5 x 3 + 2 = 17. ✓.

### Analogia 1: a pizza
Você tem 17 fatias de pizza e quer dividir igualmente entre 5 amigos, sem partir nenhuma fatia.
- Cada amigo recebe 3 fatias. (17 **div** 5 = 3)
- Sobram 2 fatias que ninguém consegue dividir. (17 **mod** 5 = 2)

### Analogia 2: as balas
Uma caixa tem 20 balas e você as distribui para 6 crianças, igualmente. Cada uma ganha 3 (20 div 6 = 3) e sobram 2 (20 mod 6 = 2).

### Analogia 3: o relógio
Os ponteiros do relógio "dão a volta" ao chegar em 12 (ou 24). Isso é o mod: depois de 23 horas vem 0 hora, e não 24. Se agora são 22h, daqui a 5 horas serão (22 + 5) mod 24 = 27 mod 24 = **3 horas**.

### Mais exemplos
| conta | div | mod | conferindo |
|---|---|---|---|
| 20 e 6 | 3 | 2 | 6 x 3 + 2 = 20 |
| 9 e 3 | 3 | 0 | 3 x 3 + 0 = 9 (divisão exata) |
| 4 e 10 | 0 | 4 | 10 x 0 + 4 = 4 (10 não cabe em 4) |
| 100 e 7 | 14 | 2 | 7 x 14 + 2 = 100 |
| 0 e 5 | 0 | 0 | 5 x 0 + 0 = 0 |

Observe a linha "4 e 10": quando o número é **menor** que o divisor, o div dá 0 e o mod devolve o próprio número.

### Para que serve o mod (e o div) na prática
O mod é uma das ferramentas mais úteis da programação. Veja os usos mais comuns:

**1. Par ou ímpar.** Todo número par tem resto 0 na divisão por 2. Ímpar tem resto 1.
- 10 mod 2 = 0 (par). 7 mod 2 = 1 (ímpar).

**2. Divisibilidade.** n é múltiplo de d quando n mod d = 0.
- 91 mod 7 = 0, então 91 é múltiplo de 7 (7 x 13).

**3. Último dígito.** Dividir por 10 e olhar o resto dá o último algarismo.
- 4827 mod 10 = 7.

**4. Remover o último dígito.**
- 4827 div 10 = 482.

**5. Converter unidades.** 200 segundos são quantos minutos e segundos? 200 div 60 = 3 minutos, e 200 mod 60 = 20 segundos. Resposta: 3 min e 20 s.

**6. Ciclos (dias da semana, relógio).** Se hoje é o dia 5 da semana (domingo = 0) e passam 10 dias, o novo dia é (5 + 10) mod 7 = 15 mod 7 = 1 (segunda).

**7. Troco em notas.** Para pagar R$ 87 usando notas de 50, 20, 10, 5 e 2, dá para ir usando div e mod:
- 87 div 50 = 1 nota de 50; sobram 87 mod 50 = 37.
- 37 div 20 = 1 nota de 20; sobram 17.
- 17 div 10 = 1 nota de 10; sobram 7.
- 7 div 5 = 1 nota de 5; sobram 2.
- 2 div 2 = 1 nota de 2; sobra 0.

**8. Fazer algo "a cada N vezes".** Dentro de um laço, i mod 3 = 0 é verdadeiro a cada 3 voltas (útil para "a cada 3 itens, pule uma linha").

### Divisão exata e divisão com resto
Se a divisão é exata, o mod é 0. Esse é o jeito padrão de verificar "n é divisível por d".

### Cuidado: divisão por zero
Dividir por zero é **impossível** na matemática, e o programa reclama (erro de execução). Isso vale para /, div e mod. Sempre que o divisor puder ser zero, teste antes.

## 4. A divisão em linguagens reais (atenção a isto em provas)
A barra / muda de comportamento conforme a linguagem e os tipos.

| linguagem | 7 / 2 | divisão inteira | resto |
|---|---|---|---|
| Java e C (dois inteiros) | 3 | a própria / | 7 % 2 = 1 |
| Java e C (um lado real, como 7 / 2.0) | 3.5 | não se aplica | não se aplica |
| Python 3 | 3.5 | 7 // 2 = 3 | 7 % 2 = 1 |
| JavaScript | 3.5 | Math.floor(7 / 2) = 3 | 7 % 2 = 1 |

Em Java e C, se os dois números forem inteiros, **a barra faz divisão inteira**. Isso pega muita gente de surpresa: 7 / 2 dá 3, e não 3,5. Para obter decimais, ao menos um dos números precisa ser real.

## 5. Precedência: quem é resolvido primeiro
Quando uma expressão tem várias operações, o computador precisa decidir a **ordem**. Ele segue as mesmas regras da matemática da escola.

**Analogia: as regras de trânsito.** Em um cruzamento, quem tem preferência passa primeiro. Entre os operadores, uns têm "preferência" sobre outros. Só quando têm a mesma preferência o computador decide pela ordem de chegada: da **esquerda para a direita**.

### A ordem, do mais forte para o mais fraco
1. **Parênteses** (de dentro para fora)
2. **Potência**
3. **Multiplicação, divisão, div e mod** (todos com a mesma força, da esquerda para a direita)
4. **Soma e subtração** (mesma força, da esquerda para a direita)

### Exemplos resolvidos, passo a passo
**Exemplo A:** 2 + 3 * 4
- A multiplicação vem antes: 3 * 4 = 12.
- Depois a soma: 2 + 12 = **14**. (E não 20.)

**Exemplo B:** (2 + 3) * 4
- Os parênteses mandam: 2 + 3 = 5.
- Depois: 5 * 4 = **20**.

**Exemplo C:** 10 - 4 - 3
- Mesma força, da esquerda para a direita: 10 - 4 = 6; depois 6 - 3 = **3**. (E não 9, que viria de 10 - (4 - 3).)

**Exemplo D:** 100 / 10 / 2
- Esquerda para a direita: 100 / 10 = 10; depois 10 / 2 = **5**.

**Exemplo E:** 2 + 3 * 4 ^ 2
- Potência primeiro: 4 ^ 2 = 16.
- Depois a multiplicação: 3 * 16 = 48.
- Depois a soma: 2 + 48 = **50**.

**Exemplo F:** 20 mod 6 + 8 div 3 * 2
- mod, div e * têm a mesma força, da esquerda para a direita. 20 mod 6 = 2. 8 div 3 = 2. 2 * 2 = 4.
- A soma: 2 + 4 = **6**.

**Exemplo G:** 2 * (3 + 4) - 10 / 5
- Parênteses: 3 + 4 = 7.
- Multiplicação e divisão, da esquerda para a direita: 2 * 7 = 14; 10 / 5 = 2.
- Subtração: 14 - 2 = **12**.

### A dica de ouro
Na dúvida, **use parênteses**. Eles não custam nada e deixam a sua intenção clara. (A + B) / 2 é bem mais seguro e legível do que A + B / 2.

## 6. Operadores relacionais (comparação)
Comparam dois valores e dão como resposta **verdadeiro ou falso**. É como fazer uma **pergunta de sim ou não**.

| operador | pergunta | exemplo | resultado |
|---|---|---|---|
| = ou == | é igual? | 5 = 5 | verdadeiro |
| <> ou != | é diferente? | 5 <> 3 | verdadeiro |
| > | é maior? | 3 > 5 | falso |
| < | é menor? | 3 < 5 | verdadeiro |
| >= | é maior ou igual? | 5 >= 5 | verdadeiro |
| <= | é menor ou igual? | 6 <= 5 | falso |

### O erro mais comum: = contra ==
- **=** (uma vez) **guarda** um valor: x = 5 (x recebe 5).
- **==** (duas vezes) **compara**: x == 5 (x é igual a 5?).

Em pseudocódigo muitas vezes usamos = também para comparar, e o contexto diz o que é. Mas em Java, C, JavaScript e Python, **é obrigatório** usar == para comparar. Trocar um pelo outro é um dos erros mais frequentes dos iniciantes.

### Comparando textos
Textos também podem ser comparados: "ana" = "ana" é verdadeiro. Mas atenção: maiúsculas e minúsculas contam, então "Ana" = "ana" é **falso**.

### Comparar números reais
Cuidado em programação real: 0.1 + 0.2 não dá exatamente 0.3 em computadores (por causa do jeito de guardar frações em binário). Por isso, comparar reais com == pode surpreender. Esse assunto aparece em cursos mais avançados.

## 7. Operadores lógicos
Combinam respostas verdadeiro/falso. São três: **e**, **ou** e **não**.

### O operador e (and)
Verdadeiro **somente se os dois lados forem verdadeiros**.

**Analogia: o porteiro exigente.** "Só entra quem for maior de idade **e** estiver com convite." Se faltar uma das duas coisas, não entra.

Exemplo: (idade >= 18) e (temConvite). Com idade 20 e temConvite verdadeiro: verdadeiro e verdadeiro dá **verdadeiro**.

### O operador ou (or)
Verdadeiro **se pelo menos um lado for verdadeiro**. Só é falso quando os dois são falsos.

**Analogia: a promoção.** "Ganha desconto quem é estudante **ou** idoso." Basta uma condição para ganhar. Quem é as duas coisas também ganha.

### O operador não (not)
**Inverte** o valor: o que era verdadeiro vira falso, e vice-versa.

**Analogia: o interruptor.** Apertar o interruptor inverte o estado da luz.

### Tabela-verdade
A tabela mostra o resultado para todas as combinações:

| A | B | A e B | A ou B | não A |
|---|---|---|---|---|
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

### Como memorizar
- **e**: precisa dos **dois**. Um falso já estraga tudo.
- **ou**: precisa de **pelo menos um**. Só falha se os dois forem falsos.

### Exemplos com números
Com idade = 20 e temCarteira = falso:
- (idade >= 18) e temCarteira: verdadeiro e falso = **falso**.
- (idade >= 18) ou temCarteira: verdadeiro ou falso = **verdadeiro**.
- não temCarteira: não falso = **verdadeiro**.

### Precedência entre os lógicos
**não** primeiro, depois **e**, depois **ou**.

Exemplo: V ou F e F. O "e" vem antes: F e F = F. Depois V ou F = **V**.

Outro: não V ou V. O "não" age só sobre o primeiro V: não V = F. Depois F ou V = **V**.

### Curto-circuito
O computador é preguiçoso (no bom sentido): se o resultado já está definido, ele **não avalia o resto**.
- Em A e B: se A é falso, o resultado é falso, e B **nem é olhado**.
- Em A ou B: se A é verdadeiro, o resultado é verdadeiro, e B **nem é olhado**.

**Analogia:** você quer comprar um produto "se a loja estiver aberta e o preço for menor que 50". Se a loja está fechada, você **nem pergunta o preço**.

Isso evita erros. Exemplo: x <> 0 e 10 / x > 2. Se x for 0, o primeiro lado é falso e a divisão por zero **nunca acontece**.

## 8. Como as linguagens escrevem os operadores lógicos
| ideia | pseudocódigo | Java, C, JavaScript | Python |
|---|---|---|---|
| e | e | && | and |
| ou | ou | duas barras verticais | or |
| não | não | ! | not |
| igual | = | == | == |
| diferente | <> | != | != |

## 9. Avaliando expressões complexas
Para avaliar uma expressão difícil, **substitua os valores e resolva de dentro para fora**, um pedaço por vez. Escreva cada resultado parcial.

**Exemplo 1:** com a = 5, b = 8, c = 2, avalie (a < b) e ((b div c = 4) ou (c > a)).
1. a < b: 5 < 8 é verdadeiro.
2. b div c: 8 div 2 = 4; então b div c = 4 é verdadeiro.
3. c > a: 2 > 5 é falso.
4. (verdadeiro) ou (falso) é verdadeiro.
5. (verdadeiro) e (verdadeiro) é **verdadeiro**.

**Exemplo 2:** com os mesmos valores, avalie não (a = 5) ou (b > 10). O "não" age primeiro, só sobre (a = 5).
1. a = 5 é verdadeiro; não de verdadeiro é falso.
2. b > 10: 8 > 10 é falso.
3. falso ou falso é **falso**.

**Exemplo 3:** misturando tudo. Com n = 11, avalie n + 1 > 10 e n mod 2 = 0.
1. Aritmética primeiro: n + 1 = 12; n mod 2 = 1.
2. Agora as comparações: 12 > 10 é verdadeiro; 1 = 0 é falso.
3. verdadeiro e falso = **falso**.

A ordem geral entre os tipos de operador é: **aritméticos, depois relacionais, depois lógicos**.

## 10. Tabela-verdade de uma expressão
Para saber todos os resultados possíveis de uma expressão, monte uma coluna para cada pedaço. Vamos fazer (A ou B) e não A:

| A | B | A ou B | não A | resultado |
|---|---|---|---|---|
| V | V | V | F | F |
| V | F | V | F | F |
| F | V | V | V | V |
| F | F | F | V | F |

A expressão só é verdadeira quando A é falso e B é verdadeiro. Com 2 proposições, a tabela tem 4 linhas; com 3, tem 8 (sempre 2 elevado ao número de proposições).

## 11. Juntando tudo: exemplos de uso real
### Exemplo 1: número par e positivo

    leia n
    escreva (n mod 2 = 0) e (n > 0)

Para n = 8: verdadeiro e verdadeiro = **verdadeiro**. Para n = -4: verdadeiro e falso = **falso**. Para n = 7: falso e verdadeiro = **falso**.

### Exemplo 2: converter segundos em minutos e segundos

    leia total
    minutos = total div 60
    segundos = total mod 60
    escreva minutos, " min e ", segundos, " s"

Com 200: 3 min e 20 s.

### Exemplo 3: último dígito de um número

    leia n
    escreva n mod 10

Com 482: mostra 2.

### Exemplo 4: pode entrar no evento?
Regra: maior de 18 ou acompanhado de um responsável, e com ingresso.

    leia idade
    leia acompanhado
    leia ingresso
    escreva (idade >= 18 ou acompanhado) e ingresso

Os parênteses são essenciais. Sem eles, o "e" seria feito antes do "ou", e o resultado mudaria.

## 12. Erros comuns com operadores
1. **Esquecer a precedência.** 10 - 2 * 3 é 4, e não 24.
2. **Usar = no lugar de ==** em comparações (em linguagens reais).
3. **Escrever a condição "como na matemática".** 1 < x < 10 não funciona. O certo é (x > 1) e (x < 10).
4. **Trocar e por ou.** "idade menor que 18 e maior que 65" nunca é verdadeiro. O certo é "menor que 18 ou maior que 65".
5. **Dividir por zero.**
6. **Esquecer que a divisão de dois inteiros em Java e C é inteira.**
7. **Confundir a negação.** A negação de "maior que" é "menor ou igual" (e não "menor").

## 13. Resumo
- **div** dá o quociente da divisão inteira; **mod** dá o resto. Ótimos para par/ímpar, divisibilidade, dígitos, relógio e troco.
- Ordem de cálculo: parênteses, potência, multiplicação/divisão/div/mod, soma/subtração. Mesma força: da esquerda para a direita.
- Operadores relacionais comparam e dão verdadeiro ou falso.
- **e** exige os dois; **ou** exige pelo menos um; **não** inverte.
- Curto-circuito: se o resultado já está decidido, o resto nem é avaliado.
- Em caso de dúvida, use parênteses.`},
"nucleo6_3":{q:[["O que será mostrado?\n    n = 8\n    se n > 8:\n        escreva \"A\"\n    senão:\n        escreva \"B\"", ["A", "B", "A e B"], 1, "8 > 8 é falso, então executa o senão e mostra B."], ["O que será mostrado?\n    x = 15\n    se x >= 20:\n        escreva \"1\"\n    senão se x >= 10:\n        escreva \"2\"\n    senão se x >= 5:\n        escreva \"3\"", ["2", "3", "2 e 3"], 0, "x >= 20 é falso. x >= 10 é verdadeiro, mostra 2 e os demais testes são ignorados."], ["Qual dos anos abaixo é bissexto?", ["1900", "2023", "2000"], 2, "2000 é divisível por 400, então é bissexto. 1900 é divisível por 100 e não por 400, e 2023 não é divisível por 4."], ["Em um se encadeado, quantos blocos são executados no máximo?", ["Todos os verdadeiros", "Apenas um", "Dois"], 1, "Só o primeiro bloco cuja condição seja verdadeira é executado."], ["Para saber se a nota é 'a partir de 7', qual condição está certa?", ["nota > 7", "nota >= 7", "nota = 7"], 1, "'A partir de 7' inclui o 7, então se usa >=."], ["Qual a saída?\n    a = 3\n    b = 5\n    se (a > 4) ou (b > 4):\n        escreva \"X\"\n    senão:\n        escreva \"Y\"", ["X", "Y", "Nada"], 0, "a > 4 é falso, mas b > 4 é verdadeiro. Com ou, basta um, então mostra X."], ["Qual a vantagem do 'escolha/caso' (switch)?", ["Compara uma variável com vários valores exatos de forma organizada", "Serve para repetir trechos", "Substitui as variáveis"], 0, "É uma forma mais limpa de escrever vários se encadeados quando comparamos com valores fixos."], ["O que será mostrado com x = 6?\n    se x > 3:\n        escreva \"A\"\n    se x > 5:\n        escreva \"B\"", ["A", "B", "A e B"], 2, "São dois ses independentes. Os dois são verdadeiros, então mostra A e depois B."], ["O que será mostrado com x = 6?\n    se x > 3:\n        escreva \"A\"\n    senão se x > 5:\n        escreva \"B\"", ["A", "B", "A e B"], 0, "Encadeado: x > 3 é verdadeiro, mostra A e o resto é ignorado."], ["As medidas 2, 3 e 6 formam um triângulo?", ["Sim", "Não, pois 6 não é menor que 2 + 3", "Sim, é isósceles"], 1, "Cada lado precisa ser menor que a soma dos outros dois. 6 não é menor que 5."]],e:[["Escreva um algoritmo que leia um número e diga se é **positivo, negativo ou zero**.", "    leia n\n    se n > 0:\n        escreva \"Positivo\"\n    senão se n < 0:\n        escreva \"Negativo\"\n    senão:\n        escreva \"Zero\"\n\nTeste: 5 positivo; -3 negativo; 0 zero."], ["Escreva um algoritmo que leia um número e diga se é **par ou ímpar**.", "    leia n\n    se n mod 2 = 0:\n        escreva \"Par\"\n    senão:\n        escreva \"Ímpar\"\n\nTeste: 10 par; 7 ímpar."], ["Escreva um algoritmo que leia a **idade** e mostre: 'Criança' (até 12), 'Adolescente' (13 a 17), 'Adulto' (18 a 59) ou 'Idoso' (60 ou mais).", "    leia idade\n    se idade <= 12:\n        escreva \"Criança\"\n    senão se idade <= 17:\n        escreva \"Adolescente\"\n    senão se idade <= 59:\n        escreva \"Adulto\"\n    senão:\n        escreva \"Idoso\"\n\nTeste: 12 criança; 13 adolescente; 59 adulto; 60 idoso."], ["Uma loja dá 10% de desconto em compras acima de R$ 200. Escreva o algoritmo que lê o valor e mostra o total a pagar.", "    leia valor\n    se valor > 200:\n        total = valor * 0.90\n    senão:\n        total = valor\n    escreva total\n\nTeste: 300 dá 270; 200 dá 200 (acima de 200 não inclui o 200); 150 dá 150."], ["Qual o erro neste código, que deveria mostrar 'Aprovado' se a nota for 7 ou mais?\n    leia nota\n    se nota = 7:\n        escreva \"Aprovado\"", "A condição nota = 7 só é verdadeira se a nota for exatamente 7. Quem tirar 8 não é aprovado. O correto é **nota >= 7**."], ["Escreva um algoritmo que leia três números e mostre o **menor**.", "    leia a\n    leia b\n    leia c\n    menor = a\n    se b < menor:\n        menor = b\n    se c < menor:\n        menor = c\n    escreva menor\n\nTeste: 9, 4, 6 dá 4."], ["Escreva um algoritmo que leia um **número de 1 a 7** e mostre o dia da semana correspondente (1 = domingo).", "    leia d\n    escolha d:\n        caso 1: escreva \"Domingo\"\n        caso 2: escreva \"Segunda\"\n        caso 3: escreva \"Terça\"\n        caso 4: escreva \"Quarta\"\n        caso 5: escreva \"Quinta\"\n        caso 6: escreva \"Sexta\"\n        caso 7: escreva \"Sábado\"\n        outro caso: escreva \"Inválido\""], ["Escreva um algoritmo que leia a **nota** (0 a 10) e valide: se estiver fora do intervalo, mostre 'Nota inválida'; senão, mostre 'Aprovado' (>= 6) ou 'Reprovado'.", "    leia nota\n    se nota < 0 ou nota > 10:\n        escreva \"Nota inválida\"\n    senão se nota >= 6:\n        escreva \"Aprovado\"\n    senão:\n        escreva \"Reprovado\"\n\nTeste: 11 inválida; 6 aprovado; 5.9 reprovado."], ["Escreva um algoritmo que leia **dois números** e mostre os dois **em ordem crescente**.", "    leia a\n    leia b\n    se a <= b:\n        escreva a, b\n    senão:\n        escreva b, a\n\nTeste: 8 e 3 mostram 3 e 8."], ["Uma locadora cobra R$ 50 por dia. Se forem mais de 7 dias, os dias além do sétimo saem por R$ 40. Escreva o algoritmo que lê os dias e mostra o total.", "    leia dias\n    se dias <= 7:\n        total = dias * 50\n    senão:\n        total = 7 * 50 + (dias - 7) * 40\n    escreva total\n\nTeste: 5 dias dão 250. 10 dias dão 350 + 3 x 40 = 470."], ["Escreva uma condição que seja verdadeira quando uma pessoa pode entrar em um evento: maior de 18 anos **ou** acompanhada de um responsável, **e** com ingresso.", "(idade >= 18 ou acompanhada) e temIngresso\n\nOs parênteses são essenciais. Sem eles, o e seria feito primeiro (acompanhada e temIngresso), e o resultado mudaria para quem é maior de idade e não tem ingresso."]],b:`## Antes de começar
Até agora, nossos programas seguiam sempre o **mesmo caminho**: executavam a primeira linha, depois a segunda, depois a terceira, até o fim. Mas a vida não é assim. Quando você sai de casa, olha o céu: **se** estiver nublado, leva o guarda-chuva; **senão**, deixa em casa. Você **decide** conforme a situação.

Programas também precisam decidir. Um caixa eletrônico precisa decidir se o saldo cobre o saque. Um site precisa decidir se a senha está certa. Um jogo precisa decidir se o personagem ainda tem vida. Nesta aula você aprende a **fazer o programa tomar decisões**, com a estrutura **se / senão**, também chamada de **estrutura condicional** ou **desvio condicional**.

Ao final, você será capaz de:
- escrever decisões simples, com duas saídas e com várias saídas;
- combinar condições com e, ou, não;
- evitar os erros clássicos de ordem e de fronteira;
- usar a estrutura de escolha (switch);
- resolver problemas como maior entre números, ano bissexto, IMC, triângulo e desconto.

## 1. A ideia por trás da decisão
Toda decisão tem duas partes:
1. uma **condição**: uma pergunta cuja resposta é **sim (verdadeiro) ou não (falso)**;
2. uma ou mais **ações**: o que fazer em cada resposta.

**Analogia 1: o semáforo.** "Se o sinal estiver verde, siga; senão, pare." A condição é "o sinal está verde?". Há duas ações possíveis.

**Analogia 2: a bifurcação.** Imagine uma estrada que se divide em duas. Uma placa pergunta algo, e conforme a resposta você pega um dos dois caminhos. Depois de um trecho, os caminhos **se juntam** e a viagem continua. A estrutura se/senão é exatamente essa bifurcação.

Na aula de operadores você viu que comparações como idade >= 18 dão **verdadeiro ou falso**. É essa resposta que a decisão usa.

## 2. O "se" simples
Executa um bloco **apenas se** a condição for verdadeira. Se for falsa, o programa **pula** o bloco e segue.

    leia idade
    se idade >= 18:
        escreva "Pode tirar a carteira de motorista"
    escreva "Fim do programa"

Vamos executar passo a passo, com idade = 20:
1. leia idade: idade recebe 20.
2. Pergunta: 20 >= 18? **Verdadeiro.**
3. Entra no bloco: mostra "Pode tirar a carteira de motorista".
4. Sai do bloco e continua: mostra "Fim do programa".

Agora com idade = 15:
1. leia idade: idade recebe 15.
2. Pergunta: 15 >= 18? **Falso.**
3. **Pula** o bloco.
4. Mostra só "Fim do programa".

### O recuo (indentação) mostra o que pertence ao "se"
As linhas empurradas para a direita pertencem ao se. A linha "Fim do programa" **não** está recuada, então **não depende** da condição e executa sempre. Em Python, esse recuo é obrigatório. Em Java e C, os blocos são delimitados por chaves { }, e o recuo é só para organizar. Em todos os casos, recuar é essencial para a leitura.

## 3. O "se / senão": duas saídas
Escolhe entre **dois caminhos**. **Só um** deles é executado, nunca os dois e nunca nenhum.

    leia nota
    se nota >= 7:
        escreva "Aprovado"
    senão:
        escreva "Reprovado"

| nota digitada | nota >= 7? | o que mostra |
|---|---|---|
| 8 | verdadeiro | Aprovado |
| 7 | verdadeiro | Aprovado |
| 6.9 | falso | Reprovado |
| 0 | falso | Reprovado |

### Cuidado com a fronteira
Repare no 7. Como usamos >=, quem tirou **exatamente** 7 passa. Se usássemos >, o 7 seria reprovado. **A diferença entre > e >= é uma das maiores armadilhas** em programação e em provas. Sempre teste o valor exato do limite.

Como traduzir enunciados:
- "mais de 18 anos": idade > 18.
- "18 anos ou mais" ou "a partir de 18": idade >= 18.
- "menos de 12": idade < 12.
- "até 12 anos": idade <= 12.

## 4. Mais de duas saídas: o "senão se"
Quando há mais de dois caminhos, encadeamos condições com **senão se**.

    leia nota
    se nota >= 9:
        escreva "Conceito A"
    senão se nota >= 7:
        escreva "Conceito B"
    senão se nota >= 5:
        escreva "Conceito C"
    senão:
        escreva "Conceito D"

### Como o computador lê isso
O computador testa **de cima para baixo** e executa **somente o primeiro bloco cuja condição for verdadeira**. Todos os outros são ignorados, mesmo que também fossem verdadeiros.

Com nota = 8:
1. 8 >= 9? Falso. Passa para o próximo.
2. 8 >= 7? **Verdadeiro.** Mostra "Conceito B" e **encerra** a estrutura.
3. Os testes seguintes nem são feitos.

Com nota = 3:
1. 3 >= 9? Falso.
2. 3 >= 7? Falso.
3. 3 >= 5? Falso.
4. Nenhum foi verdadeiro, então vai para o **senão final**: "Conceito D".

**Analogia: a fila de guichês.** Você vai de guichê em guichê, de cima para baixo, até encontrar o que atende o seu caso. Ao ser atendido, vai embora e **não passa** nos outros.

### Por que não precisamos repetir os limites
Veja que no segundo teste escrevemos só nota >= 7, e não "nota >= 7 e nota < 9". Isso porque, se chegamos ali, o primeiro teste já deu falso, ou seja, **a nota já é menor que 9**. A cadeia de testes elimina as possibilidades uma a uma. Isso deixa o código mais curto e correto.

### O erro da ordem errada
Veja o que acontece se invertermos a ordem:

    se nota >= 5:
        escreva "Conceito C"
    senão se nota >= 7:
        escreva "Conceito B"
    senão se nota >= 9:
        escreva "Conceito A"

Com nota 10: o primeiro teste (10 >= 5) já é verdadeiro. Mostra "Conceito C", e **nunca chega aos outros**. Quem tirou 10 recebe o conceito pior.

**Regra de ouro:** quando as condições se sobrepõem, teste **primeiro a mais restrita** (a mais difícil de satisfazer).

## 5. Vários "ses" separados x "senão se" (cai em prova)
Compare os dois trechos com nota = 8.

**Encadeado (senão se):**

    se nota >= 7:
        escreva "A"
    senão se nota >= 5:
        escreva "B"

Mostra só **A**. Ao encontrar o primeiro verdadeiro, ignora o resto.

**Ses separados:**

    se nota >= 7:
        escreva "A"
    se nota >= 5:
        escreva "B"

Mostra **A e B**. Cada se é uma pergunta **independente**, e as duas respostas são sim.

**Regra:** use **senão se** quando as opções são **exclusivas** (só uma pode valer). Use **ses separados** quando várias coisas podem acontecer juntas. Exemplo de ses separados: uma loja que "dá brinde se a compra passa de 100" **e** "dá frete grátis se o cliente é do bairro". As duas regras são independentes.

## 6. Condições compostas
A condição pode combinar várias comparações com **e**, **ou**, **não**.

    leia n
    se (n mod 2 = 0) e (n > 0):
        escreva "Par e positivo"

    leia dia
    se (dia = "sábado") ou (dia = "domingo"):
        escreva "Fim de semana"

    leia logado
    se não logado:
        escreva "Faça login"

### Como montar uma condição, passo a passo
1. Escreva em português o que precisa ser verdadeiro. ("a pessoa é maior de idade e tem carteira")
2. Traduza cada pedaço em uma comparação. (idade >= 18; temCarteira)
3. Ligue os pedaços com **e** (todos precisam valer) ou **ou** (basta um).
4. Teste com casos que deveriam dar verdadeiro **e** com casos que deveriam dar falso.

### Entre dois valores: o erro clássico
Para "a nota está entre 0 e 10":
- **Errado**, como na matemática: 0 <= nota <= 10 (não funciona na maioria das linguagens).
- **Certo**: (nota >= 0) e (nota <= 10).

Para "a nota está fora do intervalo": (nota < 0) **ou** (nota > 10). Note o **ou**: uma nota não pode ser menor que 0 e ao mesmo tempo maior que 10.

## 7. Se aninhado (um se dentro de outro)
Podemos colocar um se **dentro** de outro. A decisão interna só é feita se a externa der verdadeiro.

    leia idade
    leia temCarteira
    se idade >= 18:
        se temCarteira:
            escreva "Pode dirigir"
        senão:
            escreva "Falta tirar a carteira"
    senão:
        escreva "Menor de idade"

| idade | temCarteira | resultado |
|---|---|---|
| 20 | verdadeiro | Pode dirigir |
| 20 | falso | Falta tirar a carteira |
| 16 | verdadeiro | Menor de idade (o se interno nem é avaliado) |

Quando usar: quando **cada caso tem uma resposta diferente**, como acima. Se o resultado fosse só "pode dirigir" ou "não pode", bastaria uma condição composta: idade >= 18 e temCarteira.

**Dica:** evite aninhar muitos níveis (mais de 3), porque o código vira uma "escada" difícil de ler.

## 8. Escolha / caso (switch)
Quando comparamos **uma única variável com vários valores exatos**, existe uma forma mais organizada.

    leia opcao
    escolha opcao:
        caso 1: escreva "Cadastrar"
        caso 2: escreva "Consultar"
        caso 3: escreva "Sair"
        outro caso: escreva "Opção inválida"

Funciona como vários se encadeados, mas **só serve para valores exatos**, e não para faixas (como nota >= 7).

Em Java, C e JavaScript, a palavra é **switch**, e cada caso costuma terminar com **break**. **Se você esquecer o break, a execução "cai" para o caso seguinte** e executa também o código dele. Esse é um erro clássico e cai em provas.

    switch (opcao) {
        case 1: System.out.println("Cadastrar"); break;
        case 2: System.out.println("Consultar"); break;
        default: System.out.println("Inválido");
    }

O **default** equivale ao "outro caso".

## 9. Operador ternário
Para escolher entre **dois valores** em uma só linha, várias linguagens têm o operador ternário:

| linguagem | escrita |
|---|---|
| Java, C, JavaScript | resultado = (nota >= 7) ? "Aprovado" : "Reprovado"; |
| Python | resultado = "Aprovado" if nota >= 7 else "Reprovado" |

Leia como "se a condição, então este valor, senão aquele". Serve apenas para escolhas simples.

## 10. Validação de dados
Um programa bom **desconfia** dos dados que recebe.

    leia idade
    se idade < 0 ou idade > 130:
        escreva "Idade inválida"
    senão:
        escreva "Idade válida"

Evitando divisão por zero:

    leia a
    leia b
    se b = 0:
        escreva "Não é possível dividir por zero"
    senão:
        escreva a / b

## 11. Exemplos resolvidos
### Exemplo 1: maior entre dois números

    leia a
    leia b
    se a > b:
        escreva a
    senão:
        escreva b

Testes: a = 4 e b = 9 mostra 9. a = 7 e b = 7 mostra 7 (cai no senão, que mostra b, igual a a).

### Exemplo 2: maior entre três números
**Ideia:** guardar o "campeão atual" e substituí-lo quando aparecer alguém maior. É como um torneio.

    leia a
    leia b
    leia c
    maior = a
    se b > maior:
        maior = b
    se c > maior:
        maior = c
    escreva maior

Com a = 5, b = 12, c = 8:
1. maior = 5.
2. b > maior? 12 > 5, sim. maior = 12.
3. c > maior? 8 > 12, não. Fica 12.
4. Mostra **12**.

### Exemplo 3: ano bissexto
**Regra:** um ano é bissexto se for divisível por 4, **exceto** os divisíveis por 100, **a não ser que** também sejam divisíveis por 400.

    leia ano
    se (ano mod 400 = 0) ou ((ano mod 4 = 0) e (ano mod 100 <> 0)):
        escreva "Bissexto"
    senão:
        escreva "Não bissexto"

| ano | mod 400 = 0? | mod 4 = 0 e mod 100 <> 0? | resultado |
|---|---|---|---|
| 2024 | não (resto 24) | sim | Bissexto |
| 1900 | não (resto 300) | não (é divisível por 100) | Não bissexto |
| 2000 | sim | | Bissexto |
| 2023 | não | não (não é divisível por 4) | Não bissexto |

### Exemplo 4: IMC com faixas
Classificação da OMS para adultos: abaixo de 18,5 é abaixo do peso; de 18,5 a 24,9 é normal; de 25 a 29,9 é sobrepeso; 30 ou mais é obesidade.

    leia peso
    leia altura
    imc = peso / (altura * altura)
    se imc < 18.5:
        escreva "Abaixo do peso"
    senão se imc < 25:
        escreva "Peso normal"
    senão se imc < 30:
        escreva "Sobrepeso"
    senão:
        escreva "Obesidade"

Repare que usamos só o limite superior de cada faixa, porque o teste de cima já eliminou as faixas anteriores. Com IMC 22,86: não é menor que 18,5; é menor que 25. **Peso normal.**

### Exemplo 5: tipo de triângulo
Três lados formam um triângulo se **cada lado é menor que a soma dos outros dois**.

    leia a
    leia b
    leia c
    se (a < b + c) e (b < a + c) e (c < a + b):
        se (a = b) e (b = c):
            escreva "Equilátero"
        senão se (a = b) ou (a = c) ou (b = c):
            escreva "Isósceles"
        senão:
            escreva "Escaleno"
    senão:
        escreva "Não forma triângulo"

Testes: 3, 3, 3 é equilátero. 3, 3, 5 é isósceles. 3, 4, 5 é escaleno. 1, 2, 5 não forma triângulo (5 não é menor que 1 + 2).

### Exemplo 6: calculadora simples

    leia a
    leia b
    leia op
    escolha op:
        caso "+": escreva a + b
        caso "-": escreva a - b
        caso "*": escreva a * b
        caso "/":
            se b = 0:
                escreva "Divisão por zero"
            senão:
                escreva a / b
        outro caso: escreva "Operação inválida"

### Exemplo 7: desconto progressivo
Compras de R$ 100 a R$ 299,99 têm 5% de desconto; de R$ 300 a R$ 499,99 têm 10%; de R$ 500 em diante, 15%.

    leia valor
    se valor >= 500:
        perc = 15
    senão se valor >= 300:
        perc = 10
    senão se valor >= 100:
        perc = 5
    senão:
        perc = 0
    total = valor - valor * perc / 100
    escreva total

| valor | percentual | total |
|---|---|---|
| 600 | 15 | 510 |
| 350 | 10 | 315 |
| 120 | 5 | 114 |
| 99 | 0 | 99 |

### Exemplo 8: senha
    leia senha
    se senha = "abc123":
        escreva "Acesso liberado"
    senão:
        escreva "Senha incorreta"

Ao comparar textos, maiúsculas e minúsculas contam: "ABC123" é diferente de "abc123".

## 12. Erros mais comuns
1. **Usar = onde deveria ser ==** (atribuir em vez de comparar), nas linguagens reais.
2. **Ordem errada** nas condições encadeadas.
3. **Esquecer a fronteira**: usar > quando o enunciado diz "a partir de" (>=).
4. **Esquecer o senão final**: valores que não se encaixam em nenhum caso ficam sem tratamento.
5. **Condição impossível**: idade > 18 e idade < 10 nunca será verdadeira.
6. **Trocar e por ou** em condições compostas.
7. **Esquecer o break** no switch.
8. **Parênteses faltando** em condições com e e ou misturados (o e vem antes do ou).

## 13. Boas práticas
- **Teste as fronteiras**: para a maioridade, teste 17, 18 e 19.
- **Dê nomes claros** às variáveis lógicas: maiorDeIdade, temSaldo.
- **Não repita código** nos dois ramos: se as duas partes fazem a mesma coisa, ela deve ficar fora do se.
- **Cubra todos os casos**: pense no que acontece quando nenhuma condição bate.
- **Recue o código** corretamente.

## 14. Resumo
- **se** executa um bloco só quando a condição é verdadeira; **se/senão** escolhe entre dois caminhos; **senão se** permite vários.
- O teste é feito **de cima para baixo**, e só o **primeiro** verdadeiro é executado.
- Quando as condições se sobrepõem, teste primeiro a mais restrita.
- Vários ses separados são independentes; senão se é exclusivo.
- Condições se combinam com **e**, **ou**, **não**. Para "entre dois valores", use dois testes com e.
- **escolha/switch** compara uma variável com valores exatos; não esqueça o **break**.
- Teste sempre os valores de fronteira.`},
"nucleo6_4":{q:[["Quantas vezes o bloco é executado?\n    i = 1\n    enquanto i < 4:\n        escreva i\n        i = i + 1", ["3", "4", "1"], 0, "i vale 1, 2 e 3 (4 < 4 é falso). São 3 voltas."], ["O que será mostrado?\n    s = 0\n    para i de 1 até 4:\n        s = s + i\n    escreva s", ["4", "10", "24"], 1, "1 + 2 + 3 + 4 = 10."], ["O que será mostrado?\n    f = 1\n    para i de 1 até 4:\n        f = f * i\n    escreva f", ["10", "24", "0"], 1, "1 x 1 x 2 x 3 x 4 = 24."], ["Qual o problema deste código?\n    x = 10\n    enquanto x > 0:\n        escreva x", ["Não mostra nada", "Laço infinito, pois x nunca muda", "Erro de sintaxe"], 1, "x nunca é alterado, então x > 0 é sempre verdadeiro e o laço não termina."], ["Qual laço garante pelo menos UMA execução do bloco?", ["enquanto", "repita... até", "para com zero voltas"], 1, "No repita/até, a condição é testada depois da volta."], ["Quantas linhas são mostradas?\n    para i de 1 até 3:\n        para j de 1 até 5:\n            escreva i, j", ["8", "15", "5"], 1, "O interno roda 5 vezes para cada uma das 3 voltas do externo: 3 x 5 = 15."], ["Com que valor devemos iniciar uma variável que acumula um PRODUTO?", ["0", "1", "Qualquer valor"], 1, "Se começasse em 0, todo produto seria 0. O valor neutro da multiplicação é 1."], ["O que será mostrado?\n    n = 70\n    c = 0\n    enquanto n > 0:\n        n = n div 10\n        c = c + 1\n    escreva c", ["1", "2", "7"], 1, "70 vira 7 (c = 1), depois 0 (c = 2). Mostra 2: a quantidade de dígitos."], ["Qual o MDC de 24 e 36 pelo algoritmo de Euclides?", ["6", "12", "4"], 1, "(24, 36) vira (36, 24), (24, 12) e (12, 0). O MDC é 12."], ["Quantos múltiplos de 5 existem de 1 a 100?", ["19", "20", "21"], 1, "100 div 5 = 20 (5, 10, ..., 100)."], ["O que o 'continue' faz dentro de um laço?", ["Encerra o laço", "Pula o resto da volta atual e vai para a próxima", "Recomeça o programa"], 1, "continue interrompe só a volta atual. Quem encerra o laço é o pare (break)."]],e:[["Escreva um algoritmo que mostre os números de **1 a 10**.", "    para i de 1 até 10:\n        escreva i\n\nOu com enquanto:\n    n = 1\n    enquanto n <= 10:\n        escreva n\n        n = n + 1"], ["Escreva um algoritmo que leia um número n e mostre a **tabuada** dele de 1 a 10.", "    leia n\n    para i de 1 até 10:\n        escreva n, \" x \", i, \" = \", n * i\n\nPara n = 3: 3 x 1 = 3, 3 x 2 = 6, ..., 3 x 10 = 30."], ["Escreva um algoritmo que leia n e mostre a **soma dos números pares de 1 até n**.", "    leia n\n    soma = 0\n    para i de 1 até n:\n        se i mod 2 = 0:\n            soma = soma + i\n    escreva soma\n\nTeste: n = 10 dá 2 + 4 + 6 + 8 + 10 = 30."], ["Escreva um algoritmo que calcule o **fatorial** de n (n! = n x (n-1) x ... x 1).", "    leia n\n    fat = 1\n    para i de 1 até n:\n        fat = fat * i\n    escreva fat\n\nTeste: n = 5 dá 120. Para n = 0, o laço não roda e fat continua 1, que é o valor correto de 0!."], ["Escreva um algoritmo que leia 5 notas e mostre a **média**.", "    soma = 0\n    para i de 1 até 5:\n        leia nota\n        soma = soma + nota\n    escreva soma / 5\n\nTeste: 8, 6, 7, 9, 5 somam 35, e a média é 7."], ["Escreva um algoritmo que leia um número e some seus **dígitos** (por exemplo, 482 dá 4 + 8 + 2 = 14).", "    leia n\n    soma = 0\n    enquanto n > 0:\n        soma = soma + n mod 10\n        n = n div 10\n    escreva soma\n\nTeste com 482: soma = 2, n = 48; soma = 10, n = 4; soma = 14, n = 0. Mostra 14."], ["Quantas vezes 'Oi' é mostrado?\n    para i de 0 até 5:\n        escreva \"Oi\"", "De 0 até 5 são os valores 0, 1, 2, 3, 4 e 5. São **6 vezes**. É o 'erro de um': contar a partir de 0 inclui um valor a mais."], ["Escreva um algoritmo que leia números até o usuário digitar 0 e mostre a **soma** deles (sem contar o 0).", "    soma = 0\n    leia n\n    enquanto n <> 0:\n        soma = soma + n\n        leia n\n    escreva soma\n\nTeste: 5, 3, 2, 0 dão 10."], ["Escreva um algoritmo que mostre os **10 primeiros números da tabuada do 7**, em linha.", "    para i de 1 até 10:\n        escreva 7 * i\n\nMostra 7, 14, 21, ..., 70."], ["Escreva um algoritmo que leia n e diga se ele é **primo**.", "    leia n\n    primo = verdadeiro\n    se n < 2:\n        primo = falso\n    para d de 2 até n - 1:\n        se n mod d = 0:\n            primo = falso\n    se primo:\n        escreva \"Primo\"\n    senão:\n        escreva \"Não é primo\"\n\nTeste: 13 primo; 15 não primo; 1 não primo."], ["Escreva um algoritmo que mostre os **10 primeiros termos** da sequência de Fibonacci.", "    a = 0\n    b = 1\n    para i de 1 até 10:\n        escreva a\n        c = a + b\n        a = b\n        b = c\n\nMostra 0, 1, 1, 2, 3, 5, 8, 13, 21, 34."], ["Escreva um algoritmo que leia um número e diga se ele é um **palíndromo numérico** (lido de trás para frente é igual, como 121).", "    leia n\n    original = n\n    inv = 0\n    enquanto n > 0:\n        inv = inv * 10 + n mod 10\n        n = n div 10\n    se inv = original:\n        escreva \"Palíndromo\"\n    senão:\n        escreva \"Não é palíndromo\"\n\nGuardamos o original, porque o laço destrói n. Teste: 121 dá 121 (palíndromo); 123 dá 321 (não)."]],b:`## Antes de começar
Imagine que o seu chefe pede: "escreva o nome de cada um dos 500 funcionários na lista de presença". Você escreveria 500 vezes à mão. Agora imagine pedir a um computador: ele faz isso em um instante, mas **você não vai escrever 500 comandos**. Você vai escrever o comando **uma vez** e mandar o computador **repeti-lo** 500 vezes.

Essa é a ideia das **estruturas de repetição**, também chamadas de **laços** (loops). Junto com a sequência e a decisão, elas formam as três ideias que sustentam todo programa. É aqui que a programação mostra sua força: repetir tarefas sem cansar, sem errar e em velocidade enorme.

Ao final desta aula você será capaz de:
- usar os laços **enquanto**, **para** e **repita**;
- escolher o laço certo para cada situação;
- aplicar os padrões de contador, acumulador, maior valor e sentinela;
- resolver problemas clássicos (tabuada, fatorial, Fibonacci, primos, MDC);
- evitar laços infinitos e erros de "um a mais, um a menos".

## 1. Por que repetir
Para mostrar os números de 1 a 100, sem laço você escreveria 100 comandos escreva. Com um laço, são **3 linhas**. E a mesma solução serve para 10, 1.000 ou 1 milhão de números: basta mudar um valor.

**Analogias do dia a dia:**
- **Lavar a louça:** "enquanto houver prato sujo, lave um prato."
- **Subir uma escada de 20 degraus:** "para cada degrau de 1 a 20, suba."
- **Esperar o ônibus:** "enquanto o ônibus não chegar, continue esperando."
- **Estudar para a prova:** "repita: resolver uma questão, conferir a resposta, até acertar 10 seguidas."

Cada exemplo tem uma **ação que se repete** e uma **condição** que decide quando parar.

## 2. O laço "enquanto"
Repete um bloco **enquanto** a condição for **verdadeira**. A condição é testada **antes** de cada volta.

    n = 1
    enquanto n <= 3:
        escreva n
        n = n + 1

### Execução passo a passo

| volta | n antes | n <= 3? | mostra | n depois |
|---|---|---|---|---|
| 1 | 1 | sim | 1 | 2 |
| 2 | 2 | sim | 2 | 3 |
| 3 | 3 | sim | 3 | 4 |
| teste final | 4 | não | (nada) | o laço termina |

A saída é: 1, 2, 3.

### Três coisas para notar
1. A condição é verificada **antes** de cada volta. Se desde o início ela for falsa (por exemplo, n começando em 5), o bloco **não roda nenhuma vez**.
2. A linha n = n + 1 é **essencial**: ela muda a variável da condição. Sem ela, n ficaria sempre 1 e o laço nunca terminaria.
3. Depois da última volta, a condição é testada **mais uma vez** (n = 4) e dá falsa. Só então o laço acaba.

### Os quatro ingredientes de um laço enquanto
Para todo laço enquanto, confira:
1. **Inicialização**: a variável de controle começa com um valor definido (n = 1).
2. **Condição**: quando continuar (n <= 3).
3. **Corpo**: o que se repete (escreva n).
4. **Atualização**: a mudança que leva à parada (n = n + 1).

## 3. O laço infinito
Se a condição **nunca** fica falsa, o programa repete **para sempre** e trava.

    n = 1
    enquanto n <= 3:
        escreva n

Aqui esquecemos a atualização. n nunca muda, e o laço mostraria 1, 1, 1... sem fim. É o erro mais clássico dos laços.

**Pergunta que sempre salva:** *o que, dentro do laço, faz a condição um dia ficar falsa?* Se não houver resposta, há um laço infinito.

Outros jeitos de gerar laço infinito:
- Atualizar na direção errada (n = n - 1 em um laço que espera n crescer até 10).
- Condição sempre verdadeira, como enquanto 1 = 1.
- Pular o valor de parada: subir de 2 em 2 esperando chegar exatamente em 9 (nunca chega, porque 2, 4, 6, 8, 10...).

## 4. O laço "para"
Usado quando **sabemos quantas voltas** dar. Ele já cuida do contador sozinho.

    para i de 1 até 5:
        escreva i

Mostra 1, 2, 3, 4, 5. A variável i (de "índice", costume dos programadores) começa em 1, aumenta de 1 em 1 e para quando ultrapassa 5.

O para é um enquanto com contador embutido, mais enxuto. Compare:

    Com enquanto:             Com para:
    i = 1                     para i de 1 até 5:
    enquanto i <= 5:              escreva i
        escreva i
        i = i + 1

### Escolhendo o passo
Podemos escolher de quanto em quanto o contador avança.

    para i de 2 até 10 passo 2:
        escreva i

Mostra 2, 4, 6, 8, 10. E para contar de trás para a frente:

    para i de 5 até 1 passo -1:
        escreva i

Mostra 5, 4, 3, 2, 1.

### Como fica em linguagens reais
Em Java, C e JavaScript, o para tem três partes entre parênteses: início, condição e atualização.

    for (int i = 1; i <= 5; i++) {
        System.out.println(i);
    }

- int i = 1: inicialização.
- i <= 5: condição, verificada antes de cada volta.
- i++: atualização, feita ao fim de cada volta (i++ significa i = i + 1).

Em Python: for i in range(1, 6), e o 6 **não** entra (o range vai até o número anterior ao final).

### Quantas voltas dá um para?
De 1 até 5, são 5 voltas. De **0 até 5**, são **6**. A fórmula é: último - primeiro + 1. Esse "mais 1" é a fonte do famoso **erro de um** (off-by-one).

## 5. O laço "repita... até" (ou "faça... enquanto")
Testa a condição **depois** da volta, então o bloco roda **pelo menos uma vez**.

    repita:
        leia senha
    até senha = 1234

Pede a senha e só para de pedir quando o usuário acertar. Como a primeira tentativa acontece de qualquer jeito, a estrutura que testa depois é a ideal.

Em Java e C, é o do { ... } while (condição). **Atenção:** em do-while, a condição é para **continuar**; no "repita... até" do pseudocódigo, a condição é para **parar**. É o oposto.

### Resumo das diferenças

| laço | quando testa | pode rodar zero vezes? | uso típico |
|---|---|---|---|
| enquanto | antes | sim | repetir até uma condição mudar |
| repita... até | depois | não (roda ao menos 1 vez) | menus, validação de entrada |
| para | antes | sim | número de voltas conhecido |

## 6. Padrões que você vai usar sempre
Quase todo problema com laço é uma variação de alguns padrões. Aprenda cada um como uma "peça de montar".

### Padrão 1: contador
Conta **quantas vezes** algo acontece. Começa em **0** e soma 1 a cada ocorrência.

    pares = 0
    para i de 1 até 10:
        se i mod 2 = 0:
            pares = pares + 1
    escreva pares

Resultado: **5** (os números 2, 4, 6, 8 e 10).

**Analogia:** o segurança de uma boate, com um contador de clique, apertando o botão a cada pessoa que entra.

### Padrão 2: acumulador (somatório)
Vai **somando valores** em uma variável que **começa em 0**.

    soma = 0
    para i de 1 até 5:
        soma = soma + i
    escreva soma

| i | soma depois da volta |
|---|---|
| 1 | 1 |
| 2 | 3 |
| 3 | 6 |
| 4 | 10 |
| 5 | 15 |

Resultado: **15**.

**Analogia:** o caixa do supermercado passando cada produto, com o total subindo.

### Padrão 3: produto (multiplicação acumulada)
Como o valor neutro da multiplicação é **1**, o acumulador **começa em 1** (se começasse em 0, tudo viraria 0).

    fat = 1
    para i de 1 até 5:
        fat = fat * i
    escreva fat

Calcula 5! = 1 x 2 x 3 x 4 x 5 = **120**.

### Padrão 4: maior valor (e menor)
O primeiro valor lido é o "campeão até agora", e cada novo valor só o substitui se for maior.

    leia n
    maior = n
    para i de 2 até 5:
        leia n
        se n > maior:
            maior = n
    escreva maior

Com as leituras 4, 9, 2, 7, 5: maior começa em 4; 9 > 4, vira 9; 2 não; 7 não; 5 não. Mostra **9**. Para o menor, inverta a comparação.

**Por que não começar com maior = 0?** Se todos os números forem negativos, o 0 ganharia sem ser da lista. Começar com o primeiro valor lido evita esse erro.

### Padrão 5: média de vários valores

    soma = 0
    para i de 1 até 4:
        leia nota
        soma = soma + nota
    escreva soma / 4

Com 8, 6, 7 e 9: soma 30, média 7,5.

### Padrão 6: valor sentinela
Às vezes não sabemos **quantos** valores virão. Combinamos um valor especial, a **sentinela**, que significa "acabou". Aqui, -1.

    soma = 0
    qtd = 0
    leia n
    enquanto n <> -1:
        soma = soma + n
        qtd = qtd + 1
        leia n
    se qtd > 0:
        escreva soma / qtd

Repare no padrão: **lê-se antes do laço e de novo no fim de cada volta**. Com as entradas 4, 6, 8, -1: soma 18, qtd 3, média **6**. O -1 não entra na conta.

### Padrão 7: bandeira (flag)
Uma variável lógica que começa em um valor e **muda ao achar** algo.

    leia n
    primo = verdadeiro
    se n < 2:
        primo = falso
    para d de 2 até n - 1:
        se n mod d = 0:
            primo = falso
    escreva primo

Um número é primo se só tem dois divisores: 1 e ele mesmo. Testamos se algum d entre 2 e n - 1 divide n. Com n = 7, nenhum divide: continua verdadeiro. Com n = 9, d = 3 divide: vira falso.

## 7. Problemas clássicos, passo a passo
### Tabuada

    leia n
    para i de 1 até 10:
        escreva n, " x ", i, " = ", n * i

Com n = 3: 3 x 1 = 3, 3 x 2 = 6, ..., 3 x 10 = 30.

### Sequência de Fibonacci
Cada termo é a soma dos dois anteriores: 0, 1, 1, 2, 3, 5, 8, 13...

    a = 0
    b = 1
    para i de 1 até 6:
        escreva a
        c = a + b
        a = b
        b = c

| volta | mostra | c | a depois | b depois |
|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 1 |
| 2 | 1 | 2 | 1 | 2 |
| 3 | 1 | 3 | 2 | 3 |
| 4 | 2 | 5 | 3 | 5 |
| 5 | 3 | 8 | 5 | 8 |
| 6 | 5 | 13 | 8 | 13 |

Mostra 0, 1, 1, 2, 3, 5. Note a "dança" das variáveis: c guarda a soma, a recebe b, e b recebe c. A ordem importa.

### Contar os dígitos de um número
Usamos div para ir removendo o último dígito:

    leia n
    qtd = 0
    enquanto n > 0:
        n = n div 10
        qtd = qtd + 1
    escreva qtd

Com 482: n = 48 (qtd 1); n = 4 (qtd 2); n = 0 (qtd 3). Resultado **3**.

### Somar os dígitos

    leia n
    soma = 0
    enquanto n > 0:
        soma = soma + n mod 10
        n = n div 10
    escreva soma

Com 482: soma 2, n = 48; soma 10, n = 4; soma 14, n = 0. Resultado **14**.

### Inverter um número

    leia n
    inv = 0
    enquanto n > 0:
        d = n mod 10
        inv = inv * 10 + d
        n = n div 10
    escreva inv

| n antes | d | inv | n depois |
|---|---|---|---|
| 123 | 3 | 3 | 12 |
| 12 | 2 | 32 | 1 |
| 1 | 1 | 321 | 0 |

### MDC pelo algoritmo de Euclides
O MDC de 48 e 18 é 6. O método: repita "troque (a, b) por (b, a mod b)" até b ser 0.

    leia a
    leia b
    enquanto b <> 0:
        r = a mod b
        a = b
        b = r
    escreva a

| a | b | r = a mod b |
|---|---|---|
| 48 | 18 | 12 |
| 18 | 12 | 6 |
| 12 | 6 | 0 |
| 6 | 0 | (para) |

Mostra **6**. Esse é um dos algoritmos mais antigos da história, com mais de 2 mil anos.

## 8. Laços aninhados (um dentro do outro)
O laço interno faz **todas as suas voltas** para cada volta do externo.

**Analogia: o relógio.** O ponteiro dos minutos dá uma volta completa (60 minutos) para cada hora do ponteiro das horas. O laço interno é o dos minutos.

    para i de 1 até 3:
        para j de 1 até 2:
            escreva i, j

| i | j | mostra |
|---|---|---|
| 1 | 1 | 1 1 |
| 1 | 2 | 1 2 |
| 2 | 1 | 2 1 |
| 2 | 2 | 2 2 |
| 3 | 1 | 3 1 |
| 3 | 2 | 3 2 |

Total de execuções: 3 x 2 = **6** (voltas externas vezes voltas internas).

### Exemplo: tabuada completa

    para i de 1 até 10:
        para j de 1 até 10:
            escreva i, " x ", j, " = ", i * j

São 100 linhas mostradas.

### Exemplo: desenhar um triângulo de asteriscos
O laço interno depende do externo:

    para i de 1 até 4:
        para j de 1 até i:
            escreva "*" (sem pular linha)
        pule linha

Resultado:

    *
    **
    ***
    ****

Na volta i = 1, o interno roda 1 vez; em i = 2, roda 2 vezes; e assim por diante.

## 9. Interrompendo laços: pare e continue
- **pare** (break) encerra o laço no mesmo instante.
- **continue** pula o resto da volta atual e vai para a próxima.

Exemplo de **pare**: o primeiro múltiplo de 7 maior que 50.

    n = 51
    enquanto verdadeiro:
        se n mod 7 = 0:
            escreva n
            pare
        n = n + 1

Mostra **56**.

Exemplo de **continue**: mostrar de 1 a 10 pulando os múltiplos de 3.

    para i de 1 até 10:
        se i mod 3 = 0:
            continue
        escreva i

Mostra 1, 2, 4, 5, 7, 8, 10.

## 10. Quando usar cada laço
| situação | laço indicado |
|---|---|
| sei quantas voltas dar | para |
| repete até uma condição mudar, e pode nem rodar | enquanto |
| precisa rodar pelo menos uma vez (menu, senha) | repita... até |
| percorrer todos os itens de uma lista | para |

## 11. Os três cuidados clássicos
1. **Laço infinito:** esquecer de atualizar a variável da condição.
2. **Erro de um (off-by-one):** rodar uma volta a mais ou a menos. Teste sempre o primeiro e o último valor.
3. **Acumulador sem inicializar ou com valor inicial errado:** soma começa em 0, produto começa em 1.

Antes de rodar qualquer laço, faça três perguntas:
1. Qual variável controla o laço?
2. O que a faz mudar a cada volta?
3. Ela chega ao valor que torna a condição falsa, ou pode passar direto?

## 12. Erros comuns de iniciantes
- Esquecer a atualização dentro do enquanto.
- Colocar o ponto e vírgula depois do for em Java (cria um laço vazio).
- Zerar o acumulador **dentro** do laço, apagando o que já foi somado.
- Usar <= onde deveria ser < (ou o contrário).
- Esquecer que o laço "para" de 0 a n tem n + 1 voltas.
- Alterar a variável de controle do "para" dentro do corpo, causando comportamento estranho.

## 13. Resumo
- **enquanto** testa antes (pode rodar zero vezes); **repita... até** testa depois (roda pelo menos uma vez); **para** serve quando o número de voltas é conhecido.
- Todo laço tem inicialização, condição, corpo e atualização.
- Padrões: contador (começa em 0), acumulador (0), produto (1), maior/menor (o primeiro valor), sentinela, bandeira.
- Laços aninhados: voltas externas vezes voltas internas.
- **pare** encerra o laço; **continue** pula para a próxima volta.
- Cuidado com laços infinitos e com o erro de um.`},
"nucleo6_5":{q:[["Qual a saída?\n    a = 5\n    b = 2\n    a = a + b\n    b = a - b\n    escreva a, b", ["7 e 5", "5 e 2", "7 e 2"], 0, "a = 5 + 2 = 7. b = 7 - 2 = 5. Mostra 7 e 5."], ["Qual a saída?\n    x = 20\n    enquanto x > 5:\n        x = x - 6\n    escreva x", ["2", "8", "14"], 0, "x: 20, depois 14, depois 8, depois 2. Com 2, a condição é falsa. Mostra 2."], ["Qual a saída?\n    c = 0\n    para i de 1 até 5:\n        se i mod 2 = 0:\n            c = c + i\n    escreva c", ["6", "9", "15"], 0, "Só somam os pares: 2 + 4 = 6."], ["Qual a saída?\n    n = 10\n    se n mod 3 = 1:\n        n = n * 2\n    senão:\n        n = n + 1\n    escreva n", ["20", "11", "10"], 0, "10 mod 3 = 1, então a condição é verdadeira: n = 10 * 2 = 20."], ["Quantas vezes 'X' é mostrado?\n    para i de 1 até 3:\n        para j de 1 até i:\n            escreva \"X\"", ["3", "6", "9"], 1, "i = 1: 1 vez. i = 2: 2 vezes. i = 3: 3 vezes. Total 1 + 2 + 3 = 6."], ["Qual a saída?\n    t = 1\n    para i de 1 até 3:\n        t = t * 2 + i\n    escreva t", ["19", "8", "10"], 0, "i = 1: t = 1 * 2 + 1 = 3. i = 2: t = 3 * 2 + 2 = 8. i = 3: t = 8 * 2 + 3 = 19. Mostra 19."], ["Em um teste de mesa, para cada variável usamos:", ["Uma coluna, atualizada a cada atribuição", "Uma única linha para todas", "Uma tabela diferente por volta"], 0, "Uma coluna por variável, registrando o valor após cada atribuição."], ["Qual a saída?\n    a = 2\n    b = 3\n    para i de 1 até 3:\n        a = a + b\n        b = a - b\n    escreva a, b", ["12 e 7", "11 e 8", "14 e 11"], 0, "i=1: a=5, b=2. i=2: a=7, b=5. i=3: a=12, b=7. Mostra 12 e 7."], ["Em um teste de mesa de uma chamada de função, o que fazemos?", ["Ignoramos a função", "Resolvemos a função separadamente e substituímos o resultado", "Misturamos as variáveis da função com as de fora"], 1, "A função é resolvida à parte e o valor retornado entra no lugar da chamada. Variáveis internas são locais."], ["Qual a saída?\n    n = 1\n    s = 0\n    enquanto s < 10:\n        s = s + n\n        n = n * 2\n    escreva n, s", ["8 e 15", "16 e 15", "16 e 31"], 1, "n: 1, 2, 4, 8. s: 1, 3, 7, 15. Quando s chega a 15, n já está em 16. Mostra 16 e 15."]],e:[["Faça o teste de mesa e diga a saída:\n    a = 6\n    b = 4\n    se a > b:\n        a = a - b\n    senão:\n        a = a + b\n    b = a * 2\n    escreva a, b", "a > b (6 > 4) é verdadeiro, então a = 6 - 4 = 2. Depois b = 2 * 2 = 4. Mostra **2 e 4**."], ["Faça o teste de mesa:\n    n = 1\n    enquanto n < 50:\n        n = n * 3\n    escreva n", "n: 1, 3, 9, 27, 81. Com 81, 81 < 50 é falso. Mostra **81**."], ["Faça o teste de mesa:\n    s = 0\n    para i de 1 até 4:\n        s = s + i * i\n    escreva s", "i = 1: s = 1. i = 2: s = 1 + 4 = 5. i = 3: s = 5 + 9 = 14. i = 4: s = 14 + 16 = 30. Mostra **30**."], ["Faça o teste de mesa:\n    x = 100\n    c = 0\n    enquanto x >= 10:\n        x = x div 3\n        c = c + 1\n    escreva c, x", "x: 100, 33, 11, 3. c: 1, 2, 3 (quando x = 3 o laço para, pois 3 >= 10 é falso). Passos: 100 div 3 = 33 (c = 1); 33 div 3 = 11 (c = 2); 11 div 3 = 3 (c = 3). Mostra **3 e 3**."], ["Este código deveria mostrar a soma dos números de 1 a 5, mas mostra 10. Qual o erro?\n    soma = 0\n    para i de 1 até 4:\n        soma = soma + i\n    escreva soma", "O laço vai só até 4 (erro de um). 1 + 2 + 3 + 4 = 10. O correto é **para i de 1 até 5**, que dá 15."], ["Quantos números são mostrados?\n    n = 20\n    enquanto n > 0:\n        escreva n\n        n = n - 7", "n: 20, 13, 6, -1. Mostra 20, 13 e 6 e depois para (-1 > 0 é falso). São **3 números**."], ["Faça o teste de mesa:\n    a = 1\n    b = 1\n    para i de 1 até 5:\n        c = a + b\n        a = b\n        b = c\n    escreva b", "i=1: c=2, a=1, b=2. i=2: c=3, a=2, b=3. i=3: c=5, a=3, b=5. i=4: c=8, a=5, b=8. i=5: c=13, a=8, b=13. Mostra **13**."], ["Faça o teste de mesa:\n    x = 5\n    y = 0\n    enquanto x > 0:\n        se x mod 2 = 1:\n            y = y + x\n        x = x - 1\n    escreva y", "x = 5 ímpar: y = 5. x = 4 par: nada. x = 3: y = 8. x = 2: nada. x = 1: y = 9. Mostra **9** (soma dos ímpares de 1 a 5)."], ["Faça o teste de mesa:\n    função g(n):\n        retorne n * 2 - 1\n    r = g(g(3))\n    escreva r", "g(3) = 5. g(5) = 9. r = **9**."], ["Quantas vezes o laço executa?\n    i = 10\n    enquanto i > 0:\n        i = i - 3", "i: 10, 7, 4, 1, -2. As voltas acontecem com i = 10, 7, 4 e 1. O laço executa **4 vezes**."], ["Este código deveria mostrar a soma de 1 a n (para n = 4, o valor 10), mas mostra 6. Ache o erro com um teste de mesa.\n    leia n\n    s = 0\n    i = 1\n    enquanto i < n:\n        s = s + i\n        i = i + 1\n    escreva s", "Com n = 4: i = 1 (s=1), i = 2 (s=3), i = 3 (s=6); quando i = 4, 4 < 4 é falso e o laço para sem somar o 4. O correto é **i <= n**. É o erro de um."]],b:`## Antes de começar
Você já sabe guardar valores (variáveis), fazer contas (operadores), decidir (se/senão) e repetir (laços). Falta uma habilidade que **junta tudo** e que é, talvez, a mais importante para quem vai fazer concursos de TI: **olhar um trecho de código e descobrir o que ele faz sem executá-lo no computador**.

Nas provas, você vai ver perguntas como "qual é a saída do trecho abaixo?" ou "qual o valor da variável x no final?". Não há computador na sala de prova. A técnica que resolve isso se chama **teste de mesa**: você **se transforma no computador**, executando o código linha por linha, no papel.

Além das provas, o teste de mesa é o jeito que os programadores usam para **achar erros** em seus próprios programas. Quem domina essa técnica quase nunca "chuta" resposta.

Ao final, você será capaz de:
- montar uma tabela de acompanhamento para qualquer trecho de código;
- executar sequências, decisões, laços e funções no papel;
- achar erros de lógica comparando o esperado com o obtido;
- usar uma estratégia para provas.

## 1. A ideia
O computador executa **uma instrução de cada vez**, na ordem. Você pode fazer o mesmo, à mão. Em vez de "adivinhar" olhando o código, você o **simula**.

**Analogia: o ator seguindo o roteiro.** O código é o roteiro, e você é o ator. Você não pode improvisar: faz exatamente o que a linha manda, na ordem em que aparece, e anota o que mudou em cena.

**Analogia: o contador à mão.** Antes dos computadores, o contador acompanhava os lançamentos em um livro-razão: cada linha mostrava o saldo após cada operação. A tabela do teste de mesa é o mesmo livro-razão, só que das variáveis.

## 2. Como montar o teste de mesa (passo a passo)
1. **Liste as variáveis** do código e faça uma coluna para cada uma.
2. Se houver um laço ou uma decisão, faça uma coluna para a **condição**.
3. Faça uma coluna "**saída**" para tudo o que o programa mostrar.
4. Percorra o código **linha por linha**, na ordem em que o computador executaria.
5. A cada atribuição, **escreva o novo valor** da variável. Os valores que não mudaram, repita (ou deixe a célula igual à de cima).
6. Em decisões, anote se a condição foi verdadeira ou falsa e **siga só o caminho certo**.
7. Em laços, numere as **voltas** e confira a condição a cada volta, **inclusive a última, que dá falsa**.

## 3. Exemplo 1: sequência simples
    a = 4
    b = 3
    c = a * b
    a = c - b
    escreva a, c

| linha executada | a | b | c | saída |
|---|---|---|---|---|
| a = 4 | 4 | | | |
| b = 3 | 4 | 3 | | |
| c = a * b | 4 | 3 | 12 | |
| a = c - b | 9 | 3 | 12 | |
| escreva a, c | 9 | 3 | 12 | 9 12 |

Mostra **9 e 12**. Note que o a foi alterado: 12 - 3 = 9. O valor antigo (4) sumiu.

## 4. Exemplo 2: com decisão
    x = 15
    y = 4
    se x mod y = 3:
        z = x div y
    senão:
        z = x - y
    escreva z

1. x = 15; y = 4.
2. Condição: x mod y = 15 mod 4 = 3. A comparação 3 = 3 é **verdadeira**.
3. Entra no bloco do se: z = 15 div 4 = 3.
4. O senão **não executa**.
5. Mostra **3**.

**Lembrete:** em uma decisão, **só um** dos blocos é executado. Não calcule os dois!

## 5. Exemplo 3: laço enquanto
    a = 2
    b = 5
    enquanto a < b:
        a = a + 1
        b = b - 1
    escreva a, b

| passo | a | b | a < b? |
|---|---|---|---|
| início | 2 | 5 | sim |
| após volta 1 | 3 | 4 | sim |
| após volta 2 | 4 | 3 | não |

Na terceira verificação, 4 < 3 é falso, e o laço termina. Mostra **4 e 3**.

## 6. Exemplo 4: laço com acumulador e decisão
    soma = 0
    para i de 1 até 6:
        se i mod 2 = 1:
            soma = soma + i
        senão:
            soma = soma - 1
    escreva soma

| i | i mod 2 | operação | soma |
|---|---|---|---|
| (início) | | | 0 |
| 1 | 1 | soma + 1 | 1 |
| 2 | 0 | soma - 1 | 0 |
| 3 | 1 | soma + 3 | 3 |
| 4 | 0 | soma - 1 | 2 |
| 5 | 1 | soma + 5 | 7 |
| 6 | 0 | soma - 1 | 6 |

Mostra **6**. **Dica:** preencha a coluna "operação" **antes** de calcular o valor. Assim você evita trocar a operação de uma volta.

## 7. Exemplo 5: laços aninhados
    c = 0
    para i de 1 até 3:
        para j de i até 3:
            c = c + 1
    escreva c

O laço interno **começa em i**, então o número de voltas dele muda:
- i = 1: j vai de 1 a 3, são 3 voltas. c = 3.
- i = 2: j vai de 2 a 3, são 2 voltas. c = 5.
- i = 3: j vai de 3 a 3, é 1 volta. c = 6.

Mostra **6**.

## 8. Exemplo 6: laço com duas condições de parada
    n = 1
    s = 0
    enquanto n <= 10 e s < 20:
        s = s + n
        n = n + 1
    escreva n, s

| n (antes) | s (antes) | n <= 10 e s < 20? |
|---|---|---|
| 1 | 0 | sim |
| 2 | 1 | sim |
| 3 | 3 | sim |
| 4 | 6 | sim |
| 5 | 10 | sim |
| 6 | 15 | sim |
| 7 | 21 | não (21 < 20 é falso) |

O laço termina quando s ultrapassa 20. Mostra **7 e 21**.

## 9. Exemplo 7: o algoritmo de primo
    n = 9
    primo = verdadeiro
    para d de 2 até n - 1:
        se n mod d = 0:
            primo = falso
    escreva primo

| d | n mod d | n mod d = 0? | primo |
|---|---|---|---|
| (início) | | | verdadeiro |
| 2 | 1 | não | verdadeiro |
| 3 | 0 | sim | falso |
| 4 | 1 | não | falso |
| 5 | 4 | não | falso |
| 6 | 3 | não | falso |
| 7 | 2 | não | falso |
| 8 | 1 | não | falso |

Mostra **falso**. Repare que, depois de virar falso, primo **não volta** a ser verdadeiro, porque nenhuma linha o reatribui.

## 10. Exemplo 8: funções
Ao encontrar uma chamada de função, **resolva a função separadamente** e substitua o valor retornado no lugar da chamada.

    função f(x):
        retorne x * x + 1

    a = f(2)
    b = f(a)
    escreva a, b

- f(2): x vale 2, então retorna 2 x 2 + 1 = 5. Logo, a = 5.
- f(a): x vale 5, então retorna 5 x 5 + 1 = 26. Logo, b = 26.

Mostra **5 e 26**.

**Atenção ao escopo:** as variáveis de dentro da função (como x) **não têm relação** com variáveis de mesmo nome fora dela. São caixas diferentes.

## 11. Exemplo 9: o "x" que parece o mesmo
    x = 10
    função muda(x):
        x = x + 5
        retorne x
    y = muda(x)
    escreva x, y

Aqui x dentro da função é uma **cópia** do valor. O x de fora **não é alterado**.
- x (fora) = 10.
- muda(10): x interno = 15; retorna 15. Logo, y = 15.
- O x de fora continua 10.

Mostra **10 e 15**. Essa pegadinha (passagem por valor) aparece com frequência.

## 12. Um exemplo de prova, comentado
**Enunciado:** qual o valor impresso?

    v = 1
    para i de 1 até 5:
        se i mod 2 = 0:
            v = v + i
        senão:
            v = v * i
    escreva v

| i | i mod 2 | operação | v |
|---|---|---|---|
| (início) | | | 1 |
| 1 | 1 | v * 1 | 1 |
| 2 | 0 | v + 2 | 3 |
| 3 | 1 | v * 3 | 9 |
| 4 | 0 | v + 4 | 13 |
| 5 | 1 | v * 5 | 65 |

Resposta: **65**.

## 13. Usando o teste de mesa para achar erros
Quando um programa "não funciona", **não adivinhe**. Escolha valores pequenos, faça o teste de mesa e compare o **esperado** com o **obtido**. A linha em que os dois deixam de coincidir é onde está o erro.

**Exemplo:** o programa deveria mostrar a soma de 1 até n.

    leia n
    soma = 0
    para i de 1 até n - 1:
        soma = soma + i
    escreva soma

Teste com n = 3. O esperado é 1 + 2 + 3 = 6.
- O laço vai de 1 até 2: soma = 1 + 2 = 3. **Obtido: 3.**
- Esperado e obtido são diferentes. A diferença é o 3 que ficou de fora. O laço deveria ir **até n**, e não até n - 1. É o erro de um.

## 14. Depuração com "prints"
Programadores colocam comandos escreva em pontos estratégicos para **ver os valores das variáveis enquanto o programa roda**.

    soma = 0
    para i de 1 até 3:
        soma = soma + i
        escreva "i=", i, " soma=", soma

Aparecerá: i=1 soma=1; i=2 soma=3; i=3 soma=6. Isso mostra se cada volta se comporta como esperado. Também existem **depuradores** (debuggers) nas ferramentas de programação, que executam linha por linha e mostram as variáveis.

## 15. Armadilhas comuns em provas
- **Atualizar na hora errada:** some a variável no ponto exato em que o código manda.
- **Esquecer que o senão só roda se o se for falso.**
- **Confundir i com o valor mostrado:** o código pode mostrar i * 2, e não i.
- **Última volta:** confira com cuidado quando o laço para (< é diferente de <=).
- **Sobrescrever:** uma variável guarda só o valor mais recente.
- **div e mod:** faça a conta de divisão inteira com calma, sem usar vírgula.
- **Escopo de funções:** variáveis internas e externas são diferentes.

## 16. Estratégia para a prova
1. **Leia o código inteiro antes** para entender a ideia (contar? somar? procurar?).
2. **Anote o valor inicial** de cada variável.
3. Para laços curtos, faça a tabela completa. Para laços longos (100 voltas), faça 3 ou 4 voltas e **procure o padrão**.
4. Confira o **último passo**: o laço executou a volta final? A condição de parada vale?
5. Releia a pergunta: ela pede a **saída**, o **valor de uma variável** ou a **quantidade de voltas**?
6. **Desconfie da resposta que parece óbvia demais:** as provas gostam de pegadinhas de fronteira.
7. Se a tabela ficar grande, use uma folha à parte, com letra legível. A maioria dos erros vem de bagunça no papel, e não de falta de conhecimento.

## 17. Resumo
- Teste de mesa é simular o código no papel, uma linha por vez.
- Monte **uma coluna por variável** e atualize a cada atribuição.
- Em decisões, siga apenas o caminho verdadeiro; em laços, uma linha por volta, até a condição dar falsa.
- Funções: resolva separadamente e substitua o resultado; variáveis internas são locais.
- Use o teste para responder "qual a saída?" e para caçar erros comparando esperado e obtido.`},
"nucleo6_6":{q:[["Dado v = [10, 20, 30, 40], quanto vale v[2]?", ["20", "30", "40"], 1, "A contagem começa em 0: v[0] = 10, v[1] = 20, v[2] = 30."], ["Um vetor tem 6 elementos. Qual o último índice válido?", ["6", "5", "7"], 1, "Os índices vão de 0 a n - 1, ou seja, de 0 a 5."], ["O que acontece ao acessar v[6] em um vetor de 6 elementos em Java?", ["Retorna 0", "Erro de execução (índice fora dos limites)", "Retorna o último elemento"], 1, "A posição 6 não existe em um vetor de 6 elementos. Java lança ArrayIndexOutOfBoundsException."], ["Qual o resultado?\n    v = [3, 8, 2, 8]\n    c = 0\n    para i de 0 até 3:\n        se v[i] = 8:\n            c = c + 1\n    escreva c", ["1", "2", "3"], 1, "O valor 8 aparece em duas posições (índices 1 e 3)."], ["Após estes comandos, qual o valor de a[0]?\n    a = [1, 2, 3]\n    b = a\n    b[0] = 50", ["1", "50", "Erro"], 1, "b = a não copia o vetor: as duas variáveis apontam para o mesmo vetor, então a[0] também vale 50."], ["Em uma matriz m com 3 linhas e 4 colunas, qual o índice válido mais alto de COLUNA?", ["3", "4", "2"], 0, "Colunas de 0 a 3 (são 4 colunas)."], ["Para a matriz [[1, 2], [3, 4]], quanto vale m[1][0]?", ["2", "3", "1"], 1, "m[1][0] é a linha 1, coluna 0: o valor 3."], ["Qual a soma da diagonal principal de [[1, 2, 3], [4, 5, 6], [7, 8, 9]]?", ["15", "18", "12"], 0, "Elementos m[0][0], m[1][1] e m[2][2]: 1 + 5 + 9 = 15."], ["Na ordenação por bolha, depois da primeira passada em [5, 3, 4, 1], como fica o vetor?", ["[3, 4, 1, 5]", "[1, 3, 4, 5]", "[3, 5, 4, 1]"], 0, "As trocas sucessivas levam o 5 até o fim: [3, 4, 1, 5]."], ["Qual laço percorre corretamente todo vetor v de tamanho n?", ["para i de 0 até n", "para i de 0 até n - 1", "para i de 1 até n - 1"], 1, "Os índices são de 0 a n - 1. Ir até n acessa uma posição inexistente, e começar em 1 pula o primeiro elemento."]],e:[["Dado v = [5, 9, 2, 7], escreva um algoritmo que mostre a **soma** e a **média** dos elementos.", "    soma = 0\n    para i de 0 até tamanho(v) - 1:\n        soma = soma + v[i]\n    escreva soma, soma / tamanho(v)\n\nPara [5, 9, 2, 7]: soma 23, média 5,75."], ["Escreva um algoritmo que mostre o **menor** elemento de um vetor.", "    menor = v[0]\n    para i de 1 até tamanho(v) - 1:\n        se v[i] < menor:\n            menor = v[i]\n    escreva menor\n\nPara [5, 9, 2, 7], mostra 2."], ["Escreva um algoritmo que mostre quantos elementos de um vetor são **maiores que a média**.", "    soma = 0\n    para i de 0 até tamanho(v) - 1:\n        soma = soma + v[i]\n    media = soma / tamanho(v)\n    c = 0\n    para i de 0 até tamanho(v) - 1:\n        se v[i] > media:\n            c = c + 1\n    escreva c\n\nPara [5, 9, 2, 7], a média é 5,75 e os maiores são 9 e 7, então c = 2. Precisamos de dois laços: o primeiro calcula a média, o segundo conta."], ["Escreva um algoritmo que leia 5 números, guarde em um vetor e mostre-os **na ordem inversa**.", "    para i de 0 até 4:\n        leia v[i]\n    para i de 4 até 0 passo -1:\n        escreva v[i]\n\nSe digitar 1, 2, 3, 4, 5, mostra 5, 4, 3, 2, 1."], ["Faça o teste de mesa:\n    v = [2, 4, 6]\n    para i de 0 até 2:\n        v[i] = v[i] * 2 + i\n    escreva v[0], v[1], v[2]", "i = 0: v[0] = 2 * 2 + 0 = 4. i = 1: v[1] = 4 * 2 + 1 = 9. i = 2: v[2] = 6 * 2 + 2 = 14. Mostra **4, 9 e 14**."], ["Dada a matriz m = [[2, 4], [6, 8], [1, 3]], quantas linhas e colunas tem? Quanto vale m[2][1]? E a soma de todos os elementos?", "Tem **3 linhas e 2 colunas**. m[2][1] é a linha 2 (a terceira), coluna 1 (a segunda): **3**. Soma: 2 + 4 + 6 + 8 + 1 + 3 = **24**."], ["Escreva um algoritmo que calcule a **soma de cada coluna** de uma matriz.", "    para j de 0 até colunas - 1:\n        somaCol = 0\n        para i de 0 até linhas - 1:\n            somaCol = somaCol + m[i][j]\n        escreva somaCol\n\nO laço externo percorre as colunas; o interno, as linhas. Para [[1, 2, 3], [4, 5, 6]], mostra 5, 7 e 9."], ["Faça o teste da ordenação por bolha para v = [4, 2, 3] (mostre o vetor ao fim de cada passada).", "Passada 1: compara 4 e 2, troca: [2, 4, 3]; compara 4 e 3, troca: [2, 3, 4]. Passada 2: compara 2 e 3, não troca; compara 3 e 4, não troca: [2, 3, 4]. Resultado final: **[2, 3, 4]**."], ["Qual o erro neste código, que deveria somar os elementos de v (tamanho 5)?\n    soma = 0\n    para i de 1 até 5:\n        soma = soma + v[i]", "O laço começa em 1 (pulando v[0]) e vai até 5 (v[5] não existe, o último índice é 4). O certo é **para i de 0 até 4**."]],b:`## Antes de começar
Imagine que você precisa guardar as notas de uma turma de 30 alunos e calcular a média. Com o que você já sabe, teria de criar 30 variáveis: nota1, nota2, nota3... até nota30. E na hora de somar, escreveria uma conta enorme com 30 parcelas. E se a turma tivesse 300 alunos? Impraticável.

Para esse problema existe uma estrutura que guarda **muitos valores sob um único nome**: o **vetor** (também chamado de **array**, ou **lista** em Python). Junto dele, aprenderemos a **matriz**, que é um vetor com linhas e colunas, como uma tabela.

Vetores e laços formam uma dupla inseparável: o vetor guarda os dados, e o laço percorre todos eles. Quase todo programa real faz isso.

Ao final você será capaz de:
- criar vetores e acessar cada posição pelo índice;
- entender por que a contagem começa em 0;
- percorrer um vetor com laço e aplicar os padrões de soma, maior, contagem e busca;
- evitar o erro de acessar uma posição que não existe;
- trabalhar com matrizes;
- entender a ordenação por bolha.

## 1. O que é um vetor
Um **vetor** é um conjunto de **variáveis do mesmo tipo**, guardadas lado a lado na memória, e que compartilham **um único nome**. Cada valor é chamado de **elemento**, e é identificado por um número chamado **índice** (ou posição).

### Analogia 1: o prédio de apartamentos
O vetor é um prédio. O **nome do vetor** é o endereço do prédio ("Edifício notas"). Cada **apartamento** é um elemento, e o **número do apartamento** é o índice. Para entregar uma encomenda, você diz o prédio e o apartamento: "Edifício notas, apartamento 3".

### Analogia 2: a caixa de ovos
Uma cartela de ovos tem casinhas em fila. Cada casinha guarda **um ovo** (um valor do mesmo tipo), e podemos falar de cada uma pela sua posição na cartela.

### Analogia 3: a fila do cinema
Uma fila numerada de poltronas: a poltrona 0, a poltrona 1, a poltrona 2... Cada poltrona tem um espectador.

### Em código
    notas = [8, 6.5, 9, 7]

Esse vetor se chama notas e tem 4 elementos. Para pegar cada um, usamos o nome e o índice entre colchetes:

    notas[0] vale 8
    notas[1] vale 6.5
    notas[2] vale 9
    notas[3] vale 7

## 2. Por que o índice começa em 0
Em Java, C, Python e JavaScript, a **primeira posição é a 0**, e não a 1. Isso confunde todo iniciante, e é uma das maiores fontes de erro (e de questões de prova).

A razão: o índice diz **quantas posições avançar a partir do começo**. O primeiro elemento está a 0 passos do início. O segundo, a 1 passo. É como a régua: o início da régua marca 0, não 1.

Consequência importante: em um vetor de **n elementos**, os índices vão de **0 até n - 1**. Em um vetor de 4 elementos: 0, 1, 2, 3. **Não existe a posição 4.**

| índice | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| valor | 8 | 6.5 | 9 | 7 |

## 3. Criando, lendo e alterando
### Criar com valores

    notas = [8, 6.5, 9, 7]

### Criar vazio, com tamanho fixo
Em Java: int[] v = new int[5]; cria um vetor com 5 posições, todas iniciadas com 0. Em pseudocódigo:

    v = vetor de 5 posições

### Ler um elemento

    escreva notas[2]

Mostra 9.

### Alterar um elemento

    notas[1] = 10

Agora o vetor é [8, 10, 9, 7]. Alterar uma posição **não afeta as outras**.

### Descobrir o tamanho
Em Java: v.length (sem parênteses, para vetores). Em Python: len(v). Em pseudocódigo: tamanho(v). Para o vetor acima, o tamanho é 4, e o último índice é tamanho - 1 = 3.

### Usando uma variável como índice
O índice pode ser **qualquer expressão que dê um inteiro**:

    i = 2
    escreva notas[i]        (mostra 9)
    escreva notas[i - 1]    (mostra 6.5, ou 10 se já alterado)
    escreva notas[0] + notas[3]

É isso que torna os vetores tão poderosos: o índice pode ser um **contador de laço**.

## 4. Percorrendo um vetor com laço
O padrão mais usado da programação:

    para i de 0 até tamanho(notas) - 1:
        escreva notas[i]

Execução passo a passo, com notas = [8, 6.5, 9, 7]:

| volta | i | notas[i] | mostra |
|---|---|---|---|
| 1 | 0 | 8 | 8 |
| 2 | 1 | 6.5 | 6.5 |
| 3 | 2 | 9 | 9 |
| 4 | 3 | 7 | 7 |

O i vai de 0 até **tamanho - 1** (e não até tamanho!). Se o laço fosse até tamanho, tentaria acessar notas[4], que **não existe**.

### O erro de ir além do limite
Acessar uma posição que não existe causa **erro de execução**. Em Java: ArrayIndexOutOfBoundsException. Em Python: IndexError. Em C, o comportamento é imprevisível (pode ler lixo ou travar). É o erro de um aplicado a vetores, e um dos mais comuns.

## 5. Padrões clássicos com vetores
Todos usam o laço de percurso. Os padrões de contador, acumulador, maior e flag que você aprendeu nos laços **continuam valendo**, agora sobre os elementos.

### Somar todos os elementos

    soma = 0
    para i de 0 até tamanho(v) - 1:
        soma = soma + v[i]
    escreva soma

Para v = [4, 7, 1, 8]: soma = 4, 11, 12, 20. Resultado **20**.

### Média

    media = soma / tamanho(v)

Com a soma 20 e tamanho 4, a média é 5.

### Maior elemento

    maior = v[0]
    para i de 1 até tamanho(v) - 1:
        se v[i] > maior:
            maior = v[i]
    escreva maior

Para v = [4, 7, 1, 8]: maior = 4; 7 > 4, vira 7; 1 não; 8 > 7, vira 8. Resultado **8**.

Para também achar **em qual posição** o maior está, guarde o índice:

    posMaior = 0
    para i de 1 até tamanho(v) - 1:
        se v[i] > v[posMaior]:
            posMaior = i
    escreva posMaior

Para o mesmo vetor, o resultado é **3**.

### Contar elementos que atendem uma condição
Quantos valores são maiores que a média? Ou quantos são pares?

    pares = 0
    para i de 0 até tamanho(v) - 1:
        se v[i] mod 2 = 0:
            pares = pares + 1
    escreva pares

Para [4, 7, 1, 8]: os pares são 4 e 8, resultado **2**.

### Busca sequencial
Procurar um valor no vetor, olhando um por um:

    leia x
    achou = falso
    para i de 0 até tamanho(v) - 1:
        se v[i] = x:
            achou = verdadeiro
            posicao = i
    se achou:
        escreva "Está na posição ", posicao
    senão:
        escreva "Não encontrado"

Para v = [4, 7, 1, 8] e x = 1: ao chegar em i = 2, v[2] = 1, e achou vira verdadeiro. Mostra "Está na posição 2".

**Analogia:** procurar um nome em uma lista impressa, passando o dedo linha por linha, do começo ao fim.

Uma versão que para ao encontrar (mais eficiente) usa **pare**:

    para i de 0 até tamanho(v) - 1:
        se v[i] = x:
            escreva "Posição ", i
            pare

### Inverter o vetor
Trocar o primeiro com o último, o segundo com o penúltimo, e assim por diante, **só até a metade**:

    para i de 0 até tamanho(v) div 2 - 1:
        aux = v[i]
        v[i] = v[tamanho(v) - 1 - i]
        v[tamanho(v) - 1 - i] = aux

Para [1, 2, 3, 4, 5]: troca v[0] com v[4] e v[1] com v[3]; o do meio não muda. Resultado: [5, 4, 3, 2, 1]. Se percorrêssemos até o fim, voltaríamos ao vetor original (trocaria tudo duas vezes).

### Preencher um vetor com leitura

    para i de 0 até 4:
        leia v[i]

## 6. Vetor de textos
O vetor pode guardar outros tipos:

    dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"]
    escreva dias[2]

Mostra "ter". Combinando com o mod, dá para fazer o "dia da semana depois de n dias":

    leia hoje   (de 0 a 6)
    leia n
    escreva dias[(hoje + n) mod 7]

Com hoje = 3 (qua) e n = 100: (3 + 100) mod 7 = 5, que é "sex".

## 7. Vetores e a memória: o cuidado com a cópia
Em Java, Python e JavaScript, uma variável de vetor guarda **o endereço** do vetor, e não os valores. Por isso:

    a = [1, 2, 3]
    b = a
    b[0] = 99
    escreva a[0]

Mostra **99**! Escrever b = a **não cria uma cópia**: as duas variáveis apontam para o **mesmo** vetor (como duas pessoas com a chave do mesmo armário). Mudar por um nome muda para o outro.

Para copiar de verdade, é preciso criar um novo vetor e copiar elemento por elemento (ou usar funções como Arrays.copyOf em Java, ou a.copy() em Python).

## 8. Ordenação: o método da bolha
**Ordenar** é colocar os elementos em ordem (crescente ou decrescente). Um método simples, de entender, é a **ordenação por bolha** (bubble sort): percorre o vetor comparando **pares vizinhos** e trocando-os quando estão fora de ordem. Com as passadas, os maiores valores "sobem" para o fim, como bolhas.

    para passada de 1 até tamanho(v) - 1:
        para i de 0 até tamanho(v) - 2:
            se v[i] > v[i + 1]:
                aux = v[i]
                v[i] = v[i + 1]
                v[i + 1] = aux

### Execução com v = [5, 3, 4, 1]
**Passada 1:**
- compara 5 e 3: troca. [3, 5, 4, 1]
- compara 5 e 4: troca. [3, 4, 5, 1]
- compara 5 e 1: troca. [3, 4, 1, 5]
(O maior, 5, chegou ao fim.)

**Passada 2:**
- compara 3 e 4: não troca.
- compara 4 e 1: troca. [3, 1, 4, 5]
- compara 4 e 5: não troca.

**Passada 3:**
- compara 3 e 1: troca. [1, 3, 4, 5]
- demais: não trocam.

Resultado: **[1, 3, 4, 5]**.

A bolha é simples, mas lenta para vetores grandes (o número de comparações cresce com o quadrado do tamanho, algo que veremos na aula de complexidade). Existem métodos bem mais rápidos, como o *quicksort* e o *mergesort*.

## 9. Matrizes (vetores com duas dimensões)
Uma **matriz** é uma **tabela**, com **linhas** e **colunas**. Pense em uma planilha, em um tabuleiro de xadrez, ou nas notas de vários alunos em várias provas.

    m = [ [1, 2, 3],
          [4, 5, 6] ]

É uma matriz com 2 linhas e 3 colunas. Para acessar um elemento, usamos **dois índices**: **m[linha][coluna]**, ambos começando em 0.

|  | coluna 0 | coluna 1 | coluna 2 |
|---|---|---|---|
| linha 0 | 1 | 2 | 3 |
| linha 1 | 4 | 5 | 6 |

- m[0][0] vale 1.
- m[0][2] vale 3.
- m[1][1] vale 5.
- m[1][2] vale 6.

**Analogia:** o cinema. Para achar um lugar, você diz a **fileira** e o **número da poltrona** na fileira.

### Percorrendo uma matriz
Precisamos de **dois laços aninhados**: o externo para as linhas, o interno para as colunas.

    para i de 0 até 1:
        para j de 0 até 2:
            escreva m[i][j]

Mostra 1, 2, 3, 4, 5, 6 (linha por linha).

### Soma de todos os elementos

    soma = 0
    para i de 0 até linhas - 1:
        para j de 0 até colunas - 1:
            soma = soma + m[i][j]

Para a matriz acima: 21.

### Soma de cada linha
O truque é zerar o acumulador **a cada nova linha**:

    para i de 0 até linhas - 1:
        somaLinha = 0
        para j de 0 até colunas - 1:
            somaLinha = somaLinha + m[i][j]
        escreva somaLinha

Mostra 6 (1+2+3) e 15 (4+5+6).

### Diagonal principal
Em uma matriz **quadrada** (mesmo número de linhas e colunas), a diagonal principal tem os elementos em que **linha = coluna**: m[0][0], m[1][1], m[2][2]...

    soma = 0
    para i de 0 até n - 1:
        soma = soma + m[i][i]

Para a matriz [[1, 2, 3], [4, 5, 6], [7, 8, 9]]: 1 + 5 + 9 = **15**. A diagonal secundária tem linha + coluna = n - 1: elementos m[i][n - 1 - i], que somam 3 + 5 + 7 = 15.

### Transposta
A transposta troca linhas por colunas: o elemento da linha i, coluna j vai para a linha j, coluna i.

## 10. Erros comuns com vetores
1. **Esquecer que o índice começa em 0** e usar a posição 1 como se fosse a primeira.
2. **Acessar v[tamanho]**, que não existe (o último é tamanho - 1).
3. **Laço indo até tamanho** em vez de tamanho - 1.
4. **Achar que b = a copia o vetor** (copia só a referência).
5. **Trocar linha por coluna** em matrizes: m[linha][coluna].
6. **Não zerar o acumulador** da soma por linha.
7. **Usar vetor sem tamanho definido** (em linguagens como C e Java, o tamanho é fixo na criação).
8. **Misturar tipos**: em Java, um vetor de inteiros só guarda inteiros.

## 11. Um mundo além do vetor
Em Java, vetores têm tamanho **fixo**. Para listas que crescem e diminuem, usa-se o **ArrayList**. Em Python, as listas já são flexíveis, e em JavaScript os arrays também. Existem ainda outras estruturas (pilhas, filas, listas encadeadas, árvores, tabelas hash) que veremos em Estruturas de Dados.

## 12. Resumo
- Vetor guarda vários valores do mesmo tipo sob um nome, acessados por **índice**.
- O índice começa em **0**; em um vetor de n elementos, vai de 0 a n - 1.
- Percorra com **para i de 0 até tamanho - 1**.
- Padrões: soma, média, maior (e sua posição), contagem, busca, inversão.
- Atribuir um vetor a outra variável **não copia**, apenas aponta para o mesmo.
- A ordenação por bolha troca vizinhos fora de ordem, passada após passada.
- Matriz é uma tabela: m[linha][coluna], percorrida com dois laços.`},
"nucleo6_7":{q:[["Qual a diferença entre parâmetro e argumento?", ["Parâmetro é a variável na definição; argumento é o valor passado na chamada", "Parâmetro é o valor passado na chamada; argumento é a variável na definição", "São sempre a mesma coisa"], 0, "Em 'função f(x)' o x é o parâmetro. Em 'f(5)' o 5 é o argumento."], ["O que será mostrado?\n    função f(n):\n        retorne n * 2\n    escreva f(f(3))", ["6", "12", "9"], 1, "f(3) = 6, depois f(6) = 12."], ["O que acontece com as linhas escritas depois de um 'retorne' em uma função?", ["São executadas normalmente", "Não são executadas, pois a função termina", "Dão erro de sintaxe sempre"], 1, "O retorne encerra a função na hora."], ["O que será mostrado?\n    x = 7\n    função g(x):\n        x = x + 10\n        retorne x\n    y = g(x)\n    escreva x, y", ["7 e 17", "17 e 17", "7 e 7"], 0, "A passagem é por valor: o x de dentro é uma cópia. O x de fora continua 7, e y recebe 17."], ["Uma variável criada dentro de uma função e usada fora dela causa:", ["Nada, ela é global", "Erro de escopo, pois só existe dentro da função", "O valor zero"], 1, "Variáveis locais só existem enquanto a função é executada."], ["Em Java, ao passar um vetor para uma função que altera o primeiro elemento, o que ocorre com o vetor original?", ["Permanece igual", "É alterado", "É apagado"], 1, "Vetores são passados por referência: a função altera o vetor original."], ["O que mostra?\n    função h(a, b):\n        retorne a - b\n    escreva h(3, 10)", ["7", "-7", "13"], 1, "a recebe 3 e b recebe 10: 3 - 10 = -7. A ordem dos argumentos importa."], ["Qual o benefício principal de usar funções?", ["O programa roda sempre mais rápido", "Reaproveitar código e organizar o programa", "Evitar o uso de variáveis"], 1, "Funções evitam repetição, organizam e facilitam manutenção e teste."], ["O que será mostrado?\n    função s(n):\n        se n > 5:\n            retorne \"A\"\n        retorne \"B\"\n    escreva s(9), s(2)", ["A e B", "B e B", "A e A"], 0, "s(9) cai no primeiro se e retorna A. s(2) não entra no se e retorna B."]],e:[["Escreva uma função **media2(a, b)** que devolva a média de dois números e mostre a chamada para 6 e 8.", "    função media2(a, b):\n        retorne (a + b) / 2\n\n    escreva media2(6, 8)\n\nMostra 7."], ["Escreva uma função **ehMultiplo(n, d)** que devolva verdadeiro se n for múltiplo de d.", "    função ehMultiplo(n, d):\n        retorne n mod d = 0\n\nehMultiplo(12, 3) devolve verdadeiro; ehMultiplo(10, 3) devolve falso."], ["Escreva uma função **maior3(a, b, c)** que devolva o maior dos três números.", "    função maior3(a, b, c):\n        m = a\n        se b > m:\n            m = b\n        se c > m:\n            m = c\n        retorne m\n\nmaior3(5, 12, 8) devolve 12."], ["Escreva uma função **somaVetor(v)** que devolva a soma de todos os elementos de um vetor.", "    função somaVetor(v):\n        s = 0\n        para i de 0 até tamanho(v) - 1:\n            s = s + v[i]\n        retorne s\n\nsomaVetor([4, 7, 1, 8]) devolve 20."], ["Faça o teste de mesa:\n    função f(x):\n        retorne x * 3 - 1\n    função g(a, b):\n        retorne f(a) + f(b)\n    escreva g(2, 4)", "f(2) = 2 * 3 - 1 = 5. f(4) = 4 * 3 - 1 = 11. g(2, 4) = 5 + 11 = **16**."], ["Faça o teste de mesa:\n    n = 4\n    função muda(n):\n        n = n * 2\n        retorne n\n    a = muda(n)\n    escreva n, a", "Passagem por valor: o n de fora continua 4. a recebe muda(4) = 8. Mostra **4 e 8**."], ["Escreva uma função **contaPares(v)** que devolva quantos números pares há em um vetor.", "    função contaPares(v):\n        c = 0\n        para i de 0 até tamanho(v) - 1:\n            se v[i] mod 2 = 0:\n                c = c + 1\n        retorne c\n\ncontaPares([4, 7, 1, 8]) devolve 2."], ["Qual o problema?\n    função dobro(x):\n        resultado = x * 2\n    escreva dobro(5)", "A função não tem **retorne**, então não devolve o valor calculado: o resultado fica vazio (ou erro, conforme a linguagem). O correto é terminar com **retorne resultado** (ou retorne x * 2)."], ["Escreva uma função **fatorial(n)** com laço e use-a para calcular o número de combinações de 5 escolhendo 2: C(5,2) = 5! / (2! x 3!).", "    função fatorial(n):\n        r = 1\n        para i de 1 até n:\n            r = r * i\n        retorne r\n\n    escreva fatorial(5) / (fatorial(2) * fatorial(3))\n\n120 / (2 x 6) = 120 / 12 = **10**. Repare no reaproveitamento: uma função, três chamadas."]],b:`## Antes de começar
Pense em uma receita de bolo. Se você faz bolo todo domingo, não reescreve a receita inteira toda vez: ela fica anotada em um caderno, com um **nome** ("bolo de cenoura"), e você só diz "faça o bolo de cenoura". Se um dia quiser mudar a quantidade de açúcar, altera a receita **em um só lugar**.

Em programação, esse caderno de receitas são as **funções** (também chamadas de **sub-rotinas**, **procedimentos** ou **métodos**). Uma função é um **bloco de código com um nome**, que você escreve uma vez e **chama** quantas vezes quiser.

Ao final desta aula você será capaz de:
- criar e chamar funções;
- entender parâmetros, argumentos e retorno;
- distinguir variáveis locais e globais (escopo);
- entender a diferença entre passagem por valor e por referência;
- executar no papel programas que usam funções.

## 1. Por que usar funções
1. **Reaproveitar:** escrever uma vez, usar muitas vezes.
2. **Organizar:** dividir um problema grande em partes pequenas e com nome. É como dividir um livro em capítulos.
3. **Facilitar a manutenção:** corrigir um erro em um só lugar.
4. **Facilitar o teste:** testar cada pedaço separadamente.
5. **Facilitar a leitura:** em vez de 50 linhas, uma chamada como calcularMedia(notas).

**Analogia: a fábrica.** Uma fábrica tem **máquinas especializadas**. Cada uma recebe um material, faz um trabalho e entrega um produto. A máquina de cortar recebe uma chapa e devolve peças cortadas. Uma função é uma máquina: recebe **entradas**, processa, e entrega uma **saída**.

## 2. Anatomia de uma função
    função quadrado(x):
        retorne x * x

Vamos dar nome a cada parte:
- **função**: palavra que avisa que estamos definindo uma função.
- **quadrado**: o **nome** da função.
- **x**: o **parâmetro**, uma variável que recebe o valor entregue na chamada.
- **retorne x * x**: o **retorno**, o valor devolvido a quem chamou.

### Chamando a função
    resultado = quadrado(5)
    escreva resultado

Passo a passo:
1. O programa encontra a chamada quadrado(5).
2. Salta para dentro da função, e o parâmetro x recebe **5**.
3. Calcula x * x = 25.
4. **retorne** devolve 25 e encerra a função.
5. O programa volta ao ponto da chamada, e o 25 é guardado em resultado.
6. Mostra 25.

A chamada pode aparecer em qualquer lugar onde um valor serviria:

    escreva quadrado(3) + quadrado(4)

Mostra 9 + 16 = **25**.

### Parâmetro x argumento
- **Parâmetro**: a variável na **definição** da função (x).
- **Argumento**: o valor passado na **chamada** (o 5).

Muita gente usa as duas palavras como sinônimo, mas em provas a diferença pode cair.

## 3. Funções com vários parâmetros
    função area(base, altura):
        retorne base * altura

    escreva area(5, 3)

Mostra 15. Os argumentos são entregues **na ordem**: 5 vai para base, 3 vai para altura. A ordem importa, principalmente quando a conta não é simétrica:

    função divide(a, b):
        retorne a / b

divide(10, 2) dá 5, mas divide(2, 10) dá 0,2.

## 4. Funções sem retorno (procedimentos)
Algumas funções só **fazem algo**, como mostrar uma mensagem, e não devolvem valor. Em muitas linguagens, são chamadas de **procedimentos** ou funções do tipo void (Java e C).

    procedimento saudacao(nome):
        escreva "Olá, ", nome, "!"

    saudacao("Ana")
    saudacao("Bruno")

Mostra "Olá, Ana!" e "Olá, Bruno!". Escrevemos o código de mostrar uma vez e o usamos duas vezes.

## 5. Funções sem parâmetros
    função sorteio():
        retorne 4

Parênteses vazios na definição e na chamada: sorteio().

## 6. O retorno encerra a função
Quando o computador executa **retorne**, a função **termina na hora**, e as linhas seguintes **não são executadas**.

    função sinal(n):
        se n > 0:
            retorne "positivo"
        se n < 0:
            retorne "negativo"
        retorne "zero"

Para sinal(5): o primeiro se é verdadeiro, retorna "positivo" e para ali. Para sinal(0): os dois ses falham, e chega ao último retorne: "zero".

## 7. Escopo: onde a variável existe
**Escopo** é a região do programa onde uma variável **é visível e pode ser usada**.

**Analogia: o quarto trancado.** Uma variável criada dentro da função é como um objeto no seu quarto: só quem está no quarto o enxerga. Quando você sai (a função termina), o quarto é desfeito, e o objeto some.

### Variável local
Criada **dentro** da função. Existe só durante a execução dela.

    função dobra(x):
        resultado = x * 2
        retorne resultado

    escreva dobra(5)
    escreva resultado

A segunda escrita **dá erro**: resultado só existe dentro de dobra.

### Variável global
Criada **fora** de qualquer função. Pode ser lida de dentro das funções (na maioria das linguagens).

    taxa = 0.1
    função imposto(valor):
        retorne valor * taxa

    escreva imposto(200)

Mostra 20. Mas variáveis globais devem ser usadas com **parcimônia**: qualquer função pode alterá-las, e isso dificulta achar erros. O mais seguro é **passar tudo por parâmetro**.

### Variáveis com o mesmo nome
Uma variável local pode ter o mesmo nome de uma global. Dentro da função, vale a **local** (ela "esconde" a global).

    x = 10
    função teste():
        x = 99
        retorne x

    escreva teste()
    escreva x

Mostra **99 e 10**. O x de dentro é outra caixa, e o de fora continua 10. (Em Python, para mexer na global é preciso declarar global x; em Java, não existem funções soltas, e sim métodos dentro de classes.)

## 8. Passagem por valor e por referência
O que acontece com o argumento quando a função o altera?

### Passagem por valor
A função recebe uma **cópia** do valor. Alterar a cópia **não afeta** o original.

    função tentaMudar(n):
        n = n + 100
        retorne n

    a = 5
    b = tentaMudar(a)
    escreva a, b

Mostra **5 e 105**. O a continua 5 porque a função trabalhou em uma cópia. **Analogia:** você entrega uma fotocópia de um documento. Se o outro rabiscar a cópia, o original continua intacto.

Em Java, tipos simples (int, double, boolean, char) são sempre passados por valor.

### Passagem por referência
A função recebe o **endereço** do original, e não uma cópia. Alterar dentro **altera o original**. **Analogia:** em vez da fotocópia, você entrega a chave do seu armário. O outro mexe nas coisas do seu armário de verdade.

Em Java, **vetores e objetos** funcionam assim (na verdade, é passada uma cópia da referência, mas o efeito prático é de alterar o original):

    procedimento zera(v):
        v[0] = 0

    notas = [8, 6, 9]
    zera(notas)
    escreva notas[0]

Mostra **0**. A função alterou o vetor original.

**Resumo para provas:** tipos simples são passados por valor (original intacto); vetores e objetos, por referência (original pode mudar).

## 9. Funções que chamam outras funções
Uma função pode usar outras. É assim que se constroem programas grandes.

    função quadrado(x):
        retorne x * x

    função hipotenusa(a, b):
        retorne raiz(quadrado(a) + quadrado(b))

    escreva hipotenusa(3, 4)

Passo a passo: quadrado(3) = 9; quadrado(4) = 16; 9 + 16 = 25; raiz(25) = 5. Mostra **5**.

## 10. Funções prontas das linguagens
Você não precisa escrever tudo. As linguagens trazem bibliotecas com funções prontas:
- matemática: raiz, potência, valor absoluto, arredondamento (Math.sqrt, Math.pow, Math.abs, Math.round em Java);
- textos: tamanho, maiúsculas, buscar trecho (length, toUpperCase);
- aleatório: sortear números;
- data e hora.

Saber **procurar e usar a documentação** é uma habilidade básica de programador.

## 11. Exemplos resolvidos
### Exemplo 1: par ou ímpar

    função ehPar(n):
        retorne n mod 2 = 0

    se ehPar(7):
        escreva "par"
    senão:
        escreva "ímpar"

ehPar(7) devolve falso (7 mod 2 = 1), e mostra "ímpar". Funções que respondem sim/não costumam ter nomes como ehPar, temSaldo, estaVazio.

### Exemplo 2: maior entre dois números

    função maior(a, b):
        se a > b:
            retorne a
        senão:
            retorne b

    escreva maior(8, 3)
    escreva maior(maior(4, 9), 6)

O primeiro mostra 8. O segundo: maior(4, 9) = 9; maior(9, 6) = 9. Mostra **9**.

### Exemplo 3: média de um vetor

    função media(v):
        soma = 0
        para i de 0 até tamanho(v) - 1:
            soma = soma + v[i]
        retorne soma / tamanho(v)

    escreva media([8, 6, 10])

Soma 24, tamanho 3, média **8**.

### Exemplo 4: fatorial (iterativo)

    função fatorial(n):
        r = 1
        para i de 1 até n:
            r = r * i
        retorne r

    escreva fatorial(5)

Mostra **120**.

### Exemplo 5: o número é primo?

    função ehPrimo(n):
        se n < 2:
            retorne falso
        para d de 2 até n - 1:
            se n mod d = 0:
                retorne falso
        retorne verdadeiro

Repare no uso do **retorne dentro do laço**: encontrou um divisor, já responde "falso" e encerra. ehPrimo(7) percorre todos os d e chega ao final: verdadeiro. ehPrimo(9) encerra em d = 3.

### Exemplo 6: conversão de temperatura

    função celsiusParaF(c):
        retorne c * 9 / 5 + 32

    escreva celsiusParaF(100)

Mostra **212**.

## 12. Teste de mesa com funções
**Execução:** f(g(2)), com

    função g(x):
        retorne x + 3
    função f(y):
        retorne y * y

1. Resolve-se primeiro o que está **dentro**: g(2) = 5.
2. Depois f(5) = 25.

Mostra 25. Em f(g(2)), a função de dentro é chamada primeiro, como nos parênteses de uma conta.

## 13. Erros comuns
1. **Esquecer o retorne**: a função devolve nada (ou um valor vazio) e o resultado fica errado.
2. **Usar na chamada a quantidade errada de argumentos.**
3. **Passar argumentos na ordem trocada.**
4. **Usar uma variável local fora da função** (erro de escopo).
5. **Esperar que a função altere um número passado** (passagem por valor).
6. **Colocar código depois do retorne**, que nunca será executado.
7. **Funções que fazem de tudo**: uma função deve fazer **uma coisa só**.
8. **Nomes ruins**: prefira calculaMedia a func1.

## 14. Boas práticas
- **Um objetivo por função.** Se você usa "e" para descrever o que ela faz ("lê os dados e calcula e imprime"), divida.
- **Nomes que são verbos** (calcula, ordena, busca) ou perguntas (ehPar).
- **Poucos parâmetros** (até 3 ou 4).
- **Evite variáveis globais.**
- **Funções curtas**, que cabem na tela.

## 15. Resumo
- **Função** é um bloco de código com nome, escrito uma vez e chamado várias vezes.
- **Parâmetros** recebem os **argumentos** da chamada; **retorne** devolve o resultado e encerra a função.
- Procedimentos (void) fazem algo sem devolver valor.
- **Escopo**: variáveis locais só existem dentro da função; globais existem fora, mas devem ser evitadas.
- **Por valor**: cópia, original intacto (tipos simples). **Por referência**: o original pode mudar (vetores e objetos).
- Funções podem chamar outras funções; em f(g(x)), g roda primeiro.`},
"nucleo6_8":{q:[["O que é indispensável em uma função recursiva para que ela termine?", ["Um laço para", "Um caso base", "Duas variáveis"], 1, "O caso base é a situação simples resolvida diretamente, que encerra as chamadas."], ["Qual o valor de fatorial(4)?", ["10", "24", "16"], 1, "4 x 3 x 2 x 1 = 24."], ["O que acontece com uma função recursiva sem caso base?", ["Devolve zero", "Estouro de pilha (as chamadas nunca param)", "Roda uma única vez"], 1, "As chamadas se acumulam na pilha até a memória acabar."], ["Qual a saída?\n    função f(n):\n        se n = 0:\n            retorne 0\n        retorne n + f(n - 1)\n    escreva f(4)", ["4", "10", "24"], 1, "4 + 3 + 2 + 1 + 0 = 10."], ["Qual o valor de fib(5), com fib(0)=0 e fib(1)=1?", ["3", "5", "8"], 1, "fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5."], ["Qual a saída?\n    procedimento b(n):\n        se n > 0:\n            b(n - 1)\n            escreva n\n    b(3)", ["3 2 1", "1 2 3", "3 3 3"], 1, "O escreva fica depois da chamada recursiva, então só acontece na volta, e a ordem aparece invertida: 1, 2, 3."], ["A pilha de execução funciona segundo qual princípio?", ["FIFO (primeiro a entrar, primeiro a sair)", "LIFO (último a entrar, primeiro a sair)", "Aleatório"], 1, "Como uma pilha de pratos: a última chamada feita é a primeira a terminar."], ["Por que o Fibonacci recursivo simples é lento?", ["Porque usa laços demais", "Porque recalcula os mesmos valores muitas vezes", "Porque não tem caso base"], 1, "fib(2), fib(3) etc. são recalculados repetidamente, e o número de chamadas cresce exponencialmente."], ["Qual o valor de potencia(3, 2), com potencia(x, 0) = 1 e potencia(x, n) = x * potencia(x, n - 1)?", ["6", "9", "8"], 1, "3 * potencia(3, 1) = 3 * 3 * potencia(3, 0) = 3 * 3 * 1 = 9."], ["Qual o número mínimo de movimentos para resolver a Torre de Hanói com 3 discos?", ["6", "7", "8"], 1, "2 elevado a 3 menos 1 = 7."]],e:[["Faça o teste de mesa de fatorial(5) e mostre a ordem das multiplicações.", "fatorial(5) = 5 * fatorial(4); fatorial(4) = 4 * fatorial(3); fatorial(3) = 3 * fatorial(2); fatorial(2) = 2 * fatorial(1); fatorial(1) = 1 * fatorial(0); fatorial(0) = 1. Voltando: 1, depois 1 x 1 = 1, 2 x 1 = 2, 3 x 2 = 6, 4 x 6 = 24 e **5 x 24 = 120**."], ["Escreva uma função recursiva **somaDigitos(n)** que devolva a soma dos dígitos de n (somaDigitos(482) = 14).", "    função somaDigitos(n):\n        se n = 0:\n            retorne 0\n        retorne n mod 10 + somaDigitos(n div 10)\n\nsomaDigitos(482) = 2 + somaDigitos(48) = 2 + 8 + somaDigitos(4) = 2 + 8 + 4 + somaDigitos(0) = **14**. O caso base é n = 0 e o problema diminui a cada chamada (n div 10)."], ["Escreva uma função recursiva **potencia(x, n)** e faça o teste de mesa para potencia(2, 4).", "    função potencia(x, n):\n        se n = 0:\n            retorne 1\n        retorne x * potencia(x, n - 1)\n\npotencia(2, 4) = 2 * potencia(2, 3) = 2 * 2 * potencia(2, 2) = 2 * 2 * 2 * potencia(2, 1) = 2 * 2 * 2 * 2 * potencia(2, 0) = 2 * 2 * 2 * 2 * 1 = **16**."], ["O que mostra?\n    procedimento p(n):\n        se n > 0:\n            escreva n\n            p(n - 1)\n            escreva n\n    p(2)", "p(2): escreve 2; chama p(1): escreve 1; chama p(0) (nada); escreve 1 (de p(1)); volta; escreve 2 (de p(2)). Saída: **2, 1, 1, 2**."], ["Esta função tem um erro. Qual?\n    função contagem(n):\n        se n = 0:\n            retorne 0\n        retorne 1 + contagem(n + 1)", "O passo recursivo **aumenta** n (n + 1) em vez de diminuir, então **nunca chega ao caso base** (n = 0). Gera estouro de pilha. O certo é contagem(n - 1)."], ["Escreva uma função recursiva **maxVet(v, i)** que devolva o maior elemento de v a partir da posição i.", "    função maxVet(v, i):\n        se i = tamanho(v) - 1:\n            retorne v[i]\n        m = maxVet(v, i + 1)\n        se v[i] > m:\n            retorne v[i]\n        retorne m\n\nO caso base é o último elemento. Para [4, 9, 2], maxVet(v, 2) = 2; maxVet(v, 1) = 9; maxVet(v, 0) = 9."], ["Calcule fib(6) escrevendo os valores de fib(0) até fib(6).", "fib(0)=0, fib(1)=1, fib(2)=1, fib(3)=2, fib(4)=3, fib(5)=5, fib(6)=**8**."], ["Quantos movimentos são necessários na Torre de Hanói com 5 discos?", "2^5 - 1 = 32 - 1 = **31** movimentos."], ["Reescreva soma(n) (soma de 1 até n) usando um laço, e diga qual versão gasta menos memória.", "    função soma(n):\n        s = 0\n        para i de 1 até n:\n            s = s + i\n        retorne s\n\nA versão com laço gasta menos memória, pois usa só algumas variáveis. A recursiva empilha n chamadas."]],b:`## Antes de começar
Você já viu uma foto dentro de uma foto, ou duas bonecas russas, uma dentro da outra? Já ficou entre dois espelhos e viu o reflexo se repetindo sem parar? Esse tipo de "algo que contém uma versão menor de si mesmo" é a **recursão**.

Em programação, **recursão é quando uma função chama a si mesma** para resolver uma versão **menor** do mesmo problema. À primeira vista parece estranho ("como uma função pode se chamar?"), e muita gente trava aqui. A boa notícia: depois que você entende, é uma das ferramentas mais elegantes que existem, e cai em praticamente toda prova de programação.

Ao final desta aula você será capaz de:
- explicar o que é recursão e quando ela termina;
- identificar o **caso base** e o **passo recursivo**;
- executar funções recursivas no papel;
- entender a pilha de execução e o estouro de pilha;
- comparar recursão e iteração;
- reconhecer problemas clássicos: fatorial, Fibonacci, soma, potência, torre de Hanói.

## 1. A intuição com exemplos do dia a dia
### As bonecas russas
Para saber quantas bonecas há dentro de uma matrioska, você abre a maior e olha: "uma boneca (esta) mais quantas houver dentro". Abre a próxima, e repete o raciocínio. Para quando abre uma boneca **maciça**, sem nada dentro. Essa última é o **caso base**.

### A fila
Você está em uma fila e quer saber sua posição. Em vez de contar, você pergunta à pessoa da frente: "qual a sua posição?". Ela pergunta à da frente dela. E assim por diante, até o primeiro da fila, que responde "1". Aí cada um soma 1 e repassa a resposta de volta: 2, 3, 4... até você. O primeiro da fila é o caso base. As perguntas em cadeia são os passos recursivos.

### A busca no dicionário
Para achar uma palavra: abra no meio; se a palavra vem antes, repita a busca na primeira metade; se vem depois, na segunda. Cada passo resolve o **mesmo problema em um pedaço menor**.

## 2. As duas partes de toda recursão
**Toda função recursiva precisa de:**
1. **Caso base**: a situação mais simples, que o computador resolve **direto**, sem chamar a si mesmo. É o que **encerra** a recursão.
2. **Passo recursivo**: a chamada a si mesma, com um problema **menor**, **caminhando em direção ao caso base**.

Se faltar o caso base, a função se chama para sempre (na prática, até a memória estourar). Se o passo recursivo não se aproximar do caso base, acontece o mesmo.

**Analogia: a escada.** Para descer uma escada de 10 degraus, você pode pensar: "descer 10 degraus é descer 1 e depois descer 9 degraus". Isso é o passo recursivo. "Descer 0 degraus é já estar embaixo" é o caso base.

## 3. O primeiro exemplo: contagem regressiva
    procedimento contagem(n):
        se n = 0:
            escreva "Fim!"
        senão:
            escreva n
            contagem(n - 1)

    contagem(3)

Execução passo a passo:
1. contagem(3): n = 3, não é 0. Mostra 3. Chama contagem(2).
2. contagem(2): mostra 2. Chama contagem(1).
3. contagem(1): mostra 1. Chama contagem(0).
4. contagem(0): é o caso base. Mostra "Fim!" e **não chama mais ninguém**.
5. As chamadas voltam e terminam.

Saída: 3, 2, 1, Fim!

Observe que n **diminui** a cada chamada: 3, 2, 1, 0. Está sempre se aproximando do caso base.

## 4. O exemplo clássico: fatorial
O **fatorial** de n, escrito n!, é o produto de todos os inteiros de 1 até n. Por definição, 0! = 1.
- 5! = 5 x 4 x 3 x 2 x 1 = 120.
- 4! = 4 x 3 x 2 x 1 = 24.

Repare que 5! = 5 x **4!**. Em geral, **n! = n x (n - 1)!**. O fatorial é definido em termos de si mesmo, o que sugere uma função recursiva.

    função fatorial(n):
        se n = 0:
            retorne 1
        retorne n * fatorial(n - 1)

- **Caso base:** n = 0 devolve 1.
- **Passo recursivo:** n x fatorial(n - 1).

### Execução de fatorial(3), passo a passo
**Indo (as chamadas descem):**
- fatorial(3) precisa calcular 3 * fatorial(2). **Espera.**
- fatorial(2) precisa de 2 * fatorial(1). **Espera.**
- fatorial(1) precisa de 1 * fatorial(0). **Espera.**
- fatorial(0) é o caso base: devolve **1**.

**Voltando (as respostas sobem):**
- fatorial(1) = 1 * 1 = 1.
- fatorial(2) = 2 * 1 = 2.
- fatorial(3) = 3 * 2 = **6**.

| chamada | situação | devolve |
|---|---|---|
| fatorial(3) | espera fatorial(2) | 3 x 2 = 6 |
| fatorial(2) | espera fatorial(1) | 2 x 1 = 2 |
| fatorial(1) | espera fatorial(0) | 1 x 1 = 1 |
| fatorial(0) | caso base | 1 |

**A chave para entender:** cada chamada tem suas **próprias variáveis** (o seu n). Elas **ficam esperando** a chamada seguinte responder, e só então continuam a conta que deixaram pela metade.

## 5. A pilha de execução
O computador controla as chamadas usando uma **pilha**, a **pilha de execução** (call stack).

**Analogia: a pilha de pratos.** Você só pode colocar um prato novo **no topo**, e só pode retirar o **do topo**. O último que entrou é o primeiro a sair (princípio **LIFO**: last in, first out).

Em fatorial(3):
1. Entra fatorial(3) na pilha.
2. Entra fatorial(2) por cima.
3. Entra fatorial(1).
4. Entra fatorial(0), no topo.
5. fatorial(0) termina e **sai** da pilha, devolvendo 1.
6. fatorial(1) volta a executar com esse 1, termina e sai.
7. E assim por diante, até esvaziar.

Cada chamada ocupa **memória**. A pilha tem tamanho limitado.

### Estouro de pilha (stack overflow)
Sem caso base, ou com um caso base que nunca é alcançado, as chamadas **não param**. A pilha enche e o programa quebra: **estouro de pilha**. Em Java: StackOverflowError.

    função errada(n):
        retorne n * errada(n - 1)

Esta função não tem caso base. errada(3) chama errada(2), errada(1), errada(0), errada(-1)... para sempre.

## 6. Soma de 1 até n, recursivamente
Raciocínio: a soma de 1 a n é n mais a soma de 1 a n - 1. O caso base é a soma até 0, que vale 0.

    função soma(n):
        se n = 0:
            retorne 0
        retorne n + soma(n - 1)

soma(4) = 4 + soma(3) = 4 + 3 + soma(2) = 4 + 3 + 2 + soma(1) = 4 + 3 + 2 + 1 + soma(0) = 10.

**Como pensar em recursão:** não tente acompanhar mentalmente todas as chamadas ao mesmo tempo. **Confie** que a chamada menor devolve a resposta certa e pergunte: "se eu soubesse a soma até n - 1, como obteria a soma até n?" Basta somar n. Essa é a chamada "**fé recursiva**".

## 7. Potência
x elevado a n: x^n = x * x^(n-1). Caso base: x^0 = 1.

    função potencia(x, n):
        se n = 0:
            retorne 1
        retorne x * potencia(x, n - 1)

potencia(2, 3) = 2 * potencia(2, 2) = 2 * 2 * potencia(2, 1) = 2 * 2 * 2 * potencia(2, 0) = 2 * 2 * 2 * 1 = **8**.

## 8. Fibonacci recursivo
A sequência 0, 1, 1, 2, 3, 5, 8, 13... em que cada termo é a soma dos dois anteriores.

    função fib(n):
        se n <= 1:
            retorne n
        retorne fib(n - 1) + fib(n - 2)

Aqui há **dois casos base** (n = 0 devolve 0, n = 1 devolve 1) e o passo recursivo faz **duas chamadas**.

### Execução de fib(4)
fib(4) = fib(3) + fib(2).
- fib(3) = fib(2) + fib(1).
- fib(2) = fib(1) + fib(0) = 1 + 0 = 1.
- Então fib(3) = 1 + 1 = 2.
- fib(2), de novo, = 1.
- fib(4) = 2 + 1 = **3**.

A "árvore" das chamadas:

    fib(4)
    ├── fib(3)
    │   ├── fib(2)
    │   │   ├── fib(1) = 1
    │   │   └── fib(0) = 0
    │   └── fib(1) = 1
    └── fib(2)
        ├── fib(1) = 1
        └── fib(0) = 0

### O problema da lentidão
Repare que fib(2) foi calculado **duas vezes**. Para n grande, os mesmos valores são recalculados **milhares de vezes**. O número de chamadas **cresce de forma exponencial** (cerca de 1,6 elevado a n). fib(40) já leva um tempo perceptível; fib(100) levaria séculos. Existem soluções: o laço (iterativo), ou a **memoização** (guardar os resultados já calculados em um vetor ou tabela para não repetir).

## 9. Recursão x iteração
Tudo o que se faz com recursão pode ser feito com **laço** (iteração), e vice-versa.

| | recursão | iteração (laço) |
|---|---|---|
| código | mais curto e elegante em certos problemas | mais longo, mas direto |
| memória | usa a pilha (uma chamada por nível) | pouca memória |
| velocidade | mais lenta (custo das chamadas) | mais rápida |
| risco | estouro de pilha | laço infinito |
| ideal para | árvores, divisão e conquista, backtracking | contagens, somas, percursos simples |

**Regra prática:** se o problema é naturalmente "recursivo" (uma árvore, um problema dividido em subproblemas iguais), recursão é bela. Se é um percurso simples, prefira o laço.

## 10. Recursão sobre vetores
Somar os elementos de um vetor a partir da posição i:

    função somaVet(v, i):
        se i = tamanho(v):
            retorne 0
        retorne v[i] + somaVet(v, i + 1)

    escreva somaVet([4, 7, 1], 0)

- somaVet(v, 0) = 4 + somaVet(v, 1).
- somaVet(v, 1) = 7 + somaVet(v, 2).
- somaVet(v, 2) = 1 + somaVet(v, 3).
- somaVet(v, 3): i = 3 = tamanho. Caso base: 0.
- Voltando: 1 + 0 = 1; 7 + 1 = 8; 4 + 8 = **12**.

## 11. Busca binária recursiva (a ideia)
Em um vetor **já ordenado**, para achar um valor: compare com o elemento do meio. Se for igual, achou. Se o valor procurado for menor, busque na metade esquerda; se for maior, na direita. A cada passo, o problema **cai pela metade**.

    função busca(v, x, ini, fim):
        se ini > fim:
            retorne -1
        meio = (ini + fim) div 2
        se v[meio] = x:
            retorne meio
        se x < v[meio]:
            retorne busca(v, x, ini, meio - 1)
        retorne busca(v, x, meio + 1, fim)

Para v = [2, 5, 8, 12, 16, 23] e x = 12: ini = 0 e fim = 5, meio = 2 (valor 8); 12 > 8, busca em [3, 5]: meio = 4 (valor 16); 12 < 16, busca em [3, 3]: meio = 3 (valor 12). **Achou, posição 3**, em três passos. Com um milhão de elementos, bastam cerca de 20 passos.

## 12. A Torre de Hanói (para curiosos)
Três hastes e discos de tamanhos diferentes empilhados na primeira, do maior (embaixo) ao menor (em cima). O objetivo é levar todos à terceira haste, movendo **um disco por vez** e **nunca colocando um disco maior sobre um menor**.

A solução recursiva é bela: para mover n discos de A para C usando B como apoio:
1. Mova n - 1 discos de A para B.
2. Mova o maior disco de A para C.
3. Mova n - 1 discos de B para C.

O número mínimo de movimentos é **2^n - 1**: 1 disco, 1 movimento; 2 discos, 3; 3 discos, 7; 10 discos, 1.023.

## 13. Como escrever uma função recursiva (método)
1. **Defina o problema** em termos de um subproblema **menor do mesmo tipo**.
2. Identifique o **caso base**: o menor caso, resolvido direto.
3. Escreva o **passo recursivo**: como a resposta do problema segue da resposta do subproblema.
4. **Confira** que cada chamada **se aproxima** do caso base.
5. **Teste** com o menor valor (0, 1) e com um valor pequeno qualquer (3, 4), fazendo o teste de mesa.

## 14. Erros comuns
1. **Esquecer o caso base** (estouro de pilha).
2. **Caso base errado ou inalcançável** (por exemplo, esperar n = 0 e chamar com n + 1).
3. **O passo recursivo não diminui o problema.**
4. **Esquecer o retorne** na chamada recursiva (a função devolve vazio).
5. **Trocar a ordem de ações**: mostrar antes ou depois da chamada recursiva muda a saída.
6. **Usar recursão onde um laço bastava**, gastando memória à toa.

### Um detalhe que cai em prova: a ordem do escreva
Compare:

    procedimento a(n):               procedimento b(n):
        se n > 0:                        se n > 0:
            escreva n                        b(n - 1)
            a(n - 1)                         escreva n

a(3) mostra **3, 2, 1** (escreve antes de chamar). b(3) mostra **1, 2, 3** (escreve depois de voltar). Em b, o n = 3 só é escrito quando as chamadas menores já terminaram: a "volta" da recursão escreve na ordem inversa.

## 15. Resumo
- **Recursão** é uma função que chama a si mesma para resolver um problema **menor** do mesmo tipo.
- Toda recursão tem **caso base** (para) e **passo recursivo** (se aproxima do caso base).
- As chamadas ficam em uma **pilha**; sem caso base ocorre **estouro de pilha**.
- Fatorial: n! = n x (n-1)!, com 0! = 1. Fibonacci: fib(n) = fib(n-1) + fib(n-2), com dois casos base, mas é lento sem memoização.
- Recursão e laço são equivalentes; recursão é elegante, mas gasta mais memória.
- Para entender uma recursão no papel: desça até o caso base e depois volte resolvendo.`},
"nucleo7_0":{q:[["O que o compilador javac gera a partir de um arquivo .java?", ["Código de máquina específico do sistema", "Bytecode em um arquivo .class", "Um arquivo executável .exe"], 1, "O javac produz bytecode (.class), que é executado pela JVM. É isso que torna o Java portável."], ["Qual sigla representa o pacote necessário para DESENVOLVER programas em Java (inclui o compilador)?", ["JVM", "JRE", "JDK"], 2, "O JDK inclui o JRE e as ferramentas de desenvolvimento, como o javac."], ["Qual a assinatura correta do método principal de um programa Java?", ["public static void main(String[] args)", "public void main(String args)", "static int main()"], 0, "A JVM procura exatamente esta assinatura: public, static, void, main, com um vetor de String."], ["Um arquivo contém 'public class Contas'. Qual deve ser o nome do arquivo?", ["contas.java", "Contas.java", "Main.java"], 1, "Uma classe pública deve estar em um arquivo com o mesmo nome, respeitando maiúsculas e minúsculas."], ["O que será mostrado por System.out.println(\"Soma: \" + 2 + 3);?", ["Soma: 5", "Soma: 23", "Erro de compilação"], 1, "Como o texto vem primeiro, o + concatena em sequência: 'Soma: 2' e depois 'Soma: 23'."], ["Qual a diferença entre print e println?", ["println pula para a linha seguinte depois de escrever", "print formata números", "println só mostra números"], 0, "println escreve e quebra a linha; print escreve sem quebrar."], ["Qual característica do Java é responsável por liberar a memória dos objetos que não são mais usados?", ["Compilador JIT", "Coletor de lixo (garbage collector)", "Bytecode"], 1, "O garbage collector libera automaticamente a memória de objetos sem referências."], ["Qual destes é um erro de sintaxe em Java?", ["Esquecer o ponto e vírgula no fim de um comando", "Dividir um número por zero", "Usar o operador errado na conta"], 0, "Faltar o ; impede a compilação (sintaxe). Dividir por zero é erro de execução e operador errado é erro de lógica."], ["O que significa 'static' no método main?", ["O método não retorna valor", "O método pertence à classe e pode ser chamado sem criar um objeto", "O método é privado"], 1, "Sendo static, a JVM pode chamar main sem instanciar a classe."], ["O que faz a sequência \\n dentro de um texto em Java?", ["Insere uma tabulação", "Insere uma quebra de linha", "Insere aspas"], 1, "\\n é a quebra de linha. A tabulação é \\t."]],e:[["Escreva um programa Java que mostre seu nome, sua cidade e seu curso, cada um em uma linha.", "    public class Apresentacao {\n        public static void main(String[] args) {\n            System.out.println(\"Nome: Ana\");\n            System.out.println(\"Cidade: Nova Friburgo\");\n            System.out.println(\"Curso: Ciência da Computação\");\n        }\n    }\n\nSalve em Apresentacao.java, compile com javac Apresentacao.java e execute com java Apresentacao."], ["Este programa não compila. Aponte os três erros.\n    public class teste {\n        public static void main(String[] args) {\n            system.out.println(\"Oi\")\n        }\n    }", "1) **system** deve ser **System** (maiúscula). 2) Falta o **;** no fim do println. 3) A classe se chama **teste**: por convenção deve ser Teste, e o arquivo precisa ter o mesmo nome da classe pública (teste.java). Corrigido: public class Teste ... System.out.println(\"Oi\"); salvo em Teste.java."], ["O que o programa mostra?\n    System.out.print(\"A\");\n    System.out.print(\"B\");\n    System.out.println(\"C\");\n    System.out.println(\"D\");", "Os três primeiros comandos escrevem na mesma linha, e println(\"C\") pula a linha. Depois D vem na linha seguinte.\n\n    ABC\n    D"], ["O que mostra: System.out.println(1 + 2 + \"3\" + 4 + 5);", "Da esquerda para a direita: 1 + 2 = 3 (soma de números); 3 + \"3\" = \"33\" (vira texto); \"33\" + 4 = \"334\"; \"334\" + 5 = \"3345\". Mostra **3345**."], ["Escreva um programa que mostre uma 'moldura' com tabulações e aspas:\n    Produto:  \"Caneta\"\n    Preço:    R$ 2,50", "    public class Moldura {\n        public static void main(String[] args) {\n            System.out.println(\"Produto:\\t\\\"Caneta\\\"\");\n            System.out.println(\"Preço:\\tR$ 2,50\");\n        }\n    }\n\nO \\t insere a tabulação e \\\" insere aspas dentro do texto."], ["Explique com suas palavras por que um programa Java compilado no Windows roda também no Linux.", "Porque o compilador não gera código de máquina de um sistema específico, e sim **bytecode**, que é igual em qualquer sistema. Cada sistema tem a sua **JVM**, que traduz o bytecode para as instruções daquele computador. O mesmo .class roda em qualquer lugar que tenha uma JVM."], ["Use printf para mostrar o valor 3.14159 com duas casas decimais e o texto 'Pi'.", "    System.out.printf(\"%s = %.2f%n\", \"Pi\", 3.14159);\n\nMostra: Pi = 3,14 (ou 3.14, conforme a configuração regional)."]],b:`## Antes de começar
Você já aprendeu a **pensar como programador**: variáveis, decisões, repetições, vetores, funções e recursão, tudo em pseudocódigo. Agora vamos aprender a **escrever esses mesmos algoritmos em uma linguagem de verdade**: o **Java**. É a linguagem mais cobrada nos concursos de TI do Judiciário, e é a que o TRF-2 exige explicitamente (junto com o ecossistema Spring, JPA e Hibernate).

A boa notícia: **você já sabe a lógica**. O que muda é a escrita, que tem regras rígidas de sintaxe. Pense assim: você já sabe dirigir; agora vai aprender a dirigir um carro específico, com seu painel e suas manias.

Esta primeira aula é a porta de entrada. Ao final você será capaz de:
- explicar o que é Java e como um programa Java é executado (compilador, bytecode e JVM);
- distinguir JDK, JRE e JVM;
- escrever, compilar e executar o primeiro programa;
- entender cada linha do clássico "Olá, mundo";
- usar System.out.println, comentários e caracteres especiais.

## 1. O que é Java
**Java** é uma linguagem de programação criada na década de 1990 por James Gosling e sua equipe na **Sun Microsystems**, lançada em 1995. Hoje pertence à **Oracle**. Suas características principais (que caem em prova):

- **Orientada a objetos:** o programa é organizado em classes e objetos (veremos nas próximas aulas).
- **Portável:** o mesmo programa roda em Windows, Linux, macOS, sem alterar o código. O lema histórico é "**escreva uma vez, rode em qualquer lugar**" (write once, run anywhere).
- **Fortemente tipada:** toda variável tem um tipo declarado, e o compilador verifica se você os usa corretamente.
- **Compilada e interpretada** ao mesmo tempo (já explicamos como).
- **Gerenciamento automático de memória:** o **coletor de lixo** (garbage collector) libera a memória de objetos que ninguém mais usa. Em C, o programador faz isso à mão, e erra com frequência.
- **Segura e robusta:** não há acesso direto à memória por ponteiros, o que evita uma classe inteira de erros.
- **Multithread:** suporta a execução de várias tarefas ao mesmo tempo.
- **Enorme ecossistema:** bibliotecas e frameworks para quase tudo (web, bancos de dados, Android, sistemas corporativos). O Judiciário brasileiro (PJe, PDPJ-Br) roda, em grande parte, em Java.

## 2. Como um programa Java é executado
Esta é a pergunta mais clássica de prova sobre Java. Existem três etapas.

**Analogia: a tradução de um livro.** Você escreve um livro em português (o código-fonte). Um tradutor (o **compilador**) o traduz para uma língua universal, o **esperanto** (o **bytecode**). Em cada país há um intérprete (a **JVM**) que entende esperanto e fala a língua local. O mesmo livro em esperanto serve para todos os países.

### Passo a passo
1. **Você escreve** o código-fonte em um arquivo de texto com extensão **.java**. Exemplo: Ola.java.
2. O **compilador** (javac) traduz o código para **bytecode**, e grava em um arquivo **.class** (Ola.class). Se houver erro de sintaxe, a compilação **falha** e nada é gerado.
3. A **JVM** (Java Virtual Machine, máquina virtual Java) lê o bytecode e o executa no computador. Dentro dela, o bytecode é interpretado e, nas partes mais usadas, convertido em código de máquina nativo por um recurso chamado **JIT** (Just-In-Time), o que dá velocidade.

    Ola.java  --javac-->  Ola.class (bytecode)  --JVM-->  executa

**Por que isso torna o Java portável?** O bytecode é o mesmo em qualquer sistema. O que muda é a **JVM**: existe uma para Windows, outra para Linux, outra para macOS, cada uma traduzindo o bytecode para o sistema onde roda.

### JDK, JRE e JVM
Três siglas que sempre confundem:

| sigla | nome | o que é |
|---|---|---|
| **JVM** | Java Virtual Machine | executa o bytecode |
| **JRE** | Java Runtime Environment | JVM mais as bibliotecas básicas; serve para **rodar** programas |
| **JDK** | Java Development Kit | JRE mais as ferramentas de desenvolvimento (como o compilador javac); serve para **criar** programas |

Para programar você precisa do **JDK**. Dica de memória: JDK contém JRE, que contém JVM (bonecas russas).

### Versões
Java tem versões numeradas. As de **suporte de longo prazo (LTS)** mais usadas são Java 8, 11, 17 e 21. Para estudar, use a 17 ou a 21. O código desta aula funciona em todas.

## 3. Preparando o ambiente
1. Instale um **JDK** (por exemplo, o OpenJDK ou o Temurin, gratuitos).
2. Opcional, mas recomendado: instale uma **IDE** (ambiente de desenvolvimento), como **IntelliJ IDEA Community**, **Eclipse** ou **VS Code** com a extensão de Java. A IDE destaca erros, completa código e executa com um clique.
3. Para conferir a instalação, abra um terminal e digite: java -version. Deve aparecer a versão.

Se não quiser instalar nada ainda, existem editores online (como o OnlineGDB ou o JDoodle) onde você cola o código e executa no navegador.

## 4. O primeiro programa: "Olá, mundo"
Crie um arquivo chamado **Ola.java** com este conteúdo:

    public class Ola {
        public static void main(String[] args) {
            System.out.println("Olá, mundo!");
        }
    }

Para compilar e executar no terminal:

    javac Ola.java
    java Ola

A saída será: Olá, mundo!

(Nas versões mais novas, também funciona direto: java Ola.java, que compila e executa de uma vez.)

### Entendendo cada linha
Vamos destrinchar, porque cada pedaço tem nome e vai aparecer em provas.

**Linha 1: public class Ola {**
- **class**: declara uma **classe**, a unidade básica de um programa Java. Tudo em Java fica dentro de classes.
- **Ola**: o **nome** da classe. Por convenção, começa com **letra maiúscula**.
- **public**: modificador de acesso. Significa que a classe é visível para todos.
- **{ ... }**: as chaves delimitam o **bloco** da classe.
- **Regra importante:** uma classe pública **precisa estar em um arquivo com o mesmo nome**: classe Ola, arquivo Ola.java. Maiúsculas e minúsculas contam.

**Linha 2: public static void main(String[] args) {**
É o **método principal**, o ponto de partida do programa. Quando você manda executar, a JVM procura **exatamente esta assinatura** e começa por ali.
- **public**: precisa ser visível para a JVM chamá-lo.
- **static**: pertence à classe, e não a um objeto. Assim, a JVM pode chamá-lo sem criar nenhum objeto antes.
- **void**: **não devolve valor** (equivale ao "procedimento" do pseudocódigo).
- **main**: o nome fixo do método.
- **String[] args**: um **vetor de textos** que recebe argumentos passados na linha de comando.

**Linha 3: System.out.println("Olá, mundo!");**
- **System.out** é a saída padrão (a tela).
- **println** (print line) escreve o texto e **pula para a próxima linha**.
- O texto vai **entre aspas duplas**.
- A linha termina com **ponto e vírgula (;)**.

### Regras de sintaxe que você precisa gravar
1. **Todo comando termina com ponto e vírgula (;)**. Esquecê-lo é o erro de sintaxe mais frequente.
2. **Blocos ficam entre chaves { }**, e toda chave que abre precisa fechar.
3. Java **diferencia maiúsculas de minúsculas**: Main é diferente de main; System é diferente de system.
4. **Strings usam aspas duplas** ("texto"). Aspas simples são para um único caractere ('A').
5. A indentação (recuo) não é obrigatória, mas é **fundamental** para a legibilidade.

## 5. Mostrando informações na tela
Há três formas principais:

    System.out.println("Linha 1");
    System.out.print("Sem ");
    System.out.print("pular linha");
    System.out.println();
    System.out.printf("Total: %d itens, média %.2f%n", 5, 7.456);

Saída:

    Linha 1
    Sem pular linha
    Total: 5 itens, média 7,46

- **println**: escreve e **pula linha**.
- **print**: escreve e **não pula linha**.
- **printf**: escreve com **formatação**. %d é um inteiro, %.2f é um real com 2 casas decimais, %s é um texto, %n é a quebra de linha. (O ponto ou a vírgula decimal depende da configuração regional do computador.)

### Juntando textos e valores
O operador **+** com texto faz **concatenação**:

    System.out.println("Idade: " + 17);
    System.out.println("Soma: " + (2 + 3));
    System.out.println("Soma: " + 2 + 3);

Saídas: Idade: 17; Soma: 5; e a terceira dá **Soma: 23**! Como o texto vem primeiro, o + vira concatenação a cada passo: "Soma: " + 2 vira "Soma: 2", e depois + 3 vira "Soma: 23". Os **parênteses** resolvem.

### Caracteres especiais (escape)
A barra invertida cria caracteres especiais dentro de textos:

| sequência | significa |
|---|---|
| \\n | nova linha |
| \\t | tabulação (recuo) |
| \\" | aspas duplas dentro do texto |
| \\\\ | uma barra invertida |

Exemplo: System.out.println("Ele disse: \\"Oi\\"\\nTchau"); mostra duas linhas: Ele disse: "Oi" e depois Tchau.

## 6. Comentários
Comentários são **anotações para humanos**; o compilador os ignora.

    // comentário de uma linha

    /* comentário de
       várias linhas */

    /** Comentário de documentação (Javadoc).
        Descreve a classe ou o método. */

Use comentários para explicar o **porquê** do código, e não o óbvio.

## 7. Estrutura de um programa Java (visão geral)
Um programa maior é um conjunto de **pacotes**, que reúnem **classes**, que têm **atributos** (dados) e **métodos** (ações). Um arquivo pode começar com a declaração de pacote e importações:

    package br.jus.exemplo;

    import java.util.Scanner;

    public class Programa { ... }

- **package**: o "endereço" da classe, como uma pasta.
- **import**: traz classes de outros pacotes para usar. O pacote java.lang (onde mora System e String) é importado automaticamente.

## 8. Exemplo completo e comentado
Um programa que mostra uma ficha:

    public class Ficha {
        public static void main(String[] args) {
            // Dados da pessoa
            String nome = "Maria";
            int idade = 20;
            double altura = 1.62;

            System.out.println("Nome: " + nome);
            System.out.println("Idade: " + idade + " anos");
            System.out.printf("Altura: %.2f m%n", altura);
        }
    }

Saída:

    Nome: Maria
    Idade: 20 anos
    Altura: 1,62 m

Cada variável tem o **tipo declarado** antes do nome: String, int, double. Veremos isso em detalhes na próxima aula.

## 9. Tipos de erro em Java
- **Erro de compilação (sintaxe):** o javac recusa o código. Exemplos: faltou o ponto e vírgula, nome de classe diferente do arquivo, aspas não fechadas. A mensagem diz a **linha**.
- **Erro de execução (exceção):** o programa compila, mas quebra ao rodar. Exemplo: dividir por zero, acessar posição inexistente de um vetor.
- **Erro de lógica:** roda sem reclamar, mas faz a coisa errada.

Leia sempre a mensagem de erro **de cima para baixo**: o primeiro erro costuma ser o verdadeiro, e os seguintes são consequência dele.

### Erros típicos de quem está começando
1. Esquecer o ; no final do comando.
2. Escrever System com letra minúscula (system.out...).
3. Esquecer de fechar uma chave ou as aspas.
4. Nome da classe diferente do nome do arquivo.
5. Escrever Main(String[] args) sem o static, ou com o nome errado.
6. Usar aspas simples em um texto longo ('Olá') em vez de duplas.

## 10. Resumo
- Java é orientada a objetos, portável, fortemente tipada e tem coleta automática de lixo.
- O código-fonte (.java) é compilado pelo **javac** em **bytecode** (.class), executado pela **JVM**.
- **JDK** (desenvolver) contém **JRE** (rodar), que contém **JVM**.
- Todo programa começa no método **public static void main(String[] args)**.
- Comandos terminam em **;**; blocos usam **{ }**; Java diferencia maiúsculas de minúsculas.
- **println** pula linha; **print** não; **printf** formata.
- O + com texto concatena; use parênteses para somar antes.
- Comentários: //, /* */ e /** */.`},
"nucleo7_1":{q:[["Qual é o tipo primitivo adequado para guardar o valor 3000000000 (3 bilhões)?", ["int", "long", "short"], 1, "int vai até cerca de 2,1 bilhões. Para 3 bilhões é preciso long (e o literal exige o sufixo L)."], ["Qual o valor de x depois de 'int x = (int) 7.9;'?", ["8", "7", "7.9"], 1, "O cast para int corta a parte decimal, sem arredondar."], ["Quanto vale 7 / 2 em Java, quando os dois números são int?", ["3.5", "3", "4"], 1, "Divisão entre inteiros é inteira."], ["Quais os valores de a, b e x depois de:\n    int x = 5;\n    int a = x++;\n    int b = ++x;", ["a=5, b=7, x=7", "a=6, b=6, x=6", "a=5, b=6, x=7"], 0, "a recebe 5 e depois x vira 6. Em ++x, x vira 7 e b recebe 7."], ["Como comparar corretamente o CONTEÚDO de duas Strings?", ["a == b", "a.equals(b)", "a = b"], 1, "== compara referências; equals compara o conteúdo."], ["Qual declaração está correta para um float?", ["float f = 3.14;", "float f = 3.14f;", "float f = '3.14';"], 1, "Literais reais são double por padrão; para float é necessário o sufixo f."], ["O que a palavra final faz em 'final int N = 10;'?", ["Torna a variável uma constante, que não pode ser alterada", "Encerra o programa", "Torna a variável privada"], 0, "Com final, a variável não pode receber outro valor depois da inicialização."], ["Qual classe permite ler dados do teclado?", ["Math", "Scanner", "System.out"], 1, "Scanner, do pacote java.util, lê a entrada (System.in)."], ["O que Math.pow(2, 3) devolve?", ["8", "8.0", "6"], 1, "pow devolve double: 8.0."], ["Quanto vale 'A' + 1 (char mais int) em uma conta numérica?", ["66", "B", "A1"], 0, "O char 'A' vale 65 como número; 65 + 1 = 66 (do tipo int)."]],e:[["Escreva um programa que leia o **raio** de um círculo (double) e mostre a **área** (use Math.PI).", "    import java.util.Scanner;\n\n    public class Circulo {\n        public static void main(String[] args) {\n            Scanner t = new Scanner(System.in);\n            System.out.print(\"Raio: \");\n            double raio = t.nextDouble();\n            double area = Math.PI * raio * raio;\n            System.out.printf(\"Área: %.2f%n\", area);\n            t.close();\n        }\n    }\n\nPara raio 2, a área é 12,57."], ["Qual o valor de cada variável no final?\n    int a = 10;\n    int b = a++ + 5;\n    int c = ++a * 2;", "a++ usa 10 e depois a vira 11; b = 10 + 5 = 15. ++a faz a virar 12 e usa 12; c = 12 * 2 = 24. Final: **a = 12, b = 15, c = 24**."], ["O que mostra?\n    System.out.println(10 / 4);\n    System.out.println(10 / 4.0);\n    System.out.println(10 % 4);\n    System.out.println((double) 10 / 4);", "**2** (divisão inteira), **2.5**, **2** (resto) e **2.5** (o cast é aplicado ao 10 antes da divisão)."], ["Escreva um programa que leia dois inteiros e mostre a divisão inteira, o resto e a divisão com casas decimais.", "    Scanner t = new Scanner(System.in);\n    int a = t.nextInt();\n    int b = t.nextInt();\n    System.out.println(a / b);\n    System.out.println(a % b);\n    System.out.println((double) a / b);\n\nPara 17 e 5: 3, 2 e 3.4."], ["Por que o código abaixo mostra 'diferentes', embora o conteúdo seja igual?\n    String a = new String(\"java\");\n    String b = new String(\"java\");\n    if (a == b) System.out.println(\"iguais\");\n    else System.out.println(\"diferentes\");", "Porque == compara **referências** (se os dois nomes apontam para o mesmo objeto), e new String cria dois objetos distintos. Para comparar o conteúdo, use a.equals(b)."], ["Qual será o valor de r?\n    int r = 5;\n    r += 3;\n    r *= 2;\n    r -= 4;\n    r %= 5;", "r = 5; r += 3 vira 8; r *= 2 vira 16; r -= 4 vira 12; r %= 5 vira 2. **r = 2**."], ["Converta o texto \"2024\" em número, some 1 e mostre.", "    String s = \"2024\";\n    int ano = Integer.parseInt(s);\n    System.out.println(ano + 1);\n\nMostra 2025. Se s fosse \"abc\", ocorreria NumberFormatException."], ["Escreva um programa que leia o **nome completo** (com espaços) e mostre-o em maiúsculas e quantas letras tem.", "    Scanner t = new Scanner(System.in);\n    String nome = t.nextLine();\n    System.out.println(nome.toUpperCase());\n    System.out.println(nome.length());\n\nUsamos nextLine() porque next() leria só até o primeiro espaço."]],b:`## Antes de começar
Na aula de variáveis (pseudocódigo), você viu que variáveis têm **nome, valor e tipo**. Em Java, o **tipo é obrigatório e declarado**: antes de usar uma variável, você diz que tipo de dado ela guarda. Isso dá segurança, porque o compilador **recusa** programas que misturam tipos de forma errada.

Esta aula traduz para Java tudo o que você aprendeu sobre variáveis, operadores e entrada de dados. Ao final você será capaz de:
- declarar variáveis dos tipos primitivos e de texto;
- conhecer as faixas de valores dos tipos (cobradas em provas);
- usar constantes com final;
- converter tipos (cast);
- aplicar operadores, incluindo ++, += e o operador ternário;
- ler dados do teclado com Scanner;
- usar a classe Math e métodos básicos de String;
- evitar o erro de comparar textos com ==.

## 1. Declarando variáveis
A forma geral é: **tipo nome = valor;**

    int idade = 17;
    double altura = 1.62;
    boolean maior = false;
    char letra = 'A';
    String nome = "Maria";

Também é possível separar a declaração da atribuição:

    int quantidade;      // declara (cria a caixa)
    quantidade = 10;     // atribui o valor

Ou declarar várias do mesmo tipo juntas: int a = 1, b = 2, c = 3;

### Regras importantes
- Você **não pode usar** uma variável local sem antes dar valor a ela. O compilador reclama ("variable might not have been initialized").
- Não é possível declarar duas variáveis com o **mesmo nome** no mesmo bloco.
- Nomes: começam com letra, _ ou $; sem espaços; sem palavras reservadas (class, int, public...). Java é **case sensitive**.
- **Convenção camelCase** para variáveis e métodos (notaFinal, valorTotal); **PascalCase** para classes (ContaBancaria); **MAIUSCULAS_COM_SUBLINHADO** para constantes (TAXA_JUROS).

## 2. Os tipos primitivos
Java tem **8 tipos primitivos**, que guardam valores simples diretamente. Isso é **muito cobrado**.

| tipo | o que guarda | tamanho | faixa / exemplo |
|---|---|---|---|
| byte | inteiro pequeno | 8 bits | de -128 a 127 |
| short | inteiro curto | 16 bits | de -32.768 a 32.767 |
| int | inteiro | 32 bits | cerca de -2,1 bilhões a 2,1 bilhões |
| long | inteiro grande | 64 bits | cerca de -9,2 x 10^18 a 9,2 x 10^18 |
| float | real (precisão simples) | 32 bits | cerca de 7 dígitos de precisão |
| double | real (precisão dupla) | 64 bits | cerca de 15 dígitos de precisão |
| char | um caractere | 16 bits | 'A', '7', '#' |
| boolean | lógico | (1 bit lógico) | true ou false |

**Como lembrar:**
- Os inteiros crescem de tamanho: byte (1 byte), short (2), int (4), long (8).
- O **padrão** para inteiros é **int**; para reais, **double**.
- **boolean** só aceita true ou false (em minúsculas!), e não aceita 0 e 1 como em C.

### Detalhes que caem em prova
- **long** exige o sufixo **L** em literais grandes: long grande = 3000000000L;. Sem o L, o número é tratado como int e **não cabe**.
- **float** exige o sufixo **f**: float preco = 9.99f;. Sem ele, 9.99 é um double, e o compilador reclama de "perda de precisão".
- **char** usa **aspas simples**: 'A'. Por dentro, é um número (código Unicode): 'A' vale 65, 'a' vale 97, '0' vale 48.
- Em um **boolean**, os valores são **true** e **false** (em inglês, minúsculo).

### O que não é primitivo: String
**String** (com S maiúsculo) **não é primitivo**: é uma **classe**, mas com tratamento especial. Textos vão entre **aspas duplas**. Strings são **imutáveis**: uma vez criadas, não mudam (operações geram novas strings).

### Valores padrão
Variáveis **locais** (dentro de métodos) **não têm valor padrão**: é preciso inicializar. Já os **atributos** de uma classe (veremos adiante) têm padrão: 0 para números, false para boolean, '\\u0000' para char e **null** para objetos.

### Tipo var (Java 10 em diante)
O compilador pode **deduzir** o tipo: var x = 10; (é int). Só vale para variáveis locais com valor inicial.

## 3. Constantes: final
Para impedir que um valor mude, usa-se **final**:

    final double PI = 3.14159;
    final int DIAS_NA_SEMANA = 7;
    PI = 3;   // ERRO de compilação: não pode alterar

Constantes são escritas em MAIÚSCULAS por convenção.

## 4. Conversão de tipos (cast)
### Conversão automática (ampliação)
De um tipo **menor** para um **maior**, o Java converte sozinho, sem perda:

    int a = 5;
    double b = a;     // b vale 5.0

A ordem de "tamanho": byte < short < int < long < float < double.

### Conversão explícita (cast, estreitamento)
De um tipo **maior** para um **menor**, é preciso pedir, porque pode haver **perda**:

    double x = 9.99;
    int y = (int) x;   // y vale 9 (a parte decimal é CORTADA)

O (int) é o **cast**. Observe: **corta**, não arredonda. Para arredondar, use Math.round.

### Pegadinhas
- int / int dá int: 7 / 2 vale **3**. Para obter 3,5: 7 / 2.0 ou (double) 7 / 2.
- Cuidado com onde o cast é aplicado: (double) (7 / 2) vale 3.0 (a divisão inteira foi feita antes). Já (double) 7 / 2 vale 3.5.
- **char para int:** int n = 'A'; dá 65. **int para char:** char c = (char) 66; dá 'B'.

### Estouro (overflow)
Um tipo tem limite. Ao ultrapassar, o valor "dá a volta" **sem avisar**:

    int max = 2147483647;
    max = max + 1;     // vira -2147483648

É um erro silencioso e já derrubou sistemas reais. Quando o valor pode ser muito grande, use long.

### Imprecisão dos reais
Os tipos float e double guardam frações em binário, e algumas não são exatas: 0.1 + 0.2 vale 0.30000000000000004. Para **dinheiro**, não use double: use BigDecimal (ou guarde em centavos, com inteiros).

## 5. Operadores em Java
São os mesmos que você viu, com algumas particularidades.

### Aritméticos
| operador | operação | exemplo |
|---|---|---|
| + | soma (e concatenação de texto) | 5 + 3 = 8 |
| - | subtração | 5 - 3 = 2 |
| * | multiplicação | 5 * 3 = 15 |
| / | divisão (inteira se os dois forem inteiros) | 7 / 2 = 3 |
| % | resto (mod) | 7 % 2 = 1 |

**Não existe** operador de potência (^ em Java é outra coisa: o XOR). Para potência, use **Math.pow(base, expoente)**. Também **não existe div**: a divisão inteira é a própria / entre inteiros.

### Atribuição e atalhos
| escrita | equivale a |
|---|---|
| x += 5 | x = x + 5 |
| x -= 2 | x = x - 2 |
| x *= 3 | x = x * 3 |
| x /= 2 | x = x / 2 |
| x %= 4 | x = x % 4 |
| x++ ou ++x | x = x + 1 |
| x-- ou --x | x = x - 1 |

### Pré e pós-incremento (muito cobrado)
A diferença está **no momento** em que o valor é usado:
- **x++** (pós): usa o valor **atual** e **depois** incrementa.
- **++x** (pré): **incrementa** primeiro e depois usa o novo valor.

    int x = 5;
    int a = x++;   // a = 5, depois x = 6
    int b = ++x;   // x vira 7, depois b = 7

Resultado: a = 5, b = 7, x = 7.

### Relacionais
==, !=, >, <, >=, <=. Retornam boolean.

### Lógicos
- **&&** (e), **||** (ou), **!** (não).
- Fazem **curto-circuito**: em A && B, se A é falso, B nem é avaliado.
- Existem também & e | (sem curto-circuito, avaliam sempre os dois lados), mas são menos usados com booleanos.

### Operador ternário
    String situacao = (nota >= 7) ? "Aprovado" : "Reprovado";

Leia: "se nota >= 7, então 'Aprovado', senão 'Reprovado'".

### Precedência (resumo, do mais forte para o mais fraco)
1. Parênteses, ++ e -- (posfixo)
2. ++ e -- (prefixo), ! , cast
3. * / %
4. + -
5. < <= > >=
6. == !=
7. &&
8. ||
9. ternário ?:
10. atribuições (=, +=, ...)

Exemplo: 2 + 3 * 4 % 5 = 2 + ((3 * 4) % 5) = 2 + (12 % 5) = 2 + 2 = **4**.

## 6. Lendo dados do teclado: Scanner
A classe **Scanner**, do pacote java.util, lê o que o usuário digita.

    import java.util.Scanner;

    public class Soma {
        public static void main(String[] args) {
            Scanner teclado = new Scanner(System.in);

            System.out.print("Primeiro número: ");
            int a = teclado.nextInt();

            System.out.print("Segundo número: ");
            int b = teclado.nextInt();

            System.out.println("Soma: " + (a + b));
            teclado.close();
        }
    }

Explicando:
- import java.util.Scanner; traz a classe para uso.
- new Scanner(System.in) cria um leitor ligado ao teclado (System.in).
- **nextInt()** lê um inteiro; **nextDouble()** lê um real; **next()** lê uma palavra; **nextLine()** lê uma linha inteira; **nextBoolean()** lê um boolean.
- close() libera o recurso.

**Armadilha clássica:** depois de nextInt() ou nextDouble(), o "Enter" digitado fica no buffer. Se você chamar nextLine() em seguida, ele lê uma linha **vazia**. A solução é chamar nextLine() uma vez a mais para "limpar" antes de ler o texto.

## 7. A classe Math
Funções matemáticas prontas:

| método | faz | exemplo |
|---|---|---|
| Math.sqrt(x) | raiz quadrada | Math.sqrt(16) = 4.0 |
| Math.pow(b, e) | potência | Math.pow(2, 10) = 1024.0 |
| Math.abs(x) | valor absoluto | Math.abs(-7) = 7 |
| Math.max(a, b) | maior | Math.max(3, 8) = 8 |
| Math.min(a, b) | menor | Math.min(3, 8) = 3 |
| Math.round(x) | arredonda | Math.round(2.5) = 3 |
| Math.floor(x) | arredonda para baixo | Math.floor(2.9) = 2.0 |
| Math.ceil(x) | arredonda para cima | Math.ceil(2.1) = 3.0 |
| Math.random() | sorteia de 0 (inclusive) a 1 (exclusivo) | 0.4372... |

Observe: sqrt, pow, floor e ceil devolvem **double**.

## 8. Strings: o essencial
    String s = "Concurso";

| método | faz | resultado em "Concurso" |
|---|---|---|
| s.length() | quantidade de caracteres | 8 |
| s.charAt(0) | caractere na posição 0 | 'C' |
| s.toUpperCase() | tudo maiúsculo | "CONCURSO" |
| s.toLowerCase() | tudo minúsculo | "concurso" |
| s.substring(0, 3) | do índice 0 até o 2 | "Con" |
| s.indexOf("c") | posição da primeira ocorrência | 2 |
| s.contains("curso") | contém o trecho? | true |
| s.replace("o", "0") | troca trechos | "C0ncurs0" |
| " ab ".trim() | tira espaços das pontas | "ab" |
| s.isEmpty() | está vazio? | false |

Lembre: o índice começa em **0**; o substring(inicio, fim) **inclui o início e exclui o fim**; strings são **imutáveis** (os métodos devolvem nova String e não alteram a original).

### O erro mais famoso: comparar Strings com ==
Para comparar o **conteúdo** de textos, use **equals**:

    String a = new String("oi");
    String b = new String("oi");
    System.out.println(a == b);        // false (compara se são o MESMO objeto)
    System.out.println(a.equals(b));   // true  (compara o CONTEÚDO)

O == compara **referências** (se os dois nomes apontam para o mesmo objeto na memória). **equals** compara o **conteúdo**. Para ignorar maiúsculas: equalsIgnoreCase. Para ordenar: compareTo.

Dica: coloque a constante na frente para evitar erro com null: "sim".equals(resposta).

## 9. Wrappers (classes envoltório)
Cada primitivo tem uma classe correspondente: int tem **Integer**, double tem **Double**, boolean tem **Boolean**, char tem **Character**. Servem para usar valores simples onde se exige objeto (como em listas). Também trazem utilidades:

    int n = Integer.parseInt("42");      // texto para int
    double d = Double.parseDouble("3.5");
    String t = String.valueOf(10);       // número para texto

Se o texto não for um número válido (Integer.parseInt("abc")), ocorre a exceção **NumberFormatException**.

## 10. Exemplo completo: calculadora de IMC
    import java.util.Scanner;

    public class Imc {
        public static void main(String[] args) {
            Scanner teclado = new Scanner(System.in);
            System.out.print("Peso (kg): ");
            double peso = teclado.nextDouble();
            System.out.print("Altura (m): ");
            double altura = teclado.nextDouble();

            double imc = peso / (altura * altura);
            System.out.printf("IMC: %.2f%n", imc);
            teclado.close();
        }
    }

Com peso 70 e altura 1,75, mostra IMC: 22,86.

## 11. Erros comuns
1. **Esquecer o tipo** na declaração (idade = 17; sem int).
2. **Usar variável não inicializada.**
3. **Dividir inteiros** esperando decimais.
4. **Comparar String com ==.**
5. **long e float sem os sufixos L e f.**
6. **Perda de dados ao converter** para um tipo menor sem pensar no efeito do cast.
7. **Estouro de int** em contas grandes.
8. **char com aspas duplas** ("A" é String, 'A' é char).
9. **Usar ^ achando que é potência.**
10. **Confundir = com ==.**

## 12. Resumo
- Em Java, o **tipo é declarado**: tipo nome = valor;.
- 8 primitivos: byte, short, int, long, float, double, char, boolean. String é classe.
- int é o padrão para inteiros; double, para reais. long precisa do **L**; float, do **f**.
- **final** cria constantes. **Cast** (int) corta a parte decimal.
- int / int é divisão inteira; use % para o resto e Math.pow para potência.
- x++ usa e depois incrementa; ++x incrementa e depois usa.
- **Scanner** lê do teclado (nextInt, nextDouble, nextLine).
- Para comparar texto, use **equals**, nunca ==.`},
"nucleo7_2":{q:[["O que será mostrado?\n    int n = 2;\n    switch (n) {\n        case 1: System.out.print(\"A\");\n        case 2: System.out.print(\"B\");\n        case 3: System.out.print(\"C\"); break;\n        case 4: System.out.print(\"D\");\n    }", ["B", "BC", "BCD"], 1, "Entra no caso 2, imprime B, e sem break cai no caso 3: imprime C, e o break encerra."], ["Qual a forma correta de obter o tamanho de um vetor int[] v?", ["v.length()", "v.length", "v.size()"], 1, "Em vetores, length é uma propriedade (sem parênteses). length() é de String e size() é de listas."], ["Quantas vezes o corpo é executado?\n    for (int i = 0; i < 5; i++) { ... }", ["4", "5", "6"], 1, "i vale 0, 1, 2, 3 e 4: são 5 voltas."], ["Qual laço garante pelo menos uma execução do corpo?", ["while", "for", "do-while"], 2, "O do-while testa a condição depois da primeira execução."], ["O que acontece ao executar int[] v = new int[3]; v[3] = 7;?", ["Erro de compilação", "ArrayIndexOutOfBoundsException em tempo de execução", "O vetor cresce automaticamente"], 1, "Os índices válidos vão de 0 a 2. O código compila, mas lança exceção ao executar."], ["O que mostra?\n    for (int i = 1; i <= 6; i++) {\n        if (i % 2 == 0) continue;\n        if (i == 5) break;\n        System.out.print(i);\n    }", ["13", "135", "24"], 0, "Pula os pares com continue. Imprime 1 e 3. Quando i = 5, o break encerra antes de imprimir."], ["Depois de int[] a = {1,2,3}; int[] b = a; b[0] = 9;, quanto vale a[0]?", ["1", "9", "Erro"], 1, "b = a não cria cópia: as duas variáveis referenciam o mesmo vetor."], ["Qual método imprime o conteúdo de um vetor de forma legível?", ["System.out.println(v)", "Arrays.toString(v)", "v.print()"], 1, "Arrays.toString devolve o conteúdo no formato [1, 2, 3]."], ["Qual tipo NÃO é aceito no switch?", ["String", "char", "double"], 2, "switch aceita byte, short, char, int, String e enum, mas não long, float, double nem boolean."], ["Em uma matriz int[][] m = new int[3][4];, quanto valem m.length e m[0].length?", ["3 e 4", "4 e 3", "12 e 12"], 0, "m.length é o número de linhas (3) e m[0].length o de colunas (4)."]],e:[["Escreva um programa que leia um número e mostre se é **par** ou **ímpar**.", "    Scanner t = new Scanner(System.in);\n    int n = t.nextInt();\n    if (n % 2 == 0) {\n        System.out.println(\"Par\");\n    } else {\n        System.out.println(\"Ímpar\");\n    }"], ["Escreva um programa que mostre a **tabuada do 7** com laço for.", "    for (int i = 1; i <= 10; i++) {\n        System.out.println(\"7 x \" + i + \" = \" + (7 * i));\n    }"], ["Dado int[] v = {4, 9, 2, 7}, escreva o código que calcule a soma, a média e o maior elemento.", "    int soma = 0, maior = v[0];\n    for (int i = 0; i < v.length; i++) {\n        soma += v[i];\n        if (v[i] > maior) maior = v[i];\n    }\n    double media = (double) soma / v.length;\n    System.out.println(soma + \" \" + media + \" \" + maior);\n\nMostra 22 5.5 9. O cast (double) evita a divisão inteira."], ["O que o código mostra?\n    int i = 0;\n    while (i < 10) {\n        i += 3;\n    }\n    System.out.println(i);", "i: 0, 3, 6, 9, 12. Quando i = 9, 9 < 10 é verdadeiro e vira 12; depois 12 < 10 é falso. Mostra **12**."], ["Escreva um programa que use switch para converter um número de 1 a 3 no nome do mês (janeiro, fevereiro, março) e 'inválido' para os demais.", "    switch (mes) {\n        case 1: System.out.println(\"janeiro\"); break;\n        case 2: System.out.println(\"fevereiro\"); break;\n        case 3: System.out.println(\"março\"); break;\n        default: System.out.println(\"inválido\");\n    }"], ["Qual a saída?\n    int[][] m = {{1, 2}, {3, 4}, {5, 6}};\n    int s = 0;\n    for (int i = 0; i < m.length; i++)\n        s += m[i][1];\n    System.out.println(s);", "Soma a coluna 1 de cada linha: 2 + 4 + 6 = **12**."], ["Qual o erro e como corrigir?\n    int[] v = {1, 2, 3};\n    for (int i = 0; i <= v.length; i++) {\n        System.out.println(v[i]);\n    }", "O laço usa <=, então i chega a 3, e v[3] não existe: ArrayIndexOutOfBoundsException. O correto é **i < v.length**."], ["Escreva um método estático **ehPar(int n)** que devolva boolean e use-o dentro do main.", "    static boolean ehPar(int n) {\n        return n % 2 == 0;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(ehPar(10));   // true\n        System.out.println(ehPar(7));    // false\n    }"]],b:`## Antes de começar
Você já domina, em pseudocódigo, as três estruturas que formam qualquer programa: **sequência, decisão e repetição**, além de vetores. Esta aula é uma "tradução": vamos escrever tudo isso em **Java**, e aproveitar para conhecer os detalhes e as pegadinhas da linguagem que as provas adoram.

Ao final você será capaz de:
- usar if, else if, else e switch (inclusive a versão moderna);
- usar while, do-while, for e for-each;
- usar break e continue;
- criar e percorrer vetores e matrizes;
- usar a classe Arrays (toString, sort, copyOf, fill);
- traduzir qualquer algoritmo das aulas anteriores para Java.

## 1. A decisão: if / else
A estrutura é igual à do pseudocódigo, mas com **parênteses** na condição e **chaves** no bloco.

    int nota = 8;
    if (nota >= 7) {
        System.out.println("Aprovado");
    } else {
        System.out.println("Reprovado");
    }

### Regras
- A condição precisa ser **boolean**. Diferente do C, em Java **não** é permitido usar um número como condição (if (1) não compila).
- Se o bloco tem **uma só instrução**, as chaves são opcionais, mas **use sempre**. A falta de chaves causa erros sutis.

    if (x > 0)
        System.out.println("A");
        System.out.println("B");   // roda SEMPRE: não faz parte do if!

Só o "A" pertence ao if. O "B" executa sempre, apesar do recuo enganoso.

### Cuidado com = e ==
    if (x = 5) { ... }    // ERRO de compilação em Java (atribuição, não boolean)
    if (x == 5) { ... }   // correto

Em Java isso dá erro de compilação (em C, compilaria e causaria um bug difícil). Mas com **boolean** o erro passa: if (ativo = true) compila e sempre entra, porque a atribuição devolve true.

### Encadeamento: else if
    if (nota >= 9) {
        System.out.println("A");
    } else if (nota >= 7) {
        System.out.println("B");
    } else if (nota >= 5) {
        System.out.println("C");
    } else {
        System.out.println("D");
    }

Como no pseudocódigo: testa de cima para baixo e executa **apenas o primeiro** bloco verdadeiro.

### Operadores lógicos em Java
    if (idade >= 18 && temCarteira) { ... }
    if (dia.equals("sábado") || dia.equals("domingo")) { ... }
    if (!logado) { ... }

Lembre do **curto-circuito**: em A && B, se A é falso, B nem é avaliado. Isso permite escrever com segurança: if (texto != null && texto.length() > 0).

### if aninhado e o "else pendente"
O else sempre pertence ao **if mais próximo** que ainda não tem else:

    if (a > 0)
        if (b > 0) System.out.println("X");
        else System.out.println("Y");

O else é do segundo if. Com chaves, a intenção fica clara.

## 2. switch
Compara **uma variável** com vários valores constantes.

    int dia = 3;
    switch (dia) {
        case 1:
            System.out.println("Domingo");
            break;
        case 2:
            System.out.println("Segunda");
            break;
        case 3:
            System.out.println("Terça");
            break;
        default:
            System.out.println("Outro dia");
    }

Mostra "Terça".

### O break e o "efeito cascata" (fall-through)
**Sem o break**, a execução **continua no caso seguinte**, mesmo que ele não bata. Esse efeito é cobrado sempre:

    int n = 1;
    switch (n) {
        case 1: System.out.println("um");
        case 2: System.out.println("dois");
        case 3: System.out.println("três"); break;
        default: System.out.println("outro");
    }

Saída: **um, dois, três**. Entrou no caso 1, e como não há break, "caiu" no 2 e no 3, onde o break finalmente interrompeu.

Às vezes o efeito cascata é usado de propósito, para agrupar casos:

    case 6:
    case 7:
        System.out.println("Fim de semana");
        break;

### Tipos aceitos no switch
byte, short, char, int (e seus wrappers), **String** (desde o Java 7) e **enum**. **Não** aceita long, float, double nem boolean.

### switch moderno (Java 14 em diante)
A forma com **seta** não tem efeito cascata e pode devolver valor:

    String nome = switch (dia) {
        case 1 -> "Domingo";
        case 2 -> "Segunda";
        case 3 -> "Terça";
        default -> "Outro";
    };

## 3. Laços de repetição
### while: testa antes
    int n = 1;
    while (n <= 3) {
        System.out.println(n);
        n++;
    }

Mostra 1, 2, 3. Pode não executar nenhuma vez.

### do-while: testa depois
    int senha;
    do {
        System.out.print("Senha: ");
        senha = teclado.nextInt();
    } while (senha != 1234);

Executa **pelo menos uma vez**. Atenção: a condição do do-while é para **continuar** (no "repita... até" do pseudocódigo, era para parar). Note o **ponto e vírgula** depois do while.

### for: número de voltas conhecido
    for (int i = 1; i <= 5; i++) {
        System.out.println(i);
    }

O for tem **três partes**, separadas por ponto e vírgula:
1. **Inicialização** (int i = 1): executa **uma vez**, no começo.
2. **Condição** (i <= 5): testada **antes de cada volta**.
3. **Atualização** (i++): executada **ao fim de cada volta**.

A ordem real é: inicializa; testa; corpo; atualiza; testa; corpo; atualiza; testa (falso) e termina.

A variável i declarada no for **só existe dentro do laço** (escopo).

Variações:

    for (int i = 10; i >= 1; i--) { ... }        // contagem regressiva
    for (int i = 0; i < 20; i += 5) { ... }      // 0, 5, 10, 15
    for (;;) { ... }                             // laço infinito

### for-each: percorrer coleções e vetores
    int[] notas = {8, 6, 9};
    for (int n : notas) {
        System.out.println(n);
    }

Leia: "para cada n em notas". É mais limpo, mas **não dá acesso ao índice** e **alterar n não altera o vetor** (n é uma cópia do elemento).

### break e continue
- **break**: encerra o laço (ou o switch).
- **continue**: pula o resto da volta e vai para a próxima.

    for (int i = 1; i <= 10; i++) {
        if (i % 3 == 0) continue;   // pula múltiplos de 3
        if (i == 8) break;          // para no 8
        System.out.print(i + " ");
    }

Saída: 1 2 4 5 7.

Em laços aninhados, o break sai **só do laço mais interno**. Para sair de vários, usam-se **rótulos** (labels), recurso raro.

## 4. Vetores (arrays)
Os conceitos são os mesmos da aula de vetores: elementos do **mesmo tipo**, índices de **0 a tamanho - 1**.

### Criando
    int[] notas = new int[5];            // 5 posições, todas com 0
    int[] primos = {2, 3, 5, 7, 11};     // com valores
    String[] nomes = new String[3];      // posições com null
    double[] precos = {9.9, 15.5, 3.0};

Lembre: o **tamanho é fixo** depois de criado. Valores padrão: 0 para números, false para boolean, '\\u0000' para char e **null** para objetos.

### Acessando
    primos[0] = 2;          // posição 0
    int x = primos[3];      // 7
    int tam = primos.length; // 5

**length** (sem parênteses!) é uma propriedade do vetor. Para String, é **length()** com parênteses. Pegadinha clássica.

### Percorrendo
    int soma = 0;
    for (int i = 0; i < primos.length; i++) {
        soma += primos[i];
    }
    System.out.println(soma);   // 28

Use **i < length**, e não <=.

### Erro de limite
    primos[5] = 1;   // ArrayIndexOutOfBoundsException

É um erro de **execução** (o código compila). A mensagem diz o índice e o tamanho.

### Vetores são objetos (referência)
    int[] a = {1, 2, 3};
    int[] b = a;
    b[0] = 99;
    System.out.println(a[0]);   // 99

b = a **não copia**: as duas variáveis apontam para o mesmo vetor. Para copiar: Arrays.copyOf(a, a.length) ou a.clone().

### A classe Arrays (pacote java.util)
    import java.util.Arrays;

    int[] v = {5, 3, 8, 1};
    System.out.println(Arrays.toString(v));   // [5, 3, 8, 1]
    Arrays.sort(v);                           // ordena
    System.out.println(Arrays.toString(v));   // [1, 3, 5, 8]
    int pos = Arrays.binarySearch(v, 5);      // 2 (só em vetor ordenado)
    int[] copia = Arrays.copyOf(v, 6);        // [1, 3, 5, 8, 0, 0]
    Arrays.fill(v, 0);                        // tudo vira 0

Imprimir um vetor com System.out.println(v) mostra um endereço estranho (como [I@1b6d3586). Use **Arrays.toString**.

Comparar vetores: v1 == v2 compara referências; v1.equals(v2) também; para comparar o **conteúdo**, use **Arrays.equals(v1, v2)**.

### Matrizes (vetores de vetores)
    int[][] m = {
        {1, 2, 3},
        {4, 5, 6}
    };
    System.out.println(m[1][2]);        // 6 (linha 1, coluna 2)
    System.out.println(m.length);       // 2 (linhas)
    System.out.println(m[0].length);    // 3 (colunas)

Percorrer:

    for (int i = 0; i < m.length; i++) {
        for (int j = 0; j < m[i].length; j++) {
            System.out.print(m[i][j] + " ");
        }
        System.out.println();
    }

Saída:

    1 2 3
    4 5 6

## 5. Traduzindo algoritmos para Java
### Número primo
    static boolean ehPrimo(int n) {
        if (n < 2) return false;
        for (int d = 2; d < n; d++) {
            if (n % d == 0) return false;
        }
        return true;
    }

(Uma versão mais eficiente testa d apenas até a raiz de n: d * d <= n.)

### Fibonacci
    int a = 0, b = 1;
    for (int i = 0; i < 6; i++) {
        System.out.print(a + " ");
        int c = a + b;
        a = b;
        b = c;
    }

Mostra: 0 1 1 2 3 5.

### Maior elemento de um vetor
    int maior = v[0];
    for (int i = 1; i < v.length; i++) {
        if (v[i] > maior) maior = v[i];
    }

### Média de notas lidas
    Scanner t = new Scanner(System.in);
    double soma = 0;
    for (int i = 0; i < 4; i++) {
        soma += t.nextDouble();
    }
    System.out.println(soma / 4);

### Ordenação por bolha
    for (int p = 0; p < v.length - 1; p++) {
        for (int i = 0; i < v.length - 1 - p; i++) {
            if (v[i] > v[i + 1]) {
                int aux = v[i];
                v[i] = v[i + 1];
                v[i + 1] = aux;
            }
        }
    }

### Tabuada
    for (int i = 1; i <= 10; i++) {
        System.out.println(n + " x " + i + " = " + (n * i));
    }

## 6. Métodos estáticos simples
Antes de ver classes, é útil saber escrever **métodos** (as "funções") dentro da classe principal, marcados com **static**:

    public class Calc {
        static int quadrado(int x) {
            return x * x;
        }

        public static void main(String[] args) {
            System.out.println(quadrado(5));   // 25
        }
    }

A estrutura é: **static tipoDeRetorno nome(parâmetros) { ... return valor; }**. Se não devolve nada, o tipo é **void**.

Java passa argumentos **por valor**: o método recebe uma cópia. Para tipos primitivos, o original não muda. Para vetores e objetos, a cópia é da **referência**: alterar o conteúdo muda o original, mas reatribuir o parâmetro (v = new int[3]) não.

## 7. Erros comuns
1. **Usar = em vez de ==** em condições com boolean.
2. **Esquecer o break** no switch (efeito cascata).
3. **Esquecer as chaves** e achar que a segunda linha pertence ao if.
4. **Laço indo até <= length** (ArrayIndexOutOfBoundsException).
5. **Confundir length (vetor) com length() (String)** e size() (listas).
6. **Imprimir um vetor direto**, sem Arrays.toString.
7. **Achar que b = a copia o vetor.**
8. **Ponto e vírgula depois do if ou do for:** if (x > 0); {...} cria um if vazio, e o bloco executa sempre.
9. **Alterar o elemento no for-each** esperando mudar o vetor.
10. **Declarar a variável do for fora e usá-la depois sem querer.**

## 8. Resumo
- if/else if/else: a condição deve ser **boolean**; use sempre chaves.
- **switch** aceita int, char, String e enum; sem break, ocorre **efeito cascata**; a forma com seta (->) não tem cascata.
- **while** testa antes; **do-while** testa depois (roda ao menos uma vez); **for** tem inicialização, condição e atualização; **for-each** percorre coleções.
- **break** sai do laço; **continue** pula para a próxima volta.
- Vetores: tamanho fixo, índice de 0 a length - 1, **length** sem parênteses, são referências.
- **Arrays.toString**, **sort**, **copyOf**, **equals**, **fill**, **binarySearch**.
- Matriz: int[][] m; m.length é o número de linhas, m[0].length o de colunas.`},
"nucleo7_3":{q:[["Qual a diferença entre classe e objeto?", ["Classe é o molde; objeto é uma instância criada a partir dele", "Classe é o objeto já criado; objeto é o molde", "São sinônimos"], 0, "A classe descreve como são os objetos; cada objeto é uma instância concreta, criada com new."], ["Qual palavra cria um objeto em Java?", ["create", "new", "make"], 1, "O operador new aloca o objeto no heap e devolve sua referência."], ["O que mostra?\n    Pessoa a = new Pessoa();\n    a.nome = \"Ana\";\n    Pessoa b = a;\n    b.nome = \"Bia\";\n    System.out.println(a.nome);", ["Ana", "Bia", "null"], 1, "b = a aponta para o mesmo objeto, então alterar por b muda o que a enxerga."], ["O que ocorre ao chamar um método em uma referência null?", ["Nada acontece", "NullPointerException", "O objeto é criado automaticamente"], 1, "Usar uma referência null para acessar atributos ou métodos lança NullPointerException."], ["Onde ficam armazenados os objetos criados com new?", ["Na pilha (stack)", "No monte (heap)", "No disco"], 1, "Objetos ficam no heap, e o coletor de lixo cuida da liberação."], ["Para que serve a palavra this?", ["Referenciar a própria classe pai", "Referenciar o objeto atual", "Criar um novo objeto"], 1, "this é a referência ao objeto que está executando o método."], ["Qual o problema?\n    void setNome(String nome) {\n        nome = nome;\n    }", ["O atributo nunca é alterado; falta this.nome = nome", "Não há problema", "O método deveria ser static"], 0, "Sem this, o parâmetro recebe ele mesmo, e o atributo continua inalterado."], ["O que o método toString faz?", ["Converte o objeto em número", "Devolve uma representação textual do objeto", "Apaga o objeto"], 1, "É chamado automaticamente em println e concatenações com texto."], ["Em Pessoa[] v = new Pessoa[3]; o que há em v[0]?", ["Um objeto Pessoa vazio", "null", "Zero"], 1, "O vetor é criado com posições null. Cada objeto precisa de seu próprio new."], ["Um atributo declarado como static:", ["É diferente para cada objeto", "É compartilhado por todos os objetos da classe", "Não pode ser alterado"], 1, "Atributos static pertencem à classe e são compartilhados por todas as instâncias."]],e:[["Crie a classe **Retangulo** com atributos base e altura (double) e um método area() que devolva a área. Use-a no main com base 5 e altura 3.", "    public class Retangulo {\n        double base;\n        double altura;\n\n        double area() {\n            return base * altura;\n        }\n    }\n\n    // no main:\n    Retangulo r = new Retangulo();\n    r.base = 5;\n    r.altura = 3;\n    System.out.println(r.area());   // 15.0"], ["Qual a saída?\n    Conta a = new Conta();\n    a.saldo = 100;\n    Conta b = new Conta();\n    b.saldo = 100;\n    Conta c = a;\n    c.saldo = 500;\n    System.out.println(a.saldo + \" \" + b.saldo + \" \" + (a == b) + \" \" + (a == c));", "c = a faz c apontar para o mesmo objeto de a. Alterar c.saldo altera o objeto de a. b é um objeto separado. Saída: **500.0 100.0 false true**."], ["Crie a classe **Produto** com nome e preco, um método aplicarDesconto(double percentual) que reduza o preço, e toString.", "    public class Produto {\n        String nome;\n        double preco;\n\n        void aplicarDesconto(double percentual) {\n            preco = preco - preco * percentual / 100;\n        }\n\n        @Override\n        public String toString() {\n            return nome + \" - R$ \" + preco;\n        }\n    }\n\nCom preço 200 e desconto de 10, passa a custar 180.0."], ["Por que este código lança exceção? Como corrigir?\n    Pessoa p;\n    p.nome = \"Ana\";", "A variável p foi declarada mas **nenhum objeto foi criado** (não há new). Em uma variável local, o compilador já recusa por não estar inicializada; em um atributo seria null, e causaria NullPointerException. A correção: **Pessoa p = new Pessoa();** antes de usar."], ["Qual a saída?\n    class Contador {\n        static int total = 0;\n        int meu = 0;\n        void incrementa() { total++; meu++; }\n    }\n    // main:\n    Contador x = new Contador();\n    Contador y = new Contador();\n    x.incrementa(); x.incrementa(); y.incrementa();\n    System.out.println(Contador.total + \" \" + x.meu + \" \" + y.meu);", "total é static (compartilhado): 3 chamadas, total = 3. meu é de cada objeto: x chamou 2 vezes (2), y chamou 1 vez (1). Saída: **3 2 1**."], ["Modele em classes: 'Uma biblioteca tem livros. Cada livro tem título, autor e pode estar emprestado ou disponível. É possível emprestar e devolver um livro.' Escreva a classe Livro.", "    public class Livro {\n        String titulo;\n        String autor;\n        boolean emprestado = false;\n\n        boolean emprestar() {\n            if (emprestado) return false;\n            emprestado = true;\n            return true;\n        }\n\n        void devolver() {\n            emprestado = false;\n        }\n    }\n\nSubstantivos viraram classe e atributos; verbos viraram métodos."], ["Escreva o método **depositar** da classe Conta de modo que valores negativos ou zero sejam ignorados, e devolva true se o depósito ocorreu.", "    boolean depositar(double valor) {\n        if (valor <= 0) {\n            return false;\n        }\n        saldo += valor;\n        return true;\n    }"], ["Explique a diferença entre as variáveis int x = 5; e Pessoa p = new Pessoa(); quanto ao que guardam.", "A variável **int x** guarda **diretamente o valor** 5. A variável **Pessoa p** guarda uma **referência** (um endereço) para um objeto que fica no heap. Copiar x copia o valor; copiar p (q = p) copia só a referência, e os dois nomes passam a apontar para o mesmo objeto."]],b:`## Antes de começar
Até agora, nossos programas eram uma lista de comandos e funções soltas. Isso funciona para programas pequenos, mas fica **impossível de manter** quando o sistema cresce: imagine o sistema do PJe, com milhões de linhas. Para organizar programas grandes, surgiu a **Programação Orientada a Objetos (POO)**, e o Java é uma das linguagens que mais a usam.

A POO é **o tema mais cobrado** nas provas de Java. Vamos aprendê-la com calma, em várias aulas. Esta é a primeira: **classes e objetos**.

Ao final você será capaz de:
- explicar o que é classe, objeto, atributo e método;
- criar classes e instanciar objetos com new;
- usar this, null e referências;
- entender a diferença entre pilha (stack) e monte (heap);
- reconhecer NullPointerException e saber evitá-la;
- escrever o método toString;
- modelar situações reais como classes.

## 1. A ideia: pensar em objetos
Olhe ao seu redor. Você vê objetos: um celular, um carro, uma caneta. Cada objeto tem:
- **características** (cor, marca, tamanho, estado): os **atributos**;
- **comportamentos** (ligar, acelerar, escrever): os **métodos**.

Na POO, o programa é uma **sociedade de objetos** que trocam mensagens. Em vez de pensar "primeiro faço isso, depois aquilo", você pensa: "quais são as coisas do meu problema, o que elas sabem e o que elas fazem?".

**Exemplo: sistema de uma biblioteca.** As "coisas" são Livro, Leitor, Empréstimo. Um Livro **sabe** seu título e autor (atributos). Um Livro **faz** coisas como "emprestar" e "devolver" (métodos).

## 2. Classe x objeto
Essa é a distinção central, e cai sempre em prova.

**Classe** é o **molde**, a **planta**, a **receita**: descreve como serão os objetos de um tipo. **Objeto** é uma **coisa concreta** criada a partir desse molde. Também se diz **instância** da classe.

**Analogias:**
- **Forma de bolo e bolos:** uma forma (classe) produz vários bolos (objetos). Cada bolo é diferente (sabor, cobertura), mas todos têm o formato da forma.
- **Planta de uma casa e casas:** a planta (classe) define quartos, banheiros. Com ela se constroem várias casas (objetos), cada uma com sua cor e seus moradores.
- **Ficha de cadastro em branco e fichas preenchidas.**

Uma classe é escrita **uma vez**; dela podem sair **quantos objetos você quiser**, cada um com seus próprios valores de atributos.

## 3. Criando uma classe
Vamos criar a classe **Pessoa**, com nome e idade, e um comportamento.

    public class Pessoa {
        // atributos (o que a pessoa SABE)
        String nome;
        int idade;

        // método (o que a pessoa FAZ)
        void apresentar() {
            System.out.println("Olá, sou " + nome + " e tenho " + idade + " anos.");
        }
    }

- **Atributos** (também chamados de campos ou variáveis de instância): variáveis declaradas **dentro da classe**, fora dos métodos.
- **Métodos**: funções que pertencem à classe e descrevem o comportamento.

O arquivo é Pessoa.java.

## 4. Criando objetos: new
Em outra classe (por exemplo, a que tem o main), criamos objetos:

    public class Programa {
        public static void main(String[] args) {
            Pessoa p1 = new Pessoa();
            p1.nome = "Ana";
            p1.idade = 20;

            Pessoa p2 = new Pessoa();
            p2.nome = "Bruno";
            p2.idade = 35;

            p1.apresentar();
            p2.apresentar();
        }
    }

Saída:

    Olá, sou Ana e tenho 20 anos.
    Olá, sou Bruno e tenho 35 anos.

Vamos entender:
- **Pessoa p1** declara uma variável do tipo Pessoa (uma "caixa" para guardar uma pessoa).
- **new Pessoa()** **cria** o objeto na memória.
- O **=** liga a variável ao objeto criado.
- **p1.nome** acessa o atributo nome do objeto p1 (o ponto significa "de").
- **p1.apresentar()** chama o método no objeto p1.

**Cada objeto tem seus próprios atributos.** Alterar p1.nome não muda p2.nome.

## 5. Variável de objeto guarda uma referência
Este é o conceito mais importante e mais mal entendido. Variáveis de **tipos primitivos** guardam o **valor**. Variáveis de **objetos** guardam uma **referência** (um "endereço") para o objeto, que fica em outro lugar da memória.

**Analogia: o controle remoto.** A variável é o controle remoto; o objeto é a televisão. O controle não **é** a TV, apenas **aponta** para ela. Dois controles podem comandar a mesma TV.

    Pessoa a = new Pessoa();
    a.nome = "Ana";
    Pessoa b = a;          // b recebe a MESMA referência
    b.nome = "Bia";
    System.out.println(a.nome);   // Bia!

Escrever b = a **não cria um novo objeto**: cria um **segundo controle** para a mesma TV. Mexer por b muda o que a enxerga. (É o mesmo comportamento dos vetores.)

Para ter dois objetos independentes, é preciso dois new.

### Comparando objetos: == x equals
    Pessoa x = new Pessoa();
    Pessoa y = new Pessoa();
    System.out.println(x == y);   // false: são objetos diferentes

O == compara **referências** (se é o mesmo objeto). Para comparar o **conteúdo**, é preciso o método equals, que a classe precisa sobrescrever (veremos mais adiante).

## 6. Memória: pilha (stack) e monte (heap)
Duas áreas da memória importam:
- **Pilha (stack):** guarda as **variáveis locais** e as chamadas de métodos. É rápida, e se esvazia sozinha quando o método termina.
- **Monte (heap):** guarda os **objetos** criados com new. Ele é gerenciado pelo **coletor de lixo**, que libera objetos que ninguém mais referencia.

No exemplo, as variáveis p1 e p2 (as "referências") ficam na **pilha**, e os objetos Pessoa ficam no **monte**.

    pilha                    monte
    p1 ----------------->   [Pessoa: nome="Ana", idade=20]
    p2 ----------------->   [Pessoa: nome="Bruno", idade=35]

Quando um objeto **perde todas as referências**, vira "lixo" e o coletor pode removê-lo:

    Pessoa p = new Pessoa();
    p = null;     // o objeto perdeu a referência: elegível para coleta

## 7. null e o NullPointerException
**null** significa "**não aponta para nenhum objeto**": é um controle remoto sem TV.

    Pessoa p = null;
    p.apresentar();    // NullPointerException!

Chamar um método ou acessar um atributo por uma referência **null** causa **NullPointerException**, o erro de execução mais famoso do Java.

Atributos de objetos que não foram inicializados valem **null** automaticamente (por exemplo, String nome em um objeto novo). Os numéricos valem 0 e os boolean, false.

**Como evitar:** teste antes de usar: if (p != null) { p.apresentar(); }. E inicialize os atributos.

## 8. Métodos com parâmetros e retorno
Os métodos de um objeto podem receber dados e devolver resultados.

    public class Conta {
        String titular;
        double saldo;

        void depositar(double valor) {
            saldo = saldo + valor;
        }

        boolean sacar(double valor) {
            if (valor <= saldo) {
                saldo = saldo - valor;
                return true;
            }
            return false;
        }

        double consultarSaldo() {
            return saldo;
        }
    }

Uso:

    Conta c = new Conta();
    c.titular = "Ana";
    c.depositar(500);
    boolean ok = c.sacar(200);              // true
    System.out.println(c.consultarSaldo()); // 300.0
    System.out.println(c.sacar(1000));      // false

Observe que os métodos **usam diretamente os atributos** do objeto (saldo) sem precisar passar o saldo como parâmetro: eles "enxergam" o próprio objeto.

## 9. A palavra this
**this** é uma referência ao **próprio objeto** que está executando o método. Ela é essencial quando o nome de um parâmetro é igual ao de um atributo:

    void definirNome(String nome) {
        this.nome = nome;   // atributo = parâmetro
    }

Sem o this, nome = nome atribuiria o parâmetro a ele mesmo, e o atributo ficaria sem mudar (um erro silencioso muito comum).

Leia **this.nome** como "o nome **deste** objeto".

## 10. O método toString
Se você imprimir um objeto diretamente, o Java mostra algo como Pessoa@1b6d3586 (nome da classe e um código). Para mostrar algo legível, **sobrescrevemos** o método **toString**:

    public class Pessoa {
        String nome;
        int idade;

        @Override
        public String toString() {
            return nome + " (" + idade + " anos)";
        }
    }

    System.out.println(p1);   // Ana (20 anos)

O println chama automaticamente toString. A anotação **@Override** diz que estamos sobrescrevendo um método herdado (de Object, a classe mãe de todas), e faz o compilador conferir se escrevemos certo.

## 11. Vários objetos: vetor de objetos
    Pessoa[] turma = new Pessoa[3];
    turma[0] = new Pessoa();
    turma[0].nome = "Ana";

Cuidado: new Pessoa[3] cria **três posições vazias (null)**, e não três pessoas. Cada objeto ainda precisa do seu new. Esquecer isso causa NullPointerException.

## 12. Atributos de classe: static
Um atributo **static** pertence à **classe**, e não a cada objeto: **todos os objetos compartilham o mesmo valor**.

    public class Aluno {
        String nome;
        static int totalAlunos = 0;   // compartilhado

        void matricular() {
            totalAlunos++;
        }
    }

    Aluno a = new Aluno(); a.matricular();
    Aluno b = new Aluno(); b.matricular();
    System.out.println(Aluno.totalAlunos);   // 2

Acessa-se por **NomeDaClasse.atributo**. Métodos static também pertencem à classe (como Math.sqrt) e **não podem usar atributos de instância** diretamente, porque não há objeto ("this") nesse contexto. É por isso que o main, que é static, precisa criar objetos para usar os atributos da classe.

## 13. Modelando: do problema às classes
Um roteiro simples:
1. **Leia o enunciado** e sublinhe os **substantivos**: são candidatos a classes.
2. Para cada um, liste o que ele **sabe** (atributos) e o que ele **faz** (métodos, normalmente verbos).
3. Defina como as classes se **relacionam** (uma conta pertence a um cliente).

**Exemplo:** "Um cliente possui uma conta bancária, onde pode depositar e sacar."
- Classe Cliente: atributos nome, cpf.
- Classe Conta: atributos saldo, titular; métodos depositar, sacar, consultarSaldo.
- Relação: a Conta tem um Cliente como titular.

### Diagrama de classes (UML, resumo)
O diagrama de classes representa cada classe em uma caixa com três partes:

    +------------------+
    |      Conta       |
    +------------------+
    | - saldo: double  |
    | - titular: String|
    +------------------+
    | + depositar(v)   |
    | + sacar(v): bool |
    +------------------+

O sinal **+** indica público e **-** indica privado (veremos na próxima aula). Esse tipo de diagrama também cai em provas.

## 14. Exemplo completo: uma conta bancária
    public class Conta {
        String titular;
        double saldo;

        void depositar(double valor) {
            if (valor > 0) {
                saldo += valor;
            }
        }

        boolean sacar(double valor) {
            if (valor > 0 && valor <= saldo) {
                saldo -= valor;
                return true;
            }
            return false;
        }

        @Override
        public String toString() {
            return titular + ": R$ " + saldo;
        }
    }

    public class Banco {
        public static void main(String[] args) {
            Conta c1 = new Conta();
            c1.titular = "Ana";
            c1.depositar(1000);
            c1.sacar(300);

            Conta c2 = new Conta();
            c2.titular = "Bruno";
            c2.depositar(50);
            c2.sacar(80);   // recusado: saldo insuficiente

            System.out.println(c1);
            System.out.println(c2);
        }
    }

Saída:

    Ana: R$ 700.0
    Bruno: R$ 50.0

## 15. Erros comuns
1. **Esquecer o new** (declarar a variável e usá-la sem criar o objeto: NullPointerException).
2. **Achar que b = a copia o objeto.**
3. **Comparar objetos com ==** esperando comparar o conteúdo.
4. **Esquecer o this** quando o parâmetro tem o mesmo nome do atributo.
5. **Criar um vetor de objetos e não criar cada objeto.**
6. **Usar atributo de instância dentro de método static.**
7. **Confundir classe e objeto**: Pessoa é a classe; p1 é o objeto.
8. **Esquecer que cada objeto tem seus próprios atributos** (exceto os static).

## 16. Resumo
- **Classe** é o molde; **objeto** é a instância criada com **new**.
- **Atributos** são os dados; **métodos** são os comportamentos.
- Variáveis de objeto guardam **referências**; b = a compartilha o mesmo objeto.
- Objetos ficam no **heap**; referências e variáveis locais, na **stack**; o **coletor de lixo** libera objetos sem referências.
- **null** indica ausência de objeto; usá-lo causa **NullPointerException**.
- **this** é o próprio objeto; **toString** devolve a representação em texto.
- Atributos e métodos **static** pertencem à classe, não aos objetos.
- Modele problemas pensando em substantivos (classes), características (atributos) e verbos (métodos).`},
"nucleo7_4":{q:[["Qual destas afirmações sobre construtores é correta?", ["Têm o mesmo nome da classe e não têm tipo de retorno", "Devem ter retorno void", "Só podem existir um por classe"], 0, "Construtor tem o nome da classe, sem retorno, e a classe pode ter vários (sobrecarga)."], ["Uma classe declara apenas o construtor Pessoa(String nome). O que acontece com new Pessoa()?", ["Funciona, usa o construtor padrão", "Erro de compilação, pois o construtor padrão deixou de existir", "Cria a pessoa com nome null"], 1, "Ao declarar qualquer construtor, o Java deixa de gerar o construtor padrão."], ["Qual modificador torna um atributo acessível somente dentro da própria classe?", ["protected", "private", "public"], 1, "private restringe o acesso à classe onde foi declarado."], ["O que é encapsulamento?", ["Herdar atributos de outra classe", "Esconder os detalhes internos e expor uma interface controlada", "Criar vários métodos com o mesmo nome"], 1, "Proteger o estado interno do objeto e permitir acesso apenas por métodos públicos."], ["Qual dos pares caracteriza sobrecarga?", ["int f(int x) e double f(int x)", "int f(int x) e int f(int x, int y)", "int f(int x) em uma classe e a mesma assinatura em uma subclasse"], 1, "Sobrecarga exige parâmetros diferentes. Só o retorno diferente dá erro, e a redefinição em subclasse é sobrescrita."], ["Onde deve aparecer a chamada this(...) em um construtor?", ["Em qualquer lugar", "Na primeira linha", "Na última linha"], 1, "A chamada a outro construtor da mesma classe deve ser a primeira instrução."], ["Qual modificador permite acesso na própria classe, no mesmo pacote e em subclasses de outros pacotes?", ["private", "protected", "(nenhum)"], 1, "protected inclui pacote e subclasses. O acesso de pacote não alcança subclasses em outros pacotes."], ["Por que se deve sobrescrever hashCode ao sobrescrever equals?", ["Porque o compilador exige", "Porque objetos iguais devem ter o mesmo hashCode para coleções baseadas em hash funcionarem", "Para acelerar o toString"], 1, "HashMap e HashSet usam hashCode para localizar objetos. Se objetos iguais tiverem hashes diferentes, as buscas falham."], ["Um atributo declarado como 'private final String cpf;' sem setter faz a classe ser:", ["Mutável", "Parcialmente ou totalmente imutável em relação a esse atributo", "Abstrata"], 1, "final permite uma única atribuição, e sem setter o valor nunca muda depois do construtor."], ["O que acontece se um método tiver 'void' no nome do construtor, como public void Pessoa()?", ["É um construtor normal", "É um método comum que apenas tem o mesmo nome da classe", "Erro de compilação sempre"], 1, "Com tipo de retorno, deixa de ser construtor e vira um método comum."]],e:[["Crie a classe **Aluno** com nome e nota privados, construtor com nome, getters e um setNota que só aceite valores de 0 a 10.", "    public class Aluno {\n        private String nome;\n        private double nota;\n\n        public Aluno(String nome) {\n            this.nome = nome;\n        }\n\n        public String getNome() { return nome; }\n        public double getNota() { return nota; }\n\n        public void setNota(double nota) {\n            if (nota >= 0 && nota <= 10) {\n                this.nota = nota;\n            }\n        }\n    }"], ["O código abaixo não compila. Explique o motivo.\n    public class Carro {\n        private String modelo;\n        public Carro(String modelo) { this.modelo = modelo; }\n    }\n    // em outra classe:\n    Carro c = new Carro();", "A classe define um construtor com parâmetro, então o Java **não gera mais o construtor padrão**. new Carro() sem argumentos não existe. Soluções: chamar new Carro(\"Fusca\") ou adicionar um construtor sem parâmetros."], ["Faça sobrecarga: escreva três métodos **area** — um para quadrado (1 lado), um para retângulo (base e altura) e um para círculo (raio, com double).", "    double area(int lado) { return lado * lado; }\n    double area(int base, int altura) { return base * altura; }\n    double area(double raio) { return Math.PI * raio * raio; }\n\nAtenção: area(int) e area(double) distinguem-se pelo tipo do parâmetro. A chamada area(5) usa a versão int; area(2.0), a double."], ["Por que este getter é perigoso para o encapsulamento?\n    private int[] notas = {7, 8, 9};\n    public int[] getNotas() { return notas; }", "Devolve a **referência** ao vetor interno. Quem chamar getNotas() pode alterar os elementos diretamente (getNotas()[0] = 0), burlando as regras da classe. Uma solução é devolver uma cópia: return notas.clone();"], ["Complete a classe com um construtor sem parâmetros que use valores padrão, reutilizando o outro construtor:\n    public class Livro {\n        private String titulo;\n        private int paginas;\n        public Livro(String titulo, int paginas) { ... }\n    }", "    public Livro() {\n        this(\"Sem título\", 0);\n    }\n\nO this(...) reaproveita o construtor completo e precisa ser a primeira linha."], ["Dado o código, diga qual será a saída:\n    class A {\n        private int x = 5;\n        public int getX() { return x; }\n    }\n    A a = new A();\n    System.out.println(a.getX());\n    // a.x = 10;  (linha comentada)", "Mostra **5**. A linha comentada, se fosse ativada, daria erro de compilação, porque x é private e não pode ser acessado de fora da classe A."], ["Escreva equals e hashCode para a classe Ponto (int x, int y), considerando iguais pontos com as mesmas coordenadas.", "    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (o == null || getClass() != o.getClass()) return false;\n        Ponto p = (Ponto) o;\n        return x == p.x && y == p.y;\n    }\n\n    @Override\n    public int hashCode() {\n        return java.util.Objects.hash(x, y);\n    }"]],b:`## Antes de começar
Na aula anterior você criou classes e objetos, mas havia um problema sério: qualquer parte do programa podia fazer isto:

    Conta c = new Conta();
    c.saldo = -5000;      // saldo negativo sem nenhuma regra!

Isso quebra a segurança do sistema. E criar um objeto e depois preencher atributo por atributo é trabalhoso e propenso a esquecimentos. Esta aula resolve os dois problemas com três ferramentas da POO:
- **construtores**: garantem que o objeto nasça já preenchido e válido;
- **encapsulamento**: protege os dados e controla como são acessados;
- **sobrecarga**: permite vários métodos com o mesmo nome.

Ao final você será capaz de:
- escrever construtores (padrão e com parâmetros) e usar this(...);
- aplicar os modificadores private, public, protected e o acesso de pacote;
- criar getters e setters com validação;
- explicar encapsulamento e por que ele é um pilar da POO;
- fazer sobrecarga de métodos e de construtores;
- entender equals e hashCode de forma introdutória.

## 1. Construtores
**Construtor** é um **método especial**, executado **automaticamente** quando o objeto é criado com **new**. Serve para **inicializar** o objeto.

**Analogia: a maternidade.** Quando um bebê nasce, já recebe nome, data e documento. O construtor é esse "ato de nascimento": o objeto já vem ao mundo com o essencial preenchido.

### Regras do construtor (muito cobradas)
1. Tem **o mesmo nome da classe**.
2. **Não tem tipo de retorno**, nem void.
3. É chamado **pelo new**.
4. Uma classe pode ter **vários construtores** (sobrecarga).

    public class Pessoa {
        String nome;
        int idade;

        public Pessoa(String nome, int idade) {
            this.nome = nome;
            this.idade = idade;
        }
    }

    Pessoa p = new Pessoa("Ana", 20);

Agora o objeto nasce completo em uma linha.

### O construtor padrão (default)
Se você **não escreve nenhum construtor**, o Java cria sozinho um **construtor padrão**, sem parâmetros e sem fazer nada. Por isso new Pessoa() funcionava na aula anterior.

**Pegadinha:** assim que você escreve **qualquer** construtor, o Java **deixa de criar o padrão**. No exemplo acima, new Pessoa() deixa de compilar. Se precisar dos dois, escreva os dois.

### Vários construtores e this(...)
    public class Pessoa {
        String nome;
        int idade;

        public Pessoa() {
            this("Sem nome", 0);     // chama o outro construtor
        }

        public Pessoa(String nome) {
            this(nome, 0);
        }

        public Pessoa(String nome, int idade) {
            this.nome = nome;
            this.idade = idade;
        }
    }

**this(...)** chama **outro construtor da mesma classe** e deve ser a **primeira linha** do construtor. Evita repetir código.

### Ordem de inicialização
Ao criar um objeto, acontece: (1) os atributos recebem valores padrão (0, false, null); (2) os valores iniciais declarados nos atributos são atribuídos; (3) o corpo do construtor executa.

## 2. Encapsulamento
**Encapsulamento** é **esconder os detalhes internos** de uma classe e expor apenas o necessário, por meio de uma **interface pública**. É um dos **quatro pilares da POO** (junto com herança, polimorfismo e abstração).

**Analogia: o carro.** Você dirige usando volante, pedais e câmbio (a interface pública). Não mexe diretamente no motor, nas válvulas e na injeção (o interior protegido). Se pudesse, poderia estragar o carro. O fabricante pode trocar o motor, e você continua dirigindo do mesmo jeito.

**Analogia: o caixa eletrônico.** Você não abre o cofre. Pede um saque por uma tela, e o sistema valida as regras.

### Como se faz em Java
1. Declare os atributos como **private** (acessíveis só dentro da própria classe).
2. Ofereça métodos **public** para ler (**getters**) e alterar (**setters**) os dados, **com validação**.

    public class Conta {
        private double saldo;
        private String titular;

        public Conta(String titular) {
            this.titular = titular;
        }

        public double getSaldo() {
            return saldo;
        }

        public String getTitular() {
            return titular;
        }

        public void depositar(double valor) {
            if (valor > 0) {
                saldo += valor;
            }
        }

        public boolean sacar(double valor) {
            if (valor > 0 && valor <= saldo) {
                saldo -= valor;
                return true;
            }
            return false;
        }
    }

Agora c.saldo = -5000 **não compila** fora da classe. A única forma de alterar o saldo é por depositar e sacar, que **protegem as regras**.

Observe que **não há setSaldo**: o saldo só muda por operações de negócio. Nem todo atributo precisa de setter. Atributos que não devem mudar podem ser final.

### Getters e setters
Por convenção:
- **getX()** devolve o valor de x. Para boolean, é comum **isX()**.
- **setX(valor)** altera x, normalmente com validação.

    public void setIdade(int idade) {
        if (idade >= 0 && idade <= 130) {
            this.idade = idade;
        }
    }

    public int getIdade() {
        return idade;
    }

### Benefícios do encapsulamento
- **Segurança:** dados sempre em estado válido.
- **Manutenção:** dá para mudar a implementação interna sem afetar quem usa a classe.
- **Controle:** é possível criar atributos somente leitura (só getter) ou calculados.
- **Reuso e clareza:** quem usa a classe só precisa saber o que ela faz, e não como.

## 3. Modificadores de acesso
Controlam **quem pode ver** uma classe, atributo ou método.

| modificador | a própria classe | mesmo pacote | subclasses (outro pacote) | qualquer lugar |
|---|---|---|---|---|
| **private** | sim | não | não | não |
| (nenhum, "pacote") | sim | sim | não | não |
| **protected** | sim | sim | sim | não |
| **public** | sim | sim | sim | sim |

**Como lembrar:** do mais restrito (private) ao mais aberto (public). O "sem modificador" (default ou pacote) vale para quem está no **mesmo pacote**.

Regra de ouro: **atributos private, métodos públicos só quando necessário**. Quanto menos exposto, melhor.

Uma classe de nível superior só pode ser **public** ou de pacote (private e protected não se aplicam a ela).

## 4. Pacotes e importação
Pacotes organizam as classes, como pastas:

    package br.jus.trf2.contas;

    import java.util.ArrayList;
    import java.util.List;

- O **package** é a primeira linha do arquivo.
- O nome do pacote corresponde à estrutura de **pastas**.
- **import** permite usar uma classe de outro pacote pelo nome simples. java.lang (String, Math, System) é importado automaticamente.
- import java.util.*; importa todas as classes do pacote (mas não os subpacotes).

## 5. Sobrecarga (overloading)
**Sobrecarga** é ter **vários métodos com o mesmo nome**, mas com **parâmetros diferentes** (na **quantidade**, no **tipo** ou na **ordem** dos tipos).

    public class Calculadora {
        int somar(int a, int b) { return a + b; }
        int somar(int a, int b, int c) { return a + b + c; }
        double somar(double a, double b) { return a + b; }
    }

    Calculadora c = new Calculadora();
    c.somar(2, 3);          // usa a primeira (5)
    c.somar(1, 2, 3);       // usa a segunda (6)
    c.somar(1.5, 2.5);      // usa a terceira (4.0)

O compilador escolhe qual executar **olhando os argumentos** da chamada. Exemplo famoso: System.out.println é sobrecarregado para int, String, double, boolean etc.

### Regras (caem em prova)
- A diferença precisa estar na **lista de parâmetros**.
- Mudar **só o tipo de retorno não é sobrecarga**: int f(int x) e double f(int x) dão erro de compilação.
- Mudar **só o nome do parâmetro** também não.
- Construtores também podem ser sobrecarregados.
- **Não confunda** sobrecarga (mesma classe, mesmo nome, parâmetros diferentes) com **sobrescrita** (subclasse redefine um método herdado; veremos na aula de herança).

## 6. Atributos final e imutabilidade
Um atributo **final** só pode receber valor **uma vez** (na declaração ou no construtor):

    public class Cpf {
        private final String numero;

        public Cpf(String numero) {
            this.numero = numero;
        }

        public String getNumero() {
            return numero;
        }
    }

Sem setter e com final, o objeto é **imutável**: depois de criado, nunca muda. Imutabilidade deixa o código mais seguro (a classe String é imutável).

## 7. Os métodos da classe Object
Toda classe em Java **herda de Object** (mesmo sem declarar). Três métodos importantes:
- **toString()**: representação em texto.
- **equals(Object o)**: define quando dois objetos são "iguais".
- **hashCode()**: um número inteiro associado ao objeto, usado por coleções como HashMap e HashSet.

### equals
O padrão herdado de Object compara **referências** (igual ao ==). Para comparar o **conteúdo**, sobrescrevemos:

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Pessoa outra = (Pessoa) o;
        return idade == outra.idade && nome.equals(outra.nome);
    }

    @Override
    public int hashCode() {
        return java.util.Objects.hash(nome, idade);
    }

**Contrato (cai em prova):** se dois objetos são iguais pelo equals, **devem ter o mesmo hashCode**. Por isso, **sempre sobrescreva os dois juntos**. Se não, HashSet e HashMap não funcionam direito com seus objetos.

## 8. Exemplo completo: classe imutável e classe encapsulada
    public class Produto {
        private final String codigo;
        private String nome;
        private double preco;

        public Produto(String codigo, String nome, double preco) {
            this.codigo = codigo;
            this.nome = nome;
            setPreco(preco);
        }

        public String getCodigo() { return codigo; }
        public String getNome() { return nome; }
        public double getPreco() { return preco; }

        public void setPreco(double preco) {
            if (preco < 0) {
                throw new IllegalArgumentException("Preço negativo");
            }
            this.preco = preco;
        }

        public void aplicarDesconto(double percentual) {
            setPreco(preco - preco * percentual / 100);
        }

        @Override
        public String toString() {
            return codigo + " - " + nome + ": R$ " + preco;
        }
    }

Reparos: o código é final (não muda); o preço só muda pelo setPreco, que valida; o construtor usa o próprio setter para reaproveitar a validação.

## 9. Erros comuns
1. **Atributos públicos** (quebram o encapsulamento).
2. **Escrever void ou tipo de retorno no construtor** (vira um método comum, e não um construtor).
3. **Nome do construtor diferente do nome da classe.**
4. **Esquecer que, ao criar um construtor, o padrão some.**
5. **this(...) fora da primeira linha.**
6. **Tentar sobrecarga mudando só o retorno.**
7. **Sobrescrever equals sem hashCode.**
8. **Getter que devolve um vetor ou lista interna** (quem receber poderá alterá-la, burlando o encapsulamento).
9. **Setter sem validação**, que apenas repete o atributo público.

## 10. Resumo
- **Construtor**: mesmo nome da classe, sem retorno, executado pelo new. Criar um construtor remove o padrão. **this(...)** chama outro construtor (primeira linha).
- **Encapsulamento**: atributos **private**, acesso por **getters/setters** públicos com validação.
- Modificadores: **private** (só a classe), **pacote** (mesmo pacote), **protected** (pacote e subclasses), **public** (todos).
- **Sobrecarga**: mesmo nome, parâmetros diferentes; o retorno sozinho não basta.
- **final** em atributo: só recebe valor uma vez; sem setters, a classe é imutável.
- Sobrescreva **equals e hashCode** juntos para comparar por conteúdo.`},
"nucleo7_5":{q:[["Qual palavra-chave indica que uma classe herda de outra em Java?", ["implements", "extends", "inherits"], 1, "extends é usada para herança entre classes. implements é para interfaces."], ["Em Java, uma classe pode estender quantas classes diretamente?", ["Apenas uma", "Duas", "Quantas quiser"], 0, "Java tem herança simples de classes. A herança múltipla de tipos se dá por interfaces."], ["Qual a saída?\n    class A { A() { System.out.print(\"A\"); } }\n    class B extends A { B() { System.out.print(\"B\"); } }\n    new B();", ["B", "AB", "BA"], 1, "O construtor da superclasse executa antes. Primeiro A, depois B."], ["O que acontece com 'Animal a = new Cachorro(); a.abanarRabo();' se abanarRabo existe só em Cachorro?", ["Executa normalmente", "Erro de compilação, pois a variável é do tipo Animal", "Lança exceção apenas em execução"], 1, "O compilador só permite chamar o que o tipo da variável (Animal) declara."], ["Qual a saída?\n    class Animal { void som() { System.out.print(\"X\"); } }\n    class Gato extends Animal { void som() { System.out.print(\"Miau\"); } }\n    Animal a = new Gato();\n    a.som();", ["X", "Miau", "Erro"], 1, "Pela ligação dinâmica, executa o método do objeto real (Gato)."], ["Qual a principal diferença entre sobrecarga e sobrescrita?", ["Sobrecarga tem parâmetros diferentes na mesma classe; sobrescrita redefine, com a mesma assinatura, um método herdado", "São a mesma coisa", "Sobrescrita muda o tipo dos parâmetros"], 0, "Sobrecarga: mesmo nome, parâmetros diferentes. Sobrescrita: mesma assinatura em uma subclasse."], ["O que ocorre em: Animal a = new Gato(); Cachorro c = (Cachorro) a;?", ["Compila e executa normalmente", "Compila, mas lança ClassCastException ao executar", "Não compila"], 1, "O cast é aceito pelo compilador (Cachorro é um Animal), mas o objeto real é um Gato, o que falha em execução."], ["Uma classe declarada como 'final':", ["Não pode ser instanciada", "Não pode ser estendida", "Não pode ter métodos"], 1, "final em classe impede que ela seja herdada, como String."], ["Qual relação indica que a HERANÇA é adequada?", ["'tem um'", "'é um'", "'usa um'"], 1, "Herança modela 'é um'. 'Tem um' é composição."], ["Para que serve a anotação @Override?", ["Fazer o método ser executado mais rápido", "Pedir ao compilador que confira se o método realmente sobrescreve um da superclasse", "Impedir a herança"], 1, "Se a assinatura não bater com um método herdado, o compilador acusa erro."]],e:[["Crie a hierarquia Forma, Circulo e Retangulo. Forma tem o método area() que devolve 0. Circulo e Retangulo sobrescrevem. Em um vetor de Forma, some todas as áreas.", "    class Forma {\n        double area() { return 0; }\n    }\n    class Circulo extends Forma {\n        double raio;\n        Circulo(double raio) { this.raio = raio; }\n        @Override double area() { return Math.PI * raio * raio; }\n    }\n    class Retangulo extends Forma {\n        double b, h;\n        Retangulo(double b, double h) { this.b = b; this.h = h; }\n        @Override double area() { return b * h; }\n    }\n\n    Forma[] fs = { new Circulo(1), new Retangulo(2, 3) };\n    double total = 0;\n    for (Forma f : fs) total += f.area();\n    // total = 3.1416 + 6 = 9.1416"], ["Qual será a saída?\n    class P { void f() { System.out.print(\"P\"); } void g() { f(); } }\n    class F extends P { void f() { System.out.print(\"F\"); } }\n    new F().g();", "g() é herdado de P, e dentro dele f() é chamado em um objeto que é um F. Pela ligação dinâmica, executa f() de F. Saída: **F**."], ["O código não compila. Corrija.\n    class Pessoa {\n        String nome;\n        Pessoa(String nome) { this.nome = nome; }\n    }\n    class Aluno extends Pessoa {\n        int ra;\n        Aluno(int ra) { this.ra = ra; }\n    }", "O construtor de Aluno chama implicitamente super(), mas Pessoa não tem construtor sem argumentos. Correção: Aluno(String nome, int ra) { super(nome); this.ra = ra; }"], ["Qual a saída?\n    class A { int x = 1; }\n    class B extends A { int x = 2; }\n    A a = new B();\n    System.out.println(a.x);", "Atributos **não têm polimorfismo**: valem pelo tipo da variável (A). Saída: **1**."], ["Escreva um trecho que percorra um vetor de Animal e chame abanarRabo() apenas nos Cachorros.", "    for (Animal a : animais) {\n        if (a instanceof Cachorro) {\n            Cachorro c = (Cachorro) a;\n            c.abanarRabo();\n        }\n    }\n\nOu, no Java 16+: if (a instanceof Cachorro c) { c.abanarRabo(); }"], ["Classifique cada relação como herança ou composição: (a) Carro e Motor; (b) Gerente e Funcionário; (c) Casa e Cozinha; (d) Cachorro e Animal.", "(a) Carro **tem um** Motor: composição. (b) Gerente **é um** Funcionário: herança. (c) Casa **tem uma** Cozinha: composição. (d) Cachorro **é um** Animal: herança."], ["Por que este método não pode sobrescrever o da superclasse?\n    class A { public void f() {} }\n    class B extends A { void f() {} }", "Porque reduz a visibilidade: o método da superclasse é **public** e o da subclasse ficou com acesso de pacote, que é mais restrito. Erro de compilação. O correto é public void f()."]],b:`## Antes de começar
Imagine que você está criando um sistema para um tribunal, com **servidores**: analistas, técnicos, juízes e estagiários. Todos têm nome, matrícula e salário, e todos podem "tomar posse". Mas cada tipo tem particularidades: o juiz tem varas, o analista tem especialidade. Você escreveria o código de nome, matrícula e salário **cinco vezes**?

A **herança** resolve isso: você escreve o comum **uma vez**, em uma classe geral, e as classes específicas **herdam** tudo e acrescentam o que for particular. E o **polimorfismo** permite tratar todos esses objetos de forma uniforme, cada um respondendo "do seu jeito".

Herança e polimorfismo são **dois dos quatro pilares** da POO e caem em **praticamente toda prova** de Java.

Ao final você será capaz de:
- criar subclasses com extends e usar super;
- entender como construtores se encadeiam;
- distinguir sobrescrita (override) de sobrecarga;
- explicar e aplicar o polimorfismo e a ligação dinâmica;
- usar upcasting, downcasting e instanceof;
- usar final em classes e métodos;
- decidir entre herança e composição.

## 1. A ideia da herança
Herança é a relação "**é um**". Um Cachorro **é um** Animal. Um Gerente **é um** Funcionário. A classe geral é a **superclasse** (classe mãe, ou base); a específica é a **subclasse** (classe filha, ou derivada).

**Analogia: a herança familiar.** Um filho herda traços dos pais (cor dos olhos, sobrenome) e ainda tem os seus próprios. A subclasse herda atributos e métodos da superclasse e pode acrescentar novos ou modificar comportamentos.

### Em Java: extends
    public class Animal {
        protected String nome;

        public Animal(String nome) {
            this.nome = nome;
        }

        public void comer() {
            System.out.println(nome + " está comendo.");
        }

        public void emitirSom() {
            System.out.println("Som genérico");
        }
    }

    public class Cachorro extends Animal {
        public Cachorro(String nome) {
            super(nome);
        }

        public void abanarRabo() {
            System.out.println(nome + " abana o rabo.");
        }
    }

Uso:

    Cachorro rex = new Cachorro("Rex");
    rex.comer();         // herdado de Animal
    rex.abanarRabo();    // próprio de Cachorro

O Cachorro **herdou comer()** sem escrevê-lo.

### Regras da herança em Java
1. **Herança simples de classes:** uma classe só pode estender **uma** classe (extends A, B é erro). A herança múltipla é feita com **interfaces** (próxima aula).
2. **Tudo herda de Object:** se você não escreve extends, a classe herda implicitamente de java.lang.Object.
3. **Membros private não são acessíveis** na subclasse (existem no objeto, mas não são visíveis). Use protected ou getters.
4. **Construtores não são herdados.**
5. Vale a relação "é um": só use herança quando fizer sentido dizer "A é um B".

## 2. super
A palavra **super** refere-se à **superclasse**. Tem dois usos:

**a) super(...)**: chama o **construtor da superclasse**. Deve ser a **primeira linha** do construtor.

**b) super.metodo()**: chama a versão **da superclasse** de um método que a subclasse sobrescreveu.

### Encadeamento de construtores
**Toda criação de objeto passa pelo construtor da superclasse antes do da subclasse.** Se você não chama super(...) explicitamente, o Java insere um **super()** (sem argumentos) automaticamente. Se a superclasse **não tem construtor sem argumentos**, o código **não compila**, a não ser que você chame super(...) com os argumentos certos.

    class A {
        A() { System.out.println("A"); }
    }
    class B extends A {
        B() { System.out.println("B"); }
    }
    class C extends B {
        C() { System.out.println("C"); }
    }
    new C();

Saída: **A, B, C**. O construtor da mais "alta" (A) executa primeiro, depois B e por fim C. É a ordem de "construir de baixo para cima": primeiro o alicerce, depois os andares.

## 3. Sobrescrita (override)
**Sobrescrita** é quando a subclasse **redefine** um método herdado, com a **mesma assinatura** (nome e parâmetros), para dar um comportamento **específico**.

    public class Cachorro extends Animal {
        @Override
        public void emitirSom() {
            System.out.println("Au au!");
        }
    }

    public class Gato extends Animal {
        @Override
        public void emitirSom() {
            System.out.println("Miau!");
        }
    }

### @Override
A anotação **@Override** pede ao compilador que **confira** se você realmente está sobrescrevendo. Se errar o nome ou os parâmetros, ele avisa, evitando um erro silencioso (criar sem querer um método novo).

### Regras da sobrescrita
- Mesmo **nome**, mesma **lista de parâmetros**.
- O **tipo de retorno** deve ser o mesmo (ou um subtipo dele, "retorno covariante").
- O modificador de acesso **não pode ser mais restritivo** (se na mãe é public, na filha deve ser public).
- Métodos **private, static e final não podem ser sobrescritos**. (Um método static "redefinido" na subclasse é **ocultação**, e não sobrescrita.)
- Não pode lançar exceções verificadas mais amplas que as do método original.

### Sobrescrita x sobrecarga (a pergunta clássica)
| | sobrecarga (overload) | sobrescrita (override) |
|---|---|---|
| onde | na **mesma** classe (ou herdada) | na **subclasse** |
| assinatura | **parâmetros diferentes** | **mesma assinatura** |
| decisão | em tempo de **compilação** | em tempo de **execução** |
| objetivo | várias versões do mesmo nome | especializar o comportamento herdado |

### Chamando a versão da mãe
    @Override
    public void emitirSom() {
        super.emitirSom();            // executa o da Animal primeiro
        System.out.println("Au au!");
    }

## 4. Polimorfismo
**Polimorfismo** vem do grego "muitas formas". Em POO, é a capacidade de **um mesmo comando produzir comportamentos diferentes**, conforme o **tipo real do objeto**.

**Analogia: o botão "tocar".** Você aperta "tocar" em um violão, em um piano e em uma flauta. O comando é o mesmo; cada instrumento faz som diferente. Quem aperta não precisa saber qual instrumento é.

### Referência da superclasse, objeto da subclasse
Uma variável do tipo da **superclasse** pode guardar um objeto de **qualquer subclasse**:

    Animal a1 = new Cachorro("Rex");
    Animal a2 = new Gato("Mimi");
    Animal a3 = new Animal("Bicho");

    a1.emitirSom();    // Au au!
    a2.emitirSom();    // Miau!
    a3.emitirSom();    // Som genérico

Mesmo escrevendo a1.emitirSom(), o que executa é a versão **de Cachorro**, porque o **objeto real** é um Cachorro. Isso se chama **ligação dinâmica** (dynamic binding, ou late binding): o método a executar é decidido **na execução**, e não na compilação.

### A grande utilidade: tratar tudo de forma uniforme
    Animal[] zoologico = { new Cachorro("Rex"), new Gato("Mimi"), new Animal("Bicho") };
    for (Animal a : zoologico) {
        a.emitirSom();
    }

Saída: Au au! / Miau! / Som genérico. O laço não precisa saber o tipo de cada animal. Se amanhã surgir a classe Vaca, o laço continua funcionando sem alterações. Isso torna o sistema **extensível**.

### O que a variável enxerga: tipo estático x tipo dinâmico
- **Tipo estático (da variável):** define **o que se pode chamar** (verificado na compilação).
- **Tipo dinâmico (do objeto):** define **qual versão do método executa**.

    Animal a = new Cachorro("Rex");
    a.emitirSom();     // OK, executa a versão de Cachorro
    a.abanarRabo();    // ERRO de compilação: Animal não tem abanarRabo()

Mesmo que o objeto seja um Cachorro, a **variável** é do tipo Animal, e só enxerga o que Animal declara.

**Atenção:** a ligação dinâmica vale para **métodos**. **Atributos** são resolvidos pelo **tipo da variável** (não há polimorfismo de atributos). Métodos **static**, **private** e **final** também não são dinâmicos.

## 5. Upcasting e downcasting
- **Upcasting:** tratar uma subclasse como a superclasse. É **automático e seguro**: Animal a = new Cachorro("Rex");
- **Downcasting:** voltar ao tipo específico. Precisa de **cast explícito** e pode **falhar** com ClassCastException se o objeto não for do tipo.

    Animal a = new Cachorro("Rex");
    Cachorro c = (Cachorro) a;      // OK: o objeto é mesmo um Cachorro
    c.abanarRabo();

    Animal b = new Gato("Mimi");
    Cachorro d = (Cachorro) b;      // ClassCastException em tempo de execução!

### instanceof
Para evitar o erro, **teste antes**:

    if (a instanceof Cachorro) {
        Cachorro c = (Cachorro) a;
        c.abanarRabo();
    }

Desde o Java 16, dá para juntar o teste e a conversão: if (a instanceof Cachorro c) { c.abanarRabo(); }

instanceof devolve **false** se a referência for null.

## 6. final em classes e métodos
- **final em classe:** a classe **não pode ser estendida** (como String e Integer).
- **final em método:** o método **não pode ser sobrescrito**.
- **final em variável:** valor atribuído uma única vez.

    public final class Cpf { ... }                  // ninguém herda
    public final void calcular() { ... }            // ninguém sobrescreve

## 7. Um exemplo completo: folha de pagamento
    public class Funcionario {
        protected String nome;
        protected double salarioBase;

        public Funcionario(String nome, double salarioBase) {
            this.nome = nome;
            this.salarioBase = salarioBase;
        }

        public double calcularSalario() {
            return salarioBase;
        }

        @Override
        public String toString() {
            return nome + ": R$ " + calcularSalario();
        }
    }

    public class Gerente extends Funcionario {
        private double bonus;

        public Gerente(String nome, double salarioBase, double bonus) {
            super(nome, salarioBase);
            this.bonus = bonus;
        }

        @Override
        public double calcularSalario() {
            return super.calcularSalario() + bonus;
        }
    }

    public class Estagiario extends Funcionario {
        public Estagiario(String nome) {
            super(nome, 1500);
        }

        @Override
        public double calcularSalario() {
            return salarioBase * 0.8;
        }
    }

Uso polimórfico:

    Funcionario[] equipe = {
        new Funcionario("Ana", 5000),
        new Gerente("Bruno", 8000, 2000),
        new Estagiario("Caio")
    };

    double total = 0;
    for (Funcionario f : equipe) {
        System.out.println(f);
        total += f.calcularSalario();
    }
    System.out.println("Folha: R$ " + total);

Saída:

    Ana: R$ 5000.0
    Bruno: R$ 10000.0
    Caio: R$ 1200.0
    Folha: R$ 16200.0

O toString (herdado) chama calcularSalario(), e **cada objeto usa a sua versão**. Esse é o polimorfismo funcionando.

## 8. Herança x composição
Herança é a relação "**é um**". **Composição** é a relação "**tem um**": uma classe **contém** outra como atributo.

    public class Carro {
        private Motor motor;    // Carro TEM um Motor
    }

Um Carro **não é** um Motor, então herança estaria errada. Um bom princípio de projeto é **"prefira composição à herança"**: a herança cria um acoplamento forte (mudar a mãe pode quebrar as filhas). Use herança só quando a relação "é um" for clara e estável.

## 9. A classe Object e seus métodos
Toda classe herda de Object. Alguns métodos herdados: toString(), equals(Object), hashCode(), getClass(). Por isso Object o = new Pessoa(); é válido, e Object pode referenciar qualquer objeto.

## 10. Erros comuns
1. **Esquecer o super(...)** quando a mãe não tem construtor padrão (erro de compilação).
2. **Achar que construtores são herdados.**
3. **Tentar sobrescrever com acesso mais restrito.**
4. **Confundir sobrecarga com sobrescrita.**
5. **Chamar método exclusivo da subclasse por uma variável do tipo da superclasse.**
6. **Downcast sem instanceof** (ClassCastException).
7. **Usar herança quando a relação é "tem um".**
8. **Esquecer @Override** e criar, sem perceber, um método novo.
9. **Esperar polimorfismo em atributos ou métodos static.**

## 11. Resumo
- **Herança** (extends): relação "é um"; a subclasse herda membros acessíveis da superclasse. Java só tem herança **simples** de classes. Tudo herda de **Object**.
- **super(...)** chama o construtor da mãe (primeira linha); os construtores executam da mãe para a filha.
- **Sobrescrita**: mesma assinatura na subclasse; decidida em **execução**. **Sobrecarga**: parâmetros diferentes; decidida na compilação.
- **Polimorfismo**: variável da superclasse com objeto da subclasse; o método executado é o do **objeto real** (ligação dinâmica).
- **Upcasting** é automático; **downcasting** exige cast e pode lançar ClassCastException; use **instanceof**.
- **final** impede herança (classe) ou sobrescrita (método).
- Prefira **composição** quando a relação for "tem um".`},
"nucleo7_6":{q:[["O que acontece ao tentar fazer 'new Forma()' se Forma é abstrata?", ["Cria o objeto normalmente", "Erro de compilação", "Lança exceção em execução"], 1, "Classes abstratas não podem ser instanciadas."], ["Quantas interfaces uma classe pode implementar?", ["Apenas uma", "Várias", "Nenhuma"], 1, "Uma classe estende uma classe, mas pode implementar várias interfaces."], ["Quais modificadores os atributos de uma interface possuem implicitamente?", ["private final", "public static final", "protected"], 1, "Atributos de interface são constantes: public static final."], ["Uma classe concreta que implementa uma interface deve:", ["Implementar todos os métodos abstratos da interface", "Declarar-se final", "Ter construtor private"], 0, "Senão, ela mesma deve ser abstrata."], ["Qual palavra-chave usa-se para uma classe cumprir uma interface?", ["extends", "implements", "inherits"], 1, "Classe implements Interface. Interface extends Interface."], ["Qual característica é exclusiva da classe abstrata em relação à interface?", ["Ter atributos de instância e construtor", "Ser usada com polimorfismo", "Ter métodos"], 0, "Interfaces não têm construtor nem estado de instância."], ["Para que foram criados os métodos default nas interfaces?", ["Para permitir evoluir interfaces sem quebrar as classes que já as implementam", "Para criar atributos", "Para substituir classes abstratas por completo"], 0, "Assim o Java adicionou novos métodos às interfaces sem exigir mudanças nas implementações antigas."], ["O que retorna compareTo quando o objeto atual deve vir ANTES do outro?", ["Um valor positivo", "Zero", "Um valor negativo"], 2, "Negativo: este objeto é menor, ou seja, vem antes."], ["Uma interface funcional é aquela que:", ["Tem exatamente um método abstrato", "Não tem nenhum método", "Só tem métodos default"], 0, "Pode ser implementada com expressões lambda."], ["Qual afirmação é verdadeira?", ["Uma classe com um método abstrato pode ser concreta", "Uma classe com um método abstrato deve ser abstrata", "Métodos abstratos podem ser private"], 1, "Se há método abstrato, a classe precisa ser abstrata. Métodos abstratos não podem ser private."]],e:[["Crie a classe abstrata **Funcionario** (nome, salario) com o método abstrato **bonus()**. Crie Gerente (bônus de 20% do salário) e Analista (10%). Some os bônus de um vetor.", "    abstract class Funcionario {\n        protected String nome; protected double salario;\n        Funcionario(String n, double s) { nome = n; salario = s; }\n        abstract double bonus();\n    }\n    class Gerente extends Funcionario {\n        Gerente(String n, double s) { super(n, s); }\n        double bonus() { return salario * 0.20; }\n    }\n    class Analista extends Funcionario {\n        Analista(String n, double s) { super(n, s); }\n        double bonus() { return salario * 0.10; }\n    }\n\n    Funcionario[] f = { new Gerente(\"A\", 10000), new Analista(\"B\", 5000) };\n    double t = 0;\n    for (Funcionario x : f) t += x.bonus();   // 2000 + 500 = 2500"], ["Crie a interface **Notificador** com o método enviar(String msg) e duas implementações: Email e Sms. Escreva um método que receba um Notificador e envie uma mensagem.", "    interface Notificador { void enviar(String msg); }\n    class Email implements Notificador {\n        public void enviar(String m) { System.out.println(\"Email: \" + m); }\n    }\n    class Sms implements Notificador {\n        public void enviar(String m) { System.out.println(\"SMS: \" + m); }\n    }\n    static void avisar(Notificador n) { n.enviar(\"Prazo amanhã\"); }\n\navisar(new Email()) e avisar(new Sms()) usam o mesmo método com comportamentos diferentes."], ["Por que este código não compila?\n    interface A { void f(); }\n    class B implements A { void f() { } }", "O método da interface é **public** implicitamente, e a implementação em B ficou com acesso de pacote (mais restrito). Correção: public void f()."], ["Faça a classe **Produto** (nome, preco) implementar Comparable para ordenar pelo preço crescente.", "    class Produto implements Comparable<Produto> {\n        String nome; double preco;\n        Produto(String n, double p) { nome = n; preco = p; }\n        public int compareTo(Produto o) {\n            return Double.compare(this.preco, o.preco);\n        }\n    }\n\nDepois, Collections.sort(lista) ordena do mais barato ao mais caro."], ["Uma classe implementa duas interfaces que têm o mesmo método default saudar(). O que acontece e como resolver?", "Há **conflito** e o código não compila até a classe sobrescrever saudar(). Dentro dele pode-se escolher uma versão: A.super.saudar(); ou B.super.saudar();"], ["Escolha classe abstrata ou interface: (a) Cachorro, Gato e Pato compartilham nome e idade; (b) Pato, Avião e Drone precisam 'voar'.", "(a) **Classe abstrata** Animal, pois há atributos e código comuns e relação 'é um'. (b) **Interface** Voador, pois são classes sem parentesco que cumprem uma capacidade. O Pato pode ter os dois: extends Animal implements Voador."], ["Classifique V ou F: (1) interfaces têm construtor; (2) classe abstrata pode ter método concreto; (3) interface pode estender várias interfaces; (4) classe abstrata pode ser instanciada.", "(1) **F**: interfaces não têm construtor. (2) **V**. (3) **V**: interface extends A, B. (4) **F**: não pode usar new."]],b:`## Antes de começar
Na aula anterior você viu herança: Animal, Cachorro, Gato. Mas pense: faz sentido alguém escrever new Animal("Bicho")? "Animal" é uma ideia geral, não um bicho concreto. Da mesma forma, "Forma" ou "Funcionário genérico" são conceitos. Para expressar isso, Java oferece as **classes abstratas**.

E se quisermos dizer "qualquer coisa que **sabe voar**", seja pássaro, avião ou drone, que não têm parentesco entre si? Para isso existem as **interfaces**: um **contrato** de comportamentos.

Ao final você será capaz de:
- criar classes e métodos abstratos e entender por que não se instancia uma classe abstrata;
- criar e implementar interfaces;
- diferenciar classe abstrata de interface;
- usar métodos default, static e constantes em interfaces;
- aplicar polimorfismo com interfaces;
- reconhecer interfaces importantes (Comparable, Runnable) e interfaces funcionais.

## 1. Classes abstratas
Uma **classe abstrata** é uma classe **que não pode ser instanciada**. Ela existe para ser **herdada**, servindo de modelo.

**Analogia: a planta de um prédio.** A planta define como será a construção, mas você não mora na planta. Você mora em um prédio construído a partir dela. A classe abstrata é a planta; as subclasses são os prédios.

    public abstract class Forma {
        protected String cor;

        public Forma(String cor) {
            this.cor = cor;
        }

        // método abstrato: sem corpo, as filhas são obrigadas a implementar
        public abstract double area();

        // método concreto: já tem implementação, serve para todas
        public void descrever() {
            System.out.println("Forma " + cor + " de área " + area());
        }
    }

    public class Circulo extends Forma {
        private double raio;

        public Circulo(String cor, double raio) {
            super(cor);
            this.raio = raio;
        }

        @Override
        public double area() {
            return Math.PI * raio * raio;
        }
    }

    Forma f = new Forma("azul");        // ERRO: classe abstrata
    Forma g = new Circulo("azul", 2);   // OK (polimorfismo)
    g.descrever();

### Regras das classes abstratas
1. Declaram-se com **abstract**.
2. **Não podem ser instanciadas** com new.
3. Podem ter **atributos, construtores, métodos concretos** e **métodos abstratos**.
4. **Método abstrato** não tem corpo (termina em ponto e vírgula) e **obriga** a subclasse a implementá-lo.
5. Se uma classe tem **pelo menos um método abstrato**, ela **precisa ser abstrata**.
6. Uma subclasse concreta **deve implementar todos** os métodos abstratos herdados. Se não implementar, também precisa ser abstrata.
7. Uma classe abstrata **pode não ter nenhum método abstrato** (só para impedir instâncias).
8. Método abstrato **não pode ser private, final ou static** (precisam poder ser sobrescritos).
9. O construtor existe e é chamado pelas subclasses via super(...), embora você não consiga fazer new direto.

### Para que serve
Para **reunir código comum** (como descrever()) e **forçar um padrão** (toda forma tem área). É o padrão chamado **Template Method**: a classe abstrata define o "esqueleto" do algoritmo, e as filhas preenchem os passos.

## 2. Interfaces
Uma **interface** é um **contrato**: define **o que** uma classe faz (os métodos), sem dizer **como**.

**Analogia: a tomada.** A tomada define o formato dos pinos. Não importa se o aparelho é uma TV ou uma geladeira: se tiver o plugue no padrão, funciona. A interface é o padrão da tomada, e as classes são os aparelhos.

**Analogia: a carteira de habilitação.** Quem tem habilitação "categoria B" se **compromete** a saber dirigir carro. Não importa quem é a pessoa, o contrato é o mesmo.

    public interface Voador {
        void voar();                 // implicitamente public abstract
        int ALTURA_MAXIMA = 10000;   // implicitamente public static final
    }

    public class Passaro implements Voador {
        @Override
        public void voar() {
            System.out.println("Bater asas");
        }
    }

    public class Aviao implements Voador {
        @Override
        public void voar() {
            System.out.println("Ligar turbinas");
        }
    }

    Voador v = new Aviao();
    v.voar();

Passaro e Aviao **não têm parentesco**, mas ambos **cumprem o contrato** Voador. O polimorfismo funciona entre elas.

### Regras das interfaces
1. Declaram-se com **interface**; as classes **implementam** com **implements**.
2. Métodos são **public abstract** por padrão (você pode omitir as palavras).
3. Atributos são **public static final** (constantes).
4. **Não têm construtor** e **não podem ser instanciadas**.
5. Uma classe pode implementar **várias interfaces**: class A implements X, Y, Z. É assim que Java resolve a falta de herança múltipla de classes.
6. Uma interface pode **estender outras interfaces**, inclusive várias: interface C extends A, B.
7. A classe concreta deve implementar **todos** os métodos abstratos, ou ser abstrata.

### Métodos default, static e private em interfaces
A partir do **Java 8**, interfaces podem ter **implementações**:

    public interface Impressora {
        void imprimir(String texto);              // abstrato

        default void imprimirDuplicado(String t) {   // default
            imprimir(t);
            imprimir(t);
        }

        static Impressora padrao() {                 // static
            return t -> System.out.println(t);
        }
    }

- **default:** método com corpo, herdado pelas classes (que podem sobrescrevê-lo). Foi criado para **evoluir interfaces** sem quebrar quem já as implementa. Foi assim que o Java adicionou stream() e forEach() às coleções.
- **static:** pertence à interface; chamado como Impressora.padrao().
- **private** (Java 9): auxiliar interno para os defaults.

**Conflito:** se uma classe implementa duas interfaces com o mesmo método default, ela **precisa sobrescrever** e pode escolher: Interface.super.metodo().

## 3. Classe abstrata x interface
| | classe abstrata | interface |
|---|---|---|
| relação | "**é um**" (família) | "**sabe fazer**" (capacidade) |
| herança | uma só (extends) | várias (implements) |
| atributos | de qualquer tipo | só constantes |
| construtor | tem | não tem |
| métodos | abstratos e concretos | abstratos, default, static |
| estado | pode guardar | não guarda estado de instância |

**Como decidir:**
- Há **código e atributos comuns** a compartilhar entre classes parentes? Use **classe abstrata**.
- Quer definir apenas um **contrato** que classes diferentes cumprem? Use **interface**.
- Na dúvida, prefira interface, pela flexibilidade (uma classe só herda uma classe, mas implementa várias interfaces).
- Dá para combinar: class Pato extends Animal implements Voador, Nadador.

## 4. Polimorfismo com interfaces
O uso mais poderoso: escrever código que **depende do contrato**, e não da classe concreta.

    public interface Pagamento {
        void pagar(double valor);
    }

    public class Cartao implements Pagamento {
        public void pagar(double valor) { System.out.println("Cartão: " + valor); }
    }

    public class Pix implements Pagamento {
        public void pagar(double valor) { System.out.println("Pix: " + valor); }
    }

    public class Loja {
        public void finalizarCompra(Pagamento p, double total) {
            p.pagar(total);
        }
    }

    new Loja().finalizarCompra(new Pix(), 100);

A Loja **não sabe** se é Pix ou cartão. Amanhã surge o "Boleto": basta criar a classe, e a Loja continua igual. Esse é o princípio de **programar para a interface, e não para a implementação**, base de frameworks como o Spring (injeção de dependências).

## 5. Interfaces importantes do Java
### Comparable
Define a **ordem natural** dos objetos:

    public class Aluno implements Comparable<Aluno> {
        String nome;
        double nota;

        @Override
        public int compareTo(Aluno outro) {
            return Double.compare(this.nota, outro.nota);
        }
    }

compareTo devolve **negativo** (este vem antes), **zero** (iguais) ou **positivo** (este vem depois). Com isso, Collections.sort(lista) e Arrays.sort sabem ordenar alunos.

### Comparator
Ordem **alternativa**, externa à classe:

    lista.sort(Comparator.comparing(a -> a.nome));

### Runnable
Representa uma **tarefa** a ser executada, por exemplo, em uma thread. Tem um método: void run().

### Interfaces funcionais
Uma interface com **exatamente um método abstrato** é **funcional** e pode ser escrita com **lambda** (aula 10). Exemplos: Runnable, Comparator, Function, Predicate, Consumer, Supplier.

## 6. Um exemplo completo
    interface Taxavel {
        double calcularImposto();
    }

    abstract class Veiculo implements Taxavel {
        protected String placa;
        protected double valor;

        Veiculo(String placa, double valor) {
            this.placa = placa;
            this.valor = valor;
        }

        public abstract String tipo();

        public void exibir() {
            System.out.println(tipo() + " " + placa + " imposto R$ " + calcularImposto());
        }
    }

    class Carro extends Veiculo {
        Carro(String p, double v) { super(p, v); }
        public String tipo() { return "Carro"; }
        public double calcularImposto() { return valor * 0.04; }
    }

    class Moto extends Veiculo {
        Moto(String p, double v) { super(p, v); }
        public String tipo() { return "Moto"; }
        public double calcularImposto() { return valor * 0.02; }
    }

    Veiculo[] garagem = { new Carro("ABC1D23", 50000), new Moto("XYZ9K88", 15000) };
    for (Veiculo v : garagem) v.exibir();

Saída:

    Carro ABC1D23 imposto R$ 2000.0
    Moto XYZ9K88 imposto R$ 300.0

Veja a combinação: uma **interface** (Taxavel) define o contrato, uma **classe abstrata** (Veiculo) reúne o que é comum, e as **classes concretas** completam os detalhes.

## 7. Erros comuns
1. **Tentar instanciar** classe abstrata ou interface com new.
2. **Esquecer de implementar** um método abstrato (erro de compilação).
3. **Colocar corpo** em método abstrato.
4. **Reduzir a visibilidade** ao implementar método de interface (ele é public; a implementação deve ser public).
5. **Usar extends com interface** (classe usa implements; interface estende interface).
6. **Esperar atributo de instância em interface** (são constantes).
7. **Confundir** "classe abstrata não tem construtor" (tem, e é chamado pelas subclasses).
8. **Declarar método abstrato como private ou final.**

## 8. Resumo
- **Classe abstrata** (abstract): não instancia; pode ter atributos, construtor, métodos concretos e abstratos; subclasses concretas implementam os abstratos. Relação "é um".
- **Interface**: contrato com métodos public abstract, constantes public static final; desde o Java 8, também default e static. Uma classe implementa **várias** (implements).
- Escolha: código comum entre parentes, classe abstrata; contrato entre classes diversas, interface.
- **Programe para a interface**: o código fica flexível e extensível.
- **Comparable** (ordem natural, compareTo), **Comparator** (ordem externa), **Runnable** (tarefa) e **interfaces funcionais** (um só método abstrato, usadas com lambdas).`},
"nucleo7_7":{q:[["Qual bloco executa SEMPRE, com ou sem exceção?", ["catch", "finally", "throws"], 1, "finally executa em qualquer caso, normalmente usado para liberar recursos."], ["Qual destas é uma exceção verificada (checked)?", ["NullPointerException", "IOException", "ArithmeticException"], 1, "IOException exige tratamento ou declaração. As outras são RuntimeException."], ["Qual a diferença entre throw e throws?", ["throw lança a exceção; throws a declara na assinatura do método", "São sinônimos", "throws lança e throw declara"], 0, "throw é o comando que lança; throws avisa que o método pode lançar."], ["O que ocorre com 'Integer.parseInt(\"abc\")'?", ["Retorna 0", "Lança NumberFormatException", "Retorna null"], 1, "Texto que não é número válido gera NumberFormatException."], ["Qual é a ordem correta dos catch?", ["Do mais genérico para o mais específico", "Do mais específico para o mais genérico", "Tanto faz"], 1, "Se o genérico vier antes, o específico fica inalcançável e o compilador acusa erro."], ["Qual classe é a raiz de tudo que pode ser lançado em Java?", ["Exception", "Throwable", "Error"], 1, "Throwable é a superclasse de Exception e de Error."], ["Para que serve o try-with-resources?", ["Fechar automaticamente recursos AutoCloseable ao fim do bloco", "Impedir exceções", "Criar exceções personalizadas"], 0, "O recurso é fechado automaticamente, dispensando o finally."], ["Qual saída?\n    try { System.out.print(\"A\"); int x = 1/0; System.out.print(\"B\"); }\n    catch (ArithmeticException e) { System.out.print(\"C\"); }\n    finally { System.out.print(\"D\"); }", ["ABCD", "ACD", "ABD"], 1, "Imprime A, o erro pula para o catch (C) e depois o finally (D). O B nunca executa."], ["Uma exceção personalizada que estende RuntimeException é:", ["Verificada", "Não verificada", "Um Error"], 1, "RuntimeException e subclasses são não verificadas."], ["StackOverflowError normalmente é causado por:", ["Divisão por zero", "Recursão infinita", "Arquivo inexistente"], 1, "Chamadas recursivas sem caso base estouram a pilha. É um Error, não uma Exception."]],e:[["Escreva um método **dividir(a, b)** que lance IllegalArgumentException com mensagem 'Divisor zero' quando b for 0.", "    static int dividir(int a, int b) {\n        if (b == 0) {\n            throw new IllegalArgumentException(\"Divisor zero\");\n        }\n        return a / b;\n    }"], ["Qual a saída?\n    static int f() {\n        try { return 1; }\n        finally { System.out.print(\"X\"); }\n    }\n    System.out.print(f());", "O finally executa antes de o método devolver o valor: imprime **X** e depois **1**, formando **X1**."], ["Corrija: o código não compila.\n    try { ... }\n    catch (Exception e) { ... }\n    catch (IOException e) { ... }", "IOException é subclasse de Exception, então o segundo catch seria inalcançável. Inverta: primeiro catch (IOException e), depois catch (Exception e)."], ["Crie uma exceção verificada **IdadeInvalidaException** e um método que a lance quando a idade for negativa.", "    class IdadeInvalidaException extends Exception {\n        IdadeInvalidaException(String m) { super(m); }\n    }\n    static void validar(int idade) throws IdadeInvalidaException {\n        if (idade < 0) throw new IdadeInvalidaException(\"Idade negativa\");\n    }"], ["Reescreva usando try-with-resources:\n    Scanner sc = new Scanner(System.in);\n    try { int n = sc.nextInt(); }\n    finally { sc.close(); }", "    try (Scanner sc = new Scanner(System.in)) {\n        int n = sc.nextInt();\n    }\n\nO sc.close() é chamado automaticamente."], ["Classifique em verificada ou não verificada: SQLException, NullPointerException, FileNotFoundException, IllegalArgumentException.", "SQLException: **verificada**. NullPointerException: **não verificada**. FileNotFoundException: **verificada** (subclasse de IOException). IllegalArgumentException: **não verificada**."], ["Qual exceção ocorre em cada caso? (a) int[] v = new int[2]; v[2] = 1; (b) String s = null; s.length(); (c) Object o = \"a\"; Integer i = (Integer) o;", "(a) **ArrayIndexOutOfBoundsException** (índices válidos: 0 e 1). (b) **NullPointerException**. (c) **ClassCastException**."]],b:`## Antes de começar
Programas reais enfrentam situações inesperadas: o arquivo não existe, o usuário digita "abc" onde se esperava um número, a rede cai, o banco de dados não responde, alguém divide por zero. O que o programa faz quando isso acontece? Se não tratar, ele **trava** e mostra uma mensagem assustadora. Em um sistema de tribunal, isso pode significar perder uma petição.

As **exceções** são o mecanismo do Java para **detectar e tratar erros** de forma organizada.

Ao final você será capaz de:
- explicar o que é uma exceção e como o fluxo é desviado;
- usar try, catch, finally e try-with-resources;
- diferenciar exceções verificadas (checked) e não verificadas (unchecked);
- usar throw e throws;
- criar exceções próprias;
- reconhecer a hierarquia de exceções e as mais comuns.

## 1. O que é uma exceção
Uma **exceção** é um **evento anormal** que interrompe o fluxo normal do programa. Quando ocorre, o Java cria um **objeto de exceção** com informações sobre o erro e o "lança" (throw). Se ninguém o tratar, o programa termina.

**Analogia: o alarme de incêndio.** Quando o fogo começa (a exceção), o alarme toca (é lançada) e o prédio interrompe o expediente normal. Se há uma brigada preparada (o bloco catch), ela resolve e o expediente segue. Se ninguém trata, o prédio é evacuado (o programa cai).

    int a = 10, b = 0;
    System.out.println(a / b);    // ArithmeticException: / by zero
    System.out.println("fim");    // nunca executa

## 2. try e catch
Colocamos o código **arriscado** no **try**, e a **resposta ao erro** no **catch**:

    try {
        int resultado = 10 / 0;
        System.out.println(resultado);
    } catch (ArithmeticException e) {
        System.out.println("Não pode dividir por zero!");
    }
    System.out.println("O programa continua.");

Saída:

    Não pode dividir por zero!
    O programa continua.

Quando ocorre o erro dentro do try, o Java **abandona o resto do try** e **pula para o catch** correspondente. Depois do catch, o programa segue.

### Vários catch
    try {
        String s = null;
        int[] v = new int[3];
        v[5] = 10;
        s.length();
    } catch (ArrayIndexOutOfBoundsException e) {
        System.out.println("Índice inválido");
    } catch (NullPointerException e) {
        System.out.println("Objeto nulo");
    } catch (Exception e) {
        System.out.println("Outro erro: " + e.getMessage());
    }

Só **um** catch executa (o primeiro compatível). **Regra:** coloque os catch **mais específicos primeiro** e os mais genéricos (Exception) por último. Se o genérico vier antes, o compilador dá erro (o específico seria inalcançável).

Dá para juntar tipos com **multi-catch**: catch (IOException | SQLException e).

## 3. finally
O bloco **finally** executa **sempre**, haja erro ou não. É usado para **liberar recursos** (fechar arquivos e conexões).

    try {
        System.out.println("Abrindo");
        int x = 5 / 0;
    } catch (ArithmeticException e) {
        System.out.println("Erro");
    } finally {
        System.out.println("Fechando");
    }

Saída: Abrindo, Erro, Fechando. Sem erro, a saída seria Abrindo, Fechando.

Detalhe: o finally executa mesmo se o try tiver um return. A única exceção é se o programa terminar antes (System.exit).

## 4. try-with-resources
Recursos que precisam ser fechados (arquivos, conexões, Scanner) implementam **AutoCloseable**. Com o **try-with-resources**, o Java fecha **automaticamente**:

    try (Scanner sc = new Scanner(new File("dados.txt"))) {
        while (sc.hasNextLine()) {
            System.out.println(sc.nextLine());
        }
    } catch (FileNotFoundException e) {
        System.out.println("Arquivo não encontrado");
    }

Sem precisar de finally, o sc.close() é chamado ao sair do bloco. É a forma **recomendada**.

## 5. A hierarquia das exceções
Tudo que pode ser lançado herda de **Throwable**:

    Throwable
      Error                      (problemas graves da JVM; não se trata)
        OutOfMemoryError, StackOverflowError
      Exception
        IOException, SQLException ...        (verificadas)
        RuntimeException                      (não verificadas)
          NullPointerException
          ArithmeticException
          IllegalArgumentException
          ArrayIndexOutOfBoundsException
          ClassCastException
          NumberFormatException

### Verificadas (checked) x não verificadas (unchecked)
| | verificada (checked) | não verificada (unchecked) |
|---|---|---|
| quem | Exception e subclasses, **exceto** RuntimeException | RuntimeException e subclasses, e Error |
| compilador | **obriga** a tratar (try/catch) ou declarar (throws) | **não obriga** |
| causa típica | situações externas previsíveis (arquivo, rede, banco) | erro de programação (null, índice, divisão) |
| exemplos | IOException, SQLException, FileNotFoundException | NullPointerException, ArithmeticException |

**Como lembrar:** se o erro pode acontecer mesmo com programa correto (o arquivo foi apagado), é **verificada**. Se é descuido do programador (acessar posição inexistente), é **não verificada**.

### Error
Representa problemas sérios, como falta de memória (OutOfMemoryError) ou pilha estourada por recursão infinita (StackOverflowError). Normalmente **não se captura**.

### Exceções mais comuns
- **NullPointerException:** usar um objeto que é null.
- **ArithmeticException:** divisão inteira por zero.
- **ArrayIndexOutOfBoundsException:** índice fora do vetor.
- **NumberFormatException:** Integer.parseInt("abc").
- **ClassCastException:** cast inválido.
- **IllegalArgumentException:** argumento inválido.
- **IllegalStateException:** objeto em estado inadequado.
- **FileNotFoundException / IOException:** problemas com arquivos.

## 6. throw e throws
- **throw** **lança** uma exceção (comando, com new): throw new IllegalArgumentException("Valor negativo");
- **throws** **declara** na assinatura do método que ele **pode lançar** uma exceção (quem chamar terá que tratar ou repassar).

    public void sacar(double valor) {
        if (valor > saldo) {
            throw new IllegalStateException("Saldo insuficiente");
        }
        saldo -= valor;
    }

    public void lerArquivo(String nome) throws IOException {
        FileReader fr = new FileReader(nome);   // pode lançar IOException
        ...
    }

**Dica para não confundir:** throw (sem s) é a **ação** de lançar; throws (com s) é o **aviso** na assinatura.

### Propagação
Se um método não trata a exceção, ela **sobe** para o método que o chamou, e assim sucessivamente, até alguém tratar ou o programa terminar. O caminho percorrido é a **pilha de chamadas** (stack trace), que mostra a linha onde o erro nasceu.

## 7. Exceções personalizadas
Para erros do **seu domínio**, crie classes de exceção:

    public class SaldoInsuficienteException extends Exception {
        private double falta;

        public SaldoInsuficienteException(String msg, double falta) {
            super(msg);
            this.falta = falta;
        }

        public double getFalta() { return falta; }
    }

    public void sacar(double valor) throws SaldoInsuficienteException {
        if (valor > saldo) {
            throw new SaldoInsuficienteException("Saldo insuficiente", valor - saldo);
        }
        saldo -= valor;
    }

    try {
        conta.sacar(500);
    } catch (SaldoInsuficienteException e) {
        System.out.println(e.getMessage() + ": faltam R$ " + e.getFalta());
    }

- Estender **Exception** cria uma exceção **verificada**.
- Estender **RuntimeException** cria uma **não verificada** (menos burocrática; muito usada em frameworks como o Spring).

## 8. Métodos úteis de uma exceção
- getMessage(): texto da mensagem.
- printStackTrace(): imprime a pilha de chamadas (útil para depurar).
- getCause(): a exceção original, quando houve encadeamento.

    try {
        ...
    } catch (SQLException e) {
        throw new RuntimeException("Falha ao consultar processo", e);   // preserva a causa
    }

## 9. Boas práticas
1. **Capture exceções específicas**; evite catch (Exception e) genérico em tudo.
2. **Nunca deixe o catch vazio** (engolir o erro). Pelo menos registre (log).
3. **Não use exceções para controlar fluxo normal**, pois são lentas e confusas.
4. **Feche recursos** com try-with-resources.
5. **Valide cedo** e lance exceção clara com mensagem útil.
6. **Preserve a causa** ao relançar.
7. Não exponha detalhes técnicos (SQL, pilha) ao usuário final; mostre mensagem amigável e registre o detalhe no log.

## 10. Exemplo completo: leitura segura de número
    import java.util.Scanner;

    public class Leitura {
        static int lerInteiro(Scanner sc) {
            while (true) {
                System.out.print("Digite um número: ");
                try {
                    return Integer.parseInt(sc.nextLine());
                } catch (NumberFormatException e) {
                    System.out.println("Isso não é um número. Tente de novo.");
                }
            }
        }

        public static void main(String[] args) {
            Scanner sc = new Scanner(System.in);
            int n = lerInteiro(sc);
            System.out.println("Dobro: " + (n * 2));
        }
    }

O laço só termina quando a conversão funciona. Se o usuário digita "abc", o NumberFormatException é capturado e a pergunta se repete, sem derrubar o programa.

## 11. Erros comuns
1. **catch genérico antes do específico** (erro de compilação).
2. **catch vazio.**
3. **Confundir throw e throws.**
4. **Esquecer de tratar/declarar uma exceção verificada** (erro de compilação).
5. **Capturar uma verificada que o try não pode lançar** (erro de compilação para tipos checked específicos).
6. **Esperar que finally não execute com return.** Ele executa.
7. **Usar exceção para fluxo normal.**
8. **Perder a causa** ao relançar uma nova exceção.

## 12. Resumo
- **Exceção** é um objeto lançado quando ocorre erro; se ninguém trata, o programa cai.
- **try** (código arriscado), **catch** (tratamento, do mais específico ao mais genérico), **finally** (sempre executa), **try-with-resources** (fecha recursos sozinho).
- **Verificadas** (Exception, exceto RuntimeException): o compilador obriga tratar ou declarar. **Não verificadas** (RuntimeException e Error): não obriga.
- **throw** lança; **throws** declara na assinatura.
- Crie exceções próprias estendendo **Exception** ou **RuntimeException**.
- Boas práticas: específicas, sem catch vazio, preservar a causa, fechar recursos.`},
"nucleo7_8":{q:[["Qual coleção NÃO permite elementos repetidos?", ["List", "Set", "ArrayList"], 1, "Set descarta duplicatas (usando equals/hashCode)."], ["Qual estrutura guarda pares chave-valor?", ["Set", "Queue", "Map"], 2, "Map associa cada chave única a um valor."], ["Qual declaração é inválida?", ["List<Integer> l = new ArrayList<>();", "List<int> l = new ArrayList<>();", "Map<String, Double> m = new HashMap<>();"], 1, "Generics não aceitam tipos primitivos. Use o wrapper Integer."], ["O que acontece ao chamar put com uma chave que já existe em um HashMap?", ["Lança exceção", "O valor antigo é substituído", "Cria uma segunda entrada"], 1, "Chaves são únicas, então o novo valor substitui o anterior."], ["Qual coleção mantém os elementos ORDENADOS automaticamente?", ["HashSet", "TreeSet", "LinkedHashSet"], 1, "TreeSet mantém ordem natural ou definida por Comparator."], ["Qual erro ocorre ao remover elementos de uma lista dentro de um for-each?", ["NullPointerException", "ConcurrentModificationException", "ArithmeticException"], 1, "A modificação durante a iteração é detectada. Use Iterator ou removeIf."], ["Em List<Integer> l, qual comando remove o VALOR 5?", ["l.remove(5)", "l.remove(Integer.valueOf(5))", "l.delete(5)"], 1, "remove(5) interpreta 5 como índice; para remover o valor, passa-se um objeto Integer."], ["Qual implementação de Map NÃO garante nenhuma ordem e é a mais usada?", ["TreeMap", "HashMap", "LinkedHashMap"], 1, "HashMap prioriza desempenho, sem garantir ordem."], ["Qual estrutura é adequada para uma fila (FIFO)?", ["Queue", "Set", "Map"], 0, "Queue (como LinkedList ou ArrayDeque) retira o primeiro que entrou."], ["Para que serve o Optional?", ["Representar a possível ausência de valor, evitando null", "Ordenar listas", "Criar threads"], 0, "Optional encapsula um valor que pode não existir."]],e:[["Escreva código que leia uma lista de nomes e imprima só os distintos, sem repetições.", "    List<String> nomes = List.of(\"Ana\", \"Bruno\", \"Ana\", \"Carla\", \"Bruno\");\n    Set<String> unicos = new LinkedHashSet<>(nomes);\n    for (String n : unicos) System.out.println(n);\n    // Ana, Bruno, Carla (LinkedHashSet mantém a ordem de entrada)"], ["Conte quantas vezes cada palavra aparece em {\"a\",\"b\",\"a\",\"c\",\"a\",\"b\"} e imprima.", "    Map<String,Integer> f = new HashMap<>();\n    for (String p : palavras) f.merge(p, 1, Integer::sum);\n    // a=3, b=2, c=1"], ["Corrija o erro:\n    List<Integer> l = new ArrayList<>(List.of(1,2,3,4));\n    for (Integer x : l) { if (x % 2 == 0) l.remove(x); }", "Remover dentro do for-each causa ConcurrentModificationException. Correção: l.removeIf(x -> x % 2 == 0); resultando em [1, 3]."], ["Crie uma classe genérica **Par<A,B>** com dois atributos, construtor e getters.", "    class Par<A, B> {\n        private A primeiro; private B segundo;\n        Par(A a, B b) { primeiro = a; segundo = b; }\n        A getPrimeiro() { return primeiro; }\n        B getSegundo() { return segundo; }\n    }\n    Par<String,Integer> p = new Par<>(\"Ana\", 20);"], ["Ordene uma List<String> por tamanho do texto, do menor para o maior.", "    lista.sort(Comparator.comparing(String::length));\n\nOu: lista.sort((a, b) -> a.length() - b.length());"], ["Escolha a coleção: (a) CPFs únicos de pessoas atendidas; (b) processos por número; (c) fila de atendimento; (d) lista de tarefas em ordem.", "(a) **Set** (HashSet). (b) **Map** (HashMap<String, Processo>), chave = número. (c) **Queue** (ArrayDeque/LinkedList). (d) **List** (ArrayList)."], ["Por que um HashSet<Pessoa> pode aceitar duas pessoas 'iguais' se a classe não implementou equals e hashCode?", "Sem sobrescrever, equals compara referências e hashCode usa o endereço, então dois objetos distintos com os mesmos dados são considerados diferentes. É preciso sobrescrever os dois para o Set detectar duplicatas por conteúdo."]],b:`## Antes de começar
Vetores têm um problema: o **tamanho é fixo**. Se você criou um vetor de 10 posições e chegou o 11º aluno, não cabe. Também não têm métodos prontos para procurar, remover ou ordenar. Na vida real, queremos listas que **crescem sozinhas**, conjuntos sem repetição, dicionários que ligam uma chave a um valor.

O Java oferece tudo isso no **Java Collections Framework**: um conjunto de interfaces e classes prontas para guardar e manipular grupos de objetos. E os **generics** garantem que cada coleção guarde um tipo específico, evitando erros.

Ao final você será capaz de:
- usar List, Set e Map e escolher a certa para cada problema;
- criar e usar ArrayList, LinkedList, HashSet, TreeSet, HashMap e TreeMap;
- percorrer coleções e ordená-las;
- explicar o que são generics e escrever uma classe genérica simples;
- usar Optional e Collections com segurança.

## 1. Generics: o tipo entre os sinais < >
Antes dos generics (Java 5), uma lista guardava "qualquer coisa" (Object) e era preciso converter manualmente, com risco de ClassCastException. Hoje declaramos **o tipo dos elementos**:

    List<String> nomes = new ArrayList<>();
    nomes.add("Ana");
    nomes.add(10);        // ERRO de compilação: não é String
    String n = nomes.get(0);   // sem cast

**Analogia: a caixa etiquetada.** Uma caixa com a etiqueta "Parafusos" só deve conter parafusos. Os generics colocam essa etiqueta: o compilador impede que alguém guarde um martelo ali.

### Regras
- Generics funcionam só com **tipos de referência**. Para números, usa-se a classe **wrapper**: List<Integer>, e não List<int>. A conversão entre int e Integer é automática (**autoboxing** e **unboxing**).
- O operador <> (diamante) deixa o Java deduzir o tipo: new ArrayList<>().
- Em tempo de execução, o tipo genérico é "apagado" (**type erasure**); é uma verificação feita na compilação.

### Classe genérica
    public class Caixa<T> {
        private T conteudo;

        public void guardar(T c) { conteudo = c; }
        public T pegar() { return conteudo; }
    }

    Caixa<String> c1 = new Caixa<>();
    c1.guardar("texto");
    Caixa<Integer> c2 = new Caixa<>();
    c2.guardar(42);

**T** é um parâmetro de tipo (por convenção: T de Type, E de Element, K de Key, V de Value). Também há **métodos genéricos** e restrições: <T extends Comparable<T>>.

## 2. A visão geral do framework
    Iterable
      Collection
        List     (ordenada, permite repetidos)  ArrayList, LinkedList
        Set      (sem repetidos)                HashSet, LinkedHashSet, TreeSet
        Queue    (fila)                         LinkedList, PriorityQueue, ArrayDeque
    Map          (chave -> valor; NÃO é Collection)   HashMap, LinkedHashMap, TreeMap

Memorize: **List** = lista com posições; **Set** = conjunto sem repetição; **Map** = dicionário (chave e valor); **Queue** = fila.

## 3. List
Mantém a **ordem de inserção**, permite **repetidos** e acesso por **índice** (começando em 0).

    List<String> lista = new ArrayList<>();
    lista.add("Ana");
    lista.add("Bruno");
    lista.add("Ana");           // repetido, permitido
    lista.add(1, "Carla");      // insere na posição 1
    lista.get(0);               // "Ana"
    lista.set(0, "Alice");      // troca o elemento
    lista.remove(2);            // remove pela posição
    lista.remove("Bruno");      // remove pelo objeto
    lista.size();               // quantidade
    lista.contains("Ana");      // true/false
    lista.indexOf("Carla");     // posição ou -1
    lista.isEmpty();
    lista.clear();

Atenção: em List<Integer>, remove(1) remove **pelo índice 1**, enquanto remove(Integer.valueOf(1)) remove o **valor** 1.

### ArrayList x LinkedList
| | ArrayList | LinkedList |
|---|---|---|
| estrutura | vetor dinâmico | lista duplamente encadeada |
| get(i) | **rápido** (acesso direto) | lento (percorre) |
| inserir/remover no meio | lento (desloca elementos) | rápido (ajusta ponteiros) |
| inserir no fim | rápido | rápido |
| memória | menor | maior (guarda ponteiros) |

Na prática, **ArrayList** é a escolha padrão. (Veja a aula de Estruturas de Dados.)

### List.of
    List<Integer> fixa = List.of(1, 2, 3);   // IMUTÁVEL (Java 9+)
    fixa.add(4);                             // UnsupportedOperationException

## 4. Set
**Não permite elementos repetidos**. Ideal para "quais valores distintos existem".

    Set<String> cidades = new HashSet<>();
    cidades.add("Niterói");
    cidades.add("Rio");
    cidades.add("Niterói");     // ignorado: já existe
    cidades.size();             // 2

| implementação | ordem | características |
|---|---|---|
| **HashSet** | nenhuma garantida | mais rápido (busca por hash) |
| **LinkedHashSet** | ordem de inserção | um pouco mais lento |
| **TreeSet** | **ordenado** (ordem natural ou Comparator) | busca em árvore, O(log n) |

Como o Set detecta repetidos? Pelo **equals** e **hashCode** (veja a aula de encapsulamento). Por isso as classes dos seus objetos precisam implementar os dois corretamente.

Operações de conjuntos: addAll (união), retainAll (interseção), removeAll (diferença).

## 5. Map
Guarda **pares chave-valor**. A chave é **única**; o valor pode se repetir.

**Analogia: a agenda telefônica.** O nome (chave) leva ao telefone (valor). Você procura pelo nome, e não percorrendo tudo.

    Map<String, Integer> idades = new HashMap<>();
    idades.put("Ana", 20);
    idades.put("Bruno", 25);
    idades.put("Ana", 21);            // chave repetida: SUBSTITUI o valor
    idades.get("Ana");                // 21
    idades.get("Zeca");               // null (não existe)
    idades.getOrDefault("Zeca", 0);   // 0
    idades.containsKey("Bruno");      // true
    idades.containsValue(25);         // true
    idades.remove("Bruno");
    idades.size();

| implementação | ordem |
|---|---|
| **HashMap** | nenhuma garantida; permite uma chave null; mais usado |
| **LinkedHashMap** | ordem de inserção |
| **TreeMap** | ordenado pelas chaves |

(Hashtable é a versão antiga e sincronizada; evite.)

### Percorrendo um Map
    for (Map.Entry<String, Integer> e : idades.entrySet()) {
        System.out.println(e.getKey() + " = " + e.getValue());
    }
    for (String chave : idades.keySet()) { ... }
    for (Integer valor : idades.values()) { ... }

### Contando ocorrências (padrão muito útil)
    Map<String, Integer> freq = new HashMap<>();
    for (String palavra : palavras) {
        freq.put(palavra, freq.getOrDefault(palavra, 0) + 1);
    }
    // ou: freq.merge(palavra, 1, Integer::sum);

## 6. Queue e Deque
**Fila (FIFO):** o primeiro a entrar é o primeiro a sair.

    Queue<String> fila = new LinkedList<>();
    fila.offer("A");     // entra no fim
    fila.offer("B");
    fila.peek();         // olha o primeiro sem tirar: A
    fila.poll();         // retira e devolve o primeiro: A

**PriorityQueue** retira primeiro o de maior prioridade (menor valor, por padrão). **Deque** (ArrayDeque) permite entrar e sair pelos dois lados e é a escolha moderna para **pilha** (push, pop). A classe Stack é antiga e deve ser evitada.

## 7. Percorrer coleções
    // for-each
    for (String n : nomes) { System.out.println(n); }

    // Iterator (permite remover durante a iteração)
    Iterator<String> it = nomes.iterator();
    while (it.hasNext()) {
        String n = it.next();
        if (n.startsWith("A")) it.remove();
    }

    // forEach com lambda
    nomes.forEach(n -> System.out.println(n));

**Erro clássico:** remover elementos de uma lista **dentro de um for-each** lança **ConcurrentModificationException**. Use Iterator ou removeIf: nomes.removeIf(n -> n.startsWith("A"));

## 8. Ordenação
    List<Integer> nums = new ArrayList<>(List.of(5, 2, 9, 1));
    Collections.sort(nums);                      // [1, 2, 5, 9]
    nums.sort(Comparator.reverseOrder());        // [9, 5, 2, 1]

    List<Aluno> alunos = ...;
    alunos.sort(Comparator.comparing(Aluno::getNome));
    alunos.sort(Comparator.comparingDouble(Aluno::getNota).reversed());

Para ordenar objetos, a classe pode implementar **Comparable** (ordem natural) ou você passa um **Comparator** (ordem alternativa).

## 9. A classe Collections e Arrays
- Collections.sort, reverse, shuffle, max, min, unmodifiableList, frequency.
- Arrays.asList(...), Arrays.sort(v), Arrays.toString(v) (para imprimir vetores).
- Arrays.copyOf(v, novoTamanho) copia um vetor.

## 10. Optional
**Optional<T>** representa "um valor que pode estar ausente", evitando NullPointerException:

    Optional<String> nome = Optional.ofNullable(buscar());
    String n = nome.orElse("Desconhecido");
    nome.ifPresent(x -> System.out.println(x));

Muito usado em repositórios (findById devolve Optional) e em Streams.

## 11. Exemplo completo: notas por aluno
    Map<String, List<Double>> notas = new HashMap<>();

    notas.computeIfAbsent("Ana", k -> new ArrayList<>()).add(8.0);
    notas.computeIfAbsent("Ana", k -> new ArrayList<>()).add(6.0);
    notas.computeIfAbsent("Bruno", k -> new ArrayList<>()).add(9.5);

    for (Map.Entry<String, List<Double>> e : notas.entrySet()) {
        double soma = 0;
        for (double n : e.getValue()) soma += n;
        System.out.println(e.getKey() + ": média " + soma / e.getValue().size());
    }

Saída (a ordem pode variar): Ana: média 7.0 / Bruno: média 9.5. Aqui o Map liga cada aluno à sua lista de notas.

## 12. Como escolher a coleção
- Preciso de **ordem e acesso por posição**, aceito repetidos: **ArrayList**.
- Preciso de **valores únicos**: **HashSet** (ou TreeSet se quiser ordenado).
- Preciso **buscar por chave**: **HashMap** (TreeMap se quiser chaves ordenadas).
- Preciso de **fila**: ArrayDeque/LinkedList. De **pilha**: ArrayDeque.
- Preciso **manter a ordem de inserção** num Set/Map: LinkedHashSet/LinkedHashMap.

## 13. Erros comuns
1. **Usar tipo primitivo** em generics (List<int>).
2. **Esquecer equals/hashCode** em objetos guardados em Set ou chaves de Map.
3. **Remover dentro do for-each** (ConcurrentModificationException).
4. **Confundir remove(int) e remove(Object)** em List<Integer>.
5. **Alterar List.of(...)** (imutável).
6. **Acessar get(i) em índice inexistente** (IndexOutOfBoundsException).
7. **Esperar ordem em HashSet/HashMap.**
8. **Esquecer que Map não é Collection** e não tem add.
9. **Usar get() de Map sem tratar null.**

## 14. Resumo
- **Generics** (<T>) dão segurança de tipos e dispensam casts; usam wrappers (Integer, Double).
- **List**: ordenada, com repetidos, por índice (ArrayList é o padrão; LinkedList para inserções no meio).
- **Set**: sem repetidos (HashSet rápido; LinkedHashSet mantém ordem; TreeSet ordena). Usa equals/hashCode.
- **Map**: chave -> valor, chave única (HashMap, LinkedHashMap, TreeMap).
- **Queue/Deque**: fila e pilha (ArrayDeque, PriorityQueue).
- Percorra com for-each, Iterator ou forEach; ordene com Comparable/Comparator.
- **Optional** representa ausência de valor sem null.`},
"nucleo7_9":{q:[["O que caracteriza uma interface funcional?", ["Ter exatamente um método abstrato", "Não ter métodos", "Ter apenas métodos default"], 0, "Só assim pode ser implementada por uma lambda."], ["Qual interface funcional recebe um valor e devolve boolean?", ["Function", "Predicate", "Supplier"], 1, "Predicate<T> tem o método test, que devolve boolean."], ["Qual destas operações é TERMINAL?", ["filter", "map", "collect"], 2, "collect encerra o pipeline e produz o resultado. filter e map são intermediárias."], ["Qual o resultado?\n    List.of(1,2,3,4).stream().filter(n -> n % 2 == 0).map(n -> n * 10).toList()", ["[20, 40]", "[10, 30]", "[2, 4]"], 0, "Filtra os pares (2, 4) e multiplica por 10: [20, 40]."], ["O que acontece se um pipeline não tiver operação terminal?", ["Executa normalmente", "Nada é executado", "Erro de compilação"], 1, "As operações intermediárias são preguiçosas e só rodam quando há operação terminal."], ["Qual referência a método equivale a s -> s.length()?", ["String::length", "String.length", "length::String"], 0, "Classe::métodoDeInstância usa o próprio parâmetro como objeto."], ["Qual Collector é equivalente ao GROUP BY do SQL?", ["joining", "groupingBy", "counting"], 1, "groupingBy agrupa os elementos por uma chave."], ["Uma variável local usada dentro de uma lambda precisa ser:", ["static", "final ou efetivamente final", "volatile"], 1, "Não pode ser alterada depois de capturada."], ["O que ocorre ao usar um Stream duas vezes após uma operação terminal?", ["Funciona normalmente", "IllegalStateException", "Retorna lista vazia"], 1, "Um stream só pode ser consumido uma vez."], ["Qual interface funcional não recebe nada e devolve um valor?", ["Consumer", "Supplier", "Predicate"], 1, "Supplier<T> tem o método get() e fornece um valor."]],e:[["Dada List<Integer> n = List.of(3, 8, 12, 5, 20), obtenha a soma dos números maiores que 7.", "    int soma = n.stream()\n        .filter(x -> x > 7)\n        .mapToInt(Integer::intValue)\n        .sum();\n    // 8 + 12 + 20 = 40"], ["Dada List<String> nomes, gere uma String com os nomes em MAIÚSCULAS separados por vírgula.", "    String r = nomes.stream()\n        .map(String::toUpperCase)\n        .collect(Collectors.joining(\", \"));"], ["Reescreva com lambda:\n    Comparator<String> c = new Comparator<String>() {\n        public int compare(String a, String b) { return b.compareTo(a); }\n    };", "    Comparator<String> c = (a, b) -> b.compareTo(a);\n\nOu ainda: Comparator.reverseOrder()."], ["Dada uma List<Processo> com o método getVara(), conte quantos processos há por vara.", "    Map<String, Long> q = processos.stream()\n        .collect(Collectors.groupingBy(Processo::getVara, Collectors.counting()));"], ["Verifique se TODOS os números de uma lista são positivos e se ALGUM é maior que 100.", "    boolean todos = lista.stream().allMatch(x -> x > 0);\n    boolean algum = lista.stream().anyMatch(x -> x > 100);"], ["Por que este código não imprime nada?\n    lista.stream().filter(x -> x > 5).map(x -> x * 2);", "Falta a **operação terminal**. filter e map são intermediárias (preguiçosas) e nada executa sem uma terminal. Corrija com .forEach(System.out::println) ou .toList()."], ["Qual é a saída?\n    Stream.of(\"a\",\"bb\",\"ccc\",\"dd\")\n        .filter(s -> s.length() == 2)\n        .forEach(System.out::println);", "Imprime os textos de tamanho 2, um por linha: **bb** e **dd**."]],b:`## Antes de começar
Você tem uma lista de 1.000 processos e quer: filtrar os do TRF-2, pegar só o número, ordenar e imprimir. Com o que você já sabe, escreveria um laço com if, uma lista auxiliar, outro laço para ordenar... É muito código para uma ideia simples.

Desde o Java 8, as **expressões lambda** e a **Stream API** permitem escrever isso em poucas linhas, de forma **declarativa**: você diz **o que** quer, e não **como** fazer cada passo. É o estilo que mais aparece no Java moderno e nas provas recentes.

Ao final você será capaz de:
- escrever expressões lambda e referências a métodos;
- usar as interfaces funcionais Predicate, Function, Consumer e Supplier;
- construir pipelines de Stream com filter, map, sorted, collect, reduce;
- diferenciar operações intermediárias e terminais;
- agrupar e contar dados com Collectors.

## 1. Expressão lambda
Uma **lambda** é uma **função anônima**, um pedacinho de código que você passa como se fosse um valor.

**Analogia: o bilhete de instrução.** Em vez de contratar um funcionário fixo para fazer uma tarefa (criar uma classe), você entrega um bilhete: "pegue um número e devolva o dobro". A lambda é esse bilhete.

Sintaxe: **(parâmetros) -> corpo**

    (a, b) -> a + b                  // recebe a e b, devolve a soma
    x -> x * 2                       // um parâmetro: parênteses opcionais
    () -> System.out.println("Oi")   // sem parâmetros
    (a, b) -> {                      // corpo com várias linhas e return
        int soma = a + b;
        return soma;
    }

### Onde se usa: interfaces funcionais
Uma lambda só pode ser usada onde se espera uma **interface funcional**: interface com **um único método abstrato**.

Antes (classe anônima):

    Comparator<String> c = new Comparator<String>() {
        public int compare(String a, String b) {
            return a.length() - b.length();
        }
    };

Agora (lambda):

    Comparator<String> c = (a, b) -> a.length() - b.length();

Outro exemplo:

    Runnable tarefa = () -> System.out.println("Executando!");
    new Thread(tarefa).start();

A anotação **@FunctionalInterface** deixa claro (e o compilador confere) que a interface é funcional.

### Variáveis capturadas
Uma lambda pode usar variáveis locais do método onde foi criada, mas elas devem ser **final ou efetivamente final** (não podem ser alteradas depois).

    int limite = 10;
    Predicate<Integer> maior = n -> n > limite;   // OK
    // limite = 20;  (isso quebraria a lambda: erro de compilação)

## 2. Referências a métodos (::)
Atalho quando a lambda apenas **chama um método existente**:

| tipo | lambda | referência |
|---|---|---|
| método estático | x -> Integer.parseInt(x) | Integer::parseInt |
| método de instância de um objeto | x -> System.out.println(x) | System.out::println |
| método de instância do parâmetro | s -> s.length() | String::length |
| construtor | () -> new ArrayList<>() | ArrayList::new |

## 3. As interfaces funcionais principais (java.util.function)
| interface | método | recebe e devolve | exemplo |
|---|---|---|---|
| **Predicate<T>** | test | T -> boolean | n -> n > 0 |
| **Function<T,R>** | apply | T -> R | s -> s.length() |
| **Consumer<T>** | accept | T -> nada | s -> System.out.println(s) |
| **Supplier<T>** | get | nada -> T | () -> "olá" |
| **UnaryOperator<T>** | apply | T -> T | s -> s.toUpperCase() |
| **BinaryOperator<T>** | apply | (T,T) -> T | (a, b) -> a + b |

**Como lembrar:** Predicate **testa** (sim/não); Function **transforma**; Consumer **consome** (faz algo e não devolve); Supplier **fornece** (entrega sem receber nada).

    Predicate<String> vazio = s -> s.isEmpty();
    vazio.test("");                       // true
    Predicate<String> naoVazio = vazio.negate();   // também há and() e or()

    Function<Integer, Integer> dobro = x -> x * 2;
    dobro.apply(5);                       // 10

## 4. Streams
Um **Stream** é uma **sequência de elementos** sobre a qual se aplicam operações em **cadeia** (pipeline). **Não guarda dados e não altera a fonte**: produz um novo resultado.

**Analogia: a esteira de fábrica.** Os produtos (elementos) passam por estações em sequência: uma separa (filter), outra transforma (map), outra ordena (sorted) e, no fim, alguém empacota (collect).

Um pipeline tem **três partes**:
1. **Fonte**: lista.stream(), Arrays.stream(v), Stream.of(...), IntStream.range(1, 5).
2. **Operações intermediárias** (devolvem outro Stream; são **preguiçosas**, só executam quando há operação terminal).
3. **Operação terminal** (encerra e produz o resultado).

    List<Integer> nums = List.of(5, 2, 8, 1, 9, 4);

    List<Integer> resultado = nums.stream()
        .filter(n -> n > 3)          // intermediária: 5, 8, 9, 4
        .map(n -> n * 2)             // intermediária: 10, 16, 18, 8
        .sorted()                    // intermediária: 8, 10, 16, 18
        .collect(Collectors.toList());   // terminal

    // resultado = [8, 10, 16, 18]

### Operações intermediárias
- **filter(Predicate)**: mantém só os que satisfazem a condição.
- **map(Function)**: transforma cada elemento.
- **sorted()** / sorted(Comparator): ordena.
- **distinct()**: remove repetidos.
- **limit(n)** e **skip(n)**: pega os n primeiros / pula os n primeiros.
- **flatMap**: "achata" listas de listas em um fluxo só.
- **peek(Consumer)**: espia (útil para depurar).

### Operações terminais
- **collect(...)**: reúne em lista, set, map.
- **toList()** (Java 16+): atalho para lista imutável.
- **forEach(Consumer)**: executa algo em cada elemento.
- **count()**: quantidade.
- **sum(), average(), min(), max()**: nas versões numéricas (IntStream etc.).
- **reduce(...)**: combina todos em um valor.
- **anyMatch / allMatch / noneMatch**: testes que devolvem boolean.
- **findFirst() / findAny()**: devolvem Optional.

    boolean temNegativo = nums.stream().anyMatch(n -> n < 0);
    long pares = nums.stream().filter(n -> n % 2 == 0).count();
    int soma = nums.stream().mapToInt(Integer::intValue).sum();
    int total = nums.stream().reduce(0, (a, b) -> a + b);

### Streams numéricos
IntStream, LongStream e DoubleStream evitam o custo de boxing e oferecem sum, average, max.

    IntStream.rangeClosed(1, 5).sum();                  // 15
    nums.stream().mapToInt(n -> n).average();           // OptionalDouble

**Regra importante:** um Stream **só pode ser usado uma vez**. Depois de uma operação terminal, tentar reutilizá-lo gera IllegalStateException.

## 5. Collectors
O collect usa os **Collectors** para montar o resultado:

    // para lista, conjunto, mapa
    stream.collect(Collectors.toList());
    stream.collect(Collectors.toSet());
    stream.collect(Collectors.toMap(p -> p.getNumero(), p -> p.getAssunto()));

    // texto: junta tudo
    nomes.stream().collect(Collectors.joining(", "));    // "Ana, Bruno, Carla"

    // agrupar
    Map<String, List<Processo>> porVara = processos.stream()
        .collect(Collectors.groupingBy(Processo::getVara));

    // contar por grupo
    Map<String, Long> qtdPorVara = processos.stream()
        .collect(Collectors.groupingBy(Processo::getVara, Collectors.counting()));

    // dividir em dois grupos (true/false)
    Map<Boolean, List<Integer>> parte = nums.stream()
        .collect(Collectors.partitioningBy(n -> n % 2 == 0));

groupingBy é o equivalente ao **GROUP BY** do SQL; filter é o WHERE; sorted é o ORDER BY; map é o SELECT de colunas.

## 6. Um exemplo completo
    record Servidor(String nome, String cargo, double salario) {}

    List<Servidor> lista = List.of(
        new Servidor("Ana", "Analista", 12000),
        new Servidor("Bruno", "Técnico", 7000),
        new Servidor("Carla", "Analista", 13000),
        new Servidor("Davi", "Técnico", 7500)
    );

    // 1) nomes dos analistas, em ordem alfabética
    List<String> analistas = lista.stream()
        .filter(s -> s.cargo().equals("Analista"))
        .map(Servidor::nome)
        .sorted()
        .toList();
    // [Ana, Carla]

    // 2) salário médio por cargo
    Map<String, Double> media = lista.stream()
        .collect(Collectors.groupingBy(Servidor::cargo,
                 Collectors.averagingDouble(Servidor::salario)));
    // {Analista=12500.0, Técnico=7250.0}

    // 3) maior salário
    Optional<Servidor> maior = lista.stream()
        .max(Comparator.comparingDouble(Servidor::salario));
    // Carla

Cada pipeline equivale a laços com vários ifs e listas auxiliares, em muito menos código e com a intenção mais clara.

(O **record** é um tipo compacto para dados imutáveis, disponível desde o Java 16; gera construtor, getters como nome(), equals, hashCode e toString.)

## 7. Streams paralelos
Trocar stream() por parallelStream() divide o trabalho entre núcleos do processador. Ajuda em grandes volumes e operações independentes, mas **não é sempre mais rápido** e exige cuidado com estado compartilhado.

## 8. Erros comuns
1. **Esquecer a operação terminal**: sem ela, nada executa (preguiça).
2. **Reutilizar um stream** já consumido (IllegalStateException).
3. **Alterar variável local dentro da lambda** (precisa ser efetivamente final).
4. **Achar que o stream modifica a lista original**: ele produz um novo resultado.
5. **Usar lambda onde a interface não é funcional.**
6. **Confundir map e filter**: map transforma, filter seleciona.
7. **Usar forEach para acumular resultados** em vez de collect/reduce.
8. **Chamar get() em Optional vazio** (NoSuchElementException); prefira orElse, ifPresent.

## 9. Resumo
- **Lambda**: (parâmetros) -> corpo; só vale para **interfaces funcionais** (um método abstrato).
- **Referência a método**: Classe::metodo.
- Interfaces: **Predicate** (testa), **Function** (transforma), **Consumer** (consome), **Supplier** (fornece).
- **Stream**: fonte, operações intermediárias (preguiçosas: filter, map, sorted, distinct, limit) e **uma** terminal (collect, forEach, count, reduce, anyMatch...). Não altera a fonte e se usa uma vez.
- **Collectors**: toList, toSet, toMap, joining, groupingBy, counting, partitioningBy.
- Correspondência com SQL: filter=WHERE, map=SELECT, sorted=ORDER BY, groupingBy=GROUP BY.`},
"nucleo0_1":{q:[["Qual consulta devolve corretamente processos sem vara (vara_id nulo)?", ["WHERE vara_id = NULL", "WHERE vara_id IS NULL", "WHERE vara_id == 0"], 1, "NULL só se testa com IS NULL. Comparar com = dá resultado desconhecido."], ["Qual a diferença entre WHERE e HAVING?", ["WHERE filtra linhas antes de agrupar; HAVING filtra grupos depois", "São idênticos", "HAVING roda antes do GROUP BY"], 0, "HAVING aceita funções de agregação, pois atua sobre os grupos já formados."], ["Qual JOIN devolve todas as linhas da tabela da esquerda, mesmo sem correspondência?", ["INNER JOIN", "LEFT JOIN", "CROSS JOIN"], 1, "LEFT JOIN preserva a esquerda e completa com NULL a direita."], ["O que faz COUNT(*) em comparação com COUNT(coluna)?", ["COUNT(*) conta todas as linhas; COUNT(coluna) ignora valores NULL", "São sempre iguais", "COUNT(coluna) conta linhas, e COUNT(*) conta colunas"], 0, "COUNT(coluna) só conta valores não nulos."], ["Qual comando NÃO pertence ao grupo DDL?", ["CREATE", "ALTER", "UPDATE"], 2, "UPDATE é DML. CREATE e ALTER definem estruturas (DDL)."], ["Qual função de janela atribui posição com empates e PULA números (1, 1, 3)?", ["ROW_NUMBER", "RANK", "DENSE_RANK"], 1, "RANK pula posições após empate. DENSE_RANK não pula."], ["Qual a letra I do ACID?", ["Integridade", "Isolamento", "Indexação"], 1, "Isolamento: transações simultâneas não interferem entre si."], ["O que acontece ao executar 'DELETE FROM processos;' sem WHERE?", ["Nada", "Apaga todas as linhas da tabela", "Apaga a tabela"], 1, "Sem WHERE, a operação atinge todas as linhas. A estrutura da tabela permanece."], ["Qual operador junta resultados MANTENDO os repetidos?", ["UNION", "UNION ALL", "INTERSECT"], 1, "UNION remove repetidos. UNION ALL os mantém e é mais rápido."], ["Para listar varas sem nenhum processo, a melhor estratégia é:", ["INNER JOIN com WHERE p.id IS NULL", "LEFT JOIN de varas com processos e WHERE p.id IS NULL", "COUNT(*) sem GROUP BY"], 1, "O LEFT JOIN mantém as varas, e as sem processo trazem NULL no lado dos processos."], ["Qual a ordem de EXECUÇÃO lógica correta?", ["SELECT, FROM, WHERE", "FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY", "WHERE, FROM, SELECT"], 1, "Por isso o alias do SELECT não vale no WHERE, mas vale no ORDER BY."]],e:[["Usando as tabelas do exemplo, escreva a consulta: número e valor dos processos ATIVOS com valor entre 5000 e 12000, do maior para o menor.", "    SELECT numero, valor\n    FROM processos\n    WHERE situacao = 'Ativo' AND valor BETWEEN 5000 AND 12000\n    ORDER BY valor DESC;\n\nResultado: 0002 (12000), 0004 (8000), 0001 (5000). BETWEEN é inclusivo."], ["Mostre o assunto e a quantidade de processos, somente assuntos com 2 ou mais processos.", "    SELECT assunto, COUNT(*) AS qtd\n    FROM processos\n    GROUP BY assunto\n    HAVING COUNT(*) >= 2;\n\nResultado: Previdenciário (2) e Tributário (2)."], ["Liste número do processo e nome da vara, incluindo os processos sem vara (o nome aparece vazio).", "    SELECT p.numero, v.nome\n    FROM processos p\n    LEFT JOIN varas v ON v.id = p.vara_id;\n\nO processo 0005 aparece com nome NULL."], ["Qual é a saída de COUNT(vara_id) e de COUNT(*) na tabela processos?", "COUNT(*) = **5** (todas as linhas). COUNT(vara_id) = **4**, pois o processo 5 tem vara_id NULL e é ignorado."], ["Escreva uma consulta que mostre, para cada vara (inclusive sem processos), a quantidade de processos.", "    SELECT v.nome, COUNT(p.id) AS qtd\n    FROM varas v\n    LEFT JOIN processos p ON p.vara_id = v.id\n    GROUP BY v.nome;\n\nA Vara Especial aparece com 0, por usar COUNT(p.id) e não COUNT(*)."], ["Encontre os processos de valor acima da média geral.", "    SELECT numero, valor\n    FROM processos\n    WHERE valor > (SELECT AVG(valor) FROM processos);\n\nMédia = 9600, então: 0002 (12000) e 0005 (20000)."], ["Usando função de janela, mostre cada processo com sua posição de valor (1 = maior) dentro do próprio assunto.", "    SELECT numero, assunto, valor,\n           RANK() OVER (PARTITION BY assunto ORDER BY valor DESC) AS posicao\n    FROM processos;"], ["Por que esta consulta dá erro?\n    SELECT assunto, valor, COUNT(*)\n    FROM processos GROUP BY assunto;", "A coluna **valor** não está no GROUP BY nem dentro de uma agregação. Corrija agrupando também por valor, ou usando SUM(valor)/MAX(valor), conforme o objetivo."], ["Explique a diferença entre DELETE, TRUNCATE e DROP.", "DELETE remove linhas (pode ter WHERE e pode ser desfeito em transação). TRUNCATE esvazia a tabela inteira de forma rápida. DROP apaga a tabela inteira, com estrutura e dados."], ["Em uma transferência de R$ 100 da conta 1 para a conta 2, por que precisamos de transação?", "Para garantir **atomicidade**: o débito e o crédito ocorrem juntos ou nenhum ocorre. Sem isso, uma falha entre os dois UPDATEs faria o dinheiro desaparecer. Usa-se BEGIN, os dois UPDATEs e COMMIT (ou ROLLBACK em caso de erro)."]],b:`## Antes de começar
Imagine uma biblioteca com milhões de fichas. Você não vai ler todas para achar "livros de Machado de Assis publicados antes de 1900". Você **pede** ao bibliotecário: "traga os livros do autor X, publicados antes de 1900, em ordem de título". Você diz **o que** quer, e ele decide **como** buscar.

**SQL** (Structured Query Language, "linguagem de consulta estruturada") é essa forma de pedir dados a um banco de dados relacional. É a linguagem mais cobrada em provas de TI e usada no trabalho diário de qualquer sistema do Judiciário (PJe, eproc, sistemas de gestão).

Ao final você será capaz de:
- escrever consultas com SELECT, WHERE, ORDER BY e LIMIT;
- usar funções de agregação com GROUP BY e HAVING;
- ligar tabelas com INNER, LEFT, RIGHT e FULL JOIN;
- escrever subconsultas e usar CTEs (WITH);
- usar funções de janela (ROW_NUMBER, RANK, SUM OVER);
- inserir, alterar e apagar dados (INSERT, UPDATE, DELETE);
- criar e alterar tabelas (CREATE, ALTER, DROP) e entender transações.

## 0. O banco de exemplo
Todos os exemplos usam estas duas tabelas de um tribunal fictício.

**varas**

| id | nome | cidade |
|---|---|---|
| 1 | 1ª Vara Federal | Rio de Janeiro |
| 2 | 2ª Vara Federal | Niterói |
| 3 | Vara Especial | Vitória |

**processos**

| id | numero | assunto | valor | vara_id | situacao |
|---|---|---|---|---|---|
| 1 | 0001 | Previdenciário | 5000 | 1 | Ativo |
| 2 | 0002 | Tributário | 12000 | 1 | Ativo |
| 3 | 0003 | Previdenciário | 3000 | 2 | Arquivado |
| 4 | 0004 | Administrativo | 8000 | 2 | Ativo |
| 5 | 0005 | Tributário | 20000 | NULL | Ativo |

Note que o processo 5 **não tem vara** (NULL) e que a Vara Especial (3) **não tem processos**. Esses detalhes vão importar nos JOINs.

## 1. SELECT: pedindo colunas
    SELECT numero, assunto FROM processos;

- **SELECT** diz **quais colunas** quero.
- **FROM** diz **de qual tabela**.

Para pedir todas as colunas: SELECT * FROM processos; (útil para explorar, mas **evite em sistemas reais**: traz dados desnecessários).

### Apelidos (alias) com AS
    SELECT numero AS processo, valor * 1.1 AS valor_corrigido FROM processos;

### DISTINCT: sem repetições
    SELECT DISTINCT assunto FROM processos;

Resultado: Previdenciário, Tributário, Administrativo (cada um uma vez).

## 2. WHERE: filtrando linhas
    SELECT numero, valor FROM processos WHERE valor > 7000;

Resultado: processos 2, 4 e 5.

### Operadores
| operador | uso | exemplo |
|---|---|---|
| = <> (ou !=) < > <= >= | comparação | valor <> 5000 |
| AND, OR, NOT | combinação | situacao = 'Ativo' AND valor > 6000 |
| BETWEEN a AND b | faixa **inclusiva** | valor BETWEEN 5000 AND 12000 |
| IN (lista) | pertence | assunto IN ('Tributário','Administrativo') |
| LIKE | padrão de texto | assunto LIKE 'Prev%' |
| IS NULL / IS NOT NULL | testa nulo | vara_id IS NULL |

**LIKE:** % significa "qualquer sequência de caracteres" e _ significa "exatamente um caractere". 'Prev%' encontra quem começa com Prev; '%ário' encontra quem termina com ário.

### A pegadinha do NULL
**NULL** significa "valor desconhecido/ausente". Não é zero nem texto vazio. Qualquer comparação com NULL resulta em **desconhecido** (nem verdadeiro nem falso):

    WHERE vara_id = NULL     -- ERRADO: não devolve nada
    WHERE vara_id IS NULL    -- CERTO: devolve o processo 5

Outras regras do NULL: NULL + 5 é NULL; as agregações (SUM, AVG, COUNT(coluna)) **ignoram** NULLs; COUNT(*) conta linhas inteiras. A função **COALESCE(x, 0)** troca NULL por um valor padrão.

### Precedência: AND antes de OR
    WHERE assunto = 'Tributário' OR assunto = 'Previdenciário' AND valor > 4000

é lido como Tributário **OU** (Previdenciário E valor > 4000). Use **parênteses** para deixar claro o que se deseja.

## 3. ORDER BY e LIMIT
    SELECT numero, valor FROM processos ORDER BY valor DESC;

- **ASC** (crescente, é o padrão) e **DESC** (decrescente).
- Vários critérios: ORDER BY assunto ASC, valor DESC.
- **LIMIT n** limita a quantidade (PostgreSQL, MySQL); em SQL Server usa-se TOP n; em Oracle, FETCH FIRST n ROWS ONLY.
- **OFFSET** pula linhas (paginação): LIMIT 10 OFFSET 20.

Os 3 processos de maior valor:

    SELECT numero, valor FROM processos ORDER BY valor DESC LIMIT 3;

## 4. Funções de agregação
Resumem várias linhas em **um valor**:

| função | faz |
|---|---|
| COUNT(*) | conta linhas |
| COUNT(col) | conta valores não nulos |
| SUM(col) | soma |
| AVG(col) | média |
| MIN(col) / MAX(col) | menor / maior |

    SELECT COUNT(*) AS total, SUM(valor) AS soma, AVG(valor) AS media FROM processos;

Resultado: total 5, soma 48000, media 9600.

## 5. GROUP BY: agrupar
Calcula a agregação **por grupo**.

**Analogia: separar as fichas em pilhas.** Você separa os processos em pilhas por assunto e depois conta/soma cada pilha.

    SELECT assunto, COUNT(*) AS qtd, SUM(valor) AS total
    FROM processos
    GROUP BY assunto;

| assunto | qtd | total |
|---|---|---|
| Previdenciário | 2 | 8000 |
| Tributário | 2 | 32000 |
| Administrativo | 1 | 8000 |

**Regra de ouro:** toda coluna do SELECT que **não** está dentro de uma função de agregação **tem de estar no GROUP BY**.

### HAVING: filtrar grupos
- **WHERE** filtra **linhas**, **antes** de agrupar.
- **HAVING** filtra **grupos**, **depois** de agrupar (pode usar agregações).

    SELECT assunto, SUM(valor) AS total
    FROM processos
    WHERE situacao = 'Ativo'
    GROUP BY assunto
    HAVING SUM(valor) > 10000;

### Ordem de escrita e de execução
Escrita: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.
**Execução lógica:** FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT. Por isso um alias criado no SELECT **não pode** ser usado no WHERE (ainda não existe), mas pode no ORDER BY.

## 6. JOIN: juntando tabelas
Os dados ficam em tabelas separadas (para não repetir informação) e o JOIN as **reúne** por uma coluna em comum, normalmente chave estrangeira = chave primária.

**Analogia: duas listas ligadas por um número.** Uma lista de processos traz o "código da vara"; outra lista de varas traz o nome de cada código. O JOIN faz a ligação.

### INNER JOIN
Devolve só as linhas com **correspondência nas duas** tabelas.

    SELECT p.numero, v.nome
    FROM processos p
    INNER JOIN varas v ON v.id = p.vara_id;

Resultado: processos 1 a 4. O processo 5 (sem vara) **some**, e a Vara Especial (sem processos) também.

### LEFT JOIN
Devolve **todas as linhas da esquerda** e, quando não há par, completa com NULL.

    SELECT p.numero, v.nome
    FROM processos p
    LEFT JOIN varas v ON v.id = p.vara_id;

Resultado: processos 1 a 5, e o processo 5 aparece com nome NULL.

### RIGHT JOIN
O contrário: todas as linhas da **direita**. O mesmo que inverter as tabelas num LEFT JOIN. A Vara Especial apareceria com número NULL.

### FULL JOIN (FULL OUTER)
**Todas** as linhas de ambos os lados, com NULL onde não há par. (MySQL não tem FULL JOIN direto.)

### CROSS JOIN
Produto cartesiano: **cada linha de A com cada linha de B** (3 varas x 5 processos = 15 linhas). Raramente se quer isso; esquecer o ON em um JOIN pode causar isso por acidente.

### Quadro-resumo
| tipo | traz |
|---|---|
| INNER | só quem tem par |
| LEFT | tudo da esquerda + pares |
| RIGHT | tudo da direita + pares |
| FULL | tudo de ambos |
| CROSS | todas as combinações |

### Truque: encontrar quem NÃO tem correspondência
Varas sem nenhum processo:

    SELECT v.nome
    FROM varas v
    LEFT JOIN processos p ON p.vara_id = v.id
    WHERE p.id IS NULL;

Resultado: Vara Especial.

### Contar por vara, incluindo zero
    SELECT v.nome, COUNT(p.id) AS qtd
    FROM varas v
    LEFT JOIN processos p ON p.vara_id = v.id
    GROUP BY v.nome;

Use COUNT(p.id), e **não** COUNT(*), para a Vara Especial dar 0 (COUNT(*) contaria a linha única com NULL e daria 1).

### Self join e vários JOINs
Uma tabela pode se juntar com **ela mesma** (usando aliases diferentes), útil para hierarquias (funcionário e chefe). E é possível encadear vários JOINs na mesma consulta.

## 7. Subconsultas
Uma **subconsulta** é um SELECT dentro de outro.

    -- processos com valor acima da média
    SELECT numero, valor
    FROM processos
    WHERE valor > (SELECT AVG(valor) FROM processos);

Tipos:
- **Escalar:** devolve um valor só (como acima).
- **De lista, com IN:** WHERE vara_id IN (SELECT id FROM varas WHERE cidade = 'Niterói')
- **Com EXISTS:** testa se a subconsulta devolve alguma linha.
- **Na cláusula FROM** (tabela derivada), com alias.

    SELECT v.nome
    FROM varas v
    WHERE EXISTS (SELECT 1 FROM processos p WHERE p.vara_id = v.id);

Esta é **correlacionada**: usa a coluna v.id da consulta externa e é reavaliada a cada linha.

**Cuidado com NOT IN e NULL:** se a lista contiver NULL, NOT IN não devolve nada. Prefira **NOT EXISTS**.

## 8. CTE (WITH)
Uma **CTE** (Common Table Expression) dá um nome a uma subconsulta, deixando a consulta mais legível:

    WITH por_vara AS (
        SELECT vara_id, SUM(valor) AS total
        FROM processos
        GROUP BY vara_id
    )
    SELECT v.nome, pv.total
    FROM por_vara pv
    JOIN varas v ON v.id = pv.vara_id
    WHERE pv.total > 10000;

CTEs também podem ser **recursivas** (percorrer hierarquias e árvores).

## 9. Operações de conjuntos
- **UNION**: junta resultados e **remove repetidos**.
- **UNION ALL**: junta e **mantém repetidos** (mais rápido).
- **INTERSECT**: só o que aparece nos dois.
- **EXCEPT** (MINUS no Oracle): o que está no primeiro e não no segundo.

As consultas devem ter o **mesmo número de colunas** com tipos compatíveis.

## 10. Funções de janela (window functions)
Calculam algo **sobre um conjunto de linhas relacionadas, sem colapsá-las** em uma só (diferente do GROUP BY, que reduz).

**Analogia: ranking em sala de aula.** Cada aluno continua na lista, mas ao lado do nome aparece a sua posição na turma e a média da turma.

Sintaxe: função() **OVER (PARTITION BY ... ORDER BY ...)**

- **PARTITION BY**: divide em grupos (como o GROUP BY, mas sem juntar linhas).
- **ORDER BY**: define a ordem dentro da partição.

    SELECT numero, assunto, valor,
           ROW_NUMBER() OVER (PARTITION BY assunto ORDER BY valor DESC) AS posicao,
           SUM(valor)   OVER (PARTITION BY assunto) AS total_assunto
    FROM processos;

| numero | assunto | valor | posicao | total_assunto |
|---|---|---|---|---|
| 0002 | Tributário | 12000 | ... | 32000 |

(O processo de maior valor de cada assunto recebe posição 1.)

### Principais funções
| função | faz |
|---|---|
| ROW_NUMBER() | numera 1, 2, 3... sem empates |
| RANK() | posição com empates e **pula** números (1, 1, 3) |
| DENSE_RANK() | posição com empates **sem pular** (1, 1, 2) |
| LAG(col) / LEAD(col) | valor da linha **anterior** / **seguinte** |
| SUM/AVG/COUNT ... OVER | agregação acumulada ou por partição |
| NTILE(n) | divide em n faixas |

Exemplo clássico: **o maior processo de cada assunto**.

    SELECT * FROM (
        SELECT p.*, ROW_NUMBER() OVER (PARTITION BY assunto ORDER BY valor DESC) AS rn
        FROM processos p
    ) t
    WHERE rn = 1;

Não se pode filtrar função de janela direto no WHERE, por isso a subconsulta.

## 11. Alterando dados: DML
**INSERT** (inserir):

    INSERT INTO varas (id, nome, cidade) VALUES (4, '3ª Vara Federal', 'Campos');

**UPDATE** (atualizar):

    UPDATE processos SET situacao = 'Arquivado' WHERE id = 1;

**DELETE** (apagar):

    DELETE FROM processos WHERE situacao = 'Arquivado';

**PERIGO:** UPDATE e DELETE **sem WHERE** atingem **todas as linhas**. Em sistemas reais, teste primeiro com SELECT usando o mesmo WHERE, e use transação.

## 12. Definindo estruturas: DDL
    CREATE TABLE varas (
        id     INTEGER PRIMARY KEY,
        nome   VARCHAR(100) NOT NULL,
        cidade VARCHAR(60)
    );

    CREATE TABLE processos (
        id       INTEGER PRIMARY KEY,
        numero   VARCHAR(20) NOT NULL UNIQUE,
        assunto  VARCHAR(60),
        valor    NUMERIC(12,2) CHECK (valor >= 0),
        vara_id  INTEGER REFERENCES varas(id)
    );

    ALTER TABLE processos ADD COLUMN relator VARCHAR(80);
    DROP TABLE processos;

### Restrições (constraints)
- **PRIMARY KEY:** identifica a linha; único e não nulo.
- **FOREIGN KEY / REFERENCES:** liga à chave primária de outra tabela (**integridade referencial**: não deixa apontar para algo que não existe).
- **UNIQUE:** sem repetição.
- **NOT NULL:** obrigatório.
- **CHECK:** condição que o valor deve cumprir.
- **DEFAULT:** valor padrão.

### Classificação dos comandos
| grupo | significado | comandos |
|---|---|---|
| **DDL** | definição | CREATE, ALTER, DROP, TRUNCATE |
| **DML** | manipulação | INSERT, UPDATE, DELETE (e SELECT, para alguns autores é DQL) |
| **DCL** | controle de acesso | GRANT, REVOKE |
| **TCL** | transações | COMMIT, ROLLBACK, SAVEPOINT |

**DELETE x TRUNCATE x DROP:** DELETE remove linhas (com WHERE, e dá para desfazer em transação); TRUNCATE esvazia a tabela inteira, rápido; DROP apaga a tabela e a estrutura.

## 13. Transações e ACID
Uma **transação** é um conjunto de operações que deve ser tratado como **uma só**: ou tudo acontece, ou nada.

**Exemplo clássico: transferência bancária.** Debitar R$ 100 da conta A e creditar na conta B. Se o sistema cair depois do débito e antes do crédito, o dinheiro sumiria. A transação garante que ambos aconteçam ou nenhum.

    BEGIN;
    UPDATE contas SET saldo = saldo - 100 WHERE id = 1;
    UPDATE contas SET saldo = saldo + 100 WHERE id = 2;
    COMMIT;      -- confirma tudo (ou ROLLBACK para desfazer)

### As propriedades ACID
- **A**tomicidade: tudo ou nada.
- **C**onsistência: o banco sai de um estado válido para outro válido (regras respeitadas).
- **I**solamento: transações simultâneas não se atrapalham.
- **D**urabilidade: depois do COMMIT, o dado persiste mesmo se houver falha.

## 14. Índices e visões (noções)
- **Índice:** estrutura auxiliar (geralmente uma árvore B) que acelera buscas por uma coluna, como o índice remissivo de um livro. Deixa o SELECT mais rápido, mas **atrapalha INSERT/UPDATE** (precisa ser atualizado) e ocupa espaço.
- **View (visão):** consulta salva com nome, que se usa como se fosse uma tabela. Simplifica e controla acesso.

    CREATE VIEW processos_ativos AS
    SELECT * FROM processos WHERE situacao = 'Ativo';

## 15. Erros comuns
1. **= NULL** em vez de IS NULL.
2. **Esquecer coluna no GROUP BY.**
3. **WHERE com agregação** (use HAVING).
4. **Esquecer o ON** do JOIN (vira produto cartesiano).
5. **UPDATE/DELETE sem WHERE.**
6. **COUNT(*) em LEFT JOIN** esperando 0.
7. **NOT IN com NULL na lista.**
8. **Confundir WHERE e HAVING.**
9. **Usar alias do SELECT no WHERE.**
10. **UNION onde se queria UNION ALL** (remove repetidos e é mais lento).

## 16. Resumo
- **SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT**: a ordem de escrita; WHERE filtra linhas, HAVING filtra grupos.
- **NULL** exige IS NULL; agregações ignoram NULL (exceto COUNT(*)).
- **JOINs**: INNER (só pares), LEFT/RIGHT (tudo de um lado), FULL (tudo), CROSS (combinações).
- **Subconsultas**, **EXISTS** e **CTE (WITH)** estruturam consultas complexas.
- **Funções de janela** (ROW_NUMBER, RANK, DENSE_RANK, LAG, SUM OVER) calculam sem colapsar linhas.
- **DML**: INSERT, UPDATE, DELETE. **DDL**: CREATE, ALTER, DROP. **DCL**: GRANT, REVOKE. **TCL**: COMMIT, ROLLBACK.
- **Transações** seguem **ACID**; **índices** aceleram leituras; **views** são consultas salvas.`},
"nucleo0_2":{q:[["Como se resolve um relacionamento N:N no modelo relacional?", ["Colocando uma FK em um dos lados", "Criando uma tabela associativa com as duas chaves estrangeiras", "Fundindo as duas tabelas"], 1, "A tabela de junção guarda as duas FKs, que normalmente formam a PK composta."], ["Em um relacionamento 1:N, onde fica a chave estrangeira?", ["No lado 1", "No lado N", "Em uma terceira tabela sempre"], 1, "A tabela do lado N (muitos) guarda a FK apontando para o lado 1."], ["Uma célula com 'Ana, Bruno' viola qual forma normal?", ["1FN", "2FN", "3FN"], 0, "A 1FN exige valores atômicos, um por célula."], ["A 2FN trata de qual problema?", ["Dependência parcial da chave composta", "Dependência transitiva", "Valores multivalorados"], 0, "Atributos não chave devem depender da chave inteira, e não de parte dela."], ["Qual dependência a 3FN elimina?", ["Parcial", "Transitiva (atributo não chave dependendo de outro não chave)", "Funcional"], 1, "Exemplo: processo -> vara -> cidade. A cidade deve ir para a tabela de varas."], ["O que garante a integridade referencial?", ["Chave primária", "Chave estrangeira", "Índice"], 1, "A FK impede apontar para uma linha inexistente na tabela referenciada."], ["Qual atributo normalmente NÃO deve ser armazenado?", ["Identificador", "Derivado (como a idade calculada)", "Composto"], 1, "Atributos derivados podem ser calculados e ficam desatualizados se armazenados."], ["Qual fase da modelagem é independente de tecnologia de banco?", ["Conceitual", "Física", "Implementação"], 0, "O modelo conceitual (MER) descreve o negócio, sem se prender a um SGBD."], ["Qual é uma anomalia de atualização?", ["Impossibilidade de cadastrar uma vara sem processo", "Ter de alterar vários registros para corrigir um mesmo dado repetido, com risco de inconsistência", "Perda de dados ao excluir"], 1, "A redundância obriga a mudar várias linhas; esquecer uma gera inconsistência."], ["Para que serve a desnormalização?", ["Eliminar a chave primária", "Introduzir redundância de propósito para melhorar o desempenho de leitura", "Atingir a 4FN"], 1, "Reduz JOINs em troca de espaço e maior cuidado com consistência."]],e:[["Modele: um servidor trabalha em uma única vara, e uma vara tem muitos servidores. Qual a cardinalidade e onde fica a FK?", "Relação **1:N** entre vara e servidor. A FK **vara_id fica na tabela servidor** (lado N)."], ["Um aluno cursa várias disciplinas e cada disciplina tem vários alunos. Como ficam as tabelas?", "N:N. Tabelas: aluno(id, nome), disciplina(id, nome) e **matricula(aluno_id, disciplina_id, nota)** com PK composta (aluno_id, disciplina_id) e duas FKs."], ["Normalize para 1FN: pedido(num, cliente, itens='caneta, lápis, borracha').", "Itens não pode ser lista na célula. Crie a tabela **item_pedido(pedido_num, item)** com uma linha por item, ligada ao pedido por FK. A tabela pedido fica com (num, cliente)."], ["A tabela matricula(aluno, disciplina, nome_aluno, nota) tem chave (aluno, disciplina). Qual forma normal viola e como corrigir?", "Viola a **2FN**: nome_aluno depende só de aluno (parte da chave). Corrija movendo nome_aluno para a tabela aluno(id, nome), e deixando matricula(aluno, disciplina, nota)."], ["A tabela funcionario(id, nome, depto_id, nome_depto). Qual forma normal viola?", "Viola a **3FN**: nome_depto depende de depto_id (atributo não chave), e não diretamente de id (dependência transitiva). Crie depto(id, nome) e deixe só depto_id em funcionario."], ["Diferencie chave primária, candidata e estrangeira.", "**Primária:** a escolhida para identificar a linha (única e não nula). **Candidata:** qualquer coluna/conjunto que poderia ser primária. **Estrangeira:** coluna que referencia a PK de outra tabela e garante integridade referencial."], ["Escreva o CREATE TABLE de uma tabela 'servidor' com id (PK), nome obrigatório, cpf único e vara_id referenciando vara(id).", "    CREATE TABLE servidor (\n        id      INTEGER PRIMARY KEY,\n        nome    VARCHAR(100) NOT NULL,\n        cpf     CHAR(11) UNIQUE,\n        vara_id INTEGER REFERENCES vara(id)\n    );"], ["Cite as três anomalias causadas por tabelas não normalizadas.", "**Inserção** (não dá para cadastrar um dado sem outro), **atualização** (mudar um fato exige alterar várias linhas) e **exclusão** (apagar uma linha faz perder outro dado que estava junto)."], ["Para um relatório mensal muito pesado, com vários JOINs, a equipe criou uma tabela com dados repetidos. Como se chama essa decisão e qual o risco?", "**Desnormalização.** Ganha-se velocidade de leitura, mas há redundância e risco de inconsistência, exigindo rotinas para manter os dados sincronizados."]],b:`## Antes de começar
Antes de construir uma casa, o arquiteto desenha a **planta**. Se começar a levantar paredes sem planta, a casa sai torta e custa caro consertar depois. Com banco de dados é igual: antes de criar tabelas, fazemos a **modelagem**, o desenho de quais informações existem e como se relacionam.

Um banco mal modelado causa dados repetidos, informações contraditórias e consultas lentas. Um bem modelado é consistente e fácil de evoluir. Por isso o tema aparece com frequência nas provas de TI.

Ao final você será capaz de:
- explicar as três fases da modelagem (conceitual, lógica e física);
- identificar entidades, atributos e relacionamentos;
- reconhecer cardinalidades 1:1, 1:N e N:N e resolvê-las em tabelas;
- definir chave primária, estrangeira, candidata e composta;
- aplicar a normalização (1FN, 2FN, 3FN e noção de BCNF);
- decidir quando desnormalizar.

## 1. As três fases da modelagem
| fase | pergunta | resultado |
|---|---|---|
| **Conceitual** | **O que** existe no negócio? | Modelo Entidade-Relacionamento (MER/DER), sem se preocupar com tecnologia |
| **Lógica** | **Como** isso vira tabelas? | tabelas, colunas, chaves, tipos genéricos |
| **Física** | **Como** fica no SGBD escolhido? | tipos exatos, índices, partições, scripts SQL |

**Analogia: a casa.** A fase conceitual é a conversa com o cliente ("quero 3 quartos"); a lógica é a planta; a física é o projeto de obra com marcas de material.

## 2. Modelo Entidade-Relacionamento (MER)
### Entidade
É "algo do mundo real sobre o que queremos guardar informação": Processo, Vara, Servidor, Parte. Vira uma **tabela**. Uma entidade tem **instâncias** (cada processo concreto, que vira uma **linha**).

### Atributo
São as características da entidade: número, data de distribuição, valor. Vira uma **coluna**. Tipos:
- **Simples:** não se divide (valor).
- **Composto:** pode ser dividido (endereço em rua, cidade, CEP).
- **Multivalorado:** pode ter vários valores (telefones de uma pessoa). Exige tabela própria.
- **Derivado:** calculado de outro (idade, a partir da data de nascimento). Normalmente **não se guarda**.
- **Identificador:** distingue uma instância das outras (número do processo, CPF).

### Relacionamento
É a ligação entre entidades, geralmente descrita por um verbo: um Servidor **atua em** uma Vara; um Processo **tramita em** uma Vara.

### Cardinalidade
Quantas instâncias de um lado se ligam a quantas do outro.

| tipo | significado | exemplo |
|---|---|---|
| **1:1** | um para um | Servidor e Crachá (cada servidor tem um crachá, e cada crachá é de um servidor) |
| **1:N** | um para muitos | Vara e Processo (uma vara tem muitos processos; cada processo está em uma vara) |
| **N:N** | muitos para muitos | Processo e Parte (um processo tem várias partes; uma pessoa pode ser parte em vários processos) |

Existe também a **participação** (obrigatória ou opcional): todo processo precisa ter vara? Pode existir vara sem processo?

### Entidade fraca
Só existe em função de outra e não tem identificador próprio (ex.: Dependente de um Servidor). Sua chave inclui a chave da entidade forte.

### Generalização/especialização
Uma entidade geral (Pessoa) com tipos específicos (Servidor, Advogado). Como na herança da programação.

## 3. Chaves
- **Chave primária (PK):** identifica **unicamente** cada linha; não pode repetir nem ser nula. **Uma por tabela.**
- **Chave candidata:** qualquer coluna (ou conjunto) que **poderia** ser a primária (CPF, e-mail único). A escolhida vira a PK; as demais viram **alternativas** (UNIQUE).
- **Chave composta:** formada por **mais de uma coluna** (ex.: matrícula + disciplina).
- **Chave substituta (surrogate):** número artificial sem significado de negócio (id automático). **Chave natural** é um dado real (CPF).
- **Chave estrangeira (FK):** coluna que **referencia** a PK de outra tabela e cria o relacionamento. Garante a **integridade referencial**: não é possível apontar para algo inexistente.

**Analogia: o RG e a referência.** A PK é o CPF da pessoa na tabela de pessoas. Em outra tabela, "processos", a coluna "autor_cpf" é a FK: aponta para uma pessoa que existe.

### Ações referenciais
O que fazer com as linhas filhas se a linha mãe for apagada ou alterada: **RESTRICT/NO ACTION** (bloqueia), **CASCADE** (apaga/atualiza em cascata), **SET NULL** (zera a FK), **SET DEFAULT**.

## 4. Do modelo conceitual às tabelas (mapeamento)
**Regras de conversão:**
1. **Cada entidade** vira uma tabela; o identificador vira a PK.
2. **Relacionamento 1:N:** a **FK vai para o lado N**.
3. **Relacionamento 1:1:** a FK pode ficar em qualquer lado (com UNIQUE), ou as tabelas se fundem.
4. **Relacionamento N:N:** cria-se uma **tabela associativa** (de junção) com as duas FKs, que juntas formam a PK composta.
5. **Atributo multivalorado:** vira uma **tabela própria** ligada à entidade.
6. **Atributo composto:** vira várias colunas.

### Exemplo
    vara (id PK, nome, cidade)
    processo (id PK, numero UNIQUE, assunto, valor, vara_id FK -> vara.id)
    parte (id PK, nome, cpf_cnpj)
    processo_parte (processo_id FK, parte_id FK, papel, PK(processo_id, parte_id))

A tabela **processo_parte** resolve o N:N entre processo e parte. Note que ela pode ter atributos próprios, como o **papel** (autor, réu).

    CREATE TABLE processo_parte (
        processo_id INTEGER REFERENCES processo(id),
        parte_id    INTEGER REFERENCES parte(id),
        papel       VARCHAR(20) NOT NULL,
        PRIMARY KEY (processo_id, parte_id)
    );

## 5. Notações de diagrama
- **Peter Chen:** entidades em retângulos, relacionamentos em losangos, atributos em elipses.
- **Pé de galinha (crow's foot):** muito usada em ferramentas; a linha termina em "garra" no lado N.
- **UML (diagrama de classes):** também pode ser usado para modelar.

## 6. Por que normalizar?
Veja uma tabela mal projetada, tudo em um lugar só:

| processo | assunto | vara | cidade_vara | partes |
|---|---|---|---|---|
| 0001 | Previdenciário | 1ª Vara | Rio | Ana, Bruno |
| 0002 | Tributário | 1ª Vara | Rio | Carla |
| 0003 | Previdenciário | 2ª Vara | Niterói | Davi |

Problemas (as **anomalias**):
- **Redundância:** "1ª Vara / Rio" se repete a cada processo.
- **Anomalia de atualização:** se a 1ª Vara mudar de cidade, preciso corrigir **várias linhas**; se esquecer uma, o banco fica inconsistente.
- **Anomalia de inserção:** não consigo cadastrar uma nova vara sem ter um processo.
- **Anomalia de exclusão:** ao apagar o único processo de uma vara, perco os dados da vara.
- A coluna "partes" guarda **vários valores** em uma célula, o que dificulta buscas.

**Normalização** é o processo de **organizar as tabelas em etapas (formas normais)** para eliminar essas anomalias.

## 7. As formas normais
### 1FN: Primeira Forma Normal
Regras:
- Cada célula guarda **um único valor** (atômico). Sem listas em uma célula.
- Sem **grupos repetitivos** (colunas parte1, parte2, parte3).
- Cada linha é identificável (há chave).

Problema na tabela acima: "Ana, Bruno" em uma célula. **Solução:** uma linha por parte, ou melhor, uma tabela própria de partes.

### 2FN: Segunda Forma Normal
Está na 1FN **e** não tem **dependência parcial**: todo atributo não chave depende da **chave inteira**. (Só importa quando a chave é **composta**.)

Exemplo: tabela processo_parte(processo_id, parte_id, papel, **nome_parte**). Chave composta = (processo_id, parte_id). O nome_parte depende **só de parte_id** (parte da chave). **Solução:** mover nome_parte para a tabela parte.

**Frase para decorar:** "Cada atributo depende **da chave**" (2FN).

### 3FN: Terceira Forma Normal
Está na 2FN **e** não tem **dependência transitiva**: atributos não chave **não dependem de outros atributos não chave**.

Exemplo: processo(id, numero, vara_id, **cidade_vara**). A cidade depende da vara, e a vara depende do processo: **processo -> vara -> cidade** (transitiva). **Solução:** mover cidade para a tabela vara.

**Frase para decorar (clássica):** "Cada atributo depende **da chave, de toda a chave e nada mais que a chave**" (so help me Codd). Chave = 1FN; toda a chave = 2FN; nada além da chave = 3FN.

### BCNF (Boyce-Codd)
Versão mais rigorosa da 3FN: **todo determinante deve ser chave candidata**. Aparece quando há várias chaves candidatas sobrepostas. Na prática, a maior parte dos bancos que chegam à 3FN já está em BCNF.

### 4FN e 5FN
- **4FN:** elimina dependências multivaloradas independentes.
- **5FN:** elimina dependências de junção. Raramente cobradas além do conceito.

### O resultado da normalização do exemplo
    vara (id PK, nome, cidade)
    processo (id PK, numero, assunto, vara_id FK)
    parte (id PK, nome)
    processo_parte (processo_id, parte_id, papel)

Cada fato está **em um único lugar**.

## 8. Dependência funcional
Dizemos que **A determina B** (A -> B) quando, conhecendo A, sabemos exatamente B. Exemplos: cpf -> nome; id_vara -> cidade. As formas normais são regras sobre dependências funcionais:
- 2FN: sem dependência de **parte** da chave.
- 3FN: sem dependência de atributo **não chave**.

## 9. Desnormalização
**Desnormalizar** é, de propósito, **reintroduzir redundância** para ganhar **desempenho de leitura** (menos JOINs). É comum em **data warehouse** e relatórios. O custo: mais espaço e maior risco de inconsistência, exigindo cuidados na atualização.

Em modelagem **dimensional** (BI), usam-se **fatos** (medidas, como valor da causa) e **dimensões** (por vara, por data, por assunto), em esquemas **estrela** e **floco de neve**.

## 10. Integridade e regras
- **Integridade de entidade:** PK não nula e única.
- **Integridade referencial:** FK aponta para uma PK existente (ou é NULL, se permitido).
- **Integridade de domínio:** valores dentro de tipo e faixa (CHECK, NOT NULL).
- **Integridade definida pelo usuário:** regras de negócio (por triggers ou aplicação).

## 11. Modelo relacional: termos formais
| termo formal | termo comum |
|---|---|
| relação | tabela |
| tupla | linha |
| atributo | coluna |
| domínio | conjunto de valores válidos |
| grau | número de colunas |
| cardinalidade (da relação) | número de linhas |

O modelo relacional foi proposto por **E. F. Codd** (1970) e usa a **álgebra relacional** (seleção, projeção, junção, união, diferença) como base teórica do SQL.

## 12. Erros comuns
1. **Guardar listas em uma célula** (viola 1FN).
2. **Esquecer a tabela associativa** no N:N.
3. **Colocar a FK do lado errado** (no 1:N vai no lado N).
4. **Guardar atributos derivados** (idade) que ficam desatualizados.
5. **Confundir chave candidata com primária.**
6. **Normalizar sem critério** (separar demais complica consultas) ou **nunca normalizar**.
7. **Esquecer a restrição UNIQUE** nas chaves alternativas.
8. **Confundir 2FN e 3FN:** 2FN = dependência parcial da chave composta; 3FN = dependência transitiva.

## 13. Resumo
- Modelagem: **conceitual** (MER), **lógica** (tabelas), **física** (SGBD).
- **Entidade** = tabela; **atributo** = coluna; **relacionamento** com cardinalidade 1:1, 1:N, N:N (este vira **tabela associativa**).
- **PK** (única, não nula), **FK** (integridade referencial), chave candidata, composta, substituta.
- **Normalização:** 1FN (valores atômicos), 2FN (sem dependência parcial), 3FN (sem dependência transitiva), BCNF (todo determinante é chave candidata).
- Objetivo: eliminar redundância e as **anomalias** de inserção, atualização e exclusão.
- **Desnormalizar** é aceitável para ganhar desempenho em leitura (BI/DW).`},
"nucleo0_0":{q:[["Qual é a porta padrão do PostgreSQL?", ["3306", "5432", "1433"], 1, "PostgreSQL usa 5432. MySQL usa 3306 e SQL Server, 1433."], ["Qual linguagem procedural é típica do Oracle?", ["T-SQL", "PL/SQL", "PL/pgSQL"], 1, "PL/SQL é do Oracle, T-SQL do SQL Server e PL/pgSQL do PostgreSQL."], ["Qual motor de armazenamento padrão do MySQL suporta transações e chaves estrangeiras?", ["MyISAM", "InnoDB", "Memory"], 1, "InnoDB oferece ACID, FKs e bloqueio por linha."], ["O que é MVCC?", ["Um tipo de índice", "Controle de concorrência por múltiplas versões, em que leitores não bloqueiam escritores", "Uma forma de backup"], 1, "Cada transação vê uma versão consistente dos dados, evitando bloqueios entre leitura e escrita."], ["Qual a diferença entre backup incremental e diferencial?", ["Incremental copia o que mudou desde o último backup; diferencial, desde o último completo", "São iguais", "Diferencial copia tudo"], 0, "O diferencial acumula tudo desde o último full; o incremental só desde o último backup de qualquer tipo."], ["Para que serve o log de transações (WAL)?", ["Acelerar o SELECT", "Garantir durabilidade e permitir recuperação após falha", "Criar índices"], 1, "As alterações são registradas antes de gravadas, permitindo refazer ou desfazer."], ["O que é RPO?", ["Tempo máximo para voltar a operar", "Quantidade máxima de dados que se aceita perder", "Nome de um índice"], 1, "RPO (Recovery Point Objective) mede a perda de dados tolerável; RTO mede o tempo de recuperação."], ["Qual destas afirmações sobre NoSQL é correta?", ["Nunca tem esquema nem modelo", "Costuma oferecer esquema flexível e escala horizontal", "Não aceita consultas"], 1, "Há vários modelos (documento, chave-valor, coluna, grafo), geralmente com esquema flexível."], ["Qual o operador de diferença entre consultas no Oracle?", ["EXCEPT", "MINUS", "SUBTRACT"], 1, "O Oracle usa MINUS, enquanto PostgreSQL e SQL Server usam EXCEPT."], ["Como se previne SQL Injection?", ["Concatenando o texto do usuário no SQL", "Usando consultas parametrizadas (prepared statements)", "Apagando o log"], 1, "Os parâmetros são tratados como dados, nunca como parte do comando."]],e:[["Associe cada item ao SGBD: (a) SSMS; (b) PostGIS; (c) RAC; (d) AUTO_INCREMENT.", "(a) SSMS: **SQL Server**. (b) PostGIS: **PostgreSQL**. (c) RAC: **Oracle**. (d) AUTO_INCREMENT: **MySQL**."], ["Escreva a consulta que devolve apenas as 5 primeiras linhas de processos, em PostgreSQL/MySQL, em SQL Server e em Oracle moderno.", "PostgreSQL/MySQL: SELECT * FROM processos LIMIT 5; SQL Server: SELECT TOP 5 * FROM processos; Oracle: SELECT * FROM processos FETCH FIRST 5 ROWS ONLY;"], ["Um servidor tem backup completo no domingo. De segunda a sábado ele faz backups. Na sexta, quer restaurar. Quais backups serão necessários se forem (a) diferenciais; (b) incrementais?", "(a) Diferenciais: o **completo de domingo + o diferencial de quinta** (ou o da sexta, se já feito), pois cada diferencial acumula desde o completo. (b) Incrementais: o **completo + todos os incrementais**, em sequência, de segunda até o último."], ["Por que uma réplica não substitui o backup?", "Porque a réplica copia as mudanças em tempo quase real, inclusive um DELETE acidental ou um dado corrompido. O backup guarda pontos no tempo do passado, permitindo recuperar um estado anterior."], ["Classifique: Redis, MongoDB, Neo4j, PostgreSQL.", "Redis: NoSQL chave-valor. MongoDB: NoSQL de documentos. Neo4j: NoSQL de grafos. PostgreSQL: relacional."], ["Explique o que o otimizador faz e como ver o plano de uma consulta.", "O otimizador escolhe, entre vários caminhos possíveis (uso de índices, ordem dos JOINs), o de menor custo estimado. O plano é visto com EXPLAIN (PostgreSQL/MySQL), plano de execução (SQL Server) ou EXPLAIN PLAN (Oracle)."], ["Qual o risco de criar índices em todas as colunas?", "Ocupam espaço e deixam INSERT, UPDATE e DELETE mais lentos, pois todos os índices precisam ser atualizados. Devem existir onde ajudam consultas frequentes."], ["Qual a diferença entre RPO e RTO? Dê um exemplo.", "RPO é o máximo de **dados** que se aceita perder (ex.: 15 minutos de transações). RTO é o máximo de **tempo** parado até voltar a operar (ex.: 2 horas)."]],b:`## Antes de começar
Um **banco de dados** é um conjunto organizado de informações. O **SGBD** (Sistema de Gerenciamento de Banco de Dados) é o **programa que administra** esse conjunto: guarda, protege, responde às consultas e controla quem acessa.

**Analogia: a biblioteca.** Os livros são os dados. O SGBD é o conjunto formado pelo prédio, pelo sistema de catalogação, pelos bibliotecários e pelas regras de empréstimo: ele cuida de onde cada livro fica, quem pode pegá-lo e garante que dois leitores não levem o mesmo exemplar ao mesmo tempo.

O edital do TRF-2 pede os SGBDs **PostgreSQL, SQL Server, MySQL e Oracle**. Esta aula mostra o que há em comum entre eles e o que cada um tem de característico.

Ao final você será capaz de:
- explicar o que um SGBD faz e como é a arquitetura de um banco relacional;
- distinguir banco relacional e NoSQL;
- reconhecer as características de PostgreSQL, SQL Server, MySQL e Oracle;
- comparar as diferenças de sintaxe mais cobradas;
- entender o papel de índices, otimizador, logs e backup.

## 1. O que um SGBD faz
1. **Armazena** os dados de forma organizada e persistente.
2. **Responde consultas** (SQL) com eficiência.
3. **Garante a integridade** (chaves, restrições).
4. **Controla a concorrência**: vários usuários ao mesmo tempo sem bagunça.
5. **Garante transações** (ACID).
6. **Protege** (autenticação, permissões) e permite **backup e recuperação**.

### Arquitetura simplificada
- **Cliente** envia o SQL (aplicação, ferramenta).
- **Processador de consultas:** analisa, otimiza e monta o **plano de execução**.
- **Gerenciador de armazenamento:** lê e grava páginas em disco, com **cache em memória (buffer)**.
- **Gerenciador de transações e logs:** garante o ACID e a recuperação.
- **Dados + índices + log** em disco.

### O log de transações
Antes de alterar os dados no disco, o SGBD escreve a intenção no **log** (técnica **WAL**, Write-Ahead Logging). Se o servidor cair, ao reiniciar ele **refaz** (redo) o que foi confirmado e **desfaz** (undo) o que não foi. É assim que cumpre a **durabilidade** do ACID.

### O otimizador
Para a mesma consulta há vários caminhos (usar índice ou ler a tabela toda, escolher a ordem dos JOINs). O **otimizador** estima o custo de cada um e escolhe o menor. Para ver o plano: **EXPLAIN** (PostgreSQL e MySQL), plano de execução (SQL Server), EXPLAIN PLAN (Oracle).

## 2. Banco relacional x NoSQL
| | relacional (SQL) | NoSQL |
|---|---|---|
| modelo | tabelas, linhas, colunas, relacionamentos | documentos, chave-valor, colunas, grafos |
| esquema | **rígido** (definido antes) | **flexível** |
| consistência | forte (ACID) | muitas vezes **eventual** (BASE) |
| escala | principalmente vertical | principalmente **horizontal** |
| exemplos | PostgreSQL, MySQL, SQL Server, Oracle | MongoDB (documentos), Redis (chave-valor), Cassandra (colunas), Neo4j (grafos) |

Quando usar: dados estruturados com regras e transações (sistemas jurídicos, financeiros) combinam com relacional. Grandes volumes variáveis, cache e grafos de relacionamento podem pedir NoSQL.

**Teorema CAP:** em um sistema distribuído, não é possível garantir ao mesmo tempo **C**onsistência, **A**lta disponibilidade e tolerância a **P**artição de rede: escolhe-se duas das três diante de uma falha.

**ACID x BASE:** ACID (Atomicidade, Consistência, Isolamento, Durabilidade) prioriza correção; BASE (Basically Available, Soft state, Eventual consistency) prioriza disponibilidade e escala.

## 3. PostgreSQL
- **Código aberto**, licença permissiva (PostgreSQL License), mantido por comunidade.
- Muito aderente ao padrão SQL, e muito **extensível**.
- **MVCC** (Multiversion Concurrency Control): leitores não bloqueiam escritores, porque cada transação enxerga uma "foto" dos dados. Linhas antigas ficam acumuladas e são limpas pelo **VACUUM**.
- Tipos ricos: **JSON/JSONB**, arrays, intervalos, geométricos, UUID. Extensões como **PostGIS** (geografia).
- Recursos: CTEs, funções de janela, índices variados (B-tree, Hash, **GIN**, **GiST**, BRIN), particionamento, replicação, **PL/pgSQL**.
- Porta padrão: **5432**. Ferramentas: psql, pgAdmin.
- Auto incremento: **SERIAL** ou **IDENTITY** (sequências).
- Comum em órgãos públicos pela ausência de licença.

## 4. MySQL
- **Código aberto** (hoje da Oracle); versão derivada: **MariaDB**.
- Muito popular em aplicações web (**LAMP**: Linux, Apache, MySQL, PHP).
- Arquitetura com **motores de armazenamento** (storage engines) plugáveis:
  - **InnoDB** (padrão): transações ACID, chaves estrangeiras, bloqueio por linha, MVCC.
  - **MyISAM** (antigo): sem transações nem FK, bloqueio por tabela, rápido para leitura.
- Auto incremento: **AUTO_INCREMENT**.
- Porta padrão: **3306**.
- Paginação: LIMIT/OFFSET. Aspas de identificadores: crases (\`).
- Diferenças históricas: menos recursos avançados que o PostgreSQL (mais próximos nas versões recentes).

## 5. SQL Server (Microsoft)
- **Comercial** (existem edições Express gratuita e Developer).
- Integra-se bem ao ecossistema **Windows, .NET e Active Directory**.
- Linguagem procedural: **T-SQL** (Transact-SQL).
- Paginação com **TOP n** ou OFFSET/FETCH.
- Auto incremento: **IDENTITY(1,1)**.
- Porta padrão: **1433**. Ferramenta: **SQL Server Management Studio (SSMS)**.
- Recursos: **SQL Server Agent** (agendamento de jobs), Integration Services (**SSIS**, ETL), Analysis Services (**SSAS**, BI), Reporting Services (**SSRS**), **Always On** (alta disponibilidade).
- Variáveis começam com @ (DECLARE @x INT). Identificadores entre colchetes [ ].

## 6. Oracle Database
- **Comercial**, referência em grandes corporações e órgãos públicos; muito robusto, com muitos recursos de alta disponibilidade.
- Linguagem procedural: **PL/SQL**.
- Paginação: FETCH FIRST n ROWS ONLY (versões atuais); antigamente, ROWNUM.
- Auto incremento: **SEQUENCE** (e IDENTITY nas versões novas).
- Porta padrão: **1521**. Ferramentas: SQL*Plus, SQL Developer.
- Recursos: **RAC** (Real Application Clusters, vários servidores acessando o mesmo banco), **Data Guard** (réplica para recuperação de desastres), **Exadata**, particionamento avançado.
- Particularidades: tabela **DUAL** (SELECT 1 FROM DUAL), **MINUS** em vez de EXCEPT, string vazia tratada como NULL, VARCHAR2 e NUMBER como tipos.

## 7. Quadro comparativo
| | PostgreSQL | MySQL | SQL Server | Oracle |
|---|---|---|---|---|
| licença | aberta | aberta (dupla) | comercial | comercial |
| linguagem procedural | PL/pgSQL | SQL/PSM (procedures) | T-SQL | PL/SQL |
| porta padrão | 5432 | 3306 | 1433 | 1521 |
| auto incremento | SERIAL/IDENTITY | AUTO_INCREMENT | IDENTITY | SEQUENCE/IDENTITY |
| limitar linhas | LIMIT | LIMIT | TOP / FETCH | FETCH FIRST / ROWNUM |
| diferença de conjuntos | EXCEPT | EXCEPT (8.0.31+) | EXCEPT | MINUS |
| tipo texto longo | TEXT | TEXT | VARCHAR(MAX) | CLOB |
| destaque | extensível, JSONB | web, simplicidade | ecossistema Microsoft | alta disponibilidade, RAC |

## 8. Índices (visão geral)
Índice é uma estrutura auxiliar que acelera a busca.
- **B-tree** (padrão): ótimo para igualdade e faixas (=, <, >, BETWEEN, ORDER BY).
- **Hash:** só igualdade.
- **Bitmap** (Oracle): colunas com poucos valores distintos.
- **Texto completo, GIN/GiST** (PostgreSQL): busca em texto, JSON, geometria.
- **Clustered x não clustered** (SQL Server): o índice agrupado define a ordem física da tabela (só um por tabela).
- **Cobertura:** índice que contém todas as colunas da consulta, dispensando acessar a tabela.

Custos: ocupa espaço e torna INSERT/UPDATE/DELETE mais lentos. Não vale indexar tudo.

## 9. Backup e recuperação
- **Backup completo (full):** cópia de tudo.
- **Incremental:** só o que mudou desde o **último backup** (qualquer tipo).
- **Diferencial:** o que mudou desde o último **completo**.
- **Backup lógico** (exporta SQL/estruturas, como pg_dump, mysqldump) x **físico** (copia arquivos).
- **Recuperação até um ponto no tempo (PITR):** restaura um backup e reaplica os logs até o instante desejado.
- **Regra 3-2-1:** 3 cópias, em 2 tipos de mídia, 1 fora do local.
- Métricas: **RPO** (quanto de dado posso perder) e **RTO** (quanto tempo posso ficar fora).

## 10. Alta disponibilidade e escala
- **Replicação:** cópia dos dados em outro servidor (primário e réplica); a réplica serve para leitura e para assumir em falha (**failover**).
- **Cluster:** vários servidores trabalhando juntos.
- **Particionamento:** divide uma tabela grande em partes (por data, por faixa).
- **Sharding:** distribui dados entre servidores diferentes.
- **Escala vertical:** máquina maior. **Horizontal:** mais máquinas.

## 11. Segurança em SGBDs
- Autenticação e **perfis/papéis (roles)**; **GRANT** e **REVOKE** para privilégios; princípio do **menor privilégio**.
- **Criptografia** em repouso e em trânsito (TLS).
- **Auditoria** de acessos.
- Prevenção de **SQL Injection** com consultas parametrizadas (prepared statements). Exemplo de risco: concatenar o texto digitado pelo usuário no SQL.

## 12. Objetos programáveis
- **View:** consulta salva.
- **Stored procedure:** rotina armazenada no banco, que pode ter lógica e várias instruções.
- **Function:** devolve um valor e pode ser usada em consultas.
- **Trigger (gatilho):** executa automaticamente em um evento (INSERT, UPDATE, DELETE), útil para auditoria; usar com moderação, pois esconde lógica.

## 13. Erros comuns
1. **Escolher SGBD sem considerar** licença, equipe e necessidade.
2. **Confundir porta padrão** de cada SGBD.
3. **Confundir NoSQL com "sem estrutura"**: há modelos e consistência diferentes.
4. **Indexar todas as colunas.**
5. **Achar que backup e replicação são a mesma coisa**: a réplica também propaga um DELETE errado.
6. **Confundir incremental e diferencial.**
7. **Ignorar o EXPLAIN** ao investigar lentidão.

## 14. Resumo
- **SGBD** administra dados: armazenamento, consultas, integridade, concorrência, transações, segurança e backup. O **log (WAL)** garante durabilidade; o **otimizador** escolhe o plano.
- **Relacional** (ACID, esquema rígido) x **NoSQL** (flexível, escala horizontal, consistência eventual). **CAP**: escolha duas de três.
- **PostgreSQL:** aberto, MVCC, JSONB, extensível (5432). **MySQL:** aberto, InnoDB, web (3306). **SQL Server:** Microsoft, T-SQL, SSMS (1433). **Oracle:** PL/SQL, RAC, Data Guard (1521).
- **Índices B-tree** aceleram leitura e custam na escrita. **Backup:** full, incremental, diferencial; **RPO** e **RTO**.
- Use **prepared statements** contra SQL Injection.`},
"nucleo0_3":{q:[["Qual é o nome correto de uma migration versionada do Flyway?", ["V2_criar_tabela.sql", "V2__criar_tabela.sql", "2__criar_tabela.sql"], 1, "O padrão é prefixo V, versão, DOIS sublinhados, descrição e .sql."], ["Qual tabela o Flyway usa para registrar as migrations aplicadas?", ["flyway_log", "flyway_schema_history", "migrations"], 1, "A flyway_schema_history guarda versão, checksum, data e sucesso."], ["O que ocorre se você editar uma migration já aplicada?", ["Nada", "O checksum muda e a validação acusa erro", "O Flyway reaplica automaticamente"], 1, "O checksum detecta a alteração e protege o histórico."], ["Qual comando marca um banco já existente como ponto de partida?", ["clean", "baseline", "repair"], 1, "baseline define a versão inicial em um banco que já tinha dados e tabelas."], ["Uma migration com prefixo R é:", ["Executada uma única vez", "Repetível, executada de novo sempre que seu checksum mudar", "Uma migration de reversão"], 1, "Ideal para views e procedures, recriadas quando o arquivo é alterado."], ["Qual comando apaga todos os objetos do banco e NÃO deve ser usado em produção?", ["clean", "validate", "info"], 0, "clean remove tudo, sendo útil só em desenvolvimento."], ["Em que ordem o Flyway aplica V9 e V10?", ["V10 e depois V9, ordem alfabética", "V9 e depois V10, ordem numérica", "Em qualquer ordem"], 1, "A ordem é numérica pela versão."], ["Onde o Spring Boot procura as migrations por padrão?", ["src/main/resources/db/migration", "src/main/java/migrations", "/var/flyway"], 0, "A pasta padrão no classpath é db/migration."], ["Para que serve o comando repair?", ["Corrigir a tabela de histórico, como remover registros de migrations que falharam", "Criar índices", "Desfazer o deploy da aplicação"], 0, "repair alinha o histórico após falhas ou mudanças de checksum."], ["Qual a principal vantagem do versionamento de banco?", ["Reproduzir o mesmo esquema, na mesma ordem, em todos os ambientes", "Acelerar todas as consultas", "Dispensar o backup"], 0, "Cada ambiente evolui de forma controlada e rastreável."]],e:[["Dê nomes corretos a três migrations: criar tabela 'servidor', adicionar a coluna 'email' e recriar a view 'servidores_ativos'.", "    V1__criar_tabela_servidor.sql\n    V2__adicionar_coluna_email_servidor.sql\n    R__criar_view_servidores_ativos.sql\n\nA view é repetível (R), pois pode ser recriada sempre que mudar."], ["O arquivo V3_criar_indice.sql não foi aplicado. Por quê?", "Foi usado **um só sublinhado**. O padrão exige dois: V3__criar_indice.sql."], ["Você aplicou V5__adicionar_coluna.sql e depois percebeu que o tipo está errado. O que fazer?", "Não editar a V5 (daria erro de checksum). Criar uma **nova migration**, por exemplo V6__corrigir_tipo_coluna.sql, com o ALTER TABLE necessário."], ["O sistema já está em produção com banco criado manualmente. Como adotar o Flyway sem recriar as tabelas?", "Executar o **baseline** marcando o banco como versão inicial (por exemplo, 1) e criar as novas migrations a partir da V2. Em Spring Boot, usa-se spring.flyway.baseline-on-migrate=true."], ["Explique a função do checksum.", "Funciona como impressão digital do arquivo. O Flyway guarda o checksum ao aplicar e compara depois: se o arquivo for alterado, a validação falha, evitando que ambientes divirjam sem ninguém perceber."], ["Por que desabilitar o Hibernate de criar tabelas quando se usa Flyway?", "Para que **apenas as migrations** controlem o esquema. Se o ORM também alterasse tabelas, haveria divergência e comportamentos imprevisíveis. Usa-se ddl-auto=validate ou none."], ["Dois desenvolvedores criaram, cada um, uma V4 diferente em branches distintas. O que ocorre ao juntar?", "Há **versões duplicadas**, e o Flyway recusa. É preciso renumerar uma delas (por exemplo, para V5) antes de integrar, e combinar uma convenção (como usar data e hora na versão) para evitar conflitos."], ["Diferencie Flyway e Liquibase em uma frase.", "O Flyway usa principalmente SQL puro versionado por nome de arquivo; o Liquibase descreve mudanças em changesets (XML, YAML, JSON ou SQL) que podem ser independentes do banco."]],b:`## Antes de começar
Imagine uma equipe de 5 programadores trabalhando no mesmo sistema. O código é guardado no **Git**, e cada pessoa vê as mudanças dos outros. Mas e o banco de dados? Se a Ana cria uma coluna na máquina dela e o Bruno não sabe, o sistema do Bruno quebra. E, na hora de colocar em produção, quem lembra quais alterações faltam?

**Versionamento de banco de dados** resolve isso: cada mudança no banco vira um **arquivo versionado**, aplicado em ordem, em todos os ambientes. O **Flyway** é uma das ferramentas mais usadas para isso.

Ao final você será capaz de:
- explicar o problema que o versionamento de banco resolve;
- descrever como o Flyway funciona (migrations, tabela de histórico, checksum);
- nomear corretamente os arquivos de migration;
- diferenciar migrations versionadas e repetíveis;
- usar o Flyway com Spring Boot e na linha de comando;
- reconhecer boas práticas e erros comuns.

## 1. O problema
Sem controle:
- Cada desenvolvedor altera o banco "no braço" (por ferramenta gráfica).
- Ambientes (desenvolvimento, homologação, produção) ficam **diferentes**.
- Ninguém sabe qual a "versão" do banco.
- O deploy exige que alguém lembre de rodar scripts manualmente, na ordem certa.

**Analogia: o livro de receitas versionado.** Em vez de dizer "o bolo está pronto", você guarda a lista numerada de passos: 1) misturar farinha, 2) adicionar ovos, 3) assar. Qualquer pessoa, em qualquer cozinha, reproduz o mesmo bolo seguindo os passos **na ordem**. As migrations são os passos do banco.

## 2. Como o Flyway funciona
O Flyway trabalha com **migrations**: scripts (geralmente SQL) com **números de versão**, aplicados **uma única vez e em ordem**.

1. Você coloca os arquivos de migration em uma pasta (padrão: **db/migration**).
2. Ao iniciar, o Flyway se conecta ao banco e olha uma **tabela de histórico**, chamada **flyway_schema_history**.
3. Compara os arquivos com o histórico e **aplica só as migrations novas**, na ordem da versão.
4. Registra cada uma na tabela (versão, descrição, data, sucesso e **checksum**).

### A tabela de histórico
Guarda, para cada migration aplicada: versão, descrição, tipo, nome do script, **checksum**, quem executou, quando, quanto demorou e se teve sucesso.

### O checksum
É um "código de impressão digital" do conteúdo do arquivo. Se alguém **editar uma migration já aplicada**, o checksum muda e o Flyway **acusa erro** na validação. Isso protege contra alterações escondidas no passado.

**Regra de ouro: nunca altere uma migration já aplicada.** Para mudar algo, crie uma **nova** migration.

## 3. Nomes dos arquivos (muito cobrado)
Padrão das migrations **versionadas**:

    V1__criar_tabela_vara.sql
    V2__criar_tabela_processo.sql
    V2_1__adicionar_indice_numero.sql
    V3__inserir_varas_iniciais.sql

Estrutura: **prefixo V + versão + dois sublinhados (__) + descrição + .sql**

- **V:** versionada (maiúsculo, por padrão).
- **Versão:** números separados por ponto ou sublinhado (1, 2, 2.1, 20240115). A ordem é **numérica**, não alfabética (V10 vem depois de V9).
- **Dois sublinhados** separam a versão da descrição. Com um só, o Flyway não reconhece.
- **Descrição:** texto com sublinhados no lugar de espaços.

### Tipos de migration
| tipo | prefixo | quando executa |
|---|---|---|
| **Versionada** | V | **uma vez**, em ordem de versão |
| **Repetível** | R | **toda vez que o checksum mudar** (depois das versionadas) |
| **Undo** | U | desfaz uma versionada (recurso das edições pagas) |

Exemplo de repetível: R__criar_view_processos_ativos.sql. É ideal para **views, procedures e funções**, que podem ser recriadas (CREATE OR REPLACE) sempre que mudarem.

## 4. Exemplo prático
**V1__criar_vara.sql**

    CREATE TABLE vara (
        id     SERIAL PRIMARY KEY,
        nome   VARCHAR(100) NOT NULL,
        cidade VARCHAR(60)
    );

**V2__criar_processo.sql**

    CREATE TABLE processo (
        id      SERIAL PRIMARY KEY,
        numero  VARCHAR(25) NOT NULL UNIQUE,
        assunto VARCHAR(80),
        vara_id INTEGER REFERENCES vara(id)
    );

**V3__adicionar_valor_causa.sql**

    ALTER TABLE processo ADD COLUMN valor NUMERIC(12,2);

Em um banco novo, o Flyway executa V1, V2 e V3. Em um banco que já está na V2, executa **apenas a V3**. O resultado é o mesmo em todos os ambientes.

## 5. Comandos do Flyway
| comando | faz |
|---|---|
| **migrate** | aplica as migrations pendentes |
| **info** | mostra o estado (aplicadas, pendentes, falhas) |
| **validate** | confere se as migrations aplicadas batem com os arquivos (checksum) |
| **baseline** | marca um banco **já existente** como ponto de partida (versão inicial) |
| **repair** | corrige a tabela de histórico (remove registros de migrations que falharam, realinha checksums) |
| **clean** | **apaga tudo** do banco; use só em desenvolvimento (perigoso!) |
| **undo** | desfaz a última migration (edições pagas) |

### Baseline: adotando em um banco existente
Se o sistema já tem um banco em produção, não dá para rodar V1 (criar tabelas que já existem). Faz-se o **baseline**, dizendo "considere o banco como estando na versão 1"; as migrations seguintes (V2 em diante) são aplicadas normalmente.

## 6. Flyway com Spring Boot
No Spring Boot, basta incluir a dependência e colocar os arquivos em **src/main/resources/db/migration**. Ao subir a aplicação, o Flyway roda **automaticamente** antes de o resto iniciar.

    <dependency>
        <groupId>org.flywaydb</groupId>
        <artifactId>flyway-core</artifactId>
    </dependency>

Configuração (application.properties):

    spring.flyway.enabled=true
    spring.flyway.locations=classpath:db/migration
    spring.flyway.baseline-on-migrate=true

Ponto importante: com Flyway, deixe o Hibernate sem criar tabelas por conta própria (spring.jpa.hibernate.ddl-auto=validate ou none), para que **só as migrations** controlem o esquema.

## 7. Migrations em Java
Quando o SQL não basta (transformar dados com lógica complexa), é possível escrever uma migration em **Java** (classe que estende BaseJavaMigration, nomeada como V4__Transformar_dados). Use apenas quando necessário.

## 8. Flyway x Liquibase
Outra ferramenta popular é o **Liquibase**. Diferenças:
| | Flyway | Liquibase |
|---|---|---|
| formato | **SQL** puro (simples) | XML, YAML, JSON ou SQL (**changesets**) |
| independência de banco | escreve-se o SQL do banco usado | descreve a mudança de forma genérica e gera o SQL |
| curva de aprendizado | menor | maior |

O edital cita Flyway, mas a ideia é a mesma: mudanças versionadas e rastreáveis.

## 9. Integração em pipeline (CI/CD)
Em **integração e entrega contínuas**, o deploy da aplicação inclui a execução do migrate no banco da homologação e da produção. Assim, **código e banco evoluem juntos**, e é possível reconstruir qualquer ambiente do zero.

Estratégias seguras para produção:
- **Mudanças compatíveis para trás** (ex.: adicionar coluna opcional primeiro, remover depois), permitindo **deploy sem parada**.
- **Backup** antes de migrações arriscadas.
- Testar as migrations em homologação com cópia de dados.
- Evitar bloqueios longos em tabelas muito grandes.

## 10. Boas práticas
1. **Nunca edite migration aplicada**; crie outra.
2. **Uma mudança lógica por migration**, com nome claro.
3. **Versione tudo no Git**, junto com o código.
4. Use **repetíveis** para views e procedures.
5. **Não use clean em produção** (desabilite-o).
6. Escreva migrations **idempotentes quando possível** (IF NOT EXISTS) e sempre testadas.
7. Evite misturar mudanças de **estrutura** e de **dados** em uma mesma migration grande.
8. Não deixe o ORM alterar o esquema em produção.

## 11. Erros comuns
1. **Editar uma migration já aplicada**: erro de checksum na validação.
2. **Usar um só sublinhado** ou nome fora do padrão: o arquivo é ignorado ou gera erro.
3. **Versões duplicadas** (dois V2): o Flyway recusa.
4. **Migration com erro no meio**: dependendo do banco, fica a tabela de histórico marcada com falha e é preciso corrigir e rodar o **repair**.
5. **Esquecer o baseline** ao adotar em banco existente.
6. **Executar clean em produção.**
7. **Inserir migration com versão menor** que as já aplicadas (fora de ordem), o que gera erro, a menos que se habilite outOfOrder.
8. **Confundir versionada (V, roda uma vez) com repetível (R, roda quando muda).**

## 12. Resumo
- **Versionar o banco** = cada mudança vira um arquivo aplicado em ordem em todos os ambientes.
- **Flyway:** migrations em **db/migration**, tabela **flyway_schema_history**, **checksum** para detectar edições.
- Nomes: **V1__descricao.sql** (versionada, roda uma vez), **R__descricao.sql** (repetível, roda quando muda), U (undo, pago).
- Comandos: **migrate, info, validate, baseline, repair, clean** (cuidado!).
- Spring Boot executa o Flyway ao iniciar; o Hibernate não deve criar o esquema.
- **Nunca altere migration aplicada**; crie outra.`},
"nucleo2_0":{q:[["Qual tag HTML5 semântica representa o rodapé de uma página?", ["<footer>", "<div class=\"fim\">", "<bottom>"], 0, "footer é a tag semântica para rodapés."], ["Qual a ordem das camadas do box model, de dentro para fora?", ["margin, border, padding, conteúdo", "conteúdo, padding, border, margin", "conteúdo, margin, padding, border"], 1, "Conteúdo, espaço interno (padding), borda e espaço externo (margin)."], ["Qual seletor CSS tem maior especificidade?", ["tag", "classe", "id"], 2, "A ordem crescente é: tag, classe, id, estilo em linha."], ["O que o operador === faz em JavaScript?", ["Compara valor sem considerar o tipo", "Compara valor e tipo", "Atribui valor"], 1, "=== não faz conversão de tipos. '5' === 5 é false."], ["Qual código HTTP indica 'recurso não encontrado'?", ["200", "404", "500"], 1, "404 Not Found é erro do cliente. 500 é erro do servidor."], ["Qual propriedade ativa o Flexbox em um contêiner?", ["display: flex", "position: flex", "flex: container"], 0, "display: flex transforma o elemento em um contêiner flexível."], ["Qual é a diferença entre localStorage e sessionStorage?", ["localStorage persiste após fechar o navegador; sessionStorage some ao fechar a aba", "São idênticos", "sessionStorage é enviado ao servidor"], 0, "Ambos ficam no navegador. A sessão é perdida ao fechar a aba."], ["Qual ataque consiste em injetar script malicioso que roda no navegador de outras pessoas?", ["XSS", "SQL Injection", "DDoS"], 0, "Cross-Site Scripting. Previne-se escapando as entradas e evitando innerHTML com dados externos."], ["Para que serve a media query?", ["Aplicar estilos conforme características da tela, como a largura", "Consultar o banco de dados", "Validar formulários"], 0, "É a base da responsividade."], ["Qual método de array transforma cada elemento e devolve um novo array?", ["filter", "map", "reduce"], 1, "map aplica uma função a cada item. filter seleciona e reduce acumula."]],e:[["Escreva um formulário HTML com campo de e-mail obrigatório, uma caixa de seleção 'Aceito os termos' e um botão enviar, com labels corretos.", "    <form>\n        <label for=\"email\">E-mail</label>\n        <input type=\"email\" id=\"email\" name=\"email\" required>\n        <input type=\"checkbox\" id=\"termos\" name=\"termos\">\n        <label for=\"termos\">Aceito os termos</label>\n        <button type=\"submit\">Enviar</button>\n    </form>"], ["Uma caixa tem width 200px, padding 20px e borda de 5px, sem border-box. Qual a largura total? E com border-box?", "Sem border-box: 200 + 20 + 20 + 5 + 5 = **250px**. Com box-sizing: border-box, a largura total é **200px** (o conteúdo encolhe para caber)."], ["Centralize um elemento filho horizontal e verticalmente dentro do pai usando Flexbox.", "    .pai {\n        display: flex;\n        justify-content: center;\n        align-items: center;\n        height: 300px;\n    }"], ["Dado const nums = [1, 2, 3, 4, 5, 6], obtenha a soma dos quadrados dos números pares.", "    const r = nums\n        .filter(n => n % 2 === 0)\n        .map(n => n * n)\n        .reduce((a, v) => a + v, 0);\n    // 4 + 16 + 36 = 56"], ["Qual a saída? console.log('5' == 5, '5' === 5, null == undefined, null === undefined);", "**true false true false.** == converte tipos ('5' vira 5; null e undefined são considerados iguais). === compara tipo também."], ["Escreva JavaScript que, ao clicar no botão #cor, muda o fundo do body para azul.", "    document.querySelector('#cor').addEventListener('click', () => {\n        document.body.style.backgroundColor = 'blue';\n    });"], ["Escreva uma função assíncrona que busque https://api.exemplo.com/processos e mostre o JSON no console, tratando erro.", "    async function carregar() {\n        try {\n            const r = await fetch('https://api.exemplo.com/processos');\n            if (!r.ok) throw new Error('Erro ' + r.status);\n            console.log(await r.json());\n        } catch (e) {\n            console.error(e);\n        }\n    }"], ["Faça uma regra de CSS responsiva: em telas com até 600px de largura, a classe .menu deve ficar em coluna.", "    @media (max-width: 600px) {\n        .menu { flex-direction: column; }\n    }"], ["Por que usar textContent em vez de innerHTML ao exibir um comentário digitado pelo usuário?", "Porque innerHTML interpreta o texto como HTML. Se o usuário digitar <script>, ele pode ser executado (XSS). textContent insere apenas texto, sem interpretar tags."]],b:`## Antes de começar
Toda página que você vê na internet, do site do tribunal ao seu aplicativo de banco, é feita de **três camadas** que trabalham juntas. Uma boa imagem é a de uma **casa**:
- **HTML** é a **estrutura**: paredes, portas, janelas (o que existe na página).
- **CSS** é a **decoração**: cor da tinta, tamanho dos cômodos, posição dos móveis (a aparência).
- **JavaScript** é a **parte elétrica e mecânica**: interruptores, porta automática, campainha (o comportamento).

Ao final você será capaz de:
- escrever uma página HTML completa e semântica, com formulários;
- estilizar com CSS (seletores, caixa, cores, Flexbox, Grid, responsividade);
- programar comportamento com JavaScript (variáveis, funções, DOM, eventos, fetch);
- entender como o navegador e o servidor conversam (HTTP).

## 1. Como a web funciona (visão geral)
1. Você digita um endereço (**URL**) no navegador (o **cliente**).
2. O navegador descobre o IP do servidor consultando o **DNS** (a "lista telefônica" da internet).
3. Envia uma **requisição HTTP** ao servidor ("quero a página /processos").
4. O servidor responde com uma **resposta HTTP** contendo o HTML (e CSS, JS, imagens).
5. O navegador **interpreta** e desenha a página.

### Anatomia de uma URL
    https://www.trf2.jus.br:443/servicos/consulta?numero=123#topo

- **https**: protocolo (HTTP seguro, com criptografia TLS).
- **www.trf2.jus.br**: domínio (host).
- **:443**: porta (https usa 443; http usa 80).
- **/servicos/consulta**: caminho (path).
- **?numero=123**: parâmetros de consulta (query string).
- **#topo**: âncora (parte da página).

### Métodos e códigos HTTP
| método | uso típico |
|---|---|
| GET | buscar/ler |
| POST | criar |
| PUT / PATCH | substituir / alterar parcialmente |
| DELETE | apagar |

| código | significado |
|---|---|
| 200 OK | sucesso |
| 201 Created | criado |
| 301/302 | redirecionamento |
| 400 | requisição inválida |
| 401 | não autenticado |
| 403 | proibido |
| 404 | não encontrado |
| 500 | erro no servidor |

Regra para memorizar: **2xx sucesso, 3xx redirecionamento, 4xx erro do cliente, 5xx erro do servidor**.

## 2. HTML: a estrutura
**HTML** (HyperText Markup Language) é uma **linguagem de marcação**: usa **etiquetas (tags)** para dizer o que é cada pedaço do conteúdo. Não é linguagem de programação.

### Esqueleto de uma página
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Minha página</title>
        <link rel="stylesheet" href="estilo.css">
    </head>
    <body>
        <h1>Bem-vindo</h1>
        <p>Primeiro parágrafo.</p>
        <script src="app.js"></script>
    </body>
    </html>

- **head:** informações sobre a página (título, codificação, CSS), não aparecem no corpo.
- **body:** o que o usuário vê.
- Uma tag tem **abertura** e **fechamento** (<p>texto</p>); algumas são vazias (<br>, <img>, <input>).
- Uma tag pode ter **atributos**: <a href="https://exemplo.com" target="_blank">.

### Elementos principais
| elemento | para que serve |
|---|---|
| h1 a h6 | títulos (h1 é o mais importante; um por página) |
| p | parágrafo |
| a href | link |
| img src alt | imagem (o **alt** descreve a imagem, essencial para acessibilidade) |
| ul / ol / li | lista sem ordem / ordenada / item |
| table, tr, th, td | tabela |
| div | bloco genérico |
| span | trecho genérico em linha |
| strong / em | ênfase forte / ênfase |

### Elementos de bloco x em linha
- **Bloco** (div, p, h1, ul): ocupam a linha toda, uma abaixo da outra.
- **Em linha** (span, a, strong, img): ficam lado a lado, no fluxo do texto.

### HTML semântico
Em vez de usar div para tudo, use tags que **dizem o significado**: **header**, **nav**, **main**, **section**, **article**, **aside**, **footer**. Ajuda **acessibilidade** (leitores de tela), **SEO** (buscadores) e manutenção.

    <header><nav>...menu...</nav></header>
    <main>
        <article><h2>Notícia</h2><p>...</p></article>
        <aside>...barra lateral...</aside>
    </main>
    <footer>© Tribunal</footer>

### Formulários
    <form action="/buscar" method="post">
        <label for="num">Número do processo</label>
        <input type="text" id="num" name="numero" required placeholder="0000000-00.0000.0.00.0000">

        <label for="tipo">Tipo</label>
        <select id="tipo" name="tipo">
            <option value="civel">Cível</option>
            <option value="penal">Penal</option>
        </select>

        <input type="checkbox" id="ciente" name="ciente"> <label for="ciente">Estou ciente</label>

        <textarea name="obs" rows="3"></textarea>
        <button type="submit">Buscar</button>
    </form>

- **label for="x"** liga o texto ao campo de id x (acessibilidade e clique).
- Tipos de input: text, password, email, number, date, checkbox, radio, file, hidden.
- **Validação nativa:** required, minlength, maxlength, pattern, min, max.
- **GET** põe os dados na URL (visíveis, para buscas); **POST** envia no corpo (para dados sensíveis ou que alteram algo).

### HTML5: novidades
Tags semânticas, audio e video, canvas (desenho), novos tipos de input (email, date), **localStorage/sessionStorage**, geolocalização e Web Workers.

## 3. CSS: a aparência
**CSS** (Cascading Style Sheets) descreve **como** os elementos se apresentam. Regra:

    seletor {
        propriedade: valor;
    }

    p {
        color: #333;
        font-size: 16px;
    }

### Três formas de aplicar
1. **Externo** (recomendado): <link rel="stylesheet" href="estilo.css">.
2. **Interno:** tag <style> no head.
3. **Em linha:** atributo style="color:red" (evitar).

### Seletores
| seletor | alvo | exemplo |
|---|---|---|
| tag | todos os elementos daquele tipo | p |
| .classe | elementos com class="classe" | .aviso |
| #id | o elemento com aquele id (único) | #topo |
| descendente | dentro de | nav a |
| filho direto | filho imediato | ul > li |
| atributo | por atributo | input[type="text"] |
| pseudo-classe | estado | a:hover, li:first-child |
| pseudo-elemento | parte do elemento | p::first-line, div::after |
| grupo | vários | h1, h2 |

### Cascata e especificidade
Quando duas regras conflitam, vence a mais **específica**: **estilo em linha > id > classe/atributo/pseudo-classe > tag**. Se empatar, vence a **última escrita**. **!important** força, mas deve ser evitado.

### Herança
Algumas propriedades (color, font) são **herdadas** pelos elementos filhos; outras (border, margin) não.

### Unidades
- **px** (fixa), **%** (relativa ao pai), **em** (relativa ao tamanho da fonte do elemento), **rem** (relativa à fonte da raiz; ótima para escala), **vw/vh** (porcentagem da largura/altura da tela).

### O modelo de caixa (box model)
Todo elemento é uma caixa com quatro camadas, de dentro para fora: **conteúdo**, **padding** (espaço interno), **border** (borda) e **margin** (espaço externo).

**Analogia: o quadro na parede.** Conteúdo é a foto; padding é a moldura branca em volta da foto; border é a madeira da moldura; margin é a distância até o quadro vizinho.

    .cartao {
        width: 300px;
        padding: 16px;
        border: 1px solid #ccc;
        margin: 20px;
        box-sizing: border-box;   /* width passa a incluir padding e borda */
    }

Sem **box-sizing: border-box**, a largura real = width + padding + borda.

### Cores e texto
color, background-color, font-family, font-size, font-weight, text-align, line-height. Cores: nomes, **hex** (#ff0000), **rgb()**, **hsl()**.

### Posicionamento e display
- **display:** block, inline, inline-block, none (some do layout), flex, grid.
- **position:** static (padrão), relative, absolute (relativo ao ancestral posicionado), fixed (fixo na tela), sticky (gruda ao rolar).
- **z-index:** ordem de sobreposição.

### Flexbox: layouts em uma dimensão
    .barra {
        display: flex;
        justify-content: space-between;  /* eixo principal */
        align-items: center;             /* eixo cruzado */
        gap: 12px;
    }

- **flex-direction:** row (padrão) ou column.
- **justify-content:** distribui ao longo do eixo principal (flex-start, center, space-between, space-around).
- **align-items:** alinha no eixo cruzado.
- **flex-wrap:** permite quebrar linha. **flex: 1** faz o item crescer.

### Grid: layouts em duas dimensões
    .galeria {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
    }

**1fr** é "uma fração do espaço disponível". Grid é ideal para páginas inteiras e galerias.

### Responsividade
Fazer a página funcionar bem em celular, tablet e computador:
- tag meta viewport;
- unidades relativas (%, rem);
- **media queries:** aplicam estilos conforme a largura da tela:

    @media (max-width: 600px) {
        .galeria { grid-template-columns: 1fr; }
    }

- Abordagem **mobile first:** escreve-se o estilo do celular e amplia-se com min-width.

### Variáveis CSS
    :root { --cor-principal: #0a4d8c; }
    a { color: var(--cor-principal); }

## 4. JavaScript: o comportamento
**JavaScript** é uma linguagem de programação que roda **no navegador** (e também no servidor, com Node.js). É **interpretada** e de **tipagem dinâmica** (a variável não tem tipo fixo).

### Variáveis
    let idade = 20;          // pode mudar
    const nome = "Ana";      // não pode ser reatribuída
    var antigo = 1;          // evitar: escopo de função e hoisting

Prefira **const** e, se precisar mudar, **let**.

### Tipos
number, string, boolean, **undefined** (sem valor atribuído), **null** (ausência intencional), object, symbol, bigint. Arrays e funções são objetos. Use typeof para ver o tipo.

### Igualdade: == x ===
- **==** compara valor com **conversão** de tipos: "5" == 5 é true.
- **===** compara valor **e tipo**: "5" === 5 é false. **Use sempre ===.**

Valores **falsy** (viram false em condições): false, 0, "", null, undefined, NaN. O resto é truthy.

### Funções
    function somar(a, b) { return a + b; }
    const dobro = (x) => x * 2;      // arrow function

Funções são **valores**: podem ser passadas como argumento (**callbacks**).

### Arrays e objetos
    const nomes = ["Ana", "Bruno"];
    nomes.push("Carla");
    const processo = { numero: "001", valor: 5000 };
    console.log(processo.numero);

Métodos de array muito usados: **map** (transforma), **filter** (seleciona), **reduce** (acumula), **forEach**, find, includes.

    const valores = [10, 20, 30];
    const dobrados = valores.map(v => v * 2);        // [20, 40, 60]
    const grandes = valores.filter(v => v > 15);     // [20, 30]
    const soma = valores.reduce((a, v) => a + v, 0); // 60

Também: **desestruturação** (const {numero} = processo), **spread** (...lista) e **template strings** (\`Olá, \${nome}\`).

### Escopo e closures
Variáveis let/const têm **escopo de bloco**. Uma **closure** é uma função que "lembra" das variáveis do lugar onde foi criada.

### O DOM
O **DOM** (Document Object Model) é a **árvore de objetos** que representa a página. O JavaScript pode ler e alterar essa árvore.

    const titulo = document.querySelector("#titulo");
    titulo.textContent = "Novo título";
    titulo.classList.add("destaque");

    const itens = document.querySelectorAll(".item");

    const novo = document.createElement("li");
    novo.textContent = "Item novo";
    document.querySelector("ul").appendChild(novo);

### Eventos
    const botao = document.querySelector("#enviar");
    botao.addEventListener("click", (evento) => {
        evento.preventDefault();       // impede o comportamento padrão
        alert("Clicou!");
    });

Eventos comuns: click, input, change, submit, keydown, load, DOMContentLoaded.

### Assincronismo
O JavaScript executa **uma coisa de cada vez** (uma só thread), mas trabalha sem travar usando **operações assíncronas** (rede, tempo), controladas pelo **event loop**.

- **Callback:** função chamada quando termina.
- **Promise:** objeto que representa um resultado futuro (pendente, resolvida ou rejeitada).
- **async/await:** escreve código assíncrono com cara de sequencial.

    async function buscar() {
        try {
            const resposta = await fetch("/api/processos");
            if (!resposta.ok) throw new Error("Erro " + resposta.status);
            const dados = await resposta.json();
            console.log(dados);
        } catch (erro) {
            console.error(erro);
        }
    }

**fetch** faz requisições HTTP. **AJAX** é a técnica de buscar dados sem recarregar a página.

### JSON
Formato de texto para trocar dados: {"numero":"001","valor":5000}. **JSON.stringify(obj)** converte objeto em texto; **JSON.parse(texto)** faz o inverso.

### Armazenamento no navegador
- **localStorage:** guarda pares chave-valor **sem expiração** (até limpar).
- **sessionStorage:** some ao fechar a aba.
- **Cookies:** enviados ao servidor a cada requisição; usados em sessão e autenticação.

## 5. Um exemplo completo
    <ul id="lista"></ul>
    <input id="novo"> <button id="add">Adicionar</button>

    <script>
    const lista = document.querySelector("#lista");
    document.querySelector("#add").addEventListener("click", () => {
        const campo = document.querySelector("#novo");
        if (campo.value.trim() === "") return;
        const li = document.createElement("li");
        li.textContent = campo.value;
        lista.appendChild(li);
        campo.value = "";
    });
    </script>

Escreve-se no campo, clica-se em Adicionar, e um item novo surge na lista sem recarregar a página.

## 6. Segurança no front-end
- **XSS (Cross-Site Scripting):** atacante injeta script que roda no navegador de outros usuários. Prevenção: **escapar** o que o usuário digita; evitar innerHTML com dados externos (prefira textContent).
- **CSRF:** faz o navegador do usuário enviar um pedido indesejado a um site em que ele está logado. Prevenção: tokens anti-CSRF e cookies SameSite.
- **HTTPS** protege os dados em trânsito. Nunca guarde segredos no código do cliente.
- **CORS:** regra do navegador que controla se uma página de uma origem pode chamar a API de outra origem; o **servidor** é quem libera.

## 7. Erros comuns
1. **Usar == em vez de ===.**
2. **Misturar dados e HTML** com innerHTML (risco de XSS).
3. **Esquecer o alt** nas imagens.
4. **Usar div para tudo**, sem semântica.
5. **Esquecer box-sizing**, gerando larguras maiores que o esperado.
6. **Achar que id pode se repetir** (deve ser único).
7. **Executar script antes de o elemento existir** (coloque o script no fim do body ou use defer).
8. **Esquecer await** ou tratamento de erro no fetch.
9. **Confundir null e undefined.**

## 8. Resumo
- **HTML:** estrutura (tags semânticas, formulários, alt, label). **CSS:** aparência (seletores, especificidade, box model, Flexbox, Grid, media queries). **JavaScript:** comportamento (DOM, eventos, fetch, async/await).
- HTTP: métodos GET/POST/PUT/DELETE; códigos 2xx, 3xx, 4xx, 5xx.
- Box model: conteúdo, padding, borda, margem.
- JS: let/const, ===, funções de primeira classe, map/filter/reduce, Promises, JSON.
- Segurança: XSS, CSRF, HTTPS, CORS.`},
"nucleo2_2":{q:[["O React é classificado como:", ["Framework completo com roteamento embutido", "Biblioteca para construção de interfaces", "Banco de dados"], 1, "React foca na interface. Roteamento e estado global vêm de bibliotecas adicionais."], ["Qual hook cria e atualiza um estado em um componente funcional do React?", ["useEffect", "useState", "useRef"], 1, "useState devolve o valor atual e a função para alterá-lo."], ["O que representa a sintaxe [(ngModel)] no Angular?", ["Ligação de dados bidirecional (two-way binding)", "Evento de clique", "Diretiva estrutural"], 0, "Combina property binding [ ] e event binding ( ) nos dois sentidos."], ["Em React, para que serve a prop 'key' nos itens de uma lista?", ["Estilizar o item", "Identificar cada item de forma única para a reconciliação", "Criptografar os dados"], 1, "A key permite ao React saber quais itens mudaram, entraram ou saíram."], ["Qual tecnologia roda o app dentro de uma WebView, em vez de gerar componentes nativos?", ["React Native", "Ionic", "Kotlin"], 1, "Ionic é híbrido: HTML/CSS/JS dentro de um contêiner nativo."], ["Qual linguagem é obrigatória no Angular moderno?", ["TypeScript", "Dart", "Java"], 0, "Angular é escrito e usado com TypeScript."], ["O que é uma SPA?", ["Uma aplicação que carrega uma página e troca as telas sem recarregar o navegador", "Um tipo de banco", "Um servidor de e-mail"], 0, "Single Page Application, em que o JavaScript atualiza a interface dinamicamente."], ["O que o Virtual DOM faz no React?", ["Armazena dados no servidor", "Compara versões em memória e aplica só as diferenças no DOM real", "Compila TypeScript"], 1, "Isso reduz operações caras no DOM real."], ["Qual array de dependências faz o useEffect rodar apenas uma vez ao montar o componente?", ["Nenhum array", "[]", "[valor]"], 1, "Com [] o efeito não depende de nada, então executa só na montagem."], ["Qual destas ferramentas usa Dart e desenha a interface com motor gráfico próprio?", ["Flutter", "Ionic", "Angular"], 0, "Flutter é do Google, e usa a linguagem Dart."]],e:[["Escreva um componente React 'Saudacao' que receba a prop nome e mostre 'Olá, {nome}!'.", "    function Saudacao({ nome }) {\n        return <h2>Olá, {nome}!</h2>;\n    }\n\n    // uso: <Saudacao nome=\"Ana\" />"], ["Crie um componente React com um campo de texto que mostre, logo abaixo, o que a pessoa está digitando.", "    function Eco() {\n        const [texto, setTexto] = useState(\"\");\n        return (\n            <div>\n                <input value={texto} onChange={e => setTexto(e.target.value)} />\n                <p>{texto}</p>\n            </div>\n        );\n    }"], ["Por que este código não atualiza a tela?\n    const [n, setN] = useState(0);\n    function somar() { n = n + 1; }", "O estado foi alterado diretamente. É preciso usar o setter: setN(n + 1). Só assim o React sabe que deve renderizar de novo."], ["Complete o useEffect para buscar '/api/varas' apenas uma vez ao carregar e guardar em estado.", "    const [varas, setVaras] = useState([]);\n    useEffect(() => {\n        fetch('/api/varas').then(r => r.json()).then(setVaras);\n    }, []);"], ["Em Angular, identifique o tipo de binding: (a) {{ titulo }}; (b) [disabled]=\"bloqueado\"; (c) (click)=\"salvar()\"; (d) [(ngModel)]=\"nome\".", "(a) **interpolação** (classe para tela); (b) **property binding**; (c) **event binding** (tela para classe); (d) **two-way binding**."], ["Escolha a tecnologia: (a) equipe de React quer um app para Android e iOS com desempenho próximo ao nativo; (b) já existe um site em Angular e se quer publicá-lo nas lojas com poucas mudanças.", "(a) **React Native**. (b) **Ionic** (com Angular e Capacitor), que empacota a aplicação web em um contêiner nativo."], ["Diferencie SPA e SSR quanto a SEO e primeiro carregamento.", "SPA entrega um HTML quase vazio e monta a tela com JavaScript, o que pode atrasar o primeiro carregamento e exigir cuidados com SEO. SSR entrega o HTML já renderizado pelo servidor, ficando melhor para SEO e para o carregamento inicial."], ["O que é injeção de dependência no Angular e qual sua vantagem?", "O componente recebe, geralmente pelo construtor, os serviços de que precisa, e o Angular os fornece. Evita criar objetos manualmente, favorece reuso e facilita testes (basta injetar um serviço falso)."]],b:`## Antes de começar
Na aula anterior você aprendeu HTML, CSS e JavaScript "puros". Para páginas pequenas, funciona. Mas imagine o sistema de consulta processual de um tribunal: centenas de telas, listas que se atualizam, formulários, menus, tudo conversando com a API. Escrever tudo manipulando o DOM à mão vira uma **bagunça impossível de manter**.

Os **frameworks e bibliotecas front-end** organizam esse trabalho. A ideia central é a mesma em todos: **componentes** e **dados que, ao mudarem, atualizam a tela sozinhos**.

Ao final você será capaz de:
- explicar o que é componente, estado e props;
- diferenciar biblioteca e framework, SPA e SSR;
- descrever React, Angular, React Native e Ionic;
- entender JSX, hooks (useState, useEffect), data binding e injeção de dependência no Angular;
- escolher a ferramenta adequada para cada situação.

## 1. O problema que eles resolvem
Em JavaScript puro, para mostrar uma lista você escreve: buscar dados, criar elementos, inserir no DOM; e a cada mudança, **procurar o que alterar** na tela. Esse estilo é chamado de **imperativo** ("faça isto, depois aquilo").

Os frameworks usam o estilo **declarativo**: você descreve **como a tela deve ficar para um determinado estado**, e a ferramenta se encarrega de atualizar o DOM.

**Analogia: o garçom.** No estilo imperativo, você vai à cozinha, pega o prato, leva à mesa. No declarativo, você diz "quero a mesa 5 com 2 pratos", e a casa se organiza para entregar.

## 2. Conceitos comuns
### Componente
Um **componente** é um **pedaço reutilizável** da interface, com sua própria estrutura, estilo e lógica. A tela é uma **árvore de componentes**: uma página contém uma lista, que contém vários cartões.

**Analogia: as peças de Lego.** Você constrói uma vez a peça "cartão de processo" e a usa dez, cem vezes, em lugares diferentes, apenas mudando os dados.

### Estado (state)
Os **dados que mudam com o tempo** e que afetam a tela (texto digitado, lista carregada, aba aberta). Quando o estado muda, o framework **redesenha** o que depende dele.

### Props / entradas
Dados que o componente **pai passa para o filho**, como argumentos de uma função. O filho **não deve alterar** as props; elas fluem **de cima para baixo**.

### Virtual DOM e detecção de mudanças
Alterar o DOM real é caro. O React mantém uma cópia leve em memória (**Virtual DOM**), compara a nova versão com a anterior (**diff**) e aplica **somente as diferenças** no DOM real (**reconciliação**). O Angular usa **detecção de mudanças**, e as versões recentes usam **signals** para atualizações mais precisas.

### SPA, SSR e SSG
- **SPA (Single Page Application):** carrega uma página HTML e o JavaScript troca as telas **sem recarregar** o navegador. Navegação fluida, mas o primeiro carregamento é maior e o SEO exige cuidado.
- **SSR (Server-Side Rendering):** o servidor entrega o HTML já pronto (bom para SEO e carregamento inicial). Exemplo: **Next.js** (React), Angular Universal.
- **SSG (Static Site Generation):** páginas geradas antecipadamente na compilação.

### Biblioteca x framework
- **Biblioteca:** você a **chama** quando precisa (React cuida da interface; o resto você escolhe).
- **Framework:** ele define a estrutura e **chama o seu código** (Angular traz roteamento, formulários, HTTP, injeção de dependência, testes).

## 3. React
- Biblioteca criada pelo **Facebook (Meta)**, para construir interfaces.
- Baseada em **componentes funcionais**, **JSX** e **hooks**.
- **Fluxo de dados unidirecional** (pai para filho).
- Linguagem: JavaScript ou **TypeScript**.

### JSX
Mistura de JavaScript e marcação parecida com HTML, dentro do código:

    function Cartao({ numero, assunto }) {
        return (
            <div className="cartao">
                <h3>{numero}</h3>
                <p>{assunto}</p>
            </div>
        );
    }

Observações: usa **className** (e não class); chaves { } inserem expressões JavaScript; todo componente retorna **um** elemento raiz (ou um fragmento <>...</>); nomes de componentes começam com **maiúscula**.

### useState: o estado
    import { useState } from "react";

    function Contador() {
        const [valor, setValor] = useState(0);
        return (
            <button onClick={() => setValor(valor + 1)}>
                Cliquei {valor} vezes
            </button>
        );
    }

useState devolve o **valor atual** e uma **função para alterá-lo**. Chamar setValor faz o componente **renderizar de novo**. Nunca altere o estado diretamente (valor = 5 não funciona); use sempre a função.

### useEffect: efeitos colaterais
Executa código **depois de renderizar**, como buscar dados da API:

    import { useState, useEffect } from "react";

    function Lista() {
        const [processos, setProcessos] = useState([]);

        useEffect(() => {
            fetch("/api/processos")
                .then(r => r.json())
                .then(setProcessos);
        }, []);   // [] = roda só uma vez, ao montar

        return (
            <ul>
                {processos.map(p => <li key={p.id}>{p.numero}</li>)}
            </ul>
        );
    }

- O **array de dependências** controla quando o efeito reexecuta: [] (só ao montar), [x] (quando x mudar), sem array (a cada renderização).
- Em listas, cada item precisa de uma **key** única e estável, para o React saber quem é quem.

### Outros hooks
useContext (dados compartilhados sem passar por todos os níveis), useRef (referência mutável), useMemo/useCallback (otimização), useReducer (estado complexo). **Regras dos hooks:** só chame no nível de topo de componentes funcionais, nunca dentro de if ou laços.

### Ecossistema
**React Router** (rotas), **Redux**/Zustand (estado global), **Next.js** (SSR e roteamento), **Vite** (ferramenta de build).

## 4. Angular
- **Framework completo** mantido pelo **Google**, que reescreveu o antigo AngularJS (1.x) com TypeScript.
- Usa **TypeScript obrigatoriamente**.
- Traz "tudo incluso": roteamento, formulários, cliente HTTP, injeção de dependência, testes, CLI.

### Peças principais
- **Componente:** classe TypeScript com decorator @Component, um template HTML e estilos.
- **Módulo (NgModule):** agrupa partes relacionadas (nas versões recentes, os **standalone components** reduzem a necessidade de módulos).
- **Serviço:** classe com lógica reutilizável (acesso à API), fornecida por **injeção de dependência**.
- **Diretivas:** estruturais (*ngIf, *ngFor, ou @if/@for nas versões novas) e de atributo.
- **Pipes:** formatam dados no template ({{ valor | currency }}, | date, | uppercase).
- **Roteamento:** associa URLs a componentes.
- **Angular CLI:** ng new, ng generate, ng serve, ng build.

    @Component({
        selector: "app-cartao",
        template: \`<h3>{{ numero }}</h3>\`
    })
    export class CartaoComponent {
        @Input() numero = "";
    }

### Data binding (ligação de dados)
| forma | sintaxe | sentido |
|---|---|---|
| interpolação | {{ valor }} | classe para a tela |
| property binding | [propriedade]="valor" | classe para a tela |
| event binding | (click)="metodo()" | tela para a classe |
| two-way binding | [(ngModel)]="nome" | os dois sentidos |

**Para lembrar:** colchetes [ ] = dados **entrando** na tela; parênteses ( ) = eventos **saindo** da tela; "banana na caixa" [( )] = os dois.

### Injeção de dependência
O componente não cria os serviços de que precisa: ele os **recebe** pelo construtor, e o Angular fornece. Facilita testes e reaproveitamento.

    constructor(private http: HttpClient) {}

### RxJS e Observables
O Angular usa muito **Observables** (fluxos de dados ao longo do tempo) para requisições HTTP e eventos: o código **se inscreve** (subscribe) e reage aos valores. Cada nova emissão chega ao assinante.

## 5. React x Angular
| | React | Angular |
|---|---|---|
| tipo | biblioteca de UI | framework completo |
| linguagem | JavaScript/TypeScript | TypeScript |
| mantido por | Meta e comunidade | Google |
| ligação de dados | unidirecional | uni e bidirecional |
| template | JSX (JS com marcação) | HTML separado |
| curva de aprendizado | menor no início | maior (muitos conceitos) |
| estrutura | você escolhe | opinativa e padronizada |

## 6. React Native e Ionic: aplicativos móveis com tecnologias web
### React Native
- Usa **React e JavaScript/TypeScript** para criar apps **realmente nativos** para Android e iOS, com **um só código**.
- Os componentes (View, Text, Image) são convertidos em **componentes nativos** da plataforma, e não em páginas web. Por isso o desempenho e a aparência são próximos aos de apps nativos.
- Estilização parecida com CSS, mas escrita em objetos JavaScript, e layout com Flexbox.

### Ionic
- Framework para apps **híbridos**: usa **HTML, CSS e JavaScript** (com Angular, React ou Vue) e roda em uma **WebView** dentro de um contêiner nativo.
- O **Capacitor** (ou o antigo Cordova) dá acesso a recursos do aparelho (câmera, GPS, arquivos) por plugins.
- Vantagem: reaproveitar equipe e código web, e também gerar **PWA**. Desvantagem: desempenho menor em telas muito exigentes.

### Comparando abordagens móveis
| abordagem | exemplos | como renderiza | desempenho |
|---|---|---|---|
| **Nativa** | Kotlin (Android), Swift (iOS) | componentes da plataforma | o melhor |
| **Multiplataforma nativa** | React Native, Flutter, Kotlin Multiplatform | nativo ou motor próprio | alto |
| **Híbrida** | Ionic, Cordova | WebView | médio |
| **PWA** | web app instalável | navegador | depende do navegador |

**Flutter** (Google, linguagem Dart) desenha a interface com seu próprio motor gráfico, e não com componentes nativos.

### PWA (Progressive Web App)
Site que **age como aplicativo**: pode ser instalado, funcionar **offline** (por **Service Workers**) e enviar notificações. Exige HTTPS e um **manifesto** (manifest.json).

## 7. Ferramentas de apoio
- **Node.js e npm/yarn/pnpm:** executam JavaScript fora do navegador e gerenciam pacotes (package.json).
- **Bundlers** (Vite, Webpack): juntam e otimizam os arquivos.
- **TypeScript:** adiciona **tipos estáticos** ao JavaScript, pegando erros na compilação.
- **ESLint/Prettier:** qualidade e formatação.
- **Testes:** Jest, Testing Library, Cypress, Playwright.

## 8. Como escolher
- Equipe grande, projeto longo, padronização: **Angular**.
- Flexibilidade e grande ecossistema: **React**.
- Um só código para Android e iOS com desempenho próximo ao nativo, equipe de JavaScript: **React Native**.
- Aproveitar uma aplicação web existente e publicar nas lojas rapidamente: **Ionic**.
- Máximo desempenho e recursos específicos: **nativo**.

## 9. Erros comuns
1. **Alterar estado diretamente** em vez de usar o setter.
2. **Esquecer a key** nas listas.
3. **Dependências erradas no useEffect** (loops infinitos ou dados desatualizados).
4. **Chamar hooks dentro de condições.**
5. **Confundir props (vêm do pai, não mudam) com state (do próprio componente).**
6. **Usar class em JSX** em vez de className.
7. **Confundir React Native com Ionic:** o primeiro gera componentes nativos; o segundo roda em uma WebView.
8. **Achar que React é um framework completo** (é uma biblioteca).

## 10. Resumo
- Frameworks tornam a interface **declarativa**, baseada em **componentes**, **estado** e **props**.
- **React:** biblioteca da Meta, JSX, hooks (useState, useEffect), Virtual DOM, fluxo unidirecional.
- **Angular:** framework completo do Google, TypeScript, componentes, serviços e injeção de dependência, data binding ([ ], ( ), [( )]), RxJS, CLI.
- **SPA** (troca de telas sem recarregar), **SSR** (HTML pronto do servidor, bom para SEO).
- **React Native:** apps nativos com React. **Ionic:** apps híbridos em WebView. **Flutter:** Dart, motor próprio. **PWA:** site instalável e offline.`},
"nucleo2_3":{q:[["Qual é a linguagem preferida do Google para o desenvolvimento Android atualmente?", ["Kotlin", "Swift", "Objective-C"], 0, "O Google adotou o Kotlin como linguagem preferida em 2019. Java continua suportado."], ["O que o operador ?: (Elvis) faz em Kotlin?", ["Declara variável imutável", "Fornece um valor padrão quando a expressão é null", "Cria uma classe"], 1, "Exemplo: texto?.length ?: 0 devolve 0 quando texto é null."], ["Qual ferramenta é necessária para publicar um app para iPhone e só roda em macOS?", ["Android Studio", "Xcode", "Visual Studio Code"], 1, "O Xcode é o ambiente oficial de desenvolvimento da Apple e exige macOS."], ["Qual componente Android representa uma tela com interface do usuário?", ["Service", "Activity", "ContentProvider"], 1, "Activity é a tela. Service roda em segundo plano, sem interface."], ["Em qual método do ciclo de vida da Activity a tela passa a ser interativa?", ["onCreate", "onResume", "onDestroy"], 1, "onResume indica que a Activity está em primeiro plano e o usuário pode interagir."], ["Em Swift, qual a diferença principal entre struct e class?", ["Struct é por valor e class é por referência", "Struct é por referência e class é por valor", "Não há diferença"], 0, "A struct é copiada ao ser atribuída; a class compartilha a mesma referência."], ["Onde se declaram as permissões e os componentes de um app Android?", ["AndroidManifest.xml", "build.gradle apenas", "Info.plist"], 0, "Info.plist é o equivalente no iOS."], ["Por que não se deve fazer requisições de rede na thread principal?", ["Porque a interface congela", "Porque o app consome menos bateria", "Porque a rede é bloqueada pelo sistema sempre"], 0, "A thread principal cuida da interface. Operações demoradas devem ficar em segundo plano."], ["Qual serviço envia notificações push para dispositivos iOS?", ["FCM", "APNs", "SMTP"], 1, "APNs é da Apple. O FCM é do Google, para Android."], ["Qual padrão de arquitetura é recomendado no Android, com a View observando o estado da ViewModel?", ["MVVM", "Spaghetti", "Monolito de Activity"], 0, "MVVM separa a lógica de apresentação da interface e facilita testes."]],e:[["Escreva em Kotlin uma função que receba uma lista de inteiros e devolva a soma dos números pares.", "    fun somaPares(lista: List<Int>): Int =\n        lista.filter { it % 2 == 0 }.sum()\n\n    // somaPares(listOf(1,2,3,4)) = 6"], ["O que será impresso?\n    var s: String? = null\n    println(s?.length ?: -1)", "**-1**. A chamada segura s?.length devolve null (pois s é null) e o operador Elvis ?: troca por -1."], ["Em Swift, desembrulhe com segurança uma variável opcional 'nome' e imprima-a se existir.", "    var nome: String? = \"Ana\"\n    if let n = nome {\n        print(n)\n    }"], ["Qual a diferença entre var e val em Kotlin, e entre var e let em Swift?", "Em Kotlin, **val** é imutável e **var** é mutável. Em Swift, **let** é constante e **var** é variável."], ["Um app Android perde o texto digitado quando o usuário gira o celular. Por quê e como evitar?", "A Activity é destruída e recriada na rotação, e o estado guardado nela se perde. Evita-se guardando o estado em uma **ViewModel** (que sobrevive à rotação) ou em savedInstanceState."], ["Liste três componentes de um app Android e o papel de cada um.", "**Activity:** tela com interface. **Service:** tarefa em segundo plano sem interface. **BroadcastReceiver:** reage a eventos do sistema. (Também: ContentProvider, para compartilhar dados.)"], ["Escolha a abordagem: (a) app com uso intensivo de câmera e gráficos 3D; (b) app simples de consulta, com equipe pequena de JavaScript e prazo curto.", "(a) **Nativa**, pelo melhor desempenho e acesso a recursos. (b) **React Native** ou **Ionic**, reaproveitando a habilidade em JavaScript e com um só código."], ["Onde guardar o token de login de forma segura em cada plataforma?", "No **Keystore** (Android) e no **Keychain** (iOS), e não em arquivos de texto ou preferências simples."]],b:`## Antes de começar
Quando você baixa um aplicativo na loja do celular, ele pode ter sido feito de **formas muito diferentes**. Algumas empresas escrevem um app para Android e outro para iPhone, cada um na sua linguagem. Outras escrevem um único código que serve para os dois. Esta aula mostra o **mundo do desenvolvimento mobile nativo**: Android (com **Kotlin**) e iOS (com **Swift**).

Ao final você será capaz de:
- diferenciar app nativo, híbrido e multiplataforma;
- descrever o básico de Kotlin e Swift;
- explicar a arquitetura de um app Android e de um app iOS;
- conhecer o ciclo de vida de telas, as lojas e a publicação;
- reconhecer padrões de arquitetura (MVC, MVVM) e boas práticas móveis.

## 1. Plataformas móveis
| | Android | iOS |
|---|---|---|
| empresa | Google (código aberto base: AOSP) | Apple (fechado) |
| linguagens atuais | **Kotlin** (preferida), Java | **Swift** (preferida), Objective-C |
| ambiente de desenvolvimento | **Android Studio** | **Xcode** (só roda em macOS) |
| interface moderna | **Jetpack Compose** (declarativa) | **SwiftUI** (declarativa) |
| interface clássica | XML + Views | UIKit |
| loja | Google Play | App Store |
| arquivo do app | **APK / AAB** | **IPA** |
| sistema | Linux (kernel) | Darwin (base Unix) |

### Abordagens
- **Nativa:** código específico de cada plataforma. Melhor desempenho e acesso completo a recursos, ao custo de manter dois projetos.
- **Multiplataforma:** um código para duas plataformas (React Native, Flutter, Kotlin Multiplatform).
- **Híbrida:** web em contêiner (Ionic, Cordova).
- **PWA:** site que se comporta como app.

## 2. Kotlin
Linguagem moderna da **JetBrains**, que roda na **JVM**, é **100% interoperável com Java** e é a linguagem **preferida do Android** desde 2019.

### Características
- **Concisa:** menos código repetitivo que Java.
- **Segurança contra null (null safety):** o tipo diz se aceita nulo.
- **Tipagem estática com inferência de tipos.**
- **Corrotinas** para programação assíncrona.
- Orientada a objetos e funcional.

### Sintaxe básica
    val nome = "Ana"          // val: imutável (como final)
    var idade = 20            // var: mutável
    idade = 21

    fun somar(a: Int, b: Int): Int {
        return a + b
    }
    fun dobro(x: Int) = x * 2          // função de uma expressão

    val lista = listOf(1, 2, 3, 4)
    val pares = lista.filter { it % 2 == 0 }.map { it * 10 }   // [20, 40]

### Null safety
    var texto: String = "oi"      // não aceita null
    var talvez: String? = null    // o ? permite null

    talvez?.length                // chamada segura: devolve null se for null
    talvez?.length ?: 0           // operador Elvis: valor padrão se null
    talvez!!.length               // "tenho certeza que não é nulo" (lança exceção se for)

Isso elimina a maior parte dos **NullPointerException**, o erro mais comum em Java.

### Classes
    data class Processo(val numero: String, val valor: Double)   // gera equals, toString, copy...

    open class Animal(val nome: String) {
        open fun som() = "..."
    }
    class Cachorro(nome: String) : Animal(nome) {
        override fun som() = "Au"
    }

- Classes são **final por padrão**: precisa de **open** para permitir herança.
- **data class** gera automaticamente equals, hashCode, toString e copy.
- **when** substitui o switch: when (x) { 1 -> "um"; else -> "outro" }.
- **Extensões:** adicionar funções a classes existentes.

### Corrotinas
Executam trabalho assíncrono de forma leve, escrevendo código com aparência sequencial (suspend, launch, async), sem travar a interface.

## 3. Swift
Linguagem moderna da **Apple** (2014), criada para substituir o Objective-C. Compilada, rápida e segura.

    let nome = "Ana"         // let: constante
    var idade = 20           // var: variável
    idade += 1

    func somar(_ a: Int, _ b: Int) -> Int {
        return a + b
    }

    let numeros = [1, 2, 3, 4]
    let pares = numeros.filter { $0 % 2 == 0 }.map { $0 * 10 }

### Opcionais
O equivalente ao null safety do Kotlin: o tipo com **?** pode não ter valor.

    var talvez: String? = nil
    if let texto = talvez {          // optional binding: desembrulha com segurança
        print(texto.count)
    }
    let tam = talvez?.count ?? 0     // encadeamento opcional e valor padrão
    // talvez!  (force unwrap: perigoso, trava se for nil)

### Estruturas e classes
- **struct** é um tipo **por valor** (copiado ao ser atribuído); **class** é **por referência**. Em Swift, struct é muito usada.
- **protocol** é o equivalente a interface; **extension** acrescenta funcionalidades a tipos existentes.
- **ARC** (Automatic Reference Counting) cuida da memória: libera o objeto quando ninguém mais o referencia. Cuidado com **ciclos de referência** (resolvidos com weak e unowned).

### Gerenciamento de dependências
- iOS: **Swift Package Manager**, CocoaPods.
- Android: **Gradle** (e repositórios Maven/Google).

## 4. Anatomia de um app Android
Principais componentes:
- **Activity:** uma tela com interface do usuário. Nos apps modernos, costuma-se usar uma Activity única com vários **Fragments** ou telas em Compose.
- **Fragment:** parte reutilizável de uma tela.
- **Service:** tarefa em segundo plano sem interface.
- **BroadcastReceiver:** reage a eventos do sistema (bateria baixa, rede).
- **ContentProvider:** compartilha dados entre apps.
- **Intent:** mensagem para iniciar uma tela ou serviço, ou pedir uma ação a outro app.
- **AndroidManifest.xml:** arquivo que declara os componentes, as **permissões** e informações do app.
- **Recursos (res/):** layouts, strings, imagens, cores.

### Ciclo de vida da Activity
    onCreate -> onStart -> onResume   (em execução, visível e com foco)
                              |
    onPause -> onStop -> onDestroy

- **onCreate:** criação, onde se prepara a interface.
- **onStart:** a tela fica visível. **onResume:** o usuário pode interagir.
- **onPause:** perdeu o foco (outra tela por cima). **onStop:** não visível. **onDestroy:** destruída.
- Ao **girar a tela**, a Activity é **destruída e recriada**, por isso o estado deve ser guardado (ViewModel, savedInstanceState).

### Compose x Views
**Jetpack Compose** descreve a interface em código Kotlin, de forma declarativa (como React):

    @Composable
    fun Saudacao(nome: String) {
        Text(text = "Olá, $nome!")
    }

## 5. Anatomia de um app iOS
- **App e Scene:** pontos de entrada do aplicativo.
- **View** (SwiftUI) ou **UIViewController** (UIKit): telas.
- **Info.plist:** equivalente ao manifesto (nome, permissões, configurações).
- **Storyboards/XIBs** (UIKit): telas desenhadas visualmente.
- Ciclo de vida do ViewController: viewDidLoad, viewWillAppear, viewDidAppear, viewWillDisappear.

    struct Saudacao: View {
        var nome: String
        var body: some View {
            Text("Olá, \\(nome)!")
        }
    }

## 6. Persistência e rede
### Armazenamento local
- **Preferências simples** (chave-valor): SharedPreferences/DataStore (Android), UserDefaults (iOS).
- **Banco local:** **SQLite**, acessado por **Room** (Android) ou **Core Data/SwiftData** (iOS).
- **Arquivos** e armazenamento seguro de segredos (**Keystore** no Android, **Keychain** no iOS).

### Rede
- Consumo de **APIs REST** com JSON: Retrofit/OkHttp (Android), URLSession/Alamofire (iOS).
- Toda operação de rede **deve rodar fora da thread principal** (a "thread de UI"), para não congelar a tela.

### Notificações push
Enviadas por servidores intermediários: **FCM** (Firebase Cloud Messaging, Android) e **APNs** (Apple Push Notification service, iOS).

## 7. Arquiteturas de app
Separar responsabilidades facilita manutenção e testes.
- **MVC** (Model-View-Controller): o Controller faz a ponte; em apps, o controller costuma ficar enorme.
- **MVP:** o Presenter media View e Model.
- **MVVM** (Model-View-ViewModel): a **ViewModel** expõe o estado, a View **observa** e se atualiza. É o padrão recomendado no Android (ViewModel + StateFlow/LiveData) e comum no SwiftUI.
- **Clean Architecture:** camadas (apresentação, domínio, dados) com dependências apontando para dentro.

## 8. Permissões e segurança móvel
- O app precisa **declarar** as permissões (câmera, localização, contatos) e, em versões atuais, **pedi-las em tempo de execução**.
- Aplicar o **princípio do menor privilégio**: pedir só o necessário.
- Proteger dados sensíveis: criptografia, Keystore/Keychain, **HTTPS** (e **certificate pinning**).
- Cada app roda em uma **sandbox** (ambiente isolado).
- Riscos listados pela **OWASP Mobile Top 10**: armazenamento inseguro, comunicação insegura, autenticação fraca, etc.
- Apps assinados com certificado do desenvolvedor.

## 9. Publicação
- **Android:** gerar o **AAB** assinado e enviar à **Google Play Console**.
- **iOS:** conta no **Apple Developer Program**, gerar o arquivo pelo Xcode, enviar ao **App Store Connect**, que passa por **revisão** da Apple.
- **Versionamento:** número de versão para o usuário e **versionCode/build** interno, que sempre cresce.
- Testes: unitários, de interface (**Espresso** no Android, **XCTest/XCUITest** no iOS) e distribuição beta (**TestFlight** no iOS, trilhas de teste na Play).

## 10. Boas práticas e desempenho
- **Nunca bloquear a thread principal** com rede ou disco.
- Considerar **bateria, conexão instável e modo offline** (cache local e sincronização).
- **Diferentes tamanhos de tela e orientações:** layouts adaptáveis.
- Cuidado com **vazamentos de memória** (referências a telas destruídas).
- **Acessibilidade:** descrição para leitores de tela (TalkBack e VoiceOver), contraste e tamanhos de fonte ajustáveis.
- **Internacionalização:** textos em arquivos de recursos, e não fixos no código.

## 11. Erros comuns
1. **Fazer requisição de rede na thread principal** (o app congela ou lança exceção).
2. **Perder o estado ao girar a tela** (Android).
3. **Usar !! (Kotlin) ou ! (Swift) à toa**, derrubando o app.
4. **Esquecer permissões** no manifesto ou não solicitá-las em tempo de execução.
5. **Guardar senhas em texto puro** no armazenamento local.
6. **Achar que o Xcode roda em Windows** (exige macOS).
7. **Confundir** Activity (tela) com Service (segundo plano sem interface).
8. **Não pensar em offline.**

## 12. Resumo
- **Android:** Kotlin (e Java), Android Studio, Compose, Gradle, Google Play, AAB/APK. **iOS:** Swift, Xcode (macOS), SwiftUI/UIKit, App Store, IPA.
- **Kotlin:** null safety (?, ?., ?:), val/var, data class, corrotinas, interoperável com Java. **Swift:** opcionais, struct x class, protocolos, ARC.
- Android: Activity, Fragment, Service, BroadcastReceiver, ContentProvider, Intent, Manifest; ciclo de vida onCreate a onDestroy.
- Persistência: SQLite/Room/Core Data; segredos em Keystore/Keychain; rede em segundo plano; push com FCM e APNs.
- Arquitetura: **MVVM** recomendado. Segurança: permissões, menor privilégio, sandbox, HTTPS.`},
"nucleo3_0":{q:[["Qual a diferença entre Active Directory e LDAP?", ["São a mesma coisa", "O AD é o diretório; o LDAP é um protocolo para consultá-lo", "O LDAP é um banco relacional e o AD é um protocolo"], 1, "O AD é um serviço de diretório da Microsoft que fala LDAP e Kerberos."], ["Qual protocolo o AD usa por padrão para autenticação, baseado em tickets?", ["NTLM", "Kerberos", "FTP"], 1, "Kerberos usa TGT e tickets de serviço, sem enviar a senha pela rede."], ["Qual a porta padrão do LDAPS?", ["389", "636", "3389"], 1, "389 é o LDAP simples; 636, o LDAP sobre TLS. 3389 é o RDP."], ["Na leitura de um DN, o que significa DC?", ["Domain Controller", "Domain Component", "Directory Client"], 1, "Domain Component representa cada parte do nome do domínio."], ["Qual é a ordem de aplicação das GPOs?", ["Domínio, Site, Local, OU", "Local, Site, Domínio, OU", "OU, Domínio, Site, Local"], 1, "LSDOU: a mais próxima do objeto (OU) é aplicada por último e prevalece."], ["Qual é o limite máximo de segurança do Active Directory?", ["Domínio", "Floresta", "OU"], 1, "A floresta é o limite de segurança, que compartilha esquema e catálogo global."], ["Para que serve a OU?", ["Organizar objetos e delegar administração ou aplicar GPOs", "Substituir o DNS", "Armazenar o NTDS.dit"], 0, "É um contêiner para organização dentro de um domínio."], ["Qual serviço o AD usa para localizar controladores de domínio?", ["DNS, com registros SRV", "DHCP", "FTP"], 0, "Sem DNS configurado corretamente, os clientes não localizam o domínio."], ["O processo DORA do DHCP significa:", ["Discover, Offer, Request, Acknowledge", "Detect, Offer, Reply, Accept", "Discover, Open, Reply, Ack"], 0, "Descoberta, oferta, requisição e confirmação."], ["Qual comando força a atualização das políticas de grupo em um computador?", ["gpupdate /force", "ipconfig /renew", "dcdiag"], 0, "gpresult /r mostra as políticas aplicadas."]],e:[["Leia o DN: CN=Bruno Lima,OU=TI,OU=Servidores,DC=trf2,DC=jus,DC=br. Qual o nome do objeto, a OU mais específica e o domínio?", "Objeto: **Bruno Lima**. OU mais específica: **TI** (dentro de Servidores). Domínio: **trf2.jus.br**."], ["Escreva um filtro LDAP que encontre usuários do departamento 'TI' cujo nome comece com 'A'.", "    (&(objectClass=user)(department=TI)(cn=A*))"], ["Uma GPO no domínio define o papel de parede azul; outra, na OU Vara1, define verde. Qual aplica ao usuário da Vara1? E se a do domínio estiver 'Enforced'?", "Pelo LSDOU, a da OU é aplicada por último e vence: **verde**. Se a do domínio estiver Enforced (imposta), ela prevalece: **azul**."], ["Os usuários não conseguem entrar no domínio. O diagnóstico aponta que o cliente usa o DNS do provedor. Por que isso causa o problema e como corrigir?", "O cliente precisa do DNS que contém os registros SRV do AD para achar o controlador de domínio. Corrija configurando o DNS do cliente (por DHCP ou manualmente) para apontar para o DNS do AD."], ["Explique o Kerberos com suas palavras, citando KDC, TGT e ticket de serviço.", "O usuário se autentica uma vez no KDC e recebe um TGT. Quando quer acessar um serviço, apresenta o TGT ao KDC e recebe um ticket de serviço, que mostra ao servidor. A senha não trafega a cada acesso."], ["Qual a diferença entre grupo de segurança e grupo de distribuição?", "O de **segurança** pode receber permissões em recursos (e também ser usado em e-mail). O de **distribuição** só serve para listas de e-mail e não concede permissões."], ["Por que se recomenda ter mais de um controlador de domínio?", "Para **redundância**: se um falhar, outro continua autenticando. Eles replicam entre si em modelo multimestre, e a carga é distribuída."], ["Um sistema Java precisa autenticar usuários no AD. Qual protocolo e qual cuidado de segurança?", "Usar **LDAP**, de preferência **LDAPS (636)** ou STARTTLS, para proteger a senha em trânsito, com uma conta de serviço de privilégios mínimos para as buscas."]],b:`## Antes de começar
Em um tribunal, centenas de servidores usam computadores todos os dias. Cada um precisa de um **login**, de **permissão** para abrir certas pastas e impressoras, e de regras de segurança (senha forte, bloqueio da tela). Seria impossível o setor de TI ir a cada máquina configurar isso um por um.

A solução é ter um **diretório central** de usuários e computadores. Na rede Microsoft, esse diretório é o **Active Directory (AD)**, executado em servidores **Windows Server**. Esta aula mostra como isso funciona e como o protocolo **LDAP** se encaixa.

Ao final você será capaz de:
- descrever os papéis e recursos do Windows Server;
- explicar o Active Directory: domínio, floresta, árvore, unidade organizacional, usuários, grupos;
- entender autenticação (Kerberos, NTLM), GPO e DNS no AD;
- explicar o LDAP e ler um nome distinguido (DN);
- reconhecer serviços como DHCP, DNS, File Server e IIS.

## 1. Windows Server
Sistema operacional da Microsoft para **servidores**. Suas funções são instaladas como **Funções (Roles)** e **Recursos (Features)** pelo **Gerenciador do Servidor** ou por **PowerShell**.

### Funções comuns
| função | para que serve |
|---|---|
| **AD DS** (Active Directory Domain Services) | diretório de usuários, computadores e políticas |
| **DNS** | resolve nomes em endereços IP |
| **DHCP** | distribui endereços IP automaticamente |
| **File and Storage Services** | compartilhamento de arquivos, cotas |
| **Print Services** | servidor de impressão |
| **IIS** (Internet Information Services) | servidor web |
| **Hyper-V** | virtualização |
| **WSUS** | distribui atualizações do Windows |
| **AD CS** | emissão de certificados digitais (PKI) |
| **Remote Desktop Services** | acesso remoto a desktops e aplicativos |

### Edições e modos
- **Standard** e **Datacenter** (diferem principalmente nos direitos de virtualização).
- **Server Core:** instalação **sem interface gráfica**, apenas linha de comando. Menor superfície de ataque, menos atualizações e menos consumo de recursos.
- **Desktop Experience:** com interface gráfica completa.

### Sistema de arquivos e permissões
- **NTFS:** sistema de arquivos com **permissões**, criptografia (EFS), cotas, compressão e **journaling**. **ReFS:** voltado à resiliência. FAT32: simples, sem permissões.
- **Permissões de compartilhamento (SMB)** e **permissões NTFS** atuam juntas; vale a **mais restritiva** entre as duas.
- Permissões de acesso: Leitura, Gravação, Modificar, Controle Total. Use **grupos**, e não usuários individuais, para atribuí-las.
- Princípio **AGDLP/AGUDLP**: Contas entram em Grupos Globais, que entram em Grupos Locais de Domínio, que recebem as Permissões.

## 2. Active Directory (AD DS)
**Analogia: o cadastro da cidade.** O AD é como a prefeitura, com o registro de todos os moradores (usuários), casas (computadores), associações (grupos) e regras de convivência (políticas). Qualquer serviço pode consultar para saber "quem é essa pessoa e o que ela pode fazer?".

### Estrutura lógica
- **Objeto:** qualquer item do diretório (usuário, grupo, computador, impressora).
- **Domínio (domain):** unidade básica administrativa e de segurança. Ex.: trf2.jus.br.
- **Árvore (tree):** domínios com **espaço de nomes contíguo** (trf2.jus.br e filial.trf2.jus.br).
- **Floresta (forest):** conjunto de árvores que compartilham esquema e catálogo global; é o **limite de segurança** máximo.
- **Unidade Organizacional (OU):** contêiner dentro de um domínio para **organizar objetos** e **delegar administração** ou aplicar GPOs (ex.: OU Vara1, OU TI).
- **Relações de confiança (trusts):** permitem que usuários de um domínio acessem recursos de outro.

### Estrutura física
- **Controlador de Domínio (DC):** servidor que hospeda o AD e autentica usuários. Deve haver **mais de um** por redundância; todos replicam entre si (**multimestre**).
- **Site:** conjunto de sub-redes bem conectadas (uma filial); controla a **replicação** e a escolha do DC mais próximo.
- **Catálogo Global (GC):** cópia parcial de todos os objetos da floresta, para buscas rápidas.
- **FSMO (cinco funções de operações mestre única):** Schema Master e Domain Naming Master (por floresta); RID Master, PDC Emulator e Infrastructure Master (por domínio).

### Objetos principais
- **Usuário:** identifica uma pessoa (login, senha).
- **Computador:** máquina ingressada no domínio.
- **Grupo:** reúne contas para atribuir permissões em bloco.
  - **Tipo:** **Segurança** (recebe permissões) ou **Distribuição** (só e-mail).
  - **Escopo:** **Local do domínio**, **Global** e **Universal**.
- **Contato, impressora e pasta compartilhada.**

### O banco do AD
O AD guarda seus dados em um banco (**NTDS.dit**), com um **esquema** (schema) que define os tipos de objetos e seus atributos. O **SYSVOL** é uma pasta replicada que guarda scripts e GPOs.

## 3. Autenticação e segurança no AD
### Kerberos (padrão atual)
Protocolo de autenticação baseado em **tickets**, que evita enviar a senha pela rede.

**Analogia: o parque de diversões.** Você mostra seu documento na bilheteria uma só vez (autenticação) e recebe uma **pulseira** (ticket). Depois mostra a pulseira em cada brinquedo, sem apresentar o documento de novo.

Passos simplificados:
1. O usuário faz login e pede ao **KDC** (Key Distribution Center, no controlador de domínio) um **TGT** (Ticket-Granting Ticket).
2. Para acessar um serviço, apresenta o TGT e recebe um **ticket de serviço**.
3. Apresenta o ticket de serviço ao servidor.

Usa **criptografia simétrica** e exige **relógios sincronizados** (tolerância padrão de 5 minutos). Usa a porta **88**.

### NTLM
Protocolo mais antigo, de **desafio e resposta**, usado quando o Kerberos não está disponível. É considerado **mais fraco**.

### Outras medidas
- **Políticas de senha** (comprimento, complexidade, expiração, bloqueio por tentativas).
- **Autenticação multifator**.
- **Princípio do menor privilégio**; separar contas administrativas das comuns.

## 4. GPO: Diretivas de Grupo
**Group Policy Objects** são **conjuntos de configurações** aplicados automaticamente a usuários e computadores: bloquear o Painel de Controle, configurar o papel de parede, mapear unidades de rede, exigir senha forte, instalar softwares, definir o firewall.

- Vinculam-se a **sites, domínios ou OUs**.
- **Ordem de aplicação (LSDOU):** **L**ocal, **S**ite, **D**omínio, **OU**. O que vem **depois** prevalece (a OU mais próxima do objeto vence), salvo **Imposição (Enforced)** ou **Bloqueio de herança**.
- Há **configuração do computador** (aplicada na inicialização) e **do usuário** (aplicada no login).
- Comandos úteis: **gpupdate /force** (atualiza as políticas) e **gpresult /r** (mostra as aplicadas).

## 5. DNS e DHCP, a base do AD
- O AD **depende do DNS**: os clientes localizam o controlador de domínio por **registros SRV** no DNS.
- Um **cliente** ingressa no domínio apontando para o DNS do AD.
- **DHCP** entrega IP, máscara, gateway e DNS. Processo **DORA**: **D**iscover, **O**ffer, **R**equest, **A**cknowledge. Pode ter **escopos**, **reservas** (IP fixo por MAC) e **concessão** (tempo de empréstimo do IP).

Registros DNS: **A** (nome para IPv4), **AAAA** (IPv6), **CNAME** (apelido), **MX** (e-mail), **NS** (servidores de nomes), **PTR** (reverso: IP para nome), **SRV** (serviços), **TXT**.

## 6. LDAP
**LDAP** (Lightweight Directory Access Protocol) é um **protocolo padrão para consultar e modificar diretórios**. O Active Directory **é um diretório que fala LDAP** (e também Kerberos). Outros diretórios LDAP: **OpenLDAP**, 389 Directory Server, Apache Directory.

Pense assim: o **AD é o armazém**, e o **LDAP é a linguagem** para pedir coisas ao armazém.

### Portas
- **389** (LDAP, texto simples, ou com STARTTLS).
- **636** (**LDAPS**, LDAP sobre TLS).
- **3268/3269** (consulta ao Catálogo Global, sem e com TLS).

### Estrutura de árvore (DIT)
Os dados formam uma **árvore hierárquica**. Cada entrada tem um **DN** (Distinguished Name, o "endereço completo") e **atributos**.

    CN=Ana Silva,OU=Vara1,OU=Servidores,DC=trf2,DC=jus,DC=br

Leitura (da direita para a esquerda, do mais geral ao mais específico):
- **DC** (Domain Component): partes do domínio (trf2.jus.br).
- **OU** (Organizational Unit): unidade organizacional.
- **CN** (Common Name): nome do objeto.

O **RDN** (Relative DN) é só o primeiro trecho (CN=Ana Silva).

### Operações LDAP
**bind** (autenticar), **search** (buscar), **add**, **modify**, **delete**, **compare**, **unbind**.

### Filtros de busca
    (sAMAccountName=ana.silva)
    (&(objectClass=user)(department=TI))        E
    (|(cn=Ana*)(cn=Bruno*))                      OU
    (!(userAccountControl:1.2.840.113556.1.4.803:=2))   NÃO

Sintaxe com notação **prefixa**: operador primeiro, entre parênteses.

### Atributos comuns do AD
cn, sn (sobrenome), givenName, mail, **sAMAccountName** (login antigo), **userPrincipalName** (login@dominio), memberOf (grupos), objectClass.

### Usos práticos do LDAP
- **Autenticação centralizada** em sistemas (aplicações Java, Keycloak, Linux, VPN) validando usuários contra o AD.
- **Catálogo de endereços** e **sincronização de grupos**.
- Deve-se usar **LDAPS/TLS**, pois no LDAP simples a senha trafega sem proteção.

## 7. Administração: PowerShell e ferramentas
- **Usuários e Computadores do Active Directory** (ADUC), **Gerenciamento de Diretiva de Grupo** (GPMC), **DNS Manager**, **DHCP Manager**.
- **PowerShell:** linguagem de comandos orientada a **objetos**, com cmdlets no formato **Verbo-Substantivo**:

    Get-ADUser -Filter "Department -eq 'TI'"
    New-ADUser -Name "Ana Silva" -SamAccountName ana.silva
    Add-ADGroupMember -Identity "Analistas" -Members ana.silva
    Get-Service | Where-Object Status -eq "Running"

- Comandos clássicos: **ipconfig /all**, **nslookup**, **ping**, **net user**, **dcdiag** (diagnóstico do DC), **repadmin** (replicação).
- **Administração remota:** Remote Desktop (RDP, porta **3389**), **WinRM**/PowerShell Remoting.

## 8. Backup, atualização e disponibilidade
- **Estado do sistema (System State)** inclui o AD, e deve ser copiado nos controladores de domínio.
- **Lixeira do AD** permite recuperar objetos apagados por engano.
- **WSUS** gerencia atualizações. **Failover Cluster** e **Hyper-V Replica** dão alta disponibilidade.
- **Controlador de Domínio Somente Leitura (RODC):** para filiais com segurança física frágil.

## 9. Erros comuns
1. **Atribuir permissão a usuários**, e não a grupos.
2. **Ter apenas um controlador de domínio.**
3. **DNS mal configurado** (o domínio "não é encontrado").
4. **Relógios fora de sincronia** (Kerberos falha).
5. **Confundir AD e LDAP**: o AD é o diretório; o LDAP é o protocolo.
6. **Usar LDAP sem TLS** para senhas.
7. **Confundir grupo de segurança com de distribuição.**
8. **Esquecer que a GPO da OU prevalece sobre a do domínio** (LSDOU).
9. **Trabalhar sempre com conta de administrador de domínio.**

## 10. Resumo
- **Windows Server:** funções (AD DS, DNS, DHCP, arquivos, IIS, Hyper-V), Server Core, NTFS com permissões.
- **AD:** objetos, **domínio, árvore, floresta**, OUs, controladores de domínio (multimestre), sites, catálogo global, FSMO, NTDS.dit.
- **Kerberos** (tickets, KDC, TGT, porta 88) é o padrão; NTLM é legado.
- **GPO:** aplicada em ordem **LSDOU**; gpupdate e gpresult.
- **LDAP:** protocolo de diretório (389; **LDAPS 636**); DN com CN, OU e DC; filtros em notação prefixa.
- O **AD depende de DNS**; o **DHCP** segue o ciclo DORA.`},
"nucleo3_1":{q:[["Qual a permissão em octal de rwxr-xr-x?", ["644", "755", "777"], 1, "rwx=7, r-x=5, r-x=5."], ["O que faz o comando 'chmod 600 arq'?", ["Dá leitura e escrita só ao dono", "Dá todas as permissões a todos", "Remove o arquivo"], 0, "600 = rw------- (dono lê e escreve, ninguém mais acessa)."], ["Qual diretório guarda, em geral, os arquivos de configuração do sistema?", ["/var", "/etc", "/tmp"], 1, "/etc contém configurações. /var guarda dados variáveis como logs."], ["O que o pipe (|) faz?", ["Apaga o arquivo", "Envia a saída de um comando como entrada do próximo", "Cria um atalho"], 1, "Permite encadear comandos."], ["Qual a diferença entre > e >> ?", ["> sobrescreve o arquivo; >> acrescenta ao final", "São iguais", "> acrescenta e >> sobrescreve"], 0, "Cuidado: > apaga o conteúdo anterior."], ["Qual sinal o 'kill PID' envia por padrão?", ["SIGKILL (9)", "SIGTERM (15)", "SIGSTOP"], 1, "SIGTERM pede o encerramento. SIGKILL (kill -9) força."], ["Qual comando habilita um serviço para iniciar automaticamente no boot (systemd)?", ["systemctl start", "systemctl enable", "systemctl status"], 1, "start inicia agora; enable configura a inicialização automática."], ["Em um script bash, o que indica o valor de $? igual a 0?", ["Falha", "Sucesso do último comando", "Número de argumentos"], 1, "Por convenção, 0 é sucesso. Qualquer outro valor indica erro."], ["Qual a primeira linha de um script bash que indica o interpretador?", ["#!/bin/bash", "//bash", "<bash>"], 0, "É o shebang."], ["Qual entrada do cron executa um script às 2h30 de segunda a sexta?", ["30 2 * * 1-5 script", "2 30 * * 1-5 script", "* * 2 30 1-5 script"], 0, "Formato: minuto, hora, dia do mês, mês, dia da semana."]],e:[["Que comando mostra as 10 últimas linhas do log /var/log/syslog e continua acompanhando novas linhas?", "    tail -n 10 -f /var/log/syslog\n\nO -f (follow) mantém a saída atualizada em tempo real."], ["Escreva um pipeline que conte quantas vezes a palavra ERRO aparece em app.log.", "    grep -c \"ERRO\" app.log\n\nOu: grep \"ERRO\" app.log | wc -l (conta linhas que contêm ERRO)."], ["O arquivo script.sh tem permissão -rw-r--r--. Como torná-lo executável apenas pelo dono e rodá-lo?", "    chmod u+x script.sh\n    ./script.sh\n\nOu chmod 744 script.sh."], ["Traduza a permissão -rw-r----- e dê o valor octal.", "Dono: leitura e escrita; grupo: só leitura; outros: nada. Octal **640**."], ["Escreva um script que receba um nome como argumento e exiba 'Olá, <nome>!'. Se não receber nada, mostre uma mensagem de uso.", "    #!/bin/bash\n    if [ $# -eq 0 ]; then\n        echo \"Uso: $0 <nome>\" >&2\n        exit 1\n    fi\n    echo \"Olá, $1!\""], ["Escreva um laço que imprima os números de 1 a 5 em bash.", "    for i in 1 2 3 4 5; do echo $i; done\n\nOu: for i in $(seq 1 5); do echo $i; done"], ["Como listar os 5 IPs que mais aparecem na primeira coluna de acesso.log?", "    awk '{print $1}' acesso.log | sort | uniq -c | sort -nr | head -5"], ["Um processo travou e o PID é 4321. Qual sequência de ação é mais adequada?", "Primeiro **kill 4321** (SIGTERM), para um encerramento limpo. Se não responder, **kill -9 4321** (SIGKILL) como último recurso."], ["Qual o erro no comando de atribuição abaixo?\n    nome = \"Ana\"", "Em bash **não pode haver espaços ao redor do =**. O correto é nome=\"Ana\"."]],b:`## Antes de começar
Grande parte dos servidores do mundo, incluindo os dos órgãos públicos e da nuvem, roda **Linux**. Quem trabalha com TI precisa saber se virar no **terminal**, a tela de comandos. No início parece assustador, mas é como aprender a dirigir: depois de entender os controles básicos, você faz tudo mais rápido do que com cliques.

**Analogia: o restaurante.** A interface gráfica é o cardápio com fotos; o terminal é falar direto com o cozinheiro. Exige saber o vocabulário, mas permite pedir qualquer coisa, inclusive automatizar pedidos repetidos (scripts).

Ao final você será capaz de:
- explicar o que é Linux, kernel, distribuição e shell;
- navegar pela estrutura de diretórios e usar os comandos essenciais;
- entender permissões (rwx, chmod, chown) e usuários;
- usar pipes, redirecionamentos e filtros (grep, sort, awk);
- escrever scripts em shell com variáveis, condições e laços;
- gerenciar processos, serviços (systemd), pacotes e rede.

## 1. O que é Linux
- **Kernel (núcleo):** a parte central que conversa com o hardware e gerencia processos, memória e arquivos. O **Linux** é, a rigor, o kernel, criado por **Linus Torvalds** (1991).
- **Distribuição:** kernel + ferramentas + gerenciador de pacotes. Exemplos: **Debian/Ubuntu** (pacotes .deb, apt), **Red Hat/CentOS/Fedora** (pacotes .rpm, dnf/yum), **SUSE**, **Arch**.
- **Shell:** o programa que interpreta os comandos digitados. O mais comum é o **bash**; outros: sh, zsh.
- Software **livre e de código aberto** (licença **GPL**), baseado em Unix.

### Filosofia Unix
"Tudo é arquivo" (dispositivos, processos e configurações aparecem como arquivos), programas pequenos que fazem **uma coisa bem** e se combinam entre si.

## 2. A estrutura de diretórios
Tudo parte da **raiz (/)**. Não há "C:" e "D:".

| diretório | conteúdo |
|---|---|
| **/** | raiz de tudo |
| **/home** | pastas dos usuários |
| **/root** | pasta do administrador (root) |
| **/etc** | arquivos de **configuração** |
| **/var** | dados variáveis: **logs** (/var/log), filas, caches |
| **/bin, /usr/bin** | programas executáveis |
| **/sbin** | programas de administração |
| **/tmp** | arquivos temporários |
| **/dev** | dispositivos (discos, terminais) |
| **/proc** | informações do kernel e dos processos (virtual) |
| **/boot** | arquivos de inicialização, kernel |
| **/mnt, /media** | pontos de montagem de discos |
| **/opt** | softwares adicionais |

Caminhos: **absoluto** começa em / (/home/ana/doc.txt); **relativo** parte de onde você está (../doc.txt). **.** é o diretório atual; **..** é o pai; **~** é a pasta do usuário.

## 3. Comandos essenciais
### Navegação e arquivos
| comando | faz |
|---|---|
| **pwd** | mostra o diretório atual |
| **ls** (-l, -a, -h) | lista (detalhes, ocultos, tamanhos legíveis) |
| **cd** pasta | entra na pasta; cd .. volta; cd ~ vai para casa |
| **mkdir** (-p) | cria diretório |
| **touch** arq | cria arquivo vazio |
| **cp** orig dest (-r) | copia |
| **mv** orig dest | move ou renomeia |
| **rm** (-r, -f) | apaga (**não há lixeira!**) |
| **cat**, **less**, **head**, **tail** (-f) | vê o conteúdo; tail -f acompanha um log em tempo real |
| **find** / -name "*.log" | procura arquivos |
| **wc** -l | conta linhas |
| **man** comando | manual |

**Cuidado:** rm -rf / apaga o sistema inteiro. Sempre confira o caminho antes de usar -rf.

### Editores
**nano** (simples) e **vi/vim** (poderoso, mas com modos: i para inserir, Esc para sair da inserção, :wq salva e sai, :q! sai sem salvar).

## 4. Usuários e permissões
### Usuários
- **root** (UID 0) é o superusuário. Prefira usar **sudo** (executa um comando como administrador) em vez de entrar como root.
- Informações em **/etc/passwd** (usuários), **/etc/shadow** (senhas criptografadas, só root lê) e **/etc/group** (grupos).
- Comandos: whoami, id, useradd, passwd, usermod, groupadd.

### Permissões: rwx
Cada arquivo tem permissões para **três classes**: **dono (u)**, **grupo (g)** e **outros (o)**. Cada classe pode ter **r** (ler), **w** (escrever) e **x** (executar).

    -rwxr-xr--  1 ana  ti  1200  doc.sh
    |\\_/\\_/\\_/
    | |  |  |
    | |  |  +-- outros: r--  (só ler)
    | |  +----- grupo:  r-x  (ler e executar)
    | +-------- dono:   rwx  (tudo)
    +---------- tipo: - arquivo, d diretório, l link

### Notação octal
r = 4, w = 2, x = 1. Soma-se por classe:
- rwx = 7, rw- = 6, r-x = 5, r-- = 4, --- = 0.
- **chmod 755 arq** = rwxr-xr-x. **chmod 644** = rw-r--r--. **chmod 600** = rw-------.
- Forma simbólica: chmod u+x arq (dá execução ao dono); chmod go-w arq.
- **chown ana:ti arq** muda dono e grupo.

Em **diretórios**: r lista o conteúdo, w cria/remove arquivos nele, x permite **entrar** (cd).

### Permissões especiais
- **SUID:** o programa roda com a permissão do **dono** (ex.: passwd).
- **SGID:** herda o grupo.
- **Sticky bit:** em pastas como /tmp, só o dono do arquivo pode apagá-lo.

## 5. Redirecionamento e pipes
Todo programa tem **três fluxos**: **entrada padrão** (stdin, 0), **saída padrão** (stdout, 1) e **erro padrão** (stderr, 2).

    ls > lista.txt          grava a saída em arquivo (sobrescreve)
    ls >> lista.txt         acrescenta ao final
    comando 2> erros.txt    guarda só os erros
    comando > tudo.txt 2>&1 saída e erros no mesmo arquivo
    sort < nomes.txt        lê a entrada de um arquivo

### Pipe (|)
Liga a **saída** de um comando à **entrada** do próximo, como uma linha de montagem.

    cat acesso.log | grep "ERRO" | sort | uniq -c | sort -nr | head -5

Isso lê o log, filtra as linhas de erro, ordena, conta as repetidas e mostra as 5 mais frequentes.

## 6. Filtros e processamento de texto
- **grep padrão arq** (-i ignora maiúsculas, -v inverte, -r recursivo, -n numera linhas).
- **sort** (-n numérico, -r reverso), **uniq** (remove repetidas adjacentes; -c conta), **cut** (-d, -f colunas), **tr**, **wc**.
- **sed 's/velho/novo/g'**: substitui texto.
- **awk**: processa colunas.

    awk '{print $1}' acesso.log          # imprime a primeira coluna
    awk -F: '{print $1}' /etc/passwd     # separador ":" : lista os usuários

### Expressões regulares (básico)
**.** qualquer caractere; **\\*** repetição; **^** início da linha; **$** fim; **[abc]** um dos caracteres; grep -E habilita regex estendida (+, ?, |, ()).

## 7. Processos
- **ps aux** lista processos; **top/htop** mostram em tempo real; **pgrep**.
- Cada processo tem um **PID**.
- **kill PID** envia um sinal (padrão **SIGTERM, 15**, "peça para encerrar"); **kill -9 PID** (**SIGKILL**) mata à força. **Ctrl+C** (SIGINT) interrompe.
- **Segundo plano:** comando & ; **jobs**, **bg**, **fg**; **nohup** mantém rodando após fechar o terminal.
- **nice/renice** ajustam prioridade.
- **Zumbi:** processo que terminou mas ainda aparece porque o pai não leu o seu status.

## 8. Serviços com systemd
O **systemd** é o gerenciador de inicialização e serviços (PID 1) na maioria das distribuições.

    systemctl status nginx
    systemctl start nginx
    systemctl stop nginx
    systemctl restart nginx
    systemctl enable nginx      # inicia automaticamente no boot
    journalctl -u nginx -f      # logs do serviço

Os serviços são definidos em **arquivos de unidade** (.service) em /etc/systemd/system.

## 9. Pacotes
- **Debian/Ubuntu:** apt update (atualiza a lista), apt install nginx, apt remove, apt upgrade.
- **Red Hat/Fedora:** dnf install, dnf update (antes yum).
- **Repositórios** distribuem os pacotes e garantem verificação por assinatura.

## 10. Disco, rede e sistema
### Disco
**df -h** (espaço por partição), **du -sh pasta** (tamanho de uma pasta), **mount/umount**, **lsblk**. Sistemas de arquivos comuns: **ext4**, **XFS**, **Btrfs**. Arquivo **/etc/fstab** define montagens automáticas. **LVM** permite volumes flexíveis.

### Rede
**ip addr** (endereços; substituiu ifconfig), **ip route**, **ping**, **ss -tulpn** (portas abertas), **curl/wget** (requisições e downloads), **ssh usuario@servidor** (acesso remoto seguro, porta 22), **scp/rsync** (cópia), **dig/nslookup** (DNS). **Firewall:** iptables/nftables, **ufw**, **firewalld**.

### Sistema
**uname -a**, **uptime**, **free -h** (memória), **dmesg** (mensagens do kernel), **cron** (tarefas agendadas, comando **crontab -e**).

Formato do cron: **minuto hora dia-do-mês mês dia-da-semana comando**

    30 2 * * 1-5 /scripts/backup.sh     # 2h30, de segunda a sexta

## 11. Shell script
Um **script** é um arquivo com comandos. Primeira linha: o **shebang**, que diz qual interpretador usar.

    #!/bin/bash
    # backup.sh
    ORIGEM="/dados"
    DESTINO="/backup/$(date +%F)"

    mkdir -p "$DESTINO"
    if cp -r "$ORIGEM" "$DESTINO"; then
        echo "Backup concluído em $DESTINO"
    else
        echo "Falha no backup" >&2
        exit 1
    fi

Para executar: chmod +x backup.sh e depois ./backup.sh.

### Variáveis
    nome="Ana"            # sem espaços ao redor do =
    echo "Olá, $nome"
    hoje=$(date +%F)      # substituição de comando

Variáveis especiais: **$0** (nome do script), **$1, $2...** (argumentos), **$#** (quantidade de argumentos), **$?** (código de saída do último comando; **0 = sucesso**), **$$** (PID).

### Condições
    if [ "$idade" -ge 18 ]; then
        echo "Maior"
    elif [ "$idade" -ge 16 ]; then
        echo "Voto facultativo"
    else
        echo "Menor"
    fi

- Números: -eq, -ne, -lt, -le, -gt, -ge. Textos: =, !=, -z (vazio), -n (não vazio).
- Arquivos: **-f** (é arquivo), **-d** (é diretório), **-e** (existe), -r, -w, -x.

### Laços
    for arq in *.log; do
        echo "Processando $arq"
    done

    i=1
    while [ $i -le 5 ]; do
        echo $i
        i=$((i + 1))
    done

### Funções e case
    saudar() { echo "Olá, $1"; }
    saudar Ana

    case "$opcao" in
        start) echo "Iniciando";;
        stop)  echo "Parando";;
        *)     echo "Opção inválida";;
    esac

### Boas práticas
- Coloque **aspas** nas variáveis ("$var") para tratar espaços.
- Verifique o **código de saída** ($?), e use **set -e** para parar no primeiro erro.
- Comente e valide os argumentos.

## 12. Erros comuns
1. **Espaços em volta do = ** na atribuição (nome = "Ana" dá erro).
2. **Esquecer aspas** em variáveis com espaços.
3. **Usar rm -rf** sem conferir o caminho.
4. **Esquecer chmod +x** no script.
5. **Confundir > (sobrescreve) com >> (acrescenta).**
6. **Rodar tudo como root.**
7. **Achar que kill -9 é o primeiro recurso** (use SIGTERM antes).
8. **Esquecer que Linux diferencia maiúsculas e minúsculas** (Arq.txt e arq.txt são diferentes).

## 13. Resumo
- **Linux** é o kernel; **distribuições** (Debian, Red Hat) agregam ferramentas; o shell (bash) interpreta os comandos. Tudo parte de **/**.
- Comandos: ls, cd, cp, mv, rm, cat, grep, find, ps, top, kill, df, du, ssh.
- **Permissões** rwx para dono, grupo e outros; octal (755, 644); chmod, chown, sudo.
- **Redirecionamento** (>, >>, 2>) e **pipes** (|) combinam programas; filtros: grep, sort, uniq, cut, sed, awk.
- **systemd** (systemctl) gerencia serviços; **apt/dnf** gerenciam pacotes; **cron** agenda tarefas.
- **Shell script:** shebang, variáveis, if, for, while, funções, $? (0 = sucesso).`},
"nucleo3_2":{q:[["O que ocorre na troca de contexto?", ["O SO salva o estado do processo atual e carrega o do próximo", "O processo é encerrado", "A memória é formatada"], 0, "O estado fica guardado no PCB. Tem custo, pois nesse tempo nada útil é executado."], ["Qual recurso é COMPARTILHADO entre as threads de um mesmo processo?", ["Pilha", "Espaço de memória (heap e dados)", "Registradores"], 1, "Cada thread tem sua própria pilha e registradores."], ["Qual NÃO é uma das quatro condições de Coffman para o deadlock?", ["Exclusão mútua", "Posse e espera", "Preempção obrigatória"], 2, "A condição é a ausência de preempção (não preempção)."], ["Qual algoritmo de escalonamento usa um quantum de tempo?", ["FCFS", "Round Robin", "SJF"], 1, "Cada processo recebe uma fatia de tempo em rodízio."], ["O que é um page fault?", ["Acesso a uma página que não está na memória principal", "Erro de impressão", "Falha de disco"], 0, "O SO precisa carregar a página do disco."], ["Qual fragmentação a paginação pode causar?", ["Interna", "Externa", "Nenhuma, nem interna"], 0, "A última página pode ficar parcialmente vazia. A externa é típica da segmentação."], ["Qual algoritmo de substituição de páginas é a referência teórica e impossível de implementar na prática?", ["FIFO", "LRU", "Ótimo (OPT)"], 2, "O ótimo exige conhecer o futuro dos acessos."], ["Qual nível de RAID espelha os dados e tolera a perda de um disco?", ["RAID 0", "RAID 1", "RAID 5"], 1, "RAID 0 não tem redundância. RAID 5 usa paridade."], ["O que armazena um inode em sistemas Unix?", ["O nome do arquivo e o conteúdo", "Metadados e ponteiros para os blocos do arquivo", "Apenas permissões"], 1, "O nome do arquivo fica no diretório, e não no inode."], ["O que é condição de corrida?", ["Quando o resultado depende da ordem de execução de acessos concorrentes a dados compartilhados", "Um processo muito rápido", "Uma falha do hardware"], 0, "Resolve-se com exclusão mútua (mutex, semáforo, monitor)."]],e:[["Processos chegam em t=0: P1 (duração 5), P2 (2), P3 (1). Calcule o tempo médio de espera em FCFS na ordem P1, P2, P3.", "P1 espera 0; P2 espera 5; P3 espera 7. Média = (0 + 5 + 7) / 3 = **4**."], ["Mesmos processos. Calcule a espera média com SJF.", "Ordem: P3 (1), P2 (2), P1 (5). Esperas: P3 = 0; P2 = 1; P1 = 3. Média = 4/3 = **1,33**."], ["Calcule o endereço (página, deslocamento) do endereço lógico 9000, com páginas de 4096 bytes.", "9000 ÷ 4096 = 2, resto 808. Logo: **página 2, deslocamento 808**."], ["Simule FIFO com 3 quadros para a sequência 7, 0, 1, 2, 0, 3, 0. Quantas faltas?", "7 (falta), 0 (falta), 1 (falta); 2 (falta, sai 7); 0 (já está, acerto); 3 (falta, sai 0); 0 (falta, sai 1). Total: **6 faltas**."], ["Explique por que dois depósitos simultâneos podem resultar em saldo errado e como evitar.", "Há condição de corrida: ambos leem o mesmo saldo e gravam, perdendo uma atualização. Evita-se colocando a atualização em seção crítica protegida por mutex, semáforo ou synchronized, garantindo exclusão mútua."], ["Cite como evitar a espera circular, uma das condições do deadlock.", "Definindo uma **ordem global** para solicitação de recursos: todos os processos devem pedir os recursos na mesma ordem (por exemplo, sempre R1 antes de R2), impedindo ciclos."], ["Diferencie fragmentação interna e externa, e diga qual é típica de paginação e de segmentação.", "Interna: sobra dentro do bloco alocado (típica da **paginação**, na última página). Externa: espaço livre total existe, mas dividido em partes pequenas (típica da **segmentação**/partições variáveis)."], ["Qual nível de RAID escolher para um servidor que precisa tolerar a falha de qualquer um dos discos e usar boa parte da capacidade, com 4 discos de 1 TB?", "**RAID 5**: tolera a falha de um disco e oferece capacidade útil de 3 TB (um disco equivalente vai para paridade). RAID 6 toleraria dois discos, com 2 TB úteis."], ["Qual a diferença entre um hard link e um link simbólico?", "Hard link é outro nome para o mesmo inode (continua válido se o original for apagado). O link simbólico é um arquivo que guarda o caminho do alvo (quebra se o alvo sumir)."]],b:`## Antes de começar
Você abre o navegador, o editor de texto, o player de música e uma planilha, tudo ao mesmo tempo, e o computador parece fazer tudo junto. Quem decide quem usa o processador, onde cada programa guarda seus dados na memória e como os arquivos são organizados no disco? O **sistema operacional (SO)**.

**Analogia: o gerente de um restaurante.** Os clientes (programas) pedem mesas (memória), atendimento do garçom (processador) e acesso à cozinha (disco e dispositivos). O gerente organiza tudo para que ninguém pegue a mesa de outro e todos sejam atendidos.

Ao final você será capaz de:
- explicar as funções do sistema operacional e o papel do kernel;
- descrever processos e threads, estados e escalonamento;
- compreender concorrência, deadlock e sincronização;
- explicar a gerência de memória: paginação, segmentação e memória virtual;
- entender sistemas de arquivos e entrada e saída;
- resolver exercícios típicos de escalonamento e de substituição de páginas.

## 1. Funções do sistema operacional
1. **Gerenciar processos** (quem executa e quando).
2. **Gerenciar a memória.**
3. **Gerenciar arquivos e armazenamento.**
4. **Gerenciar dispositivos de entrada e saída** (via drivers).
5. **Proteger e controlar acesso** (usuários e permissões).
6. **Oferecer uma interface** (gráfica e linha de comando) e **chamadas de sistema** para os programas.

### Kernel e modos de execução
- **Kernel:** o núcleo do SO, com acesso total ao hardware.
- **Modo kernel (privilegiado)** x **modo usuário**: programas comuns rodam em modo usuário, sem acesso direto ao hardware. Para pedir algo (abrir arquivo, usar rede), fazem uma **chamada de sistema (system call)**, e a CPU passa ao modo kernel.
- **Tipos de kernel:** **monolítico** (tudo no kernel, como o Linux), **microkernel** (o mínimo no kernel, o resto em processos de usuário) e **híbrido** (Windows NT, macOS).

### Tipos de sistemas
Em lote (batch), de tempo compartilhado (multiusuário/multitarefa), **tempo real** (prazos garantidos), distribuídos, embarcados.

## 2. Processos
**Processo** é um **programa em execução**. O programa é o arquivo no disco (a receita); o processo é a execução dela (alguém cozinhando).

Cada processo tem:
- **espaço de endereçamento** próprio (código, dados, **heap**, **pilha/stack**);
- **PID** (identificador);
- **estado da CPU** (registradores, contador de programa);
- recursos abertos (arquivos);
- um **PCB** (Process Control Block), a estrutura de dados com tudo isso, mantida pelo SO.

### Estados de um processo
    Novo -> Pronto <-> Executando -> Terminado
               ^           |
               |           v
               +-------- Bloqueado (espera E/S)

- **Pronto:** pode executar, esperando a CPU.
- **Executando:** está usando a CPU.
- **Bloqueado (esperando):** aguarda um evento (leitura do disco).
- Quando termina a espera, volta a **Pronto** (e não direto a Executando).

### Troca de contexto
Quando a CPU passa de um processo a outro, o SO **salva** o estado do atual no PCB e **carrega** o do próximo: é a **troca de contexto (context switch)**. Tem **custo** (tempo em que nada útil é executado).

### Criação de processos
Um processo cria outro (**pai** e **filho**). No Unix: **fork()** cria uma cópia do processo e **exec()** troca o programa em execução. **wait()** faz o pai esperar o filho.

## 3. Threads
**Thread** é uma **linha de execução dentro de um processo**. Um processo pode ter várias, que **compartilham** o mesmo espaço de memória, mas cada uma tem sua **própria pilha e registradores**.

**Analogia: a cozinha.** O processo é a cozinha; as threads são os cozinheiros trabalhando nela. Compartilham fogão e geladeira (memória), mas cada um segue sua receita (pilha).

| | processo | thread |
|---|---|---|
| memória | **isolada** | **compartilhada** com as outras threads do processo |
| criação e troca de contexto | mais custosas | mais leves |
| comunicação | precisa de IPC (pipes, sockets, memória compartilhada) | direta, pela memória |
| falha | um travado não derruba os outros | pode derrubar o processo todo |

Threads permitem **paralelismo** e responsividade (a interface não congela enquanto algo é processado).

### Concorrência x paralelismo
- **Concorrência:** várias tarefas **progridem alternadamente** (um processador alternando entre elas).
- **Paralelismo:** várias tarefas **executam literalmente ao mesmo tempo** (vários núcleos).

## 4. Escalonamento de CPU
O **escalonador** escolhe qual processo pronto usa a CPU. Pode ser:
- **Não preemptivo:** o processo só deixa a CPU quando termina ou bloqueia.
- **Preemptivo:** o SO pode **retirar** a CPU de um processo (por tempo ou prioridade).

### Algoritmos
| algoritmo | ideia | observação |
|---|---|---|
| **FCFS** (FIFO) | quem chega primeiro executa primeiro | simples; sofre com o **efeito comboio** (processo longo atrasa os curtos) |
| **SJF** (menor tarefa primeiro) | executa o de menor duração | mínimo tempo médio de espera (não preemptivo); pode causar **inanição** nos longos |
| **SRTF** | SJF **preemptivo** (menor tempo restante) | |
| **Round Robin** | cada processo recebe um **quantum** de tempo, em rodízio | justo, bom para tempo compartilhado; preemptivo |
| **Prioridades** | executa o de maior prioridade | risco de **inanição**, resolvido com **envelhecimento (aging)** |
| **Filas multinível** | várias filas com políticas diferentes | |

### Exemplo: FCFS x Round Robin
Processos que chegam em t = 0: **A (duração 6), B (3), C (1)**.

**FCFS** (ordem A, B, C):
- A executa de 0 a 6; B de 6 a 9; C de 9 a 10.
- Tempos de espera: A = 0, B = 6, C = 9. **Média = 5**.

**SJF** (ordem C, B, A):
- C: 0 a 1; B: 1 a 4; A: 4 a 10.
- Espera: C = 0, B = 1, A = 4. **Média = 1,67**.

**Round Robin, quantum 2:**
- A (0-2), B (2-4), C (4-5, termina), A (5-7), B (7-8, termina), A (8-10, termina).
- Término: C = 5, B = 8, A = 10.
- Espera = término - duração: A = 10 - 6 = 4; B = 8 - 3 = 5; C = 5 - 1 = 4. **Média = 4,33**.

Fórmulas: **tempo de retorno (turnaround)** = término - chegada; **tempo de espera** = retorno - duração do processo (no tempo de CPU).

## 5. Sincronização e concorrência
Quando várias threads ou processos mexem nos mesmos dados, surge a **condição de corrida (race condition)**: o resultado depende da ordem de execução.

Exemplo: duas threads executam saldo = saldo + 100. Cada uma lê 1000, soma 100 e grava 1100. O saldo final é 1100, e não 1200: **uma atualização foi perdida**.

### Seção crítica
Trecho de código que acessa o recurso compartilhado. Só **uma** thread deve estar nele por vez (**exclusão mútua**).

### Mecanismos
- **Mutex (lock):** trava, só quem tem a trava entra.
- **Semáforo:** contador com operações **P (wait/down)** e **V (signal/up)**; pode permitir N acessos simultâneos (semáforo contador) ou 1 (binário).
- **Monitor:** estrutura de alto nível que garante exclusão mútua (a palavra **synchronized** em Java).
- **Variáveis de condição**, **barreiras**, instruções atômicas (**test-and-set**, compare-and-swap).

### Problemas clássicos
**Produtor-consumidor**, **leitores-escritores**, **jantar dos filósofos**.

### Deadlock (impasse)
Processos **esperando uns pelos outros indefinidamente**.

**Analogia: o cruzamento.** Quatro carros chegam ao mesmo tempo a um cruzamento sem sinal; cada um espera o da direita passar, e ninguém anda.

**As quatro condições de Coffman (todas ao mesmo tempo):**
1. **Exclusão mútua:** o recurso não é compartilhável.
2. **Posse e espera (hold and wait):** o processo segura um recurso e pede outro.
3. **Não preempção:** o recurso não pode ser tomado à força.
4. **Espera circular:** A espera B, B espera C, C espera A.

**Tratamento:** **prevenção** (negar uma das quatro condições, como ordenar a aquisição de recursos para impedir a espera circular), **evitação** (algoritmo do banqueiro), **detecção e recuperação** (grafo de alocação, matar um processo) ou **ignorar** (avestruz, comum na prática).

**Outros problemas:** **inanição (starvation)**: um processo nunca é atendido; **livelock**: processos mudam de estado sem progredir.

## 6. Gerência de memória
A memória principal (RAM) é limitada e compartilhada. O SO deve **alocar, proteger e reaproveitar**.

### Endereços
- **Endereço lógico (virtual):** o que o programa enxerga.
- **Endereço físico:** posição real na RAM.
- A **MMU** (Memory Management Unit, no hardware) traduz um no outro.

### Paginação
A memória lógica é dividida em blocos de tamanho fixo chamados **páginas**; a memória física, em **quadros (frames)** do mesmo tamanho. A **tabela de páginas** mapeia página para quadro. Um endereço lógico = **(número da página, deslocamento)**.

**Vantagem:** elimina a fragmentação externa e permite alocar páginas não contíguas. **Desvantagem:** pode haver **fragmentação interna** (sobra na última página).

**TLB** (Translation Lookaside Buffer): pequeno cache de traduções recentes, acelerando o acesso.

Exemplo: página de 4 KB (4096 bytes). O endereço lógico 10000 está na página 10000 ÷ 4096 = **2** (resto **1808**), então página 2, deslocamento 1808.

### Segmentação
Divide o programa em **segmentos lógicos** (código, dados, pilha) de tamanhos variáveis. Combina bem com a visão do programador, mas gera **fragmentação externa**. Existe também a **segmentação paginada**.

### Fragmentação
- **Interna:** espaço desperdiçado **dentro** de um bloco alocado.
- **Externa:** espaço livre total suficiente, mas **dividido em pedaços** pequenos e separados. Pode ser tratada por **compactação**.

### Algoritmos de alocação (partições variáveis)
**First Fit** (primeiro que couber), **Best Fit** (o menor que couber), **Worst Fit** (o maior).

## 7. Memória virtual
Permite executar programas **maiores que a RAM**, mantendo na memória só as partes em uso e guardando o resto no disco (área de **swap/paginação**).

- **Paginação por demanda:** a página só é carregada quando necessária.
- **Falta de página (page fault):** o programa acessa uma página que **não está na RAM**; o SO a busca no disco. É **cara**, pois o disco é muito mais lento.
- **Thrashing:** o sistema gasta mais tempo trocando páginas do que executando; ocorre quando há memória insuficiente para os processos ativos.

### Algoritmos de substituição de páginas
Quando a RAM está cheia e é preciso trazer uma página, qual sai?
- **FIFO:** sai a mais antiga. Pode apresentar a **anomalia de Belady** (mais quadros, mais faltas).
- **LRU** (Least Recently Used): sai a **menos recentemente usada**. Bom desempenho, caro de implementar exatamente.
- **Ótimo (OPT):** sai a que **será usada mais tarde** no futuro; é a referência teórica, impossível de implementar na prática.
- **Segunda chance / Relógio:** aproximação do LRU com bit de referência.

### Exemplo: FIFO com 3 quadros
Sequência de referências: **1, 2, 3, 4, 1, 2, 5**

| ref | quadros | falta? |
|---|---|---|
| 1 | 1 | sim |
| 2 | 1 2 | sim |
| 3 | 1 2 3 | sim |
| 4 | 2 3 4 (sai o 1) | sim |
| 1 | 3 4 1 (sai o 2) | sim |
| 2 | 4 1 2 (sai o 3) | sim |
| 5 | 1 2 5 (sai o 4) | sim |

Total: **7 faltas**. Com LRU e a sequência 1,2,3,1,4: ao chegar o 4, o menos recente é o 2 (pois o 1 foi usado há pouco), então sai o 2.

## 8. Sistemas de arquivos
**Arquivo:** unidade lógica de armazenamento, com nome, tipo, tamanho, permissões e datas.

### Estruturas
- **Diretórios** organizados em **árvore**.
- **Alocação de arquivos:** contígua (rápida, mas fragmenta), **encadeada** (FAT), **indexada** (inode, como no Unix).
- **Inode:** estrutura do Unix com os **metadados** do arquivo (dono, permissões, tamanho, ponteiros para os blocos de dados), mas **sem o nome** (o nome está no diretório).
- **Links:** **físico (hard link)**, outro nome para o mesmo inode; **simbólico (soft link)**, um atalho que aponta para o caminho.
- **Journaling:** o sistema registra as operações em um diário antes de aplicá-las, para recuperar rápido após uma falha (NTFS, ext4).

### Sistemas de arquivos comuns
| sistema | uso |
|---|---|
| **FAT32** | simples e compatível, limite de 4 GB por arquivo, sem permissões |
| **exFAT** | pendrives e cartões, arquivos grandes |
| **NTFS** | Windows, permissões, journaling, criptografia |
| **ext4** | Linux, journaling |
| **XFS, Btrfs** | Linux, grandes volumes e recursos avançados |

### RAID
Combina discos para **desempenho e/ou tolerância a falhas**:
- **RAID 0:** divide (stripe), mais velocidade, **sem redundância**.
- **RAID 1:** espelha (mirror), tolera a perda de um disco.
- **RAID 5:** divide com **paridade** distribuída, tolera a falha de **um** disco (mínimo 3).
- **RAID 6:** duas paridades, tolera **dois** discos.
- **RAID 10 (1+0):** espelhos divididos, desempenho e redundância (mínimo 4).
**RAID não é backup!**

## 9. Entrada e saída
- Dispositivos se comunicam por **controladores** e **drivers**.
- **Polling** (o processador pergunta o tempo todo), **interrupção** (o dispositivo avisa quando termina) e **DMA** (Direct Memory Access: transfere dados direto à memória, sem ocupar a CPU).
- **Buffer** (área temporária de dados), **cache** e **spooling** (fila de impressão).
- **Interrupção:** sinal que faz a CPU desviar para uma rotina do SO e depois retomar.

## 10. Erros comuns
1. **Confundir processo e programa.**
2. **Achar que threads têm memória isolada.**
3. **Confundir concorrência e paralelismo.**
4. **Esquecer que o processo bloqueado volta a "pronto", e não a "executando".**
5. **Calcular o tempo de espera de Round Robin sem considerar as fatias intercaladas.**
6. **Confundir as quatro condições do deadlock** (e achar que basta uma).
7. **Confundir fragmentação interna (paginação) com externa (segmentação).**
8. **Esperar que mais quadros sempre reduzam faltas no FIFO** (anomalia de Belady).
9. **Dizer que RAID substitui backup.**

## 11. Resumo
- SO gerencia **processos, memória, arquivos e E/S**; programas pedem serviços por **chamadas de sistema** (modo usuário para modo kernel).
- **Processo** (memória isolada, PCB) x **thread** (compartilha memória). Estados: pronto, executando, bloqueado. Há **troca de contexto**.
- **Escalonamento:** FCFS, SJF, SRTF, Round Robin (quantum), prioridades (aging contra inanição).
- **Condição de corrida** exige **exclusão mútua** (mutex, semáforo, monitor). **Deadlock:** quatro condições de Coffman.
- **Memória:** paginação (fragmentação interna), segmentação (externa), MMU, TLB; **memória virtual** com page fault e thrashing; substituição **FIFO, LRU, ótimo**.
- **Arquivos:** inode, journaling, NTFS/ext4; **RAID** 0, 1, 5, 6, 10; DMA e interrupções na E/S.`},
"nucleo4_0":{q:[["Qual propriedade da tríade CID é violada quando um dado é alterado sem autorização?", ["Confidencialidade", "Integridade", "Disponibilidade"], 1, "Integridade garante que a informação não seja modificada indevidamente."], ["Com qual chave o remetente cifra uma mensagem para que SÓ o destinatário possa lê-la?", ["Chave privada do remetente", "Chave pública do destinatário", "Chave pública do remetente"], 1, "Só a chave privada do destinatário decifra o que foi cifrado com sua chave pública."], ["Qual chave é usada para criar uma assinatura digital?", ["Chave privada do signatário", "Chave pública do signatário", "Chave simétrica compartilhada"], 0, "A assinatura prova a autoria porque só o dono possui a chave privada."], ["Qual combinação é considerada MFA?", ["Senha e PIN", "Senha e impressão digital", "Senha e pergunta secreta"], 1, "MFA exige fatores de categorias diferentes (algo que se sabe + algo que se é)."], ["Qual característica define uma função de hash?", ["Reversível por quem tem a chave", "Resumo de tamanho fixo e unidirecional", "Usa um par de chaves"], 1, "Não é possível recuperar a entrada a partir do hash."], ["Qual algoritmo é simétrico e padrão atual de cifragem?", ["RSA", "AES", "SHA-256"], 1, "RSA é assimétrico e SHA-256 é hash."], ["Quem é a raiz de confiança da ICP-Brasil?", ["Uma AR", "A AC Raiz, mantida pelo ITI", "O navegador"], 1, "A AC Raiz emite os certificados das ACs de primeiro nível."], ["A ISO/IEC 27001 trata de:", ["Guia de controles, não certificável", "Requisitos de um Sistema de Gestão de Segurança da Informação (SGSI), certificável", "Continuidade de negócios"], 1, "A 27002 é o guia de controles; a 22301 é de continuidade."], ["Contratar um seguro contra perdas é um exemplo de qual tratamento de risco?", ["Mitigar", "Transferir", "Evitar"], 1, "Transferir (ou compartilhar) o risco com um terceiro."], ["O que o RTO define?", ["Máximo de dados que se aceita perder", "Tempo máximo tolerável de indisponibilidade", "Número de backups"], 1, "RPO é a perda máxima de dados; RTO é o tempo para recuperar."]],e:[["Ana quer enviar uma mensagem confidencial a Bruno e provar que é dela. Descreva quais chaves usar em cada etapa.", "Para a **confidencialidade**, Ana cifra com a **chave pública de Bruno**. Para a **autoria**, assina com a **chave privada de Ana**. Bruno decifra com a sua privada e verifica a assinatura com a pública de Ana."], ["Classifique: (a) senha e token; (b) senha e PIN; (c) digital e cartão; (d) senha e e-mail de recuperação. Quais são MFA?", "(a) MFA (sabe + tem). (b) Não, ambos são 'algo que se sabe'. (c) MFA (é + tem). (d) Em geral não é MFA verdadeiro: o e-mail é também uma forma de conhecimento/recuperação, não um segundo fator independente."], ["Um invasor explorou um servidor sem atualizações e vazou dados. Identifique ativo, vulnerabilidade, ameaça e o controle que faltou.", "Ativo: servidor/dados. Vulnerabilidade: **falta de atualização (patch)**. Ameaça: **o invasor**. Controle ausente: **gestão de patches** (preventivo) e, adicionalmente, monitoramento (detectivo)."], ["Por que armazenar o hash da senha com salt é melhor do que sem?", "O salt é um valor aleatório e único por usuário. Evita que senhas iguais tenham hashes iguais e inutiliza tabelas pré-calculadas (rainbow tables), dificultando a quebra em massa."], ["Explique a diferença entre assinatura digital e criptografia do documento.", "A assinatura garante integridade, autenticidade e não repúdio, mas o documento continua legível. A criptografia garante sigilo (confidencialidade). Podem ser usadas juntas."], ["Defina RTO e RPO para um sistema que faz backup às 00h e leva até 4 horas para ser restaurado.", "**RPO** de até 24 horas (pode-se perder tudo desde o último backup, se ele for diário). **RTO** de cerca de 4 horas (tempo de restauração). Para reduzir o RPO, é preciso backups mais frequentes ou replicação."], ["Por que o TLS usa criptografia híbrida?", "A assimétrica é lenta, mas resolve a troca segura de chaves; a simétrica é rápida, mas exige uma chave compartilhada. O TLS usa a assimétrica para combinar uma chave de sessão e a simétrica para cifrar os dados."], ["Qual a diferença entre certificado A1 e A3?", "O **A1** guarda a chave em arquivo no computador, com validade de 1 ano. O **A3** guarda a chave em hardware (cartão ou token), com validade maior e mais segurança, pois a chave não é exportada."]],b:`## Antes de começar
Pense na sua casa. Você tem fechadura na porta (impedir a entrada), um porteiro ou câmera (saber quem entrou), um seguro (reduzir prejuízo) e um plano de fuga em caso de incêndio (continuar vivo e recuperar). **Segurança da informação** é o mesmo raciocínio aplicado aos dados e sistemas: proteger o que tem valor, saber o que acontece e se recuperar quando algo dá errado.

Ao final você será capaz de:
- explicar a tríade CID e os demais princípios (autenticidade, não repúdio);
- diferenciar ativo, ameaça, vulnerabilidade, risco e controle;
- distinguir autenticação, autorização e auditoria, e usar fatores e MFA;
- explicar criptografia simétrica, assimétrica, hash, assinatura digital e certificado digital;
- conhecer a ICP-Brasil, TLS/HTTPS e VPN;
- entender gestão de riscos e as normas ISO 27001 e 27002.

## 1. A tríade CID
Três propriedades que a segurança busca preservar:

| propriedade | significado | exemplo de violação | controle típico |
|---|---|---|---|
| **Confidencialidade** | só quem tem autorização acessa | vazamento de dados de processos sigilosos | criptografia, controle de acesso |
| **Integridade** | a informação não é alterada indevidamente | alguém muda o valor de uma sentença no banco | hash, assinatura digital, controle de versão |
| **Disponibilidade** | a informação está acessível quando necessária | ataque que derruba o sistema | redundância, backup, nobreak |

**Analogia: a carta.** Confidencialidade: o envelope fechado (só o destinatário lê). Integridade: o lacre intacto (ninguém mexeu). Disponibilidade: o correio entregar a carta a tempo.

### Outros princípios
- **Autenticidade:** garantia de que quem diz ser o autor realmente é.
- **Não repúdio (irretratabilidade):** o autor **não pode negar** que praticou o ato (obtido com assinatura digital).
- **Legalidade** e **privacidade**, também citadas em normas.

## 2. Vocabulário essencial
- **Ativo:** tudo que tem valor para a organização (dados, sistemas, pessoas, instalações).
- **Ameaça:** causa potencial de um incidente (hacker, malware, incêndio, erro humano).
- **Vulnerabilidade:** fraqueza que pode ser explorada (software desatualizado, senha fraca).
- **Ataque:** ação que explora uma vulnerabilidade.
- **Risco:** possibilidade de uma ameaça explorar uma vulnerabilidade e causar **impacto**. Em termos: **risco = probabilidade x impacto**.
- **Controle (contramedida):** o que reduz o risco (firewall, treinamento, backup).
- **Incidente:** evento que compromete a segurança.

**Exemplo:** o ativo é o banco de processos; a vulnerabilidade, uma senha padrão de administrador; a ameaça, um invasor; o risco, o vazamento; o controle, trocar a senha e ativar MFA.

### Tipos de controles
- **Preventivos:** evitam (firewall, senha, treinamento).
- **Detectivos:** identificam (logs, IDS, câmeras).
- **Corretivos:** corrigem e recuperam (backup, patch).
- **Dissuasivos:** desencorajam (avisos, câmeras visíveis).
- Também por natureza: **físicos**, **lógicos (técnicos)** e **administrativos** (políticas, procedimentos).

## 3. O tripé AAA: autenticação, autorização e auditoria
1. **Identificação:** dizer quem você é (login).
2. **Autenticação:** **provar** quem você é.
3. **Autorização:** definir **o que você pode fazer**.
4. **Auditoria (accounting):** **registrar** o que foi feito (logs).

**Analogia: o show.** Mostrar o ingresso (autenticação), ter acesso só ao setor comprado (autorização), e a câmera registrando quem entrou (auditoria).

### Fatores de autenticação
| fator | é... | exemplos |
|---|---|---|
| **Algo que você sabe** | conhecimento | senha, PIN |
| **Algo que você tem** | posse | token, cartão, celular, certificado |
| **Algo que você é** | biometria | digital, face, íris |

**MFA/2FA (autenticação multifator):** combina **dois ou mais fatores de categorias diferentes**. Senha + digital é MFA; senha + pergunta secreta **não é** (os dois são "algo que você sabe").

### Boas práticas de senha
Longas (frases-senha), únicas por serviço, gerenciador de senhas, nunca reutilizar, armazenar no servidor apenas o **hash com salt**, bloqueio por tentativas.

### Modelos de controle de acesso
- **DAC** (discricionário): o dono do recurso decide quem acessa.
- **MAC** (obrigatório): o sistema impõe níveis de classificação (sigiloso, secreto).
- **RBAC** (baseado em papéis): permissões associadas a **papéis** (analista, juiz), e usuários recebem papéis.
- Princípios: **menor privilégio**, **necessidade de saber**, **segregação de funções**.

## 4. Criptografia
**Criptografia** transforma informação legível (**texto claro**) em ilegível (**texto cifrado**) usando um **algoritmo** e uma **chave**.

### Criptografia simétrica
Usa a **mesma chave** para cifrar e decifrar.
- Muito **rápida**, ideal para grandes volumes.
- **Problema:** como entregar a chave com segurança (distribuição de chaves).
- Algoritmos: **AES** (padrão atual; chaves de 128, 192 ou 256 bits), 3DES, ChaCha20. **DES** (56 bits) é obsoleto.

**Analogia: o cadeado com uma cópia.** Quem tem a mesma chave tranca e destranca. Preciso entregar uma cópia da chave ao amigo, e esse transporte é o ponto frágil.

### Criptografia assimétrica
Usa um **par de chaves** matematicamente ligadas: **pública** (pode ser divulgada) e **privada** (secreta).
- O que uma cifra, **só a outra** decifra.
- **Mais lenta**, resolve a distribuição de chaves.
- Algoritmos: **RSA**, **ECC** (curvas elípticas), ElGamal, Diffie-Hellman (troca de chaves).

**Analogia: a caixa de correio.** Qualquer um pode colocar uma carta na caixa (chave pública), mas só o dono com a chave abre a caixa (chave privada).

### Dois usos da assimétrica (muito cobrado)
| objetivo | quem cifra | com qual chave | quem decifra |
|---|---|---|---|
| **Confidencialidade** | remetente | **pública do destinatário** | destinatário, com sua **privada** |
| **Assinatura (autenticidade e não repúdio)** | remetente | **privada do remetente** | qualquer um, com a **pública** do remetente |

### Criptografia híbrida
Na prática, combina as duas: usa a **assimétrica** para trocar com segurança uma **chave de sessão** e a **simétrica** (rápida) para cifrar os dados. É o que o **TLS/HTTPS** faz.

## 5. Funções de hash
Uma **função hash** transforma qualquer entrada em um **resumo de tamanho fixo** (impressão digital).

Propriedades:
- **Determinística:** mesma entrada, mesmo hash.
- **Efeito avalanche:** mudar 1 bit muda o hash por completo.
- **Unidirecional:** não dá para recuperar a entrada a partir do hash.
- **Resistente a colisões:** é muito difícil achar duas entradas com o mesmo hash.

Algoritmos: **SHA-256**/SHA-3 (seguros); **MD5** e **SHA-1** (quebrados, não usar para segurança). Hash **não é criptografia** (não há como "decifrar").

**Usos:** verificar **integridade** de arquivos, armazenar **senhas** (com **salt**, valor aleatório que evita ataques por tabelas pré-calculadas, e algoritmos lentos como bcrypt, scrypt e Argon2), compor **assinaturas digitais**. **HMAC** é um hash com chave, que garante integridade e autenticidade.

## 6. Assinatura digital
Garante **autenticidade, integridade e não repúdio**.

Passo a passo:
1. O remetente calcula o **hash** do documento.
2. **Cifra o hash com a sua chave privada**: isso é a assinatura.
3. Envia documento + assinatura.
4. O destinatário calcula o hash do documento recebido, **decifra a assinatura com a chave pública** do remetente e compara os dois hashes.
5. Se forem iguais: o documento não foi alterado (**integridade**) e só o dono da chave privada poderia ter assinado (**autenticidade e não repúdio**).

Note: a assinatura **não dá sigilo** (o documento continua legível), a menos que também seja cifrado.

## 7. Certificado digital e ICP-Brasil
Como saber que a chave pública é mesmo de quem diz ser? Pelo **certificado digital**: um documento eletrônico que **liga uma chave pública a uma identidade**, assinado por uma **Autoridade Certificadora (AC)** confiável. Segue o padrão **X.509**.

Contém: titular, chave pública, validade, emissor, número de série e a assinatura da AC.

### PKI / ICP
**PKI** (Public Key Infrastructure) é a infraestrutura de certificados. No Brasil: **ICP-Brasil**, instituída pela **MP 2.200-2/2001**, com hierarquia:
- **AC Raiz** (Instituto Nacional de Tecnologia da Informação, ITI): a raiz de confiança, que emite certificados às ACs de primeiro nível.
- **ACs** (como Serpro, Certisign, entre outras) emitem certificados aos usuários.
- **AR** (Autoridade de Registro): faz a identificação presencial do solicitante.
- Documentos assinados com certificado ICP-Brasil têm **presunção de validade jurídica**.

### Tipos de certificado (A e S)
- **A1:** chave no computador (arquivo), validade de **1 ano**.
- **A3:** chave em **cartão ou token** (hardware), validade de até 5 anos; mais seguro.
- Tipo **S** é para sigilo (cifragem).

### Revogação
Certificado comprometido é invalidado pela **LCR** (lista de certificados revogados) ou pelo **OCSP** (consulta em tempo real).

## 8. TLS/HTTPS e VPN
### TLS
**TLS** (sucessor do SSL) protege a comunicação em trânsito (HTTPS = HTTP + TLS, porta 443). Fases do handshake simplificado: cliente e servidor combinam versão e algoritmos; o servidor envia seu **certificado**; o cliente o valida; trocam-se material para uma **chave de sessão simétrica**; o resto da conversa é cifrado. Oferece confidencialidade, integridade e autenticação do servidor.

### VPN
**Rede Privada Virtual:** cria um **túnel cifrado** pela internet entre dois pontos (usuário e rede da empresa). Protocolos: **IPsec**, **OpenVPN**, **WireGuard**, SSL VPN.

### Outros protocolos seguros
**SSH** (acesso remoto, porta 22), **SFTP**, **HTTPS**, **LDAPS**, **IPsec**, **WPA2/WPA3** (Wi-Fi). Protocolos antigos sem cifra (Telnet, FTP, HTTP) devem ser evitados.

## 9. Gestão de riscos
Processo para **identificar, avaliar e tratar** riscos:
1. **Identificar** ativos, ameaças e vulnerabilidades.
2. **Analisar** probabilidade e impacto (qualitativa ou quantitativamente).
3. **Avaliar** e priorizar.
4. **Tratar:**
   - **Mitigar (reduzir)**: aplicar controles.
   - **Transferir (compartilhar)**: seguro, terceirização.
   - **Aceitar (reter)**: conviver conscientemente com o risco.
   - **Evitar**: eliminar a atividade que gera o risco.
5. **Monitorar** continuamente. O que sobra depois do tratamento é o **risco residual**.

### Plano de continuidade
- **BIA** (análise de impacto no negócio): identifica o que é crítico e define **RTO** (tempo máximo de indisponibilidade) e **RPO** (perda máxima de dados).
- **PCN** (plano de continuidade de negócios) e **PRD/DRP** (recuperação de desastres).
- Locais alternativos: **hot site** (pronto para operar), **warm site**, **cold site** (só infraestrutura básica).
- **Backup** seguindo a regra **3-2-1**.

## 10. Normas e frameworks
- **ISO/IEC 27001:** requisitos para um **Sistema de Gestão de Segurança da Informação (SGSI)**, baseado no ciclo **PDCA** (Planejar, Executar, Verificar, Agir). É **certificável**.
- **ISO/IEC 27002:** **guia de boas práticas** com os controles (não certificável).
- **ISO/IEC 27005:** gestão de riscos. **ISO 22301:** continuidade de negócios.
- **NIST Cybersecurity Framework:** funções Identificar, Proteger, Detectar, Responder e Recuperar.
- **Política de segurança da informação:** documento aprovado pela direção que define regras e responsabilidades. É a base do SGSI.
- **Classificação da informação:** pública, interna, confidencial, secreta.

## 11. Erros comuns
1. **Confundir os papéis das chaves** (cifrar com a pública do destinatário; assinar com a privada do remetente).
2. **Achar que hash é criptografia reversível.**
3. **Chamar de MFA** dois fatores da mesma categoria.
4. **Achar que assinatura digital cifra o documento.**
5. **Confundir ameaça e vulnerabilidade.**
6. **Usar MD5/SHA-1** para segurança.
7. **Guardar senha em texto puro ou só com hash sem salt.**
8. **Confundir ISO 27001 (requisitos, certificável) e 27002 (boas práticas).**
9. **Confundir RTO e RPO.**

## 12. Resumo
- **CID:** Confidencialidade, Integridade, Disponibilidade; mais autenticidade e **não repúdio**.
- **Risco = probabilidade x impacto**; ameaça explora vulnerabilidade de um ativo; controles preventivos, detectivos, corretivos.
- **AAA:** autenticação (saber, ter, ser; MFA), autorização (RBAC, menor privilégio), auditoria (logs).
- **Simétrica** (mesma chave, rápida: AES); **assimétrica** (par de chaves, RSA/ECC); **híbrida** no TLS.
- **Hash:** resumo irreversível (SHA-256); senhas com salt. **Assinatura digital** = hash cifrado com a chave **privada** (integridade, autenticidade, não repúdio).
- **Certificado X.509**, ICP-Brasil (AC Raiz, ACs, ARs), A1/A3; **TLS/HTTPS**, **VPN**.
- **Riscos:** mitigar, transferir, aceitar, evitar; **BIA, RTO, RPO, PCN**; **ISO 27001** (SGSI, certificável) e **27002** (controles).`},
"nucleo4_1":{q:[["Qual malware se replica sozinho pela rede, sem precisar de hospedeiro?", ["Vírus", "Worm", "Trojan"], 1, "O worm explora vulnerabilidades e se espalha automaticamente."], ["Qual é a defesa mais eficaz contra SQL Injection?", ["Antivírus", "Consultas parametrizadas (prepared statements)", "Trocar a porta do banco"], 1, "Parâmetros são tratados como dados, nunca como parte do comando SQL."], ["O ataque DDoS afeta principalmente qual propriedade da tríade CID?", ["Confidencialidade", "Integridade", "Disponibilidade"], 2, "Sobrecarrega o serviço até torná-lo indisponível."], ["Qual a diferença principal entre IDS e IPS?", ["O IDS detecta e alerta; o IPS também bloqueia o tráfego malicioso", "São idênticos", "O IPS apenas registra logs"], 0, "O IPS fica em linha com o tráfego e pode agir."], ["Qual malware cifra os arquivos da vítima e exige pagamento?", ["Spyware", "Ransomware", "Adware"], 1, "A melhor defesa são backups offline e testados."], ["Qual ataque injeta script que é executado no navegador de outros usuários?", ["XSS", "CSRF", "DoS"], 0, "Cross-Site Scripting, evitado com escape da saída e CSP."], ["Para que serve uma DMZ?", ["Hospedar serviços públicos separados da rede interna", "Acelerar a internet", "Guardar backups"], 0, "Se um servidor da DMZ for comprometido, a rede interna segue protegida."], ["Spear phishing é:", ["Phishing em massa e genérico", "Phishing direcionado a uma pessoa ou grupo específico", "Ataque por SMS apenas"], 1, "Usa informações do alvo para parecer legítimo."], ["Qual ataque coloca o invasor entre dois comunicantes, podendo ler e alterar mensagens?", ["Man-in-the-Middle", "Port scan", "Rootkit"], 0, "TLS/HTTPS e VPN reduzem o risco."], ["O que é um falso negativo em um IDS?", ["Um alarme sem ataque", "Um ataque real que não foi detectado", "Um ataque bloqueado"], 1, "É mais grave que o falso positivo, pois o ataque passa despercebido."]],e:[["Classifique: (a) programa que parece um jogo e instala acesso remoto; (b) programa que se espalha pelas máquinas da rede sem ação de ninguém; (c) software que grava tudo o que se digita.", "(a) **Trojan** (com backdoor). (b) **Worm**. (c) **Keylogger** (um tipo de spyware)."], ["Reescreva este código para evitar SQL Injection (Java com JDBC):\n    String sql = \"SELECT * FROM usuarios WHERE login = '\" + login + \"'\";", "    String sql = \"SELECT * FROM usuarios WHERE login = ?\";\n    PreparedStatement ps = conexao.prepareStatement(sql);\n    ps.setString(1, login);\n    ResultSet rs = ps.executeQuery();\n\nO valor é tratado como dado, e não como comando."], ["Um site mostra comentários dos usuários sem tratamento. Que ataque é possível e qual a correção?", "**XSS armazenado**: o atacante publica um comentário com script, executado no navegador de quem o lê. Correção: **escapar a saída** (codificar < > & \" '), validar a entrada, usar **CSP** e cookies **HttpOnly**."], ["Uma pessoa recebe um e-mail do 'banco' pedindo para atualizar a senha em um link. Cite três sinais de phishing e a conduta correta.", "Sinais: **urgência/ameaça**, **remetente ou link suspeito** (domínio diferente), **pedido de dados sensíveis**, erros de linguagem. Conduta: não clicar, acessar o site digitando o endereço oficial, comunicar a TI e apagar a mensagem. MFA reduz o dano."], ["Explique por que a política 'negar tudo, liberar só o necessário' é mais segura em um firewall.", "Porque reduz a superfície de ataque: apenas o tráfego explicitamente permitido passa. Em 'liberar tudo e bloquear o ruim', qualquer coisa não prevista fica aberta."], ["Qual a diferença entre varredura de vulnerabilidades e teste de intrusão?", "A **varredura** é automática e lista falhas conhecidas. O **pentest** simula um ataque real, com autorização, tentando explorar as falhas e demonstrando o impacto, com análise humana."], ["Uma empresa teve os arquivos cifrados por ransomware. Que medidas prévias reduziriam o dano?", "Backups **offline/imutáveis e testados** (3-2-1), **atualização de sistemas**, **segmentação de rede**, **menor privilégio**, **treinamento** contra phishing, **EDR** e plano de resposta a incidentes."], ["Diferencie DoS e DDoS e dê um exemplo de técnica.", "DoS parte de uma única origem; DDoS parte de **muitas** (botnet), sendo mais difícil de bloquear. Exemplo: **SYN flood**, que esgota os recursos de conexões TCP do servidor."]],b:`## Antes de começar
Na aula anterior você aprendeu os **princípios** da segurança. Agora vamos conhecer **quem ataca, como ataca e como nos defendemos**. Entender o ataque é o que dá sentido às defesas: um muro alto não adianta se o ladrão entra pela janela.

Ao final você será capaz de:
- diferenciar tipos de malware (vírus, worm, trojan, ransomware, spyware, rootkit, botnet);
- reconhecer ataques de engenharia social (phishing, spear phishing);
- explicar ataques de rede e web (DoS/DDoS, MITM, SQL Injection, XSS, CSRF);
- descrever as defesas (firewall, IDS/IPS, antivírus, DMZ, WAF, SIEM);
- aplicar boas práticas de hardening, patches, backup e resposta a incidentes;
- reconhecer o OWASP Top 10 e conceitos de pentest.

## 1. Quem ataca
- **Hackers de chapéu preto (black hat / crackers):** atacam com intenção criminosa.
- **Chapéu branco (white hat):** profissionais éticos, que testam sistemas **com autorização**.
- **Chapéu cinza:** atuam sem autorização, mas sem fins maliciosos claros.
- **Script kiddies:** usam ferramentas prontas, sem muito conhecimento.
- **Hacktivistas:** motivação política ou ideológica.
- **Insiders (ameaça interna):** funcionários ou ex-funcionários, de má-fé ou por descuido.
- **Crime organizado e estados (APT):** ataques persistentes e sofisticados.

## 2. Malware
**Malware** (software malicioso) é qualquer programa feito para causar dano ou obter acesso indevido.

| tipo | característica | como se espalha |
|---|---|---|
| **Vírus** | precisa de um **arquivo hospedeiro** e da **ação do usuário** para se propagar | anexos, programas infectados |
| **Worm (verme)** | **se replica sozinho** pela rede, sem hospedeiro nem ação do usuário | vulnerabilidades de rede |
| **Trojan (cavalo de Troia)** | parece um programa útil, mas esconde função maliciosa; **não se replica** | engana o usuário (jogo, crack) |
| **Ransomware** | **cifra os arquivos** e exige **resgate** | phishing, vulnerabilidades |
| **Spyware** | espiona e envia informações | pacotes de software |
| **Keylogger** | registra as teclas digitadas | pode ser vírus ou trojan |
| **Adware** | exibe propagandas indesejadas | |
| **Rootkit** | **esconde** a presença do invasor com privilégios altos | após invasão |
| **Backdoor** | abre uma "porta dos fundos" para acesso remoto | |
| **Botnet** | rede de máquinas infectadas ("zumbis"), controladas por um **C2** (comando e controle) | usada para DDoS e spam |
| **Fileless** | roda só na memória, sem arquivo | |

**Analogia: o vírus x o verme.** O vírus é como um resfriado, que precisa de uma pessoa para passar a outra (precisa do usuário). O verme é como um boato nas redes sociais que se espalha sozinho para todos os contatos.

### Ransomware: a ameaça atual
Cifra os dados (e, na "dupla extorsão", também ameaça **vazá-los**). Defesas: **backups offline e testados** (regra 3-2-1), segmentação de rede, atualização, treinamento contra phishing, mínimo privilégio. **Pagar o resgate não garante a recuperação.**

## 3. Engenharia social
Ataque ao **elo humano**, enganando a pessoa para obter dados ou acesso. É frequentemente o caminho mais fácil.

- **Phishing:** mensagens falsas (e-mail, SMS, mensagens) que imitam uma instituição para roubar credenciais ou instalar malware. Variações: **spear phishing** (direcionado a uma pessoa), **whaling** (alvo executivos), **smishing** (SMS), **vishing** (voz/telefone), **pharming** (redireciona para site falso adulterando o DNS).
- **Pretexting:** invenção de um cenário para ganhar confiança ("sou do suporte").
- **Baiting:** isca física, como um pen drive abandonado.
- **Tailgating/piggybacking:** entrar atrás de alguém em área restrita.
- **Shoulder surfing:** espiar a tela ou a digitação.
- **Dumpster diving:** vasculhar o lixo atrás de informação.

**Defesa:** conscientização e treinamento, desconfiar de urgência e links, verificar o remetente, MFA, procedimentos de verificação.

## 4. Ataques à rede
- **DoS** (negação de serviço): sobrecarrega um serviço a partir de **uma** fonte. **DDoS** (distribuído): a partir de **muitas** máquinas (botnet). Ataca a **disponibilidade**. Exemplos: **SYN flood** (inunda de pedidos de conexão TCP incompletos), **UDP flood**, amplificação por DNS/NTP.
- **Man-in-the-Middle (MITM):** o atacante se coloca **no meio** da comunicação, lendo ou alterando. Técnicas: **ARP spoofing**, DNS spoofing, redes Wi-Fi falsas. Defesa: **TLS/HTTPS**, VPN.
- **Sniffing:** captura de tráfego (ex.: Wireshark) em redes sem cifra.
- **Spoofing:** falsificação de identidade (IP, e-mail, MAC).
- **Port scanning:** varredura de portas abertas (nmap), fase de reconhecimento.
- **Ataque de força bruta:** testa todas as combinações. **Dicionário:** testa palavras comuns. **Credential stuffing:** usa senhas vazadas de outros serviços. **Password spraying:** tenta poucas senhas comuns em muitas contas.
- **Replay:** reenvia uma mensagem capturada.
- **Wi-Fi:** WEP (quebrado), WPA, **WPA2**, **WPA3** (mais atual).

## 5. Ataques a aplicações web
Muito cobrados! A referência é o **OWASP Top 10**, lista dos riscos mais críticos em aplicações web (inclui controle de acesso quebrado, falhas criptográficas, injeção, design inseguro, configuração incorreta, componentes vulneráveis, falhas de autenticação, integridade, logs insuficientes e SSRF).

### SQL Injection
O atacante insere comandos SQL em campos de entrada.

    -- código vulnerável (concatenação)
    SELECT * FROM usuarios WHERE login = '" + login + "' AND senha = '" + senha + "'

    -- o atacante digita no login:  ' OR '1'='1' --
    SELECT * FROM usuarios WHERE login = '' OR '1'='1' --' AND senha = ''

A condição '1'='1' é sempre verdadeira, e o atacante entra sem senha.

**Defesas:** **consultas parametrizadas (prepared statements)**, validação de entrada, ORM com cuidado, **menor privilégio** da conta do banco, ocultar mensagens de erro, WAF.

### XSS (Cross-Site Scripting)
O atacante injeta **script** que roda no navegador de outros usuários (por exemplo, em um comentário). Pode roubar cookies de sessão. Tipos: **refletido**, **armazenado** (persistente, o mais perigoso) e **baseado em DOM**. Defesa: **escapar a saída** (codificar caracteres especiais), validar entrada, **CSP** (Content Security Policy), cookies **HttpOnly**.

### CSRF
Faz o navegador de uma vítima **autenticada** enviar uma requisição indesejada ao site (transferir dinheiro, alterar e-mail). Defesa: **token anti-CSRF**, cookie **SameSite**, reconfirmação em ações críticas.

### Outros
- **Controle de acesso quebrado (IDOR):** mudar um id na URL para ver dados de outro usuário.
- **Path traversal:** ../../etc/passwd para ler arquivos fora do permitido.
- **Command injection**, **XXE**, **SSRF** (o servidor faz requisições a destinos escolhidos pelo atacante).
- **Session hijacking/fixation:** roubo ou fixação do identificador de sessão.
- **Desserialização insegura**, componentes vulneráveis (como a falha do Log4j).

## 6. Defesas de rede
### Firewall
Filtra o tráfego entre redes por **regras**.
- **Filtro de pacotes** (stateless): olha endereços, portas e protocolo.
- **Stateful:** acompanha o **estado das conexões**.
- **Proxy/aplicação:** entende o conteúdo (camada 7).
- **NGFW** (próxima geração): inspeção profunda, controle de aplicações, IPS integrado.
- **WAF** (Web Application Firewall): protege aplicações web (SQLi, XSS).
- Política recomendada: **negar por padrão (deny all)** e liberar só o necessário.

### DMZ (zona desmilitarizada)
Rede intermediária onde ficam os servidores acessíveis pela internet (web, e-mail), separada da rede interna. Se um servidor da DMZ for invadido, a rede interna continua protegida pelo segundo firewall.

### IDS e IPS
- **IDS** (Intrusion Detection System): **detecta** e alerta; **passivo**.
- **IPS** (Intrusion Prevention System): detecta e **bloqueia**; fica **em linha** com o tráfego.
- Por detecção: **assinaturas** (padrões conhecidos), **anomalias** (desvio do normal, pode ter mais falsos positivos).
- **NIDS/NIPS** (de rede) e **HIDS/HIPS** (de máquina).
- **Falso positivo:** alarme sem ataque. **Falso negativo:** ataque não detectado (mais grave).

### Outros controles
- **Segmentação de rede e VLANs:** limitar o alcance de um incidente.
- **NAC** (controle de acesso à rede), **802.1X**.
- **Proxy** (filtragem e cache), **honeypot** (isca para estudar atacantes).
- **SIEM:** reúne e correlaciona **logs** de várias fontes para detectar incidentes. **SOC:** equipe que monitora.
- **EDR/XDR:** detecção e resposta em estações e servidores. **Antivírus:** por assinatura e comportamento. **DLP:** evita vazamento de dados.
- **Zero Trust:** "nunca confie, sempre verifique": nenhuma rede é confiável por padrão.

## 7. Hardening e hábitos seguros
**Hardening** é "endurecer" um sistema, reduzindo a **superfície de ataque**:
- Remover serviços e contas desnecessários; trocar senhas padrão.
- Manter **sistemas e aplicações atualizados** (gestão de patches e de vulnerabilidades).
- **Menor privilégio**, MFA, **criptografia** de discos e comunicações.
- Fechar portas não usadas; configurar firewall.
- **Backups** testados, **logs** centralizados.
- Seguir guias de configuração segura (**CIS Benchmarks**).

## 8. Testes de segurança
- **Varredura de vulnerabilidades** (scan): ferramenta automática que lista falhas conhecidas.
- **Teste de intrusão (pentest):** simula um ataque real, com **autorização**, para explorar as falhas. Tipos: **black box** (sem informação), **white box** (com informação total), **gray box**.
- **Fases do ataque (resumo):** reconhecimento, varredura, obtenção de acesso, manutenção do acesso, limpeza de rastros.
- **Análise estática (SAST)** e **dinâmica (DAST)** de aplicações; **DevSecOps** coloca segurança desde o início do desenvolvimento.
- **CVE:** identificador público de uma vulnerabilidade; **CVSS:** nota de gravidade (0 a 10). **Zero-day:** falha ainda sem correção.

## 9. Resposta a incidentes
Fases do ciclo (NIST):
1. **Preparação** (equipe, plano, ferramentas).
2. **Detecção e análise.**
3. **Contenção, erradicação e recuperação.**
4. **Atividade pós-incidente** (lições aprendidas).

No Brasil, órgãos como o **CTIR Gov** tratam incidentes de redes do governo federal, e o **CERT.br** (do NIC.br) recebe notificações. Em incidentes com dados pessoais, a **LGPD** exige comunicação à ANPD e aos titulares quando houver risco relevante.

## 10. Erros comuns
1. **Confundir vírus (precisa de hospedeiro) e worm (replica sozinho).**
2. **Confundir trojan com vírus** (o trojan não se replica).
3. **Confundir IDS (detecta) com IPS (bloqueia).**
4. **Achar que antivírus basta.**
5. **Confundir DoS com DDoS.**
6. **Confundir XSS (script no navegador do usuário) com SQL Injection (comando no banco).**
7. **Esquecer que a maior parte dos ataques começa por engenharia social.**
8. **Fazer pentest sem autorização** (é crime).
9. **Concatenar entrada do usuário em SQL.**

## 11. Resumo
- **Malware:** vírus (hospedeiro), worm (replica sozinho), trojan (disfarçado), ransomware (cifra e pede resgate), spyware, rootkit, backdoor, botnet.
- **Engenharia social:** phishing, spear phishing, pretexting, tailgating; defesa é treinamento e MFA.
- **Rede:** DoS/DDoS (disponibilidade), MITM, sniffing, spoofing, força bruta, scan.
- **Web:** SQL Injection (use consultas parametrizadas), XSS (escape de saída, CSP), CSRF (token), IDOR; OWASP Top 10.
- **Defesas:** firewall (stateful, NGFW, WAF), DMZ, IDS (detecta) e IPS (bloqueia), SIEM, EDR, segmentação, Zero Trust.
- **Hardening**, patches, backup 3-2-1; **pentest** autorizado; resposta a incidentes em fases.`},
"nucleo5_1":{q:[["Qual tarefa de aprendizado supervisionado prevê uma categoria?", ["Regressão", "Classificação", "Agrupamento"], 1, "Regressão prevê números; agrupamento é não supervisionado."], ["O k-means é um algoritmo de:", ["Classificação supervisionada", "Agrupamento não supervisionado", "Regressão"], 1, "Agrupa dados sem rótulos em k clusters."], ["Qual fórmula define a precisão?", ["VP / (VP + FN)", "VP / (VP + FP)", "(VP + VN) / total"], 1, "Precisão é a proporção de acertos entre os que o modelo previu como positivos."], ["O que descreve o overfitting?", ["Modelo vai bem no treino e mal em dados novos", "Modelo vai mal em tudo", "Modelo sem dados"], 0, "O modelo decorou o treino, incluindo ruído, e não generaliza."], ["Em um problema de fraude (1% dos casos), por que a acurácia pode enganar?", ["Porque um modelo que sempre responde 'não fraude' tem 99% de acurácia e não detecta nada", "Porque a acurácia é sempre baixa", "Porque a fraude não pode ser prevista"], 0, "Em classes desbalanceadas, use precisão, revocação e F1."], ["Qual função de ativação é a mais comum em camadas ocultas de redes neurais?", ["ReLU", "Softmax", "Degrau"], 0, "ReLU é simples e eficiente. A softmax é usada na saída multiclasse."], ["Qual arquitetura é a mais usada para imagens?", ["CNN (convolucional)", "RNN", "Regressão linear"], 0, "Camadas convolucionais detectam padrões locais."], ["O que é o conjunto de teste?", ["Dados usados para treinar", "Dados nunca vistos pelo modelo, usados na avaliação final", "Dados de validação cruzada apenas"], 1, "Serve para estimar o desempenho real em dados novos."], ["Qual algoritmo é baseado no Teorema de Bayes e muito usado em classificação de texto/spam?", ["Naive Bayes", "k-means", "PCA"], 0, "Supõe independência entre as características."], ["O que faz o algoritmo de retropropagação (backpropagation)?", ["Calcula o erro na saída e o propaga para trás para ajustar os pesos", "Divide os dados em treino e teste", "Normaliza as variáveis"], 0, "Junto com a descida do gradiente, atualiza os pesos da rede."]],e:[["Um classificador teve VP=40, FN=10, FP=20, VN=130. Calcule acurácia, precisão, revocação e F1.", "Total = 200. Acurácia = (40+130)/200 = **85%**. Precisão = 40/(40+20) = **66,7%**. Revocação = 40/(40+10) = **80%**. F1 = 2·(0,667·0,8)/(0,667+0,8) ≈ **72,7%**."], ["Classifique cada problema como classificação, regressão ou agrupamento: (a) prever o preço de um carro; (b) dizer se uma foto tem cão ou gato; (c) segmentar clientes sem categorias prévias.", "(a) **Regressão**. (b) **Classificação**. (c) **Agrupamento** (não supervisionado)."], ["Um modelo tem 99% de acerto no treino e 70% no teste. Qual o diagnóstico e duas soluções?", "**Overfitting**. Soluções: mais dados, simplificar o modelo, regularização, validação cruzada, parada antecipada, dropout (em redes) ou poda (em árvores)."], ["Para triagem de uma doença grave, devemos priorizar precisão ou revocação? Por quê?", "**Revocação**: é pior deixar passar um doente (falso negativo) do que fazer um exame extra num saudável (falso positivo)."], ["Por que k-NN e k-means exigem normalização das variáveis?", "Porque usam **distância**. Uma variável em escala grande (salário em milhares) dominaria outra em escala pequena (idade), distorcendo o resultado."], ["Descreva as etapas de treinamento de uma rede neural em ordem.", "Propagação direta (previsão) → cálculo do erro pela função de perda → retropropagação do erro → atualização dos pesos pela descida do gradiente → repetição por várias épocas."], ["Explique a diferença entre parâmetros e hiperparâmetros com exemplos.", "**Parâmetros** são aprendidos pelo modelo (os pesos de uma rede, os coeficientes da regressão). **Hiperparâmetros** são definidos antes do treino (taxa de aprendizado, número de árvores, k no k-NN)."], ["Uma mercearia quer descobrir quais produtos costumam ser comprados juntos, sem rótulos. Que tipo de aprendizado e técnica?", "**Não supervisionado**, com **regras de associação** (algoritmo Apriori), como 'quem compra pão costuma comprar manteiga'."]],b:`## Antes de começar
Como você aprendeu a reconhecer um gato? Ninguém lhe deu uma lista de regras ("tem bigode, quatro patas, orelha pontuda..."). Você **viu muitos exemplos** e seu cérebro aprendeu o padrão. **Aprendizagem de máquina (machine learning, ML)** faz o computador aprender assim: em vez de programar regras à mão, damos **dados** e o algoritmo **descobre o padrão** sozinho.

**Programação tradicional:** dados + regras = respostas.
**Aprendizagem de máquina:** dados + respostas = **regras (o modelo)**.

Ao final você será capaz de:
- situar IA, aprendizagem de máquina e aprendizagem profunda;
- distinguir aprendizado supervisionado, não supervisionado e por reforço;
- explicar classificação, regressão e agrupamento, com algoritmos típicos;
- entender o fluxo de um projeto (dados, treino, teste, avaliação);
- calcular e interpretar métricas (acurácia, precisão, revocação, F1);
- reconhecer overfitting e underfitting, e noções de redes neurais.

## 1. IA, ML e Deep Learning
Círculos concêntricos:
- **Inteligência Artificial (IA):** o campo amplo de fazer máquinas executarem tarefas que exigem inteligência.
- **Aprendizagem de máquina (ML):** parte da IA em que o sistema **aprende com dados**.
- **Aprendizagem profunda (deep learning):** parte do ML que usa **redes neurais com muitas camadas**.

## 2. Tipos de aprendizagem
### Supervisionada
Os dados vêm com a **resposta correta (rótulo)**. O modelo aprende a relação entre **entradas (características, features)** e **saída (alvo, target)**.

**Analogia: o aluno com gabarito.** O professor entrega exercícios já corrigidos para o aluno estudar. Depois testa com exercícios novos.

Duas tarefas:
- **Classificação:** prever uma **categoria**. Ex.: o e-mail é spam ou não? O processo é de qual assunto?
- **Regressão:** prever um **número**. Ex.: o valor de um imóvel, o tempo de tramitação.

### Não supervisionada
Os dados **não têm rótulo**. O algoritmo procura **estrutura** sozinho.

**Analogia: separar uma caixa de botões sem instrução.** Você agrupa por cor, tamanho e formato, sem ninguém dizer os grupos.

Tarefas:
- **Agrupamento (clustering):** juntar itens parecidos (segmentar clientes).
- **Redução de dimensionalidade:** resumir muitas variáveis em poucas (**PCA**).
- **Regras de associação:** "quem compra A costuma comprar B" (**Apriori**).
- **Detecção de anomalias.**

### Por reforço
Um **agente** interage com um **ambiente**, recebe **recompensas ou punições** e aprende a maximizar a recompensa ao longo do tempo (jogos, robôs, **Q-learning**).

### Semissupervisionada e autossupervisionada
Combinam poucos dados rotulados com muitos não rotulados. A autossupervisionada é a base dos grandes modelos de linguagem.

## 3. O fluxo de um projeto de ML
1. **Entender o problema** e definir o objetivo.
2. **Coletar** os dados.
3. **Preparar (pré-processar):** limpar, tratar valores faltantes e duplicados, **normalizar/padronizar** escalas, **codificar** variáveis categóricas (one-hot), criar variáveis (**feature engineering**). Costuma tomar a maior parte do tempo.
4. **Dividir** em conjuntos de **treino**, **validação** e **teste**.
5. **Treinar** o modelo.
6. **Avaliar** com métricas.
7. **Ajustar** hiperparâmetros.
8. **Implantar e monitorar** (os dados mudam com o tempo: **deriva/drift**).

### Treino, validação e teste
- **Treino:** o modelo aprende (por exemplo, 70%).
- **Validação:** ajusta escolhas e hiperparâmetros.
- **Teste:** avaliação **final**, com dados que o modelo **nunca viu** (por exemplo, 15 a 20%).
**Vazamento de dados (data leakage):** informação do teste ou do futuro "vaza" para o treino, inflando falsamente o resultado.

### Validação cruzada (k-fold)
Divide os dados em **k partes**, treina com k-1 e testa na restante, repetindo k vezes. Dá uma estimativa mais estável.

### Parâmetros x hiperparâmetros
- **Parâmetros:** o modelo **aprende** (pesos).
- **Hiperparâmetros:** **você define antes** (taxa de aprendizado, número de árvores, k do kNN).

## 4. Algoritmos supervisionados
### Regressão linear
Ajusta uma **reta** (ou plano) aos dados: **y = a·x + b**. Prevê números. Usa **mínimos quadrados** (minimiza o erro quadrático). Métricas: **MAE, MSE, RMSE, R²**.

### Regressão logística
Apesar do nome, é para **classificação**: devolve a **probabilidade** de uma classe (usa a função sigmoide). Simples e interpretável.

### k-NN (k vizinhos mais próximos)
Classifica um item pela **maioria entre seus k vizinhos mais próximos**. "Diga-me com quem andas e direi quem és." Não tem fase de treino real ("preguiçoso") e é sensível à escala dos dados.

### Árvore de decisão
Faz uma sequência de **perguntas sim/não** que dividem os dados, como um fluxograma. **Fácil de interpretar**; tende ao **overfitting**.

### Random Forest
Muitas árvores treinadas em amostras diferentes, que **votam** (**ensemble**, método de conjunto). Mais robusto e preciso. **Gradient Boosting** (XGBoost, LightGBM) treina árvores em sequência, cada uma corrigindo os erros da anterior.

### Naive Bayes
Baseado no **Teorema de Bayes**, supõe independência entre características ("ingênuo"). Rápido, muito usado em **classificação de texto e spam**.

### SVM (Máquina de vetores de suporte)
Encontra a **fronteira que separa as classes com a maior margem**. Usa **kernels** para casos não lineares.

## 5. Algoritmos não supervisionados
### k-means
Agrupa em **k clusters**: escolhe k centros, atribui cada ponto ao centro mais próximo, recalcula os centros, e repete até estabilizar. É preciso **definir k** antes (método do cotovelo ajuda). Sensível à escala e a outliers.

### Clustering hierárquico
Constrói uma árvore de agrupamentos (**dendrograma**).

### DBSCAN
Agrupa por **densidade**, acha clusters de formatos irregulares e identifica **ruído** (outliers).

### PCA
Reduz dimensões, preservando a maior variância possível; ajuda na visualização e na eficiência.

## 6. Avaliação de modelos de classificação
### Matriz de confusão
Para duas classes (positivo e negativo):

| | previsto positivo | previsto negativo |
|---|---|---|
| **real positivo** | **VP** (verdadeiro positivo) | **FN** (falso negativo) |
| **real negativo** | **FP** (falso positivo) | **VN** (verdadeiro negativo) |

### Métricas
- **Acurácia** = (VP + VN) / total. Proporção de acertos. **Engana com classes desbalanceadas.**
- **Precisão** = VP / (VP + FP). Dos que o modelo disse "positivo", **quantos eram mesmo**.
- **Revocação (recall, sensibilidade)** = VP / (VP + FN). Dos positivos reais, **quantos o modelo achou**.
- **F1** = 2 · (precisão · revocação) / (precisão + revocação). Média harmônica entre as duas.
- **Especificidade** = VN / (VN + FP).
- **Curva ROC e AUC:** desempenho em diferentes limiares; **AUC** próxima de 1 é melhor, e 0,5 equivale a um palpite.

### Exemplo numérico
Um teste de 100 casos: VP = 20, FN = 10, FP = 5, VN = 65.
- Acurácia = (20 + 65) / 100 = **85%**.
- Precisão = 20 / (20 + 5) = **80%**.
- Revocação = 20 / (20 + 10) = **66,7%**.
- F1 = 2 · (0,8 · 0,667) / (0,8 + 0,667) ≈ **72,7%**.

### Qual métrica priorizar?
- Diagnóstico de doença grave: não pode deixar passar casos, então priorizar a **revocação** (reduzir FN).
- Filtro de spam: não se quer perder e-mail importante, então priorizar a **precisão** (reduzir FP).
- **Classes desbalanceadas** (1% de fraude): um modelo que sempre diz "não é fraude" tem 99% de acurácia e é inútil. Use precisão, revocação e F1.

## 7. Overfitting e underfitting
- **Overfitting (sobreajuste):** o modelo **decorou** os dados de treino, inclusive o ruído, e **vai mal em dados novos**. Sinal: ótimo no treino, ruim no teste.
- **Underfitting (subajuste):** o modelo é **simples demais** e não capta o padrão. Ruim nos dois.

**Analogia: o aluno.** O que decora as provas passadas (overfitting) vai mal em uma prova nova. O que mal estudou (underfitting) vai mal em todas. O bom aluno entendeu a matéria (generalização).

**Como combater o overfitting:** mais dados, **simplificar o modelo**, **regularização** (L1/L2), **validação cruzada**, **parada antecipada** (early stopping), **dropout** (em redes neurais), poda em árvores.

### Compromisso viés-variância
- **Viés alto:** modelo simplista (underfitting).
- **Variância alta:** modelo sensível demais aos dados (overfitting).
Busca-se o equilíbrio.

## 8. Redes neurais e aprendizagem profunda
Inspiradas livremente no cérebro. Uma **rede neural artificial** é formada por **camadas de neurônios**: **entrada**, **ocultas** e **saída**.

### O neurônio artificial
Recebe entradas, multiplica cada uma por um **peso**, soma, adiciona um **viés (bias)** e passa por uma **função de ativação**:

    saida = ativacao( w1·x1 + w2·x2 + ... + b )

Funções de ativação: **sigmoide**, **tanh**, **ReLU** (a mais usada nas camadas ocultas), **softmax** (na saída de classificação multiclasse, devolve probabilidades).

### Como a rede aprende
1. **Propagação direta (forward):** os dados atravessam a rede e geram uma previsão.
2. Calcula-se o **erro** com uma **função de perda** (loss).
3. **Retropropagação (backpropagation):** o erro é "devolvido" pelas camadas para ajustar os pesos.
4. **Descida do gradiente:** os pesos são atualizados na direção que diminui o erro, em passos controlados pela **taxa de aprendizado**.
5. Repete-se por várias **épocas** (passadas completas pelos dados), usando **lotes (batches)**.

### Arquiteturas
- **MLP** (perceptron multicamadas): rede básica totalmente conectada.
- **CNN** (convolucional): para **imagens** e vídeo; detecta padrões locais (bordas, formas).
- **RNN/LSTM:** para **sequências** (séries temporais, texto), com memória.
- **Transformers:** baseados em **atenção**; base dos **LLMs** (como o GPT) e de tradução, dominam o processamento de linguagem natural.
- **GAN, autoencoders, modelos de difusão:** modelos generativos.

**Quando usar deep learning:** muitos dados e dados não estruturados (imagem, áudio, texto). Para dados tabulares pequenos, árvores e Random Forest costumam ser melhores e mais explicáveis.

## 9. Ferramentas
- **Python** é a linguagem dominante; bibliotecas: **NumPy** (vetores), **pandas** (tabelas), **scikit-learn** (ML clássico), **TensorFlow/Keras** e **PyTorch** (deep learning), **matplotlib/seaborn** (gráficos).
- **Jupyter Notebook** para experimentação. **R** também é usado em estatística.
- **MLOps:** práticas para colocar modelos em produção, versionar dados e modelos e monitorar.

    from sklearn.model_selection import train_test_split
    from sklearn.ensemble import RandomForestClassifier
    from sklearn.metrics import accuracy_score

    X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
    modelo = RandomForestClassifier(n_estimators=100)
    modelo.fit(X_tr, y_tr)                    # treino
    print(accuracy_score(y_te, modelo.predict(X_te)))   # teste

## 10. Ética, vieses e explicabilidade
- **Viés nos dados** gera **modelos enviesados** (discriminação em crédito, seleção de pessoas, sistemas judiciais).
- **Explicabilidade (XAI):** entender por que o modelo decidiu (LIME, SHAP); importante em decisões que afetam direitos.
- **Privacidade** e **LGPD**: dados pessoais, direito de revisão de decisões automatizadas.
- **Transparência, responsabilização e supervisão humana.**

## 11. Erros comuns
1. **Avaliar o modelo nos mesmos dados de treino.**
2. **Confiar na acurácia com classes desbalanceadas.**
3. **Confundir classificação (categoria) com regressão (número).**
4. **Achar que regressão logística é regressão** (é classificação).
5. **Confundir aprendizado supervisionado (com rótulos) e não supervisionado.**
6. **Ignorar a normalização** em k-NN, k-means e redes.
7. **Vazamento de dados.**
8. **Confundir precisão e revocação.**
9. **Achar que mais complexo é sempre melhor** (overfitting).

## 12. Resumo
- **IA > ML > Deep learning.** ML: dados + respostas geram o modelo.
- **Supervisionada** (rótulos: classificação e regressão), **não supervisionada** (clustering, PCA, associação), **por reforço** (recompensas).
- Fluxo: preparar dados, dividir treino/validação/teste, treinar, avaliar, ajustar, implantar.
- Algoritmos: regressão linear/logística, k-NN, árvores, Random Forest, Naive Bayes, SVM; k-means, DBSCAN, PCA.
- Métricas: acurácia, **precisão = VP/(VP+FP)**, **revocação = VP/(VP+FN)**, F1, ROC/AUC; cuidado com desbalanceamento.
- **Overfitting** (decora) x **underfitting** (simplista); regularização e validação cruzada.
- **Redes neurais:** pesos, ativação, backpropagation e descida do gradiente; CNN (imagens), RNN/LSTM (sequências), **Transformers** (linguagem).`},
"trf26_0":{q:[["Qual topologia liga todos os nós a um ponto central, como um switch?", ["Barramento", "Estrela", "Anel"], 1, "Em estrela, a falha de um nó não afeta os demais, mas o ponto central é crítico."], ["Qual o comprimento máximo recomendado para um segmento de par trançado UTP em Ethernet?", ["10 metros", "100 metros", "1 quilômetro"], 1, "O limite é de 100 m por segmento."], ["Qual fibra óptica é usada para longas distâncias?", ["Multimodo", "Monomodo", "Coaxial"], 1, "A monomodo usa laser e alcança dezenas de quilômetros."], ["Qual método de acesso ao meio é usado no Wi-Fi?", ["CSMA/CD", "CSMA/CA", "Token Ring"], 1, "No Wi-Fi não é possível detectar colisões, então tenta-se evitá-las."], ["Quantos enlaces tem uma malha completa de 6 nós?", ["12", "15", "30"], 1, "n(n-1)/2 = 6 x 5 / 2 = 15."], ["O que o jitter mede?", ["A capacidade do enlace", "A variação da latência", "A perda de pacotes"], 1, "Importante para voz e vídeo."], ["Qual protocolo é usado para monitorar e gerenciar dispositivos de rede?", ["SNMP", "SMTP", "DHCP"], 0, "O gerente consulta agentes por UDP (161), e os traps usam a 162."], ["Qual versão do SNMP oferece autenticação e criptografia?", ["v1", "v2c", "v3"], 2, "v1 e v2c usam a 'comunidade' em texto claro."], ["O que a comutação de pacotes faz?", ["Reserva um caminho dedicado durante toda a comunicação", "Divide os dados em pacotes que seguem caminhos independentes", "Só funciona em redes sem fio"], 1, "É o princípio da internet. A de circuitos reserva o caminho (telefonia clássica)."], ["O que significa a letra F do FCAPS?", ["Firewall", "Fault (falhas)", "Frame"], 1, "Fault, Configuration, Accounting, Performance e Security."]],e:[["Quanto tempo leva, no mínimo, para transmitir um arquivo de 250 MB por um enlace de 100 Mbps?", "250 MB = 2000 megabits. 2000 / 100 = **20 segundos**, no mínimo (na prática, mais, pela vazão real e pelo overhead)."], ["Classifique as redes: (a) Wi-Fi de um escritório; (b) rede que liga os fóruns do estado; (c) fone Bluetooth e celular.", "(a) **WLAN/LAN**. (b) **WAN** (ou MAN, se restrita a uma cidade). (c) **PAN**."], ["Qual cabo escolher para ligar dois prédios distantes 2 km?", "**Fibra óptica monomodo**, pois o UTP chega a 100 m e a multimodo a centenas de metros."], ["Compare estrela e malha quanto a custo e tolerância a falhas.", "A **estrela** é mais barata e simples, mas o ponto central é crítico. A **malha** tem várias rotas, com alta tolerância a falhas, porém exige muitos enlaces e é mais cara e complexa."], ["Por que o 5 GHz costuma ter menos interferência que o 2,4 GHz, e qual a desvantagem?", "Há mais canais disponíveis e menos dispositivos concorrendo (micro-ondas, Bluetooth usam 2,4 GHz). A desvantagem é o **menor alcance** e a pior penetração em paredes."], ["Qual a diferença entre largura de banda e latência? Dê uma analogia.", "Largura de banda é a **capacidade** (a largura do cano); latência é o **tempo de ida** (o comprimento do cano). Um link pode ter banda alta e latência alta, como um satélite."], ["Explique como um gerente SNMP descobre que um switch caiu um enlace sem consultar o equipamento.", "Por um **TRAP** (ou INFORM): o agente do switch envia ao gerente, por iniciativa própria, um aviso à porta UDP 162."], ["Associe cada atividade a uma área do FCAPS: (a) gerar relatório de consumo por setor; (b) restaurar uma configuração anterior de um roteador; (c) alertar queda de link.", "(a) **Accounting**. (b) **Configuration**. (c) **Fault**."]],b:`## Antes de começar
Quando você manda uma mensagem pelo celular, ela atravessa fios, antenas, equipamentos e vários computadores até chegar à outra pessoa em segundos. Uma **rede de computadores** é o conjunto de dispositivos interligados que trocam informações. Em um tribunal, a rede é o que permite ao servidor acessar o processo eletrônico, ao juiz assinar digitalmente e ao cidadão consultar o andamento pela internet.

Ao final você será capaz de:
- classificar redes por alcance (PAN, LAN, MAN, WAN, WLAN) e por topologia;
- conhecer meios de transmissão (cabos e sem fio) e padrões Ethernet e Wi-Fi;
- diferenciar comutação de circuitos e de pacotes;
- descrever o gerenciamento de redes (FCAPS, SNMP, monitoramento);
- entender conceitos de desempenho: largura de banda, latência, jitter e vazão.

## 1. O que é uma rede
**Rede** = dois ou mais dispositivos (nós, hosts) ligados por um **meio de transmissão**, seguindo **regras comuns (protocolos)** para trocar dados.

**Analogia: o sistema de correios.** Há endereços (IPs), envelopes padronizados (pacotes), agências intermediárias (roteadores) e regras de entrega (protocolos). Quem envia não precisa saber o caminho exato.

### Componentes
- **Hosts/estações:** computadores, celulares, servidores.
- **Meios de transmissão:** cabos, fibra, ondas de rádio.
- **Dispositivos de rede:** switches, roteadores, access points.
- **Protocolos:** TCP/IP, Ethernet, Wi-Fi.
- **Placa de rede (NIC):** liga o host à rede; tem um endereço **MAC** de 48 bits (ex.: 00:1A:2B:3C:4D:5E).

## 2. Classificação por alcance
| sigla | nome | alcance | exemplo |
|---|---|---|---|
| **PAN** | Personal Area Network | poucos metros | celular com fone (Bluetooth) |
| **LAN** | Local Area Network | prédio ou campus | rede de uma vara |
| **MAN** | Metropolitan Area Network | cidade | rede que liga fóruns de uma cidade |
| **WAN** | Wide Area Network | países, continentes | internet; rede entre tribunais |
| **WLAN** | LAN sem fio (Wi-Fi) | local | Wi-Fi do tribunal |
| **SAN** | Storage Area Network | datacenter | rede dedicada a armazenamento |

- **Intranet:** rede interna que usa tecnologias da internet, restrita à organização.
- **Extranet:** extensão da intranet a parceiros autorizados.
- **Internet:** rede mundial de redes.
- **VPN:** túnel cifrado sobre a internet, que simula uma rede privada.

## 3. Modelos de relacionamento
- **Cliente-servidor:** servidores centralizam serviços; clientes os solicitam (web, e-mail).
- **Ponto a ponto (P2P):** todos são clientes e servidores (compartilhamento de arquivos, BitTorrent).

## 4. Topologias
É o **desenho** de como os nós se ligam. Pode ser **física** (cabos reais) ou **lógica** (caminho dos dados).

| topologia | como é | vantagens | desvantagens |
|---|---|---|---|
| **Barramento (bus)** | todos em um cabo único | barata | se o cabo falha, cai tudo; colisões; obsoleta |
| **Anel (ring)** | cada nó liga ao próximo, em círculo | desempenho previsível | uma falha pode interromper o anel (resolvido com anel duplo) |
| **Estrela (star)** | todos ligados a um **ponto central** (switch) | fácil manutenção, a falha de um nó não afeta os demais | o ponto central é crítico; mais cabos |
| **Malha (mesh)** | nós interligados entre si (total ou parcial) | **redundância** e alta disponibilidade | cara e complexa |
| **Árvore (tree)** | estrelas ligadas hierarquicamente | escalável | falha em nó raiz afeta ramos |
| **Híbrida** | combinação | flexível | |

**Hoje**, a LAN cabeada típica usa **estrela física** (com switch). Redes de datacenter usam **spine-leaf**, uma malha estruturada.

Número de enlaces em malha completa com **n** nós: **n(n-1)/2**. Com 5 nós, 10 enlaces.

## 5. Meios de transmissão
### Guiados (cabos)
- **Par trançado (UTP/STP):** o mais comum em LANs. As categorias definem velocidade:
  - **Cat5e:** até 1 Gbps (100 m). **Cat6:** 1 Gbps a 100 m, 10 Gbps em curtas distâncias. **Cat6a:** 10 Gbps a 100 m. Cat7/8: mais.
  - **UTP** sem blindagem; **STP/FTP** com blindagem contra interferência.
  - Limite de **100 metros** por segmento. Conector **RJ-45**.
  - Padrões de crimpagem **T568A e T568B**; cabo **direto** (mesmo padrão nas duas pontas, liga dispositivos diferentes) e **crossover** (padrões diferentes, liga dispositivos iguais; hoje o Auto-MDIX dispensa).
- **Cabo coaxial:** usado em TV a cabo e internet por cabo (antigo em LANs).
- **Fibra óptica:** transmite **luz**; imune a interferência eletromagnética, longas distâncias e altíssima velocidade.
  - **Monomodo (single-mode):** núcleo fino, laser, **dezenas de km**.
  - **Multimodo:** núcleo mais grosso, LED, **centenas de metros** (dentro de prédios e datacenters).
  - Conectores: LC, SC, ST.

### Não guiados (sem fio)
- **Rádio** (Wi-Fi, Bluetooth, celular), **micro-ondas**, **satélite**, **infravermelho**.

### Atenuação e interferência
O sinal **enfraquece** com a distância (**atenuação**) e sofre **ruído**/**diafonia (crosstalk)**; por isso há limites de comprimento e uso de repetidores.

## 6. Ethernet
A tecnologia **dominante** de LAN cabeada, padrão **IEEE 802.3**.

- Velocidades: 10 Mbps (Ethernet), 100 Mbps (**Fast Ethernet**), 1 Gbps (**Gigabit**), 10/25/40/100 Gbps.
- **Quadro Ethernet (frame):** contém MAC de destino e origem, tipo, dados e **FCS** (verificação de erros). MTU padrão de **1500 bytes** de dados.
- **CSMA/CD:** método antigo de acesso ao meio compartilhado (ouvir antes de falar, detectar colisão). Em redes **full duplex** com switches, **não há colisões**, e o CSMA/CD não é mais usado.
- **Half duplex** (transmite ou recebe por vez) x **full duplex** (os dois ao mesmo tempo).
- **PoE** (Power over Ethernet): alimenta dispositivos (câmeras, telefones IP, access points) pelo próprio cabo de rede.

## 7. Redes sem fio (Wi-Fi, IEEE 802.11)
| padrão | nome | faixa | velocidade máxima aproximada |
|---|---|---|---|
| 802.11b | | 2,4 GHz | 11 Mbps |
| 802.11a | | 5 GHz | 54 Mbps |
| 802.11g | | 2,4 GHz | 54 Mbps |
| 802.11n | **Wi-Fi 4** | 2,4 e 5 GHz | 600 Mbps (MIMO) |
| 802.11ac | **Wi-Fi 5** | 5 GHz | acima de 1 Gbps |
| 802.11ax | **Wi-Fi 6/6E** | 2,4, 5 e 6 GHz | vários Gbps (OFDMA) |

- **2,4 GHz:** maior alcance, atravessa melhor paredes, mas **mais interferência** (poucos canais sem sobreposição: 1, 6, 11) e menor velocidade.
- **5 GHz:** mais velocidade e menos interferência, menor alcance.
- **SSID:** nome da rede. **BSSID:** MAC do access point. **Roaming:** troca de AP sem perder conexão.
- **CSMA/CA:** método de acesso do Wi-Fi (evita colisões, pois não consegue detectá-las).
- **Segurança:** **WEP** (quebrado), **WPA**, **WPA2** (AES/CCMP), **WPA3** (mais atual). **WPA2-Enterprise** usa **802.1X** com servidor **RADIUS**, autenticando cada usuário.
- **Bluetooth** (PAN), **NFC** (curtíssima distância).

## 8. Comutação
- **Comutação de circuitos:** reserva um **caminho dedicado** durante toda a comunicação (telefonia tradicional). Garante qualidade, mas desperdiça capacidade quando ninguém fala.
- **Comutação de pacotes:** os dados são divididos em **pacotes** que seguem **caminhos independentes** e são remontados no destino (a internet). Aproveita melhor a capacidade, mas pode haver atrasos e perdas.
  - **Datagrama** (cada pacote roteado sozinho, como o IP) e **circuito virtual** (caminho definido antes, como no MPLS/ATM).

## 9. Desempenho
- **Largura de banda (bandwidth):** capacidade máxima de um enlace (bps). É o "tamanho do cano".
- **Vazão (throughput):** taxa **realmente** obtida; é menor ou igual à largura de banda.
- **Latência (atraso):** tempo para um dado ir de A a B (e o **RTT** é a ida e volta; o ping mede RTT).
- **Jitter:** **variação** da latência; prejudica voz e vídeo.
- **Perda de pacotes:** pacotes que não chegam.

Componentes da latência: **processamento**, **fila**, **transmissão** (tamanho ÷ banda) e **propagação** (distância ÷ velocidade do sinal).

**Exemplo:** transmitir um arquivo de 100 MB (800 megabits) por um enlace de 100 Mbps leva no mínimo 800/100 = **8 segundos**. Note a diferença: B (byte) x b (bit); 1 byte = 8 bits.

## 10. Gerenciamento de redes
Conjunto de atividades para **manter a rede funcionando bem**. A ISO define as áreas **FCAPS**:
- **F**ault (falhas): detectar e corrigir problemas.
- **C**onfiguration (configuração): controlar versões e mudanças.
- **A**ccounting (contabilização): medir uso para cobrança ou cotas.
- **P**erformance (desempenho): monitorar e otimizar.
- **S**ecurity (segurança).

### SNMP
**Simple Network Management Protocol:** protocolo padrão para **monitorar e gerenciar** dispositivos (roteadores, switches, servidores).
- **Gerente (NMS)** consulta os **agentes** instalados nos dispositivos.
- **MIB:** base de informações de gerenciamento, uma árvore de objetos identificados por **OID**.
- Operações: **GET** (ler), **SET** (alterar), **GETNEXT/GETBULK**, **TRAP/INFORM** (o agente avisa o gerente de um evento).
- Usa **UDP**, portas **161** (consultas) e **162** (traps).
- **SNMPv1/v2c:** segurança fraca (comunidade em texto simples). **SNMPv3:** autenticação e criptografia.

### Ferramentas e práticas
- **Monitoramento:** Zabbix, Nagios, PRTG, Grafana/Prometheus.
- **Análise de tráfego:** Wireshark, NetFlow/sFlow.
- **Comandos de diagnóstico:** ping, traceroute/tracert, nslookup, netstat/ss, ipconfig/ip.
- **Syslog** para logs centralizados; **NTP** para sincronizar relógios.
- **Documentação, inventário e gestão de mudanças.**

## 11. Erros comuns
1. **Confundir largura de banda com vazão.**
2. **Confundir bit e byte** em cálculos (Mbps x MBps).
3. **Dizer que a topologia estrela tem ponto central de falha como se fosse vantagem.**
4. **Achar que CSMA/CD existe em Wi-Fi** (usa CSMA/CA).
5. **Esquecer o limite de 100 m do par trançado.**
6. **Confundir fibra monomodo (longas distâncias) e multimodo (curtas).**
7. **Confundir SNMP GET (leitura) com TRAP (alerta enviado pelo agente).**
8. **Dizer que jitter é a mesma coisa que latência.**

## 12. Resumo
- Redes por alcance: PAN, LAN, MAN, WAN; **WLAN** é a LAN sem fio.
- Topologias: barramento, anel, **estrela** (a mais usada), malha (redundância; n(n-1)/2 enlaces), árvore, híbrida.
- Meios: **UTP** (Cat5e/6/6a, 100 m, RJ-45), **fibra** (monomodo: longas; multimodo: curtas), rádio.
- **Ethernet 802.3** (full duplex, sem colisão com switches); **Wi-Fi 802.11** (CSMA/CA; 2,4 e 5 GHz; WPA2/WPA3).
- **Comutação de pacotes** (internet) x de circuitos (telefonia).
- Desempenho: banda, vazão, latência, jitter e perda.
- Gerenciamento: **FCAPS**; **SNMP** (agente, gerente, MIB, UDP 161/162, v3 seguro).`},
"trf26_1":{q:[["Qual equipamento encaminha quadros usando a tabela de endereços MAC?", ["Hub", "Switch", "Repetidor"], 1, "O switch aprende MACs por porta e entrega só à porta correta."], ["Quantos domínios de colisão tem um switch de 8 portas (sem VLAN)?", ["1", "8", "0"], 1, "Cada porta é um domínio de colisão separado."], ["O que separa domínios de broadcast?", ["Hub", "Switch comum", "Roteador (ou VLANs)"], 2, "O switch comum encaminha broadcast para todas as portas."], ["Qual padrão define o tagging de VLANs em trunks?", ["802.1Q", "802.3", "802.11"], 0, "A etiqueta 802.1Q leva o ID da VLAN."], ["Qual o objetivo do STP?", ["Evitar loops em redes comutadas com caminhos redundantes", "Traduzir endereços", "Criptografar quadros"], 0, "Bloqueia enlaces redundantes para formar uma árvore sem laços."], ["Qual protocolo de roteamento é do tipo estado de enlace e usa o algoritmo de Dijkstra?", ["RIP", "OSPF", "BGP"], 1, "O RIP usa vetor de distância e o BGP, vetor de caminhos."], ["Qual protocolo faz o roteamento entre sistemas autônomos na internet?", ["OSPF", "BGP", "RIP"], 1, "BGP é um EGP."], ["Qual técnica de NAT permite que muitos hosts privados compartilhem um único IP público?", ["NAT estático", "PAT (NAT overload)", "DNAT"], 1, "As conexões são diferenciadas pelas portas de origem."], ["Qual a diferença entre policiamento (policing) e modelagem (shaping) em QoS?", ["O policiamento descarta o excesso e a modelagem o atrasa em buffer", "São idênticos", "O shaping descarta e o policing atrasa"], 0, "A modelagem suaviza o tráfego, e o policiamento o limita."], ["Qual a regra de uma ACL ao final da lista, se nenhuma regra casar?", ["Permitir tudo", "Negar tudo (implícito)", "Reiniciar a lista"], 1, "É o 'deny any' implícito."]],e:[["Um hub de 5 portas e um switch de 5 portas. Quantos domínios de colisão e de broadcast cada um tem?", "Hub: **1 domínio de colisão e 1 de broadcast**. Switch (sem VLAN): **5 de colisão (um por porta) e 1 de broadcast**."], ["Explique como o switch aprende e usa a tabela MAC, citando o que acontece quando o MAC de destino é desconhecido.", "Ao receber um quadro, registra o MAC de origem e a porta. Para o destino, consulta a tabela: se conhecido, envia só pela porta correta; se desconhecido, faz **flooding** (por todas as portas, exceto a de origem)."], ["Dois departamentos estão em VLANs diferentes no mesmo switch. Como fazê-los se comunicar?", "Com **roteamento inter-VLAN**: um roteador (router on a stick, com subinterfaces e um trunk) ou um **switch L3** com interfaces virtuais (SVIs)."], ["A tabela de rotas tem 10.0.0.0/8 via A, 10.1.0.0/16 via B e 0.0.0.0/0 via C. Para onde vão os pacotes para 10.1.5.9? E para 8.8.8.8?", "10.1.5.9: por **B** (prefixo mais longo, /16). 8.8.8.8: por **C** (rota padrão)."], ["Compare RIP e OSPF em três aspectos.", "**Tipo:** vetor de distância x estado de enlace. **Métrica:** saltos (máx. 15) x custo baseado em banda. **Convergência/escala:** RIP é lento e limitado; OSPF converge rápido, usa áreas e serve a redes maiores."], ["Escreva uma ACL (em linguagem natural) que permita HTTP e HTTPS de qualquer origem ao servidor 10.0.0.10 e bloqueie o resto.", "1) Permitir TCP, origem qualquer, destino 10.0.0.10, porta 80. 2) Permitir TCP, origem qualquer, destino 10.0.0.10, porta 443. 3) (Implícito) negar todo o restante."], ["Em uma rede com chamadas de voz e transferência de arquivos, como o QoS ajuda?", "Classifica a voz (marcação DSCP EF), a coloca em uma **fila de prioridade (LLQ)** para ter baixa latência e jitter, e deixa o tráfego de arquivos em filas comuns, limitado se necessário por shaping/policing."], ["Qual ataque faz o switch se comportar como hub e como se defender?", "**MAC flooding**: enche a tabela MAC com endereços falsos, e o switch passa a inundar os quadros por todas as portas. Defesa: **port security** (limitar MACs por porta), 802.1X e monitoramento."]],b:`## Antes de começar
Na aula anterior você viu como as redes se desenham. Agora vamos conhecer **os equipamentos** que as formam: o que cada um faz e **em que camada do modelo OSI** atua. Em prova, a pergunta típica é: "qual equipamento toma decisões com base no MAC? E no IP?".

**Analogia: o prédio de apartamentos.** O **hub** grita para todos os moradores. O **switch** é o porteiro que conhece o apartamento de cada um e entrega só ao morador certo. O **roteador** é o correio que leva a encomenda de um prédio a outro, olhando o endereço da rua.

Ao final você será capaz de:
- distinguir hub, repetidor, bridge, switch, roteador, gateway e access point;
- explicar domínios de colisão e de broadcast;
- entender VLAN, trunk (802.1Q), STP e agregação de links;
- descrever roteamento estático e dinâmico (RIP, OSPF, BGP), NAT e ACL;
- explicar QoS e seus mecanismos;
- compreender balanceadores, firewalls e proxies como equipamentos de rede.

## 1. O modelo OSI em uma olhada
(Será detalhado na próxima aula; aqui o essencial.)
| camada | nome | exemplos | equipamento típico |
|---|---|---|---|
| 7 | Aplicação | HTTP, DNS | gateway de aplicação, proxy, WAF |
| 4 | Transporte | TCP, UDP | firewall de estado, balanceador L4 |
| 3 | Rede | IP | **roteador**, switch L3 |
| 2 | Enlace | Ethernet, MAC | **switch**, bridge, access point |
| 1 | Física | cabos, sinais | **hub**, repetidor |

## 2. Camada física: repetidor e hub
- **Repetidor:** **regenera e amplifica** o sinal para estender o alcance. Não entende o conteúdo.
- **Hub:** repetidor com **várias portas**. Recebe um sinal e o **reenvia a todas as portas**. Todos os dispositivos compartilham o mesmo meio: **um único domínio de colisão**, funcionam em **half duplex**. **Obsoleto**.

## 3. Camada de enlace: bridge e switch
### Bridge
Liga dois segmentos de rede e **filtra o tráfego pelo endereço MAC**, aprendendo quem está em cada lado. **Separa domínios de colisão.**

### Switch (comutador)
É uma bridge com **muitas portas** e processamento em hardware (ASIC).

**Como aprende:** mantém uma **tabela MAC** (CAM table) que associa cada **MAC a uma porta**.
1. Ao receber um quadro, **aprende** o MAC de origem e anota a porta.
2. Olha o MAC de destino:
   - **conhecido:** envia **somente pela porta correta** (unicast).
   - **desconhecido:** **inunda (flooding)** por todas as portas, menos a de origem.
   - **broadcast** (FF:FF:FF:FF:FF:FF): envia a todas.
3. As entradas **expiram** (aging, em geral 300 s).

**Resultado:** cada porta é um **domínio de colisão separado** e, em full duplex, sem colisões.

### Domínios de colisão e de broadcast
- **Domínio de colisão:** conjunto de dispositivos que podem colidir ao transmitir. Hub: todos em um só. **Switch: um por porta.**
- **Domínio de broadcast:** conjunto que recebe os broadcasts uns dos outros. **Switch comum: um só domínio de broadcast** (todas as portas). **Roteador (e VLANs): separa** domínios de broadcast.

**Regra de ouro para prova:**
| equipamento | domínios de colisão | domínios de broadcast |
|---|---|---|
| hub | 1 | 1 |
| switch | 1 por porta | 1 (sem VLAN) |
| roteador | 1 por interface | 1 por interface |

### Tipos de switch
- **Não gerenciável** x **gerenciável** (acesso por SSH/web/SNMP, VLANs, QoS).
- **Switch camada 3 (L3):** além de comutar, **roteia entre VLANs**.
- Modos de encaminhamento: **store-and-forward** (recebe o quadro inteiro e verifica erros), **cut-through** (encaminha assim que lê o MAC de destino; mais rápido, sem verificação).

### Segurança em switches
- **Port security:** limita MACs por porta.
- **802.1X:** autenticação antes de liberar a porta.
- **DHCP snooping, DAI** (Dynamic ARP Inspection), contra ataques de falsificação.
- Ataques: **MAC flooding** (enche a tabela e força o switch a agir como hub), **ARP spoofing**, **VLAN hopping**.

## 4. VLAN
**VLAN** (Virtual LAN) divide logicamente **um switch físico em várias redes independentes**, cada uma com seu próprio domínio de broadcast.

**Analogia: o prédio com andares isolados.** Mesmo prédio (mesmo switch), mas o andar da TI não escuta o barulho do andar da contabilidade.

**Vantagens:** segurança (isolamento), menos broadcast, organização por função e não por local físico, flexibilidade.

- Cada VLAN tem um **ID** (1 a 4094). A VLAN 1 é a padrão (nativa).
- **Porta de acesso (access):** pertence a **uma VLAN** (liga o computador).
- **Porta tronco (trunk):** transporta **várias VLANs** entre switches e roteadores, marcando os quadros com a **etiqueta 802.1Q** (**tag** de 4 bytes com o ID da VLAN).
- **Comunicação entre VLANs:** exige um **roteador** ou **switch L3** (roteamento inter-VLAN, "router on a stick" usa subinterfaces em um trunk).
- **VLAN nativa:** tráfego **sem tag** no trunk.

## 5. Redundância e agregação
### STP (Spanning Tree Protocol, 802.1D)
Redundância em switches cria **laços (loops)**, que geram **tempestades de broadcast**. O STP **bloqueia logicamente** alguns enlaces para formar uma **árvore sem laços**, reativando-os se um caminho falhar.
- Elege uma **bridge raiz (root bridge)**, a de menor prioridade/MAC.
- Estados: bloqueio, escuta, aprendizado, encaminhamento.
- **RSTP (802.1w)** converge muito mais rápido; **MSTP (802.1s)** trata várias VLANs.

### Agregação de links (LACP, 802.3ad)
Junta **várias portas físicas em um canal lógico** (EtherChannel, bonding) para **mais banda e redundância**.

## 6. Camada de rede: roteador
O **roteador** liga **redes diferentes** e encaminha **pacotes IP** com base no **endereço IP de destino**, consultando a **tabela de roteamento**.

### Tabela de roteamento
Cada linha: **rede de destino/máscara**, **próximo salto (next hop)**, **interface** e **métrica**.
- Vale a rota com o **prefixo mais longo** (longest prefix match): entre 10.0.0.0/8 e 10.1.1.0/24 para o destino 10.1.1.5, usa a /24.
- **Rota padrão (default route)** 0.0.0.0/0: para tudo o que não tem rota específica.
- **Gateway padrão:** o roteador que o host usa para sair da sua rede.

### Roteamento estático x dinâmico
- **Estático:** configurado à mão; simples, previsível, sem tráfego de controle; não se adapta a falhas.
- **Dinâmico:** os roteadores **trocam informações** e calculam rotas sozinhos.

### Protocolos de roteamento dinâmico
| protocolo | tipo | características |
|---|---|---|
| **RIP** | **vetor de distância**, interno (IGP) | métrica = **número de saltos** (máx. 15); lento; simples |
| **OSPF** | **estado de enlace**, interno (IGP) | usa **Dijkstra**; métrica = custo (baseado em banda); **áreas**; converge rápido; muito usado em redes corporativas |
| **EIGRP** | híbrido (Cisco) | |
| **BGP** | **vetor de caminhos**, **externo (EGP)** | roteamento **entre sistemas autônomos (AS)**; é o protocolo da **internet** |

- **IGP** (Interior Gateway Protocol): dentro de um AS. **EGP:** entre ASs.
- **Distância administrativa:** confiabilidade da origem da rota (estática 1, OSPF 110, RIP 120). Menor é preferida.

### Camada 3 e TTL
O **TTL** (Time To Live) do pacote diminui a cada roteador; ao chegar a 0, o pacote é descartado, evitando laços infinitos. O **traceroute** explora isso.

## 7. NAT e ACL
### NAT (Network Address Translation)
Traduz endereços IP **privados** (RFC 1918: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) em **públicos** para sair à internet, economizando endereços IPv4.
- **NAT estático:** um IP privado para um público (1:1).
- **NAT dinâmico:** de um **conjunto** de públicos.
- **PAT / NAT overload (masquerade):** **muitos privados compartilham um IP público**, diferenciados pelas **portas**. É o mais comum.
- **Port forwarding (DNAT):** redireciona conexões externas a um servidor interno.
- Limitação: quebra a conectividade fim a fim; o IPv6 elimina a necessidade.

### ACL (Access Control List)
Lista de regras **permitir/negar** aplicada a interfaces de roteadores e switches L3, verificada **em ordem**; a **primeira regra que casa vale**; há um **"negar tudo" implícito** no final.
- **Padrão:** filtra só pelo IP de **origem**.
- **Estendida:** origem, destino, protocolo e porta.

## 8. Gateway, ponto de acesso e outros
- **Gateway:** nome genérico para o ponto de **saída para outra rede**; também é o dispositivo que **converte protocolos** (ex.: gateway VoIP/PSTN). Opera em qualquer camada, até a de aplicação.
- **Access Point (AP):** liga dispositivos Wi-Fi à rede cabeada (camada 2). **Controladora WLAN** gerencia vários APs centralmente. **Mesh** forma uma malha de APs.
- **Modem:** converte sinais digitais e analógicos (ex.: ADSL, cabo). **Roteador Wi-Fi doméstico** reúne modem, roteador, switch, AP e NAT.
- **Balanceador de carga (L4/L7):** distribui requisições entre servidores (veja Clusterização).
- **Firewall, IDS/IPS, proxy:** segurança (ver aulas de Segurança).

## 9. QoS (Qualidade de Serviço)
Em uma rede congestionada, **nem todo tráfego é igual**: voz e vídeo toleram pouco atraso, e o download de um arquivo, muito. **QoS** prioriza o tráfego importante e controla banda, latência, jitter e perda.

### Etapas e mecanismos
1. **Classificação e marcação:** identificar o tráfego e marcá-lo.
   - **DSCP** (campo no cabeçalho IP) e **CoS/802.1p** (no quadro Ethernet).
2. **Enfileiramento (queuing):** filas por prioridade: **FIFO**, **PQ** (prioridade estrita), **WFQ** (justo ponderado), **CBWFQ**, **LLQ** (fila de baixa latência, para voz).
3. **Policiamento (policing):** **descarta** (ou remarca) o excedente de uma taxa contratada.
4. **Modelagem (shaping):** **atrasa** o excesso em buffer, suavizando o tráfego.
5. **Controle de congestionamento:** **RED/WRED** descartam pacotes antecipadamente para evitar congestionamento total.

### Modelos
- **Best effort:** sem garantia (padrão da internet).
- **IntServ:** reserva de recursos por fluxo (**RSVP**); não escala bem.
- **DiffServ:** classes de tráfego marcadas no DSCP; **escalável**, o mais usado.

### Exigências aproximadas da voz sobre IP
Atraso unidirecional abaixo de 150 ms, jitter baixo (menos de 30 ms) e perda menor que 1%.

## 10. Erros comuns
1. **Dizer que o switch separa domínios de broadcast** (só o roteador e as VLANs).
2. **Confundir hub (repete a todos) e switch (entrega à porta correta).**
3. **Achar que VLANs diferentes se comunicam sem roteador/switch L3.**
4. **Confundir trunk e acesso.**
5. **Esquecer o "negar tudo" implícito** da ACL.
6. **Confundir RIP (vetor de distância, saltos) e OSPF (estado de enlace, Dijkstra).**
7. **Dizer que BGP é interno:** é o protocolo entre sistemas autônomos.
8. **Confundir policing (descarta) e shaping (atrasa).**
9. **Esquecer que o STP existe para evitar loops.**

## 11. Resumo
- **Hub** (camada 1, repete a todos), **switch** (camada 2, tabela MAC, um domínio de colisão por porta), **roteador** (camada 3, tabela de rotas, separa domínios de broadcast).
- **VLAN** isola logicamente (802.1Q, trunk x acesso); entre VLANs, só com roteamento. **STP** evita loops; **LACP** agrega links.
- **Roteamento:** estático x dinâmico; **RIP** (saltos), **OSPF** (estado de enlace/Dijkstra), **BGP** (entre ASs, internet).
- **NAT/PAT** (privado para público), **ACL** (primeira regra que casa; negar tudo implícito).
- **QoS:** classificação (DSCP), filas (LLQ), policiamento x modelagem, DiffServ.`},
"trf26_2":{q:[["Qual a PDU da camada de enlace?", ["Pacote", "Quadro (frame)", "Segmento"], 1, "Bits na física, quadro no enlace, pacote na rede, segmento no transporte."], ["Qual camada do OSI cuida do endereçamento lógico e do roteamento?", ["Enlace", "Rede", "Transporte"], 1, "A camada 3 usa o IP e os roteadores operam nela."], ["Como é o handshake de três vias do TCP?", ["SYN, SYN-ACK, ACK", "ACK, SYN, FIN", "SYN, ACK, FIN"], 0, "O cliente envia SYN, o servidor responde SYN-ACK, e o cliente confirma com ACK."], ["Quantos hosts válidos tem uma rede /26?", ["64", "62", "30"], 1, "2^6 - 2 = 62."], ["Qual o endereço de rede do host 192.168.10.77/26?", ["192.168.10.0", "192.168.10.64", "192.168.10.77"], 1, "Os blocos do /26 são 0, 64, 128 e 192, e o 77 está no bloco 64."], ["Qual destas faixas NÃO é privada?", ["172.20.1.1", "172.32.1.1", "10.5.5.5"], 1, "A faixa privada 172.16.0.0/12 vai de 172.16 a 172.31."], ["Qual abreviação de IPv6 é válida para 2001:0db8:0000:0000:0000:0000:0000:0001?", ["2001:db8::1", "2001::db8::1", "2001:db8:1"], 0, "O :: só pode aparecer uma vez, substituindo a sequência de zeros."], ["O IPv6 usa qual protocolo no lugar do ARP?", ["NDP", "ICMPv4", "DHCP"], 0, "O Neighbor Discovery Protocol funciona sobre o ICMPv6."], ["Qual protocolo de transporte é preferido para VoIP e jogos por ter baixa latência?", ["TCP", "UDP", "ICMP"], 1, "O UDP não tem handshake nem retransmissão."], ["Qual a função do ARP?", ["Descobrir o MAC de um IP na mesma rede", "Traduzir nomes em IPs", "Atribuir IPs automaticamente"], 0, "O DNS traduz nomes em IPs e o DHCP atribui os IPs."]],e:[["Para o host 10.20.30.130/25, calcule rede, broadcast e quantidade de hosts.", "/25 = 255.255.255.128, blocos de 128 no último octeto (0 e 128). Rede: **10.20.30.128**. Broadcast: **10.20.30.255**. Hosts: 2^7 - 2 = **126** (de .129 a .254)."], ["Divida 172.16.0.0/16 em 8 sub-redes iguais. Qual a máscara e quais as três primeiras sub-redes?", "8 = 2^3, emprestam-se 3 bits: máscara **/19** (255.255.224.0). Sub-redes: **172.16.0.0/19**, **172.16.32.0/19**, **172.16.64.0/19**..."], ["Aplique VLSM em 192.168.5.0/24 para: LAN1 com 60 hosts, LAN2 com 28 hosts, link com 2 hosts.", "LAN1: 62 úteis (64 endereços), **/26**: 192.168.5.0/26. LAN2: precisa de 30, **/27**: 192.168.5.64/27. Link: **/30**: 192.168.5.96/30."], ["Abrevie: 2001:0db8:00a0:0000:0000:0000:0000:0001.", "**2001:db8:a0::1**."], ["Indique a camada OSI de cada item: (a) cabo UTP; (b) endereço MAC; (c) endereço IP; (d) porta 443; (e) criptografia/formatação.", "(a) **Física (1)**. (b) **Enlace (2)**. (c) **Rede (3)**. (d) **Transporte (4)**. (e) **Apresentação (6)**."], ["Explique por que o TCP é considerado confiável, citando três mecanismos.", "Usa **handshake** para abrir a conexão, **números de sequência e confirmações (ACK)** com retransmissão de segmentos perdidos, entrega **ordenada**, **controle de fluxo** (janela) e **controle de congestionamento**."], ["Um host recebeu o IP 169.254.12.5. O que isso indica?", "É um endereço **APIPA** (169.254.0.0/16), autoatribuído porque o host **não conseguiu obter IP via DHCP**. Deve-se verificar o servidor DHCP e a conectividade."], ["Sumarize em uma só rota: 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24 e 10.1.3.0/24.", "Os quatro blocos contíguos formam **10.1.0.0/22** (os dois últimos bits do terceiro octeto variam)."]],b:`## Antes de começar
Quando você digita um endereço no navegador e a página aparece, dezenas de coisas acontecem em sequência: o nome vira número, o pedido é dividido em partes, as partes viajam por vários equipamentos e são remontadas do outro lado. Para que milhares de fabricantes consigam fazer isso funcionar juntos, é preciso uma **organização em camadas**, cada uma com uma função.

**Analogia: enviar uma encomenda.** Você escreve a carta (aplicação), coloca em um envelope com remetente e destinatário (transporte), a agência dos correios escolhe a rota entre cidades (rede), o caminhão percorre cada trecho de estrada (enlace) e a estrada é o meio físico (física). Cada etapa só se preocupa com o seu trabalho.

Ao final você será capaz de:
- explicar o modelo OSI (7 camadas) e a arquitetura TCP/IP (4 camadas);
- descrever encapsulamento e as PDUs de cada camada;
- comparar TCP e UDP (handshake, portas, controle);
- calcular endereçamento IPv4: classes, máscara, CIDR, sub-redes e VLSM;
- entender IPv6: formato, abreviação, tipos e transição.

## 1. O modelo OSI
Criado pela **ISO**, é um **modelo de referência** com **7 camadas**. Serve para **ensinar e padronizar** a conversa sobre redes. (Atenção: a internet usa a arquitetura TCP/IP, que não segue o OSI à risca.)

| nº | camada | função | PDU | exemplos |
|---|---|---|---|---|
| 7 | **Aplicação** | interface com o usuário/serviços de rede | dados | HTTP, SMTP, DNS, FTP |
| 6 | **Apresentação** | formato, **criptografia**, compressão, codificação | dados | TLS (em parte), JPEG, ASCII/UTF-8 |
| 5 | **Sessão** | abre, mantém e encerra **diálogos** | dados | NetBIOS, RPC |
| 4 | **Transporte** | comunicação **fim a fim**, portas, confiabilidade | **segmento** (TCP) / **datagrama** (UDP) | TCP, UDP |
| 3 | **Rede** | **endereçamento lógico** e roteamento | **pacote** | IP, ICMP, OSPF |
| 2 | **Enlace** | entrega entre nós **adjacentes**, endereços MAC, detecção de erros | **quadro (frame)** | Ethernet, Wi-Fi, ARP, PPP |
| 1 | **Física** | transmissão de **bits** pelo meio | **bit** | cabos, sinais, hubs |

**Macete (de cima para baixo):** "**A**ntes **A**pós **S**er **T**omado **R**eceberá **E**nlace **F**inal" (Aplicação, Apresentação, Sessão, Transporte, Rede, Enlace, Física). Em inglês: "All People Seem To Need Data Processing" (de cima para baixo).

### Encapsulamento
Ao descer pelas camadas no emissor, cada uma **acrescenta seu cabeçalho** (header) ao dado; no receptor, cada camada **remove o seu** (desencapsulamento).

    Aplicação:   [ DADOS ]
    Transporte:  [ TCP | DADOS ]                 (segmento)
    Rede:        [ IP | TCP | DADOS ]            (pacote)
    Enlace:      [ ETH | IP | TCP | DADOS | FCS ] (quadro)
    Física:      101001110...                    (bits)

## 2. A arquitetura TCP/IP
Modelo prático da internet, com **4 camadas** (alguns autores usam 5):

| TCP/IP | corresponde no OSI | exemplos |
|---|---|---|
| **Aplicação** | 7, 6, 5 | HTTP, DNS, SMTP, SSH |
| **Transporte** | 4 | TCP, UDP |
| **Internet (rede)** | 3 | IP, ICMP, ARP*, IPsec |
| **Acesso à rede (enlace + física)** | 2 e 1 | Ethernet, Wi-Fi |

*O ARP é discutido entre as camadas 2 e 3.

## 3. Camada de enlace: MAC e ARP
- **Endereço MAC:** 48 bits (6 bytes), em hexadecimal, gravado na placa. Os 3 primeiros bytes identificam o **fabricante (OUI)**. Broadcast: **FF:FF:FF:FF:FF:FF**.
- **ARP** (Address Resolution Protocol): descobre o **MAC a partir de um IP** na mesma rede. O host envia um **broadcast** ("quem tem o IP 192.168.0.5?") e o dono responde com seu MAC (**unicast**). Resultado guardado na **tabela ARP** (cache). Para sair da rede, o host faz ARP do **gateway**.
- **ARP spoofing:** ataque que forja respostas ARP para interceptar tráfego.

## 4. Camada de transporte: TCP e UDP
### Portas
A camada de transporte usa **portas** (16 bits, 0 a 65535) para identificar o **serviço/aplicação**. O IP leva ao computador; a porta leva ao programa.
- **Conhecidas (0-1023):** serviços padrão (80 HTTP, 443 HTTPS, 22 SSH, 25 SMTP, 53 DNS).
- **Registradas (1024-49151)** e **dinâmicas/efêmeras (49152-65535)**, usadas pelos clientes.
- Um **socket** é o par **IP:porta**.

### TCP (Transmission Control Protocol)
**Confiável, orientado à conexão.**
- **Handshake de três vias (3-way handshake)** para abrir: **SYN** → **SYN-ACK** → **ACK**.
- **Numeração de segmentos** e **confirmações (ACK)**; **retransmite** o que se perdeu; entrega **em ordem**.
- **Controle de fluxo** (janela deslizante: o receptor diz quanto aguenta) e **controle de congestionamento** (slow start, etc.).
- Encerramento com **FIN** (quatro vias).
- Usos: web, e-mail, transferência de arquivos, SSH.

### UDP (User Datagram Protocol)
**Não confiável, sem conexão.** Só endereça e envia: **sem handshake, sem confirmação, sem ordem, sem retransmissão**. Cabeçalho pequeno (8 bytes), **baixa latência**.
- Usos: **DNS, DHCP, VoIP, streaming, jogos online, SNMP**, onde a rapidez importa mais que a perfeição.

| | TCP | UDP |
|---|---|---|
| conexão | sim (handshake) | não |
| confiabilidade | sim | não |
| ordem | garante | não garante |
| cabeçalho | 20 bytes ou mais | 8 bytes |
| velocidade | menor | maior |

## 5. Camada de rede: IPv4
**IP** é o protocolo que **endereça e roteia pacotes**, sem garantias ("melhor esforço"). **ICMP** auxilia (mensagens de erro e diagnóstico: **ping** e **traceroute**).

### O endereço IPv4
- **32 bits**, escritos em **4 octetos decimais** separados por ponto: **192.168.10.25**. Cada octeto vai de 0 a 255.
- Dividido em **parte da rede** e **parte do host**; quem define a divisão é a **máscara de sub-rede**.

### Conversão binário/decimal (revisão)
Valores dos bits de um octeto: **128 64 32 16 8 4 2 1**.
- 192 = 128 + 64 = **11000000**; 168 = 128 + 32 + 8 = **10101000**.

### Classes (modelo antigo)
| classe | primeiro octeto | máscara padrão | uso |
|---|---|---|---|
| **A** | 1 a 126 | 255.0.0.0 (/8) | redes enormes |
| **B** | 128 a 191 | 255.255.0.0 (/16) | redes médias |
| **C** | 192 a 223 | 255.255.255.0 (/24) | redes pequenas |
| **D** | 224 a 239 | | multicast |
| **E** | 240 a 255 | | experimental |

(127.x.x.x é **loopback**; 127.0.0.1 é a própria máquina.)

### Endereços especiais
- **Privados (RFC 1918):** 10.0.0.0/8, 172.16.0.0/12 (172.16 a 172.31), 192.168.0.0/16. Não roteados na internet (usam NAT).
- **APIPA:** 169.254.0.0/16 (autoatribuído quando o DHCP falha).
- **Broadcast limitado:** 255.255.255.255. **Multicast:** 224.0.0.0/4.

### Máscara e notação CIDR
A **máscara** tem bits **1** na parte da rede e **0** na parte dos hosts. A notação **CIDR** (/n) informa **quantos bits são da rede**.
- /24 = 255.255.255.0; /16 = 255.255.0.0; /8 = 255.0.0.0.
- /25 = 255.255.255.128; /26 = 255.255.255.192; /27 = .224; /28 = .240; /29 = .248; /30 = .252.

### Como calcular (passo a passo)
**Número de hosts** em uma rede /n: **2^(32-n) - 2** (tira o endereço de **rede** e o de **broadcast**).
- /24: 2^8 - 2 = **254** hosts. /26: 2^6 - 2 = **62**. /30: 2^2 - 2 = **2** (enlaces ponto a ponto).

**Dados:** o host **192.168.10.77/26**. Descubra rede, broadcast e faixa.
1. /26 = máscara 255.255.255.192; o salto (tamanho do bloco) é 256 - 192 = **64**.
2. Blocos no último octeto: 0, 64, 128, 192.
3. 77 está no bloco **64**: **endereço de rede = 192.168.10.64**.
4. **Broadcast** = próximo bloco - 1 = 128 - 1 = **192.168.10.127**.
5. **Hosts válidos:** de **192.168.10.65** a **192.168.10.126** (62 hosts).

### Sub-redes (subnetting)
Dividir uma rede maior em várias menores, "emprestando" bits da parte de host.

**Problema:** dividir 192.168.1.0/24 em **4 sub-redes** iguais.
1. 4 sub-redes = 2^2, então empresta-se **2 bits**: nova máscara **/26**.
2. Cada sub-rede tem 64 endereços (62 hosts).
3. Sub-redes: **192.168.1.0/26**, **.64/26**, **.128/26**, **.192/26**.

### VLSM (máscaras de tamanho variável)
Usar **tamanhos diferentes** conforme a necessidade, evitando desperdício. Regra: atribuir **da maior sub-rede para a menor**.

**Exemplo:** de 192.168.1.0/24, atender: A com 100 hosts, B com 50 hosts, C com 2 hosts (enlace).
- A: precisa de 100 + 2 = 102 endereços, então 128 (/25): **192.168.1.0/25** (0 a 127).
- B: 50 + 2 = 52, então 64 (/26): **192.168.1.128/26** (128 a 191).
- C: 2 + 2 = 4 (/30): **192.168.1.192/30** (192 a 195).

### Sumarização (agregação de rotas)
Resumir várias redes contíguas em **uma rota** menor. Ex.: 192.168.0.0/24 + 192.168.1.0/24 + 192.168.2.0/24 + 192.168.3.0/24 = **192.168.0.0/22**.

### Cabeçalho IPv4 (campos importantes)
Versão, tamanho, **TTL**, **protocolo** (6 = TCP, 17 = UDP, 1 = ICMP), endereços de origem e destino, **fragmentação** (quando o pacote é maior que a **MTU** do enlace).

## 6. IPv6
O IPv4 tem cerca de **4,3 bilhões** de endereços (2^32), insuficientes. O **IPv6** tem **128 bits** (2^128, um número gigantesco).

### Formato
8 grupos de 16 bits em **hexadecimal**, separados por **dois-pontos**:

    2001:0db8:0000:0000:0000:ff00:0042:8329

**Regras de abreviação:**
1. Zeros à esquerda de cada grupo podem ser omitidos: 0db8 → db8.
2. **Uma única sequência** de grupos zerados pode ser trocada por **::**.

    2001:db8::ff00:42:8329

(Usar :: duas vezes seria ambíguo, por isso só **uma vez**.)

### Prefixos e tipos
- Notação de prefixo parecida com o CIDR: **2001:db8::/32**. Em LANs, o padrão é **/64** (os 64 bits finais identificam a interface).
- **Unicast:** um destino. **Multicast:** um grupo (FF00::/8). **Anycast:** o mais próximo de um grupo. **Não há broadcast em IPv6** (substituído por multicast).
- **Global unicast:** 2000::/3 (roteável na internet). **Link-local:** **FE80::/10**, válido só no enlace local (toda interface tem um). **Unique local (ULA):** FC00::/7 (equivalente aos privados). **Loopback:** ::1. **Não especificado:** ::.

### Vantagens e diferenças
- Espaço enorme (fim da necessidade de NAT); cabeçalho **simplificado** e de tamanho fixo (40 bytes); **IPsec** previsto de origem; **autoconfiguração** (**SLAAC**: o host forma o endereço com o prefixo anunciado pelo roteador) e também DHCPv6; roteadores **não fragmentam** pacotes; o **ARP é substituído pelo NDP** (Neighbor Discovery Protocol, sobre ICMPv6).

### Transição IPv4 para IPv6
- **Dual stack:** executar os dois protocolos ao mesmo tempo.
- **Tunelamento:** transportar IPv6 dentro de IPv4 (6to4, Teredo).
- **Tradução:** **NAT64/DNS64**.

## 7. Resumo de protocolos por camada
| camada | protocolos |
|---|---|
| Aplicação | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SSH, SNMP, LDAP |
| Transporte | TCP, UDP |
| Rede | IP, ICMP, IGMP, IPsec, OSPF, BGP |
| Enlace | Ethernet, Wi-Fi, ARP, PPP, VLAN 802.1Q |

## 8. Erros comuns
1. **Esquecer de subtrair 2** (rede e broadcast) no cálculo de hosts.
2. **Confundir o número de bits da máscara** com o número de hosts.
3. **Usar "::" duas vezes** em um endereço IPv6.
4. **Confundir PDUs:** segmento (transporte), pacote (rede), quadro (enlace).
5. **Dizer que o TCP é mais rápido que o UDP.**
6. **Achar que o IPv6 tem broadcast.**
7. **Calcular VLSM da menor para a maior sub-rede** (começar pela maior).
8. **Confundir camadas:** roteador (3), switch (2).
9. **Achar que o endereço 172.32.x.x é privado** (a faixa privada vai de 172.16 a 172.31).

## 9. Resumo
- **OSI (7):** Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação. **TCP/IP (4):** Aplicação, Transporte, Internet, Acesso à rede. **PDUs:** bit, quadro, pacote, segmento/datagrama, dados.
- **TCP:** handshake SYN, SYN-ACK, ACK; confiável, ordenado. **UDP:** rápido, sem garantias (DNS, VoIP).
- **IPv4:** 32 bits; máscara/CIDR; hosts = 2^(32-n) - 2; sub-redes e **VLSM** (da maior para a menor); privados 10/8, 172.16/12, 192.168/16.
- **IPv6:** 128 bits em hexadecimal, abreviação com ::, **sem broadcast**, link-local FE80::/10, NDP no lugar do ARP, SLAAC, dual stack.`},
"trf26_3":{q:[["Qual a porta padrão do SSH?", ["21", "22", "23"], 1, "21 é FTP e 23, Telnet."], ["Qual protocolo envia e-mails entre servidores?", ["IMAP", "SMTP", "POP3"], 1, "SMTP envia. IMAP e POP3 servem para receber/ler."], ["Qual registro DNS indica o servidor de e-mail de um domínio?", ["MX", "CNAME", "PTR"], 0, "MX (Mail Exchanger) tem prioridade entre servidores."], ["Qual registro faz a resolução reversa (IP para nome)?", ["A", "PTR", "SRV"], 1, "Fica na zona in-addr.arpa."], ["Qual a sequência do DHCP?", ["Discover, Offer, Request, Acknowledge", "Request, Offer, Discover, Ack", "Hello, Offer, Accept, Ack"], 0, "DORA."], ["Qual a principal diferença entre POP3 e IMAP?", ["O IMAP mantém as mensagens no servidor e sincroniza entre dispositivos; o POP3 baixa e normalmente as remove", "São idênticos", "O POP3 envia e o IMAP recebe"], 0, "IMAP é melhor para múltiplos dispositivos."], ["Por que o FTP é considerado inseguro?", ["Transmite usuário e senha em texto claro", "É muito lento", "Usa UDP"], 0, "Alternativas: SFTP (sobre SSH) e FTPS (FTP com TLS)."], ["Qual protocolo do IPsec cifra o conteúdo do pacote?", ["AH", "ESP", "IKE"], 1, "AH só garante integridade e autenticação. O IKE negocia chaves."], ["Em qual modo do IPsec o pacote IP original é totalmente encapsulado, típico de VPN site a site?", ["Transporte", "Túnel", "Híbrido"], 1, "No modo túnel, é criado um novo cabeçalho IP."], ["O que torna o HTTP 'stateless'?", ["Cada requisição é tratada de forma independente, sem memória das anteriores", "Não usa TCP", "Não tem métodos"], 0, "Cookies e sessões foram criados para manter estado."]],e:[["Associe: (a) 53; (b) 67/68; (c) 143; (d) 389; (e) 2049.", "(a) **DNS**. (b) **DHCP** (servidor/cliente). (c) **IMAP**. (d) **LDAP**. (e) **NFS**."], ["Descreva os passos para resolver www.exemplo.com.br quando o resolvedor não tem nada em cache.", "O resolvedor consulta um **servidor raiz**, que indica o servidor do TLD **.br**; este indica o servidor **autoritativo** de exemplo.com.br, que devolve o IP. O resolvedor entrega a resposta ao cliente e a guarda em cache pelo TTL."], ["Um servidor de e-mail do domínio recebe mensagens, mas os usuários querem ler no celular e no computador, vendo as mesmas pastas. Qual protocolo?", "**IMAP**, pois mantém as mensagens e as pastas no servidor, sincronizando entre os dispositivos."], ["Por que usar chaves SSH em vez de senha?", "As chaves não trafegam o segredo pela rede e resistem a força bruta/adivinhação; permitem desabilitar a autenticação por senha, automatizar acessos e revogar chaves individualmente."], ["Em uma VPN entre a matriz e a filial, qual modo e protocolo do IPsec usar, e por quê?", "**Modo túnel com ESP**: o pacote original é encapsulado e cifrado entre os gateways, protegendo o conteúdo e a topologia interna."], ["Qual a diferença entre SFTP e FTPS?", "**SFTP** é um protocolo diferente, que roda sobre **SSH** (porta 22). **FTPS** é o FTP tradicional com **TLS** para cifrar controle e dados."], ["Classifique os códigos: 201, 301, 403, 404, 503.", "201: sucesso (criado). 301: redirecionamento permanente. 403: erro do cliente (proibido). 404: erro do cliente (não encontrado). 503: erro do servidor (indisponível)."], ["Para que servem SPF, DKIM e DMARC?", "Combatem falsificação de e-mail. **SPF** lista os servidores autorizados a enviar pelo domínio; **DKIM** assina digitalmente as mensagens; **DMARC** define a política (aceitar, quarentena, rejeitar) quando SPF/DKIM falham e gera relatórios."]],b:`## Antes de começar
Você já aprendeu como os pacotes viajam. Agora, o que **viaja dentro deles**: os **protocolos de aplicação**, as "línguas" que os programas usam para conversar. Quando você acessa um site, usa e-mail, baixa um arquivo ou acessa um servidor remoto, está usando um desses protocolos.

Esta aula cobre os do edital: **DNS, FTP, NFS, Telnet, SMTP, HTTP, LDAP, DHCP, IPsec, SSH, SNMP e NAT** (alguns já vistos antes; aqui ficam os pontos de prova de cada um).

Ao final você será capaz de:
- dizer a porta e o transporte (TCP/UDP) de cada protocolo;
- explicar o funcionamento do DNS (hierarquia, tipos de registro, resolução);
- descrever o DHCP, o HTTP e o ciclo de e-mail (SMTP, POP3, IMAP);
- diferenciar FTP, SFTP e NFS; Telnet e SSH;
- entender IPsec (AH, ESP, modos transporte e túnel) e VPN.

## 1. Tabela de portas
| protocolo | porta | transporte | função |
|---|---|---|---|
| **HTTP** | 80 | TCP | web |
| **HTTPS** | 443 | TCP | web com TLS |
| **FTP** | **20** (dados) e **21** (controle) | TCP | transferência de arquivos |
| **SSH / SFTP** | 22 | TCP | acesso remoto e arquivos seguros |
| **Telnet** | 23 | TCP | acesso remoto (sem criptografia) |
| **SMTP** | 25 (587 submissão, 465 SMTPS) | TCP | envio de e-mail |
| **DNS** | 53 | **UDP** (consultas) e TCP (transferências de zona e respostas grandes) | nomes |
| **DHCP** | 67 (servidor) e 68 (cliente) | UDP | configuração automática de IP |
| **TFTP** | 69 | UDP | transferência simples |
| **POP3** | 110 (995 seguro) | TCP | receber e-mail |
| **NTP** | 123 | UDP | sincronização de hora |
| **IMAP** | 143 (993 seguro) | TCP | receber e-mail (no servidor) |
| **SNMP** | 161 e 162 (traps) | UDP | gerenciamento de rede |
| **LDAP** | 389 (**LDAPS 636**) | TCP | diretório |
| **SMB/CIFS** | 445 | TCP | compartilhamento Windows |
| **NFS** | 2049 | TCP/UDP | compartilhamento Unix/Linux |
| **RDP** | 3389 | TCP | área de trabalho remota Windows |
| **IPsec (IKE)** | 500 (UDP) e 4500 (NAT-T) | UDP | VPN |

## 2. DNS (Domain Name System)
Traduz **nomes** (www.trf2.jus.br) em **endereços IP**, e vice-versa. É a "lista telefônica" da internet.

### Estrutura hierárquica
    . (raiz)
      br  (domínio de topo, TLD)
        jus.br
          trf2.jus.br   (domínio)
            www.trf2.jus.br   (host)

- **Raiz (.)**, **TLDs** (.com, .org, .br), **domínios** e **subdomínios**. Lê-se da **direita para a esquerda** (do mais genérico ao mais específico).
- Um **FQDN** (nome totalmente qualificado) termina com o ponto da raiz: www.trf2.jus.br.

### Servidores DNS
- **Servidores raiz:** 13 conjuntos (A a M), replicados por anycast.
- **Servidores TLD.**
- **Servidores autoritativos:** guardam os registros **oficiais** de uma zona.
- **Servidores recursivos (resolvedores):** recebem a consulta do cliente e **fazem o trabalho** de perguntar a outros servidores, guardando em **cache**.

### Resolução de um nome (resumo)
1. O cliente pergunta ao **resolvedor** (do provedor, ou 8.8.8.8).
2. Se não estiver no **cache**, o resolvedor pergunta a um servidor **raiz**, que indica o servidor do **TLD** (.br).
3. O TLD indica o servidor **autoritativo** do domínio.
4. O autoritativo devolve o IP; o resolvedor repassa ao cliente e guarda em cache pelo tempo do **TTL**.

**Consulta recursiva** (o cliente pede a resposta final) x **iterativa** (o servidor devolve apenas indicações do próximo a consultar).

### Tipos de registro
| tipo | significado |
|---|---|
| **A** | nome para IPv4 |
| **AAAA** | nome para IPv6 |
| **CNAME** | apelido (alias) de outro nome |
| **MX** | servidor de e-mail do domínio (com prioridade) |
| **NS** | servidores de nomes da zona |
| **PTR** | reverso: IP para nome |
| **SOA** | início de autoridade (dados da zona, serial, TTLs) |
| **TXT** | texto (SPF, DKIM, verificações) |
| **SRV** | localização de serviços (usado pelo Active Directory) |

### Outros pontos
- **Zona:** parte do espaço de nomes administrada por um servidor. **Transferência de zona (AXFR)** replica entre primário e secundário; deve ser restrita.
- **Zona reversa:** in-addr.arpa (IPv4) e ip6.arpa (IPv6).
- **DNSSEC:** assina os registros para garantir **autenticidade e integridade** (contra envenenamento de cache).
- **Ataques:** envenenamento de cache (cache poisoning), amplificação em DDoS.
- Ferramentas: **nslookup**, **dig**, **host**. Servidores: **BIND**, Unbound, Windows DNS.

## 3. DHCP
Entrega **configuração de rede automaticamente** (IP, máscara, gateway, DNS) aos clientes.

**Processo DORA:** **D**iscover (cliente, broadcast, "tem DHCP aí?"), **O**ffer (servidor oferece um IP), **R**equest (cliente aceita), **A**cknowledge (servidor confirma). Usa UDP 67 e 68.
- **Concessão (lease):** o IP é emprestado por tempo limitado; renova-se na metade do prazo (T1 = 50%).
- **Escopo (pool),** **reserva** (IP fixo por MAC), **exclusões**.
- **Relay agent (DHCP relay):** encaminha pedidos broadcast a um servidor em outra rede.
- Risco: **DHCP falso (rogue)**, combatido com **DHCP snooping**.

## 4. HTTP e HTTPS
Protocolo da web, do modelo **requisição-resposta** e **sem estado (stateless)**: cada requisição é independente (por isso se usam **cookies** e **sessões**).

### Requisição
    GET /processos/123 HTTP/1.1
    Host: www.trf2.jus.br
    Accept: application/json

### Resposta
    HTTP/1.1 200 OK
    Content-Type: text/html
    Content-Length: 1250

    <html>...</html>

### Métodos
**GET** (ler), **POST** (criar/enviar), **PUT** (substituir), **PATCH** (alterar parte), **DELETE** (apagar), **HEAD** (só cabeçalhos), **OPTIONS**. **GET, PUT e DELETE são idempotentes**; o POST não é.

### Códigos de status
**1xx** informativo; **2xx** sucesso (200 OK, 201 Created, 204 No Content); **3xx** redirecionamento (301 permanente, 302 temporário, 304 não modificado); **4xx** erro do cliente (400, 401 não autenticado, 403 proibido, 404 não encontrado); **5xx** erro do servidor (500, 502, 503 indisponível).

### Versões
- **HTTP/1.1:** conexões persistentes.
- **HTTP/2:** binário, **multiplexação** de requisições em uma conexão, compressão de cabeçalhos.
- **HTTP/3:** usa **QUIC** sobre **UDP**.
- **HTTPS:** HTTP sobre **TLS**: confidencialidade, integridade e autenticação do servidor.

## 5. Correio eletrônico
- **SMTP:** **envia** e-mails (do cliente ao servidor e entre servidores). Porta 25 (entre servidores) e 587 (envio pelo cliente).
- **POP3:** **baixa** as mensagens para o computador e (normalmente) as **apaga do servidor**. Simples, bom para uma máquina só.
- **IMAP:** mantém as mensagens **no servidor** e **sincroniza** entre vários dispositivos (pastas, marcações).

Percurso: cliente (SMTP) → servidor de saída → (DNS: registro **MX**) → servidor do destinatário → o destinatário lê por **IMAP/POP3**.

### Segurança do e-mail
- **SPF:** quais servidores podem enviar pelo domínio. **DKIM:** assinatura digital das mensagens. **DMARC:** política que combina SPF e DKIM e define o que fazer com falhas. Combatem **spoofing e phishing**.
- Cifragem: **STARTTLS**, S/MIME, PGP.

## 6. Transferência de arquivos
### FTP
- Dois canais: **controle (21)** e **dados (20)**. **Modo ativo** (o servidor abre a conexão de dados ao cliente) e **passivo** (o cliente abre ambas, melhor com firewalls/NAT).
- **Sem criptografia:** usuário e senha em **texto claro**. Alternativas: **FTPS** (FTP + TLS) e **SFTP** (sobre SSH, porta 22; não é "FTP seguro", é outro protocolo).
- **TFTP:** versão mínima, UDP 69, sem autenticação (boot de equipamentos, configurações).

### NFS (Network File System)
Compartilha **sistemas de arquivos** em redes **Unix/Linux**: o cliente **monta** o diretório remoto como se fosse local. Porta 2049. Versão 4 usa só TCP e melhora a segurança. **SMB/CIFS** é o equivalente do mundo Windows (também usado pelo Samba no Linux).

## 7. Acesso remoto: Telnet e SSH
- **Telnet (23):** acesso remoto em modo texto, **sem criptografia**; tudo, inclusive senhas, trafega em claro. **Obsoleto e inseguro.**
- **SSH (22):** acesso remoto **cifrado**. Oferece autenticação por **senha** ou por **chaves públicas/privadas** (mais seguro), **túneis** (port forwarding), **SFTP** e **SCP**. Verifica a identidade do servidor por sua **chave de host**.

    ssh usuario@servidor
    ssh -L 8080:interno:80 usuario@bastiao      # túnel

**Boas práticas:** desabilitar login do root e por senha, usar chaves, trocar a porta ou usar fail2ban, MFA, hosts "bastião".
- **RDP (3389)** é o equivalente gráfico no Windows (proteger com NLA e VPN).

## 8. LDAP, SNMP e NTP
- **LDAP:** consulta e atualização de diretórios (AD, OpenLDAP); porta 389 (**636 LDAPS**).
- **SNMP:** monitoramento de dispositivos; UDP 161/162; v3 com segurança.
- **NTP:** sincroniza os relógios (UDP 123), vital para logs, certificados e Kerberos.

## 9. IPsec e VPN
**IPsec** é um conjunto de protocolos que **protege o tráfego IP na camada 3** (autenticação, integridade, confidencialidade e proteção contra replay).

### Protocolos
- **AH** (Authentication Header, protocolo 51): **integridade e autenticação**, **sem criptografia** do conteúdo.
- **ESP** (Encapsulating Security Payload, protocolo 50): **confidencialidade (cifra)**, mais integridade e autenticação. É o mais usado.
- **IKE** (Internet Key Exchange, UDP 500): **negocia** os algoritmos e **troca as chaves**, criando as **SAs (associações de segurança)**.

### Modos
- **Transporte:** protege apenas a **carga útil** (os dados), mantendo o cabeçalho IP original. Comunicação **host a host**.
- **Túnel:** **encapsula o pacote IP inteiro** em um novo, com novo cabeçalho. Usado em **VPNs site a site** (entre gateways).

### Tipos de VPN
- **Site a site (site-to-site):** liga duas redes (matriz e filial).
- **Acesso remoto (remote access):** usuário individual se conecta à rede da empresa.
- Tecnologias: **IPsec**, **SSL/TLS VPN** (OpenVPN), **WireGuard**, L2TP/IPsec. **PPTP** é inseguro.

## 10. NAT (revisão)
Traduz IPs privados em públicos. **PAT** (muitos para um, pelas portas) é o mais comum. É uma tradução na camada 3/4, **não é um mecanismo de segurança** (embora oculte a rede interna). Pode conflitar com o IPsec (resolvido com **NAT-T**, porta 4500 UDP).

## 11. Erros comuns
1. **Trocar as portas** (SSH 22 e Telnet 23; DNS 53; LDAP 389 e LDAPS 636).
2. **Achar que o DNS usa só UDP** (também TCP para zonas e respostas grandes).
3. **Dizer que SFTP é FTP sobre TLS** (isso é FTPS; o SFTP roda sobre SSH).
4. **Confundir POP3 (baixa e apaga) e IMAP (sincroniza no servidor).**
5. **Achar que o HTTP guarda estado** entre requisições.
6. **Confundir AH (sem cifra) e ESP (com cifra).**
7. **Confundir modo transporte (host a host) e modo túnel (gateways).**
8. **Usar Telnet e FTP em redes reais.**
9. **Pensar que o NAT é um firewall.**

## 12. Resumo
- **Portas:** HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, POP3 110, IMAP 143, SNMP 161/162, LDAP 389, LDAPS 636, NFS 2049, RDP 3389.
- **DNS:** hierarquia raiz, TLD, autoritativo, recursivo; registros A, AAAA, CNAME, MX, NS, PTR, SOA, TXT, SRV; DNSSEC.
- **DHCP:** DORA, lease, relay. **HTTP:** stateless, métodos e códigos 2xx/3xx/4xx/5xx; HTTP/2 multiplexa e HTTP/3 usa QUIC/UDP.
- **E-mail:** SMTP envia; POP3 baixa; IMAP sincroniza; SPF, DKIM e DMARC.
- **FTP** em claro (use SFTP/FTPS); **NFS** monta diretórios Unix; **SSH** substitui o Telnet.
- **IPsec:** AH (integridade), ESP (cifra), IKE (chaves); modos transporte e túnel.`},
"trf28_0":{q:[["Quantos objetivos de governança e gestão tem o COBIT 2019?", ["32", "37", "40"], 2, "São 40, distribuídos em 5 domínios (5 + 14 + 11 + 6 + 4)."], ["Qual domínio do COBIT 2019 trata da governança, e não da gestão?", ["EDM", "APO", "DSS"], 0, "EDM (Avaliar, Dirigir e Monitorar). Os demais são de gestão."], ["Qual domínio inclui a gestão de incidentes, problemas e continuidade?", ["APO", "BAI", "DSS"], 2, "DSS (Entregar, Serviços e Suporte)."], ["A sigla APO significa:", ["Align, Plan and Organise", "Assess, Perform and Operate", "Acquire, Plan and Optimise"], 0, "Alinhar, Planejar e Organizar."], ["Quantos componentes tem o sistema de governança do COBIT 2019?", ["5", "7", "11"], 1, "Processos, estruturas, princípios e políticas, informação, cultura, pessoas e serviços/infraestrutura/aplicações."], ["A escala de níveis de capacidade de um processo no COBIT 2019 vai de:", ["0 a 5", "1 a 10", "1 a 5"], 0, "De 0 (incompleto) a 5 (otimizado), inspirada no CMMI."], ["Qual princípio afirma que governança e gestão são atividades diferentes?", ["Governança dinâmica", "Governança distinta da gestão", "Abordagem holística"], 1, "É um dos seis princípios do sistema de governança."], ["O que são os fatores de projeto (design factors)?", ["Aspectos que ajudam a personalizar o sistema de governança conforme a organização", "Os 40 objetivos", "Os níveis de capacidade"], 0, "São 11 fatores, como estratégia, perfil de risco, conformidade e papel da TI."], ["O nível 3 de capacidade (Estabelecido) indica que o processo:", ["Existe apenas informalmente", "É definido e segue um processo padrão da organização", "É medido quantitativamente"], 1, "O 1 é executado, o 2 gerenciado, o 3 estabelecido, o 4 previsível e o 5 otimizado."], ["Qual framework é mais voltado à gestão de serviços de TI e complementa o COBIT?", ["ITIL", "TOGAF", "ISO 14001"], 0, "O ITIL detalha o como de processos de serviço."]],e:[["Classifique cada objetivo no domínio correto: (a) APO13 gerenciar segurança; (b) DSS03 gerenciar problemas; (c) EDM03 assegurar otimização de risco; (d) MEA03 conformidade externa; (e) BAI06 gerenciar mudanças.", "(a) **APO** (planejar/organizar). (b) **DSS** (operar e suportar). (c) **EDM** (governança). (d) **MEA** (monitorar). (e) **BAI** (construir e implementar)."], ["Some os objetivos dos cinco domínios e mostre que o total é 40.", "EDM 5 + APO 14 + BAI 11 + DSS 6 + MEA 4 = **40**."], ["Explique a diferença entre governança e gestão com um exemplo de um tribunal.", "**Governança:** a alta administração e o comitê de TI definem que a prioridade é o processo eletrônico estável e seguro e cobram indicadores. **Gestão:** a área de TI planeja a equipe, compra servidores, implanta o sistema e opera o suporte para cumprir essa direção."], ["Monte uma cascata de metas para o objetivo 'aumentar a transparência do tribunal'.", "Necessidade das partes interessadas: transparência. Meta corporativa: ampliar o acesso à informação. Meta de alinhamento de I&T: dados e serviços públicos confiáveis e disponíveis. Objetivos de governança/gestão: por exemplo, APO14 (dados), DSS01 (operações), APO13 e DSS05 (segurança), MEA03 (conformidade)."], ["Um processo é executado com sucesso, mas depende da experiência de cada pessoa, sem documentação. Qual o nível de capacidade provável?", "**Nível 1 (Executado)**: atinge sua finalidade, de forma informal. Para chegar ao nível 2 seria preciso planejar e monitorar."], ["Cite quatro dos sete componentes do sistema de governança e um exemplo de cada.", "Por exemplo: **processos** (gestão de incidentes), **estruturas organizacionais** (comitê de TI), **políticas** (política de segurança), **informação** (indicadores), cultura, pessoas ou serviços e infraestrutura (sistema de processo eletrônico)."], ["Por que o COBIT é descrito como 'adaptável'?", "Porque os **fatores de projeto** (porte, risco, conformidade, papel da TI, etc.) orientam quais objetivos priorizar e em qual profundidade, em vez de impor um conjunto único a todas as organizações."], ["Como o COBIT e o ITIL se complementam?", "O COBIT define **o quê** governar e gerir e os objetivos de controle (visão corporativa). O ITIL oferece práticas detalhadas de **como** gerir serviços (incidentes, mudanças, nível de serviço), apoiando domínios como DSS e BAI."]],b:`## Antes de começar
Imagine um tribunal que investe milhões em sistemas, mas ninguém sabe se esses sistemas realmente ajudam a entregar justiça mais rápido, se estão seguros, se o dinheiro é bem gasto. Quem decide as prioridades da TI? Como saber se ela está funcionando bem? Essas perguntas são de **governança de TI**.

**Analogia: a empresa de ônibus.** A **governança** é o conselho que decide **para onde a empresa vai**, quais rotas valem a pena e cobra resultados. A **gestão** é o gerente de operações, que **organiza os motoristas, a manutenção e o combustível** para cumprir a direção definida. Governança **direciona e supervisiona**; gestão **planeja e executa**.

O **COBIT 2019** (Control Objectives for Information and Related Technologies, da **ISACA**) é o framework mais conhecido de governança e gestão de TI corporativa.

Ao final você será capaz de:
- diferenciar governança e gestão e explicar o que é o COBIT;
- citar os princípios do sistema de governança e do framework;
- descrever os 5 domínios e os 40 objetivos de governança e gestão (e exemplos);
- explicar a cascata de metas, fatores de projeto e os 7 componentes;
- interpretar os níveis de capacidade (0 a 5) e a relação com o CMMI;
- relacionar o COBIT com ITIL, ISO 27001, PMBOK e a governança no setor público.

## 1. Governança de TI e governança corporativa
**Governança corporativa** cuida de como a organização é dirigida e controlada. **Governança de TI** é a parte que garante que a TI **gere valor ao negócio**, com **riscos controlados** e **recursos bem aplicados**.

### Áreas-foco clássicas da governança de TI
1. **Alinhamento estratégico** da TI com o negócio.
2. **Entrega de valor.**
3. **Gestão de riscos.**
4. **Gestão de recursos** (pessoas, infraestrutura, informação).
5. **Medição de desempenho.**

### Governança x gestão (muito cobrado)
| | governança | gestão |
|---|---|---|
| papel | **avaliar, dirigir e monitorar** | **planejar, construir, executar e monitorar** |
| quem | conselho, alta direção | gestores, equipes |
| foco | decidir **o que** e **por que** | executar **como** |
| COBIT | domínio **EDM** | domínios **APO, BAI, DSS, MEA** |

## 2. O que é o COBIT 2019
- Framework de **governança e gestão da informação e tecnologia (I&T) corporativa**; "corporativa" porque abrange **toda** a tecnologia e informação usadas pela organização, e não só o departamento de TI.
- Evolução do COBIT 5 (2012) e anteriores. Criado pela **ISACA**.
- **Genérico e adaptável:** serve a qualquer porte e setor, inclusive o público.
- Dá **objetivos de controle** e **orientações**, mas **não** diz **como** implementar cada coisa em detalhe; combina com outros padrões (ITIL, ISO 27001, PMBOK).

## 3. Princípios
### Seis princípios do sistema de governança
1. **Fornecer valor às partes interessadas** (stakeholders).
2. **Abordagem holística:** vários componentes trabalhando juntos.
3. **Sistema de governança dinâmico:** adapta-se a mudanças.
4. **Governança distinta da gestão.**
5. **Adaptada às necessidades da organização** (personalizada).
6. **Sistema de governança fim a fim (end-to-end).**

### Três princípios do framework de governança
1. **Baseado em um modelo conceitual.**
2. **Aberto e flexível.**
3. **Alinhado aos principais padrões** do mercado.

## 4. A estrutura: domínios e objetivos
O COBIT 2019 tem **40 objetivos de governança e gestão**, organizados em **5 domínios**:

| domínio | significado | tipo | nº de objetivos |
|---|---|---|---|
| **EDM** | **E**valuate, **D**irect and **M**onitor (Avaliar, Dirigir e Monitorar) | **governança** | 5 |
| **APO** | **A**lign, **P**lan and **O**rganise (Alinhar, Planejar e Organizar) | gestão | 14 |
| **BAI** | **B**uild, **A**cquire and **I**mplement (Construir, Adquirir e Implementar) | gestão | 11 |
| **DSS** | **D**eliver, **S**ervice and **S**upport (Entregar, Serviços e Suporte) | gestão | 6 |
| **MEA** | **M**onitor, **E**valuate and **A**ssess (Monitorar, Avaliar e Analisar) | gestão | 4 |

Soma: 5 + 14 + 11 + 6 + 4 = **40**.

### Exemplos de objetivos por domínio
- **EDM:** EDM01 governança assegurada; EDM02 entrega de benefícios; **EDM03 otimização de risco**; EDM04 otimização de recursos; EDM05 engajamento das partes interessadas.
- **APO:** APO01 gestão do framework de I&T; **APO02 estratégia**; APO03 arquitetura corporativa; **APO07 recursos humanos**; APO09 acordos de serviço; APO10 fornecedores; **APO12 riscos**; **APO13 segurança**; APO14 dados gerenciados.
- **BAI:** BAI01 **programas**; BAI02 requisitos; BAI03 soluções; BAI06 **mudanças de TI**; BAI09 **ativos**; BAI10 **configuração**; BAI11 **projetos**.
- **DSS:** DSS01 operações; **DSS02 requisições e incidentes**; **DSS03 problemas**; **DSS04 continuidade**; **DSS05 segurança**; DSS06 controles de processos de negócio.
- **MEA:** MEA01 monitoramento de desempenho; MEA02 sistema de controle interno; MEA03 conformidade com requisitos externos; MEA04 **garantia** (assurance).

**Macete de leitura:** a sigla indica o **momento** do ciclo: EDM = decide e supervisiona; APO = planeja; BAI = constrói; DSS = opera e suporta; MEA = mede e verifica.

## 5. Cascata de metas (goals cascade)
Liga as **necessidades das partes interessadas** às ações de TI:

    Direcionadores e necessidades das partes interessadas
              |
    Metas corporativas (enterprise goals)
              |
    Metas de alinhamento (alignment goals) de I&T
              |
    Metas de governança e gestão (os 40 objetivos)

Exemplo: o tribunal quer **reduzir o tempo de tramitação** (meta corporativa). A meta de alinhamento é **sistemas de processo eletrônico disponíveis e ágeis**. Os objetivos relevantes: DSS (disponibilidade), BAI (entrega de soluções), APO (arquitetura) etc.

## 6. Os sete componentes do sistema de governança
Para atingir cada objetivo, o COBIT considera **sete tipos de componentes**:
1. **Processos.**
2. **Estruturas organizacionais.**
3. **Princípios, políticas e frameworks.**
4. **Informação.**
5. **Cultura, ética e comportamento.**
6. **Pessoas, habilidades e competências.**
7. **Serviços, infraestrutura e aplicações.**

**Analogia: o bolo.** Não adianta ter só a receita (processos): precisa dos ingredientes (informação), do cozinheiro (pessoas), do forno (infraestrutura), da cozinha (estrutura) e das regras de higiene (políticas e cultura).

## 7. Fatores de projeto (design factors)
Para **personalizar** o sistema de governança, o COBIT 2019 considera **11 fatores de projeto**, como: estratégia da empresa, metas corporativas, **perfil de risco**, **requisitos de conformidade**, **papel da TI**, **modelo de fornecimento de TI**, **método de implementação (ágil, DevOps, tradicional)**, tamanho da empresa, estratégia de adoção de tecnologias, cenário de ameaças. Cada um indica **quais objetivos priorizar**. Daí o princípio "adaptado às necessidades".

## 8. Gerenciamento de desempenho: níveis de capacidade
O COBIT 2019 usa um esquema **inspirado no CMMI** para avaliar a **capacidade dos processos**, de **0 a 5**:

| nível | nome | significado |
|---|---|---|
| **0** | Incompleto | o processo não existe ou não alcança sua finalidade |
| **1** | Executado | o processo atinge sua finalidade, mas de forma informal |
| **2** | Gerenciado | planejado, monitorado e ajustado |
| **3** | Estabelecido | definido, com padrões e uso de um processo padrão |
| **4** | Previsível | opera dentro de limites, medido quantitativamente |
| **5** | Otimizado | melhoria contínua e inovação |

- A **maturidade** (do COBIT 5/CMMI, aplicada ao conjunto) difere da **capacidade** (aplicada a **cada processo**), que é o foco do COBIT 2019.
- Também há avaliação de **maturidade** por **foco de área** (segurança, DevOps, riscos).
- **Foco de área (focus area):** assuntos específicos, como **segurança da informação, DevOps, riscos, pequenas e médias empresas**.

## 9. Relação com outros frameworks
| framework | foco | relação com o COBIT |
|---|---|---|
| **ITIL** | gestão de serviços de TI | detalha o **como** de DSS/BAI |
| **ISO/IEC 27001/27002** | segurança da informação | detalha APO13 e DSS05 |
| **PMBOK / PRINCE2** | gerenciamento de projetos | apoia BAI01 e BAI11 |
| **CMMI** | maturidade de processos | base dos níveis de capacidade |
| **TOGAF** | arquitetura corporativa | apoia APO03 |
| **ISO/IEC 38500** | governança de TI | princípios de governança (responsabilidade, estratégia, aquisição, desempenho, conformidade, comportamento humano) |

## 10. Governança de TI no setor público
No Judiciário, a governança é orientada por normativos do **CNJ** (Estratégia Nacional do Poder Judiciário, **Resolução CNJ 370/2021: Estratégia Nacional de TIC do Poder Judiciário, ENTIC-JUD**), com **comitês de governança de TIC**, **PETIC** (Plano Estratégico de TIC), **PDTIC** (Plano Diretor de TIC), gestão de riscos, de contratações e de segurança. Também há referências do **TCU** (Acórdãos de governança de TI) e da **IN SGD/ME** (contratações de TIC no executivo federal). O COBIT é uma das **referências** possíveis para estruturar isso.

## 11. Erros comuns
1. **Confundir governança com gestão** (EDM é governança; os outros quatro domínios são gestão).
2. **Errar o número de objetivos** (40) e de domínios (5).
3. **Trocar as siglas** dos domínios (APO planeja; BAI constrói; DSS entrega; MEA monitora).
4. **Achar que o COBIT diz como implementar** em detalhes técnicos.
5. **Achar que é só para o departamento de TI.**
6. **Confundir níveis de capacidade (0 a 5) com os níveis de maturidade antigos.**
7. **Esquecer que o COBIT 2019 é personalizável pelos fatores de projeto.**

## 12. Resumo
- **Governança** (avaliar, dirigir e monitorar) x **gestão** (planejar, construir, executar, monitorar).
- **COBIT 2019 (ISACA):** framework de governança e gestão de I&T corporativa; **6 princípios** do sistema e **3** do framework.
- **5 domínios e 40 objetivos:** **EDM** (5, governança), **APO** (14), **BAI** (11), **DSS** (6), **MEA** (4).
- **Cascata de metas:** necessidades das partes interessadas, metas corporativas, metas de alinhamento, objetivos.
- **7 componentes:** processos, estruturas organizacionais, políticas, informação, cultura, pessoas e serviços/infraestrutura/aplicações.
- **11 fatores de projeto** para personalizar; **níveis de capacidade 0 a 5** (inspirados no CMMI).
- Combina-se com ITIL, ISO 27001, PMBOK, CMMI e, no Judiciário, com os normativos do CNJ.`},
"trf28_1":{q:[["Quantos processos tem o PMBOK 6ª edição?", ["47", "49", "42"], 1, "São 49 processos, 5 grupos e 10 áreas de conhecimento."], ["Qual documento autoriza formalmente o projeto?", ["Plano de gerenciamento", "Termo de abertura (project charter)", "EAP"], 1, "É emitido pelo patrocinador, nomeia o gerente e dá autoridade para usar recursos."], ["Qual a fórmula do índice de desempenho de custos (CPI)?", ["EV / AC", "EV / PV", "AC / EV"], 0, "CPI = valor agregado / custo real. O SPI é EV/PV."], ["Um CPI menor que 1 indica:", ["Projeto abaixo do orçamento", "Projeto acima do orçamento (gastando mais que o previsto)", "Projeto adiantado"], 1, "CPI < 1: para cada real gasto, agregou-se menos de um real de valor."], ["O caminho crítico é:", ["A sequência mais curta de atividades", "A sequência mais longa de atividades dependentes, com folga zero", "O caminho de menor custo"], 1, "Define a menor duração possível do projeto."], ["Qual a estimativa PERT para O = 4, M = 6, P = 14?", ["6", "7", "8"], 1, "(4 + 4x6 + 14)/6 = 42/6 = 7."], ["Qual resposta a um risco negativo consiste em adquirir um seguro?", ["Mitigar", "Transferir", "Evitar"], 1, "A transferência passa o impacto financeiro a um terceiro."], ["Qual estrutura organizacional dá MAIOR autoridade ao gerente de projetos?", ["Funcional", "Matricial fraca", "Projetizada"], 2, "Na projetizada, as equipes são dedicadas ao projeto."], ["Quantos canais de comunicação existem entre 6 pessoas?", ["12", "15", "30"], 1, "n(n-1)/2 = 6 x 5 / 2 = 15."], ["O que é a EAP (WBS)?", ["Decomposição hierárquica das entregas do projeto", "Cronograma detalhado", "Lista de riscos"], 0, "Parte das entregas até os pacotes de trabalho. Segue a regra dos 100%."]],e:[["BAC = 200.000; PV = 80.000; EV = 90.000; AC = 100.000. Calcule CV, SV, CPI, SPI e EAC.", "CV = 90.000 - 100.000 = **-10.000**. SV = 90.000 - 80.000 = **+10.000** (adiantado). CPI = 90/100 = **0,90**. SPI = 90/80 = **1,125**. EAC = 200.000/0,90 ≈ **222.222**."], ["Atividades: A (2 dias) precede B (5) e C (3); B e C precedem D (4). Qual o caminho crítico e a duração do projeto?", "A-B-D = 2+5+4 = **11 dias** (crítico). A-C-D = 2+3+4 = 9. A atividade C tem folga de **2 dias**."], ["Calcule a estimativa PERT e o desvio-padrão para O = 10, M = 16, P = 28.", "PERT = (10 + 4x16 + 28)/6 = 102/6 = **17**. Desvio = (28 - 10)/6 = **3**."], ["Um risco tem 20% de chance e impacto de R$ 80.000. Calcule o VME e diga qual reserva o cobre.", "VME = 0,2 x 80.000 = **R$ 16.000** (negativo se for ameaça). Entra na **reserva de contingência**, pois é um risco identificado."], ["Classifique cada ação como crashing ou fast tracking: (a) alocar mais pessoas à atividade crítica; (b) começar o teste antes de o desenvolvimento terminar.", "(a) **Crashing** (mais recursos, mais custo). (b) **Fast tracking** (paralelismo, mais risco de retrabalho)."], ["Explique a diferença entre 'validar o escopo' e 'controlar a qualidade'.", "**Validar o escopo** é a **aceitação formal das entregas pelo cliente/patrocinador**. **Controlar a qualidade** verifica internamente se as entregas atendem aos requisitos de qualidade, e costuma ocorrer antes."], ["Em uma matriz poder x interesse, que estratégia usar para uma parte com alto poder e baixo interesse?", "**Manter satisfeita**: informar o suficiente para não gerar oposição, sem sobrecarregá-la."], ["Qual tipo de contrato é adequado quando o escopo está muito bem definido e se quer transferir o risco ao fornecedor?", "**Preço fixo**, pois o risco de custo fica com o vendedor. Quando o escopo é incerto, prefere-se custo reembolsável ou tempo e material."], ["Associe cada grupo de processos a um exemplo: Iniciação, Planejamento, Execução, Monitoramento e controle, Encerramento.", "Iniciação: desenvolver o termo de abertura. Planejamento: criar a EAP. Execução: gerenciar a equipe. Monitoramento e controle: controlar o cronograma. Encerramento: encerrar o projeto ou fase."]],b:`## Antes de começar
Construir um prédio, desenvolver um sistema, implantar um novo processo no tribunal: tudo isso é **projeto**. E projetos têm um destino comum de fracasso: estourar o prazo, o orçamento ou entregar algo diferente do combinado. O **gerenciamento de projetos** existe para evitar isso. O **PMBOK** (Project Management Body of Knowledge) é o guia do **PMI** (Project Management Institute) que reúne as boas práticas. O edital cita a **6ª edição**, com **49 processos**, **5 grupos** e **10 áreas de conhecimento**.

Ao final você será capaz de:
- definir projeto, programa, portfólio, operação e escritório de projetos (PMO);
- identificar os 5 grupos de processos e as 10 áreas de conhecimento;
- descrever os principais documentos e artefatos (termo de abertura, EAP, cronograma);
- calcular PERT, caminho crítico e indicadores de valor agregado (EVM);
- tratar riscos, qualidade, comunicação e partes interessadas;
- reconhecer as estruturas organizacionais e as práticas ágeis no PMBOK.

## 1. Conceitos fundamentais
### Projeto
Esforço **temporário** para criar um **produto, serviço ou resultado único**.
- **Temporário:** tem começo e fim definidos.
- **Único:** resulta em algo diferente do que já existe.
- **Elaboração progressiva:** os detalhes surgem à medida que o projeto avança.

### Operação x projeto
**Operações** são atividades **contínuas e repetitivas** (atendimento diário do suporte). **Projetos** são temporários e únicos (implantar um novo sistema de suporte).

### Programa e portfólio
- **Programa:** grupo de **projetos relacionados** gerenciados de forma coordenada para obter benefícios que não se teriam isoladamente.
- **Portfólio:** conjunto de projetos, programas e operações agrupados para atingir **objetivos estratégicos**.
- **Gerente de projetos:** pessoa responsável por **atingir os objetivos do projeto**. **PMO** (Project Management Office, escritório de projetos): estrutura que **padroniza** a governança de projetos (tipos: de apoio, de controle e diretivo).

### Restrições (as "triplas restrições" ampliadas)
Escopo, **cronograma (prazo)**, **custo**, **qualidade**, **recursos** e **riscos**. Mudar uma delas afeta as outras.

### Partes interessadas (stakeholders)
Pessoas ou organizações que **afetam ou são afetadas** pelo projeto: patrocinador, cliente, equipe, gerentes funcionais, fornecedores.

## 2. Ambiente do projeto
- **Fatores ambientais da empresa (EEF):** condições **externas ao controle da equipe** que influenciam: cultura, regulamentos, infraestrutura, condições de mercado.
- **Ativos de processos organizacionais (OPA):** **processos, políticas, procedimentos e bases de conhecimento** da própria organização (modelos, lições aprendidas, histórico).

### Estruturas organizacionais
| estrutura | autoridade do gerente de projetos | característica |
|---|---|---|
| **Funcional** | **mínima** | equipes por especialidade; o gerente funcional manda |
| **Matricial fraca** | baixa | o gerente de projetos é mais um coordenador |
| **Matricial balanceada** | moderada | autoridade dividida |
| **Matricial forte** | **alta** | gerente de projetos com mais poder |
| **Projetizada** | **máxima** (quase total) | equipe dedicada ao projeto |

### Ciclo de vida
- **Ciclo de vida do projeto:** fases do início ao fim (Início, Organização e preparação, Execução, Encerramento).
- **Ciclo de vida do produto.** Abordagens: **preditiva (cascata)**, **iterativa**, **incremental**, **adaptativa/ágil** e **híbrida**.
- O custo de mudanças **cresce** ao longo do projeto, e a influência das partes interessadas **diminui**.

## 3. Os 5 grupos de processos
Os 49 processos se organizam em 5 grupos (**não são fases**; ocorrem de forma sobreposta):

| grupo | objetivo | nº de processos |
|---|---|---|
| **Iniciação** | autorizar o projeto/fase | 2 |
| **Planejamento** | definir escopo, objetivos e plano de ação | 24 |
| **Execução** | realizar o trabalho do plano | 10 |
| **Monitoramento e controle** | acompanhar, medir e corrigir | 12 |
| **Encerramento** | concluir formalmente | 1 |

Soma: 2 + 24 + 10 + 12 + 1 = **49**.

## 4. As 10 áreas de conhecimento
| # | área | foco | nº de processos |
|---|---|---|---|
| 4 | **Integração** | coordenar todas as áreas | 7 |
| 5 | **Escopo** | o que está e o que não está no projeto | 6 |
| 6 | **Cronograma** | prazos | 6 |
| 7 | **Custos** | orçamento | 4 |
| 8 | **Qualidade** | atender requisitos | 3 |
| 9 | **Recursos** | equipe e materiais | 6 |
| 10 | **Comunicações** | informação certa, para a pessoa certa | 3 |
| 11 | **Riscos** | ameaças e oportunidades | 7 |
| 12 | **Aquisições** | contratos e fornecedores | 3 |
| 13 | **Partes interessadas** | engajamento | 4 |

Soma: 7+6+6+4+3+6+3+7+3+4 = **49**.

(Observação: no PMBOK 6, "Recursos" substituiu "Recursos Humanos" da 5ª edição, e o gerenciamento de recursos passou a incluir recursos físicos.)

## 5. Integração
- **Desenvolver o termo de abertura do projeto (TAP, project charter):** **autoriza formalmente** o projeto e dá ao gerente a autoridade para usar recursos. Contém objetivos, justificativa, requisitos de alto nível, riscos iniciais, marcos e orçamento resumido. É emitido pelo **patrocinador**. (Está na **iniciação**.)
- **Desenvolver o plano de gerenciamento do projeto:** reúne os planos auxiliares (escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições, partes interessadas) e as **linhas de base** (escopo, cronograma, custos).
- **Orientar e gerenciar o trabalho do projeto.** **Gerenciar o conhecimento do projeto.**
- **Monitorar e controlar o trabalho.**
- **Realizar o controle integrado de mudanças:** toda mudança passa pelo **comitê de controle de mudanças (CCB)**.
- **Encerrar o projeto ou fase.**

## 6. Escopo
- **Escopo do produto:** características do produto. **Escopo do projeto:** o trabalho necessário para entregá-lo.
- **Coletar requisitos** (entrevistas, workshops, protótipos, questionários); **Definir o escopo** (a **declaração do escopo**); **Criar a EAP**.
- **EAP (Estrutura Analítica do Projeto, WBS):** decomposição **hierárquica** das entregas em partes menores gerenciáveis, até o **pacote de trabalho**. Focada em **entregas**, e não em atividades. **Regra dos 100%:** a EAP inclui todo o trabalho, e só ele.
- **Linha de base do escopo** = declaração do escopo + EAP + dicionário da EAP.
- **Validar o escopo:** o **cliente aceita formalmente** as entregas. **Controlar o escopo.** **Gold plating:** adicionar extras não pedidos (prática ruim).
- Diferença: **validar** (aceitação do cliente) x **controlar a qualidade** (verificar se atende aos requisitos).

## 7. Cronograma
Processos: planejar; **definir as atividades**; **sequenciar**; **estimar as durações**; **desenvolver** o cronograma; **controlar**.

### Dependências
**Término-início (TI/FS):** a mais comum. **Início-início (II/SS), término-término (TT/FF), início-término (IT/SF)**. **Antecipação (lead)** adianta e **atraso (lag)** retarda o sucessor.

### Técnicas de estimativa
- **Análoga:** baseada em projetos semelhantes (rápida, menos precisa).
- **Paramétrica:** usa relação estatística (custo por metro quadrado).
- **Ascendente (bottom-up):** soma das estimativas das partes (precisa e trabalhosa).
- **Três pontos (PERT):** considera **otimista (O)**, **mais provável (M)** e **pessimista (P)**:
  - **Estimativa PERT = (O + 4M + P) / 6**
  - **Desvio-padrão = (P - O) / 6**

**Exemplo:** O = 6, M = 9, P = 18 dias. PERT = (6 + 4·9 + 18)/6 = 60/6 = **10 dias**. Desvio = (18-6)/6 = **2 dias**.

### Caminho crítico (CPM)
É a **sequência mais longa** de atividades dependentes; define a **menor duração possível** do projeto. Atividades nele têm **folga zero**; atrasar uma delas **atrasa o projeto**.
- **Folga total:** quanto uma atividade pode atrasar sem atrasar o projeto = **TF = LS - ES** (ou LF - EF).
- **Folga livre:** sem atrasar o início do sucessor.
- Cálculo: **passagem para frente** (ES e EF) e **para trás** (LS e LF).
- **Compressão do cronograma:** **crashing** (mais recursos, **aumenta custo**) e **fast tracking** (fazer em paralelo o que era em sequência, **aumenta risco**).
- **Nivelamento de recursos** pode alterar o caminho crítico.
- Ferramentas: **diagrama de rede**, **Gantt**, marcos.

### Exemplo
Atividades: A (3 dias), depois B (4) e C (2) em paralelo, ambas seguidas de D (5).
- Caminho A-B-D = 3 + 4 + 5 = **12**. Caminho A-C-D = 3 + 2 + 5 = 10.
- **Caminho crítico: A-B-D (12 dias)**; a atividade C tem folga de **2 dias**.

## 8. Custos e valor agregado (EVM)
Processos: planejar; **estimar os custos**; **determinar o orçamento** (a **linha de base de custos**); **controlar os custos**.

### Termos
- **BAC** (Orçamento no Término): orçamento total.
- **PV** (Valor Planejado): quanto **deveria** ter sido feito até hoje (em valor).
- **EV** (Valor Agregado): valor do trabalho **realmente concluído**.
- **AC** (Custo Real): quanto **realmente se gastou**.

### Fórmulas
| indicador | fórmula | interpretação |
|---|---|---|
| **CV** variação de custos | **EV - AC** | negativo: acima do orçamento |
| **SV** variação de prazo | **EV - PV** | negativo: atrasado |
| **CPI** índice de custos | **EV / AC** | < 1: gastando demais |
| **SPI** índice de prazo | **EV / PV** | < 1: atrasado |
| **EAC** estimativa no término | **BAC / CPI** | projeção do custo final (se o desempenho de custo se mantiver) |
| **ETC** estimativa para terminar | **EAC - AC** | quanto ainda falta gastar |
| **VAC** variação no término | **BAC - EAC** | |
| **TCPI** | (BAC - EV) / (BAC - AC) | desempenho necessário para cumprir o orçamento |

**Macete:** em CV e SV, **EV vem primeiro** (EV menos o outro). Nos índices, **EV é o numerador**.

### Exemplo
BAC = 100.000. Hoje: PV = 40.000; EV = 30.000; AC = 45.000.
- CV = 30.000 - 45.000 = **-15.000** (estourando o orçamento).
- SV = 30.000 - 40.000 = **-10.000** (atrasado).
- CPI = 30.000 / 45.000 = **0,67**; SPI = 30.000 / 40.000 = **0,75**.
- EAC = 100.000 / 0,67 = **150.000** (aprox.). ETC = 150.000 - 45.000 = **105.000**.

## 9. Qualidade
- **Planejar, gerenciar e controlar a qualidade.**
- **Qualidade** = grau em que as características atendem aos **requisitos**. **Prevenção** é preferível à inspeção. 
- Ferramentas: **diagrama de causa e efeito (Ishikawa/espinha de peixe)**, **gráfico de Pareto** (regra 80/20), **histograma**, **gráficos de controle**, **diagrama de dispersão**, **folha de verificação**, **auditorias**, **benchmarking**, **custo da qualidade (conformidade e não conformidade)**.
- **PDCA** (Plan-Do-Check-Act) e melhoria contínua; Six Sigma.

## 10. Recursos
- **Planejar o gerenciamento dos recursos;** estimar; **adquirir; desenvolver** a equipe; **gerenciar** a equipe; **controlar** os recursos.
- **Matriz de responsabilidades (RAM/RACI):** **R**esponsible (executa), **A**ccountable (responde/aprova; um só por tarefa), **C**onsulted (consultado), **I**nformed (informado).
- **Estágios de formação de equipe (Tuckman):** formação (forming), tempestade (storming), normatização (norming), desempenho (performing) e dispersão (adjourning).
- **Liderança e motivação:** teorias de **Maslow** (hierarquia de necessidades), **Herzberg** (fatores higiênicos e motivacionais), **McGregor** (Teoria X e Y), **Vroom** (expectativa).
- **Resolução de conflitos:** **colaborar/resolver o problema** (melhor), comprometer, forçar, suavizar/acomodar, **evitar**.

## 11. Comunicações
- Planejar, **gerenciar** e **monitorar** as comunicações.
- **Canais de comunicação** com **n** pessoas: **n(n-1)/2**. Com 6 pessoas: 15 canais. Adicionar pessoas aumenta muito a complexidade.
- Comunicação: **formal/informal**, **escrita/verbal**, **push** (enviada), **pull** (buscada), **interativa**.
- **Modelo básico:** emissor, mensagem codificada, canal, receptor, retorno; o **ruído** atrapalha.

## 12. Riscos
**Risco:** evento ou condição **incerta** que, se ocorrer, tem efeito **positivo (oportunidade)** ou **negativo (ameaça)** nos objetivos.

Processos: **planejar o gerenciamento**; **identificar**; **análise qualitativa**; **análise quantitativa**; **planejar as respostas**; **implementar as respostas**; **monitorar**.

- **Registro dos riscos:** lista com descrição, probabilidade, impacto, resposta, responsável.
- **Análise qualitativa:** **matriz de probabilidade e impacto**, classifica prioridade.
- **Análise quantitativa:** **valor monetário esperado (VME/EMV) = probabilidade x impacto**; simulação de **Monte Carlo**; árvore de decisão.
- **Respostas a ameaças:** **evitar**, **transferir** (seguro, contratos), **mitigar**, **aceitar** (passiva ou ativa, com **reserva de contingência**), **escalar**.
- **Respostas a oportunidades:** **explorar**, **compartilhar**, **melhorar (aumentar)**, **aceitar**, **escalar**.
- **Risco residual** (resta após a resposta) e **risco secundário** (surge da resposta).
- **Reserva de contingência** (para riscos **conhecidos**, "known unknowns") x **reserva gerencial** (para riscos **desconhecidos**, fora da linha de base).

**Exemplo de VME:** 30% de chance de um atraso que custa R$ 50.000: VME = 0,3 x (-50.000) = **-15.000**.

## 13. Aquisições
Planejar, **conduzir** (selecionar fornecedor) e **controlar** as aquisições. Tipos de contrato:
- **Preço fixo (fixed price):** o **risco é do vendedor**; escopo bem definido.
- **Custo reembolsável (cost plus):** o comprador paga os custos mais um lucro; **risco do comprador**; escopo incerto.
- **Tempo e material (T&M):** híbrido, com preço por hora.
Documentos: **RFP**, RFQ, RFI; **Termo de referência / edital**; **declaração do trabalho (SOW)**. No setor público brasileiro, a **Lei 14.133/2021** disciplina licitações.

## 14. Partes interessadas
**Identificar** as partes interessadas; **planejar o engajamento**; **gerenciar** o engajamento; **monitorar**.
- **Matriz poder x interesse:** alto poder/alto interesse (**gerenciar de perto**), alto poder/baixo interesse (**manter satisfeito**), baixo poder/alto interesse (**manter informado**), baixo/baixo (**monitorar**).
- **Registro das partes interessadas.** **Nível de engajamento:** desconhecedor, resistente, neutro, apoiador, líder.

## 15. Encerramento
**Encerrar o projeto ou fase:** obter aceitação final, **lições aprendidas**, arquivar documentos, liberar recursos, encerrar contratos (**encerrar as aquisições**), entregar o produto.

## 16. Métodos ágeis e o PMBOK
O PMBOK 6 reconhece **abordagens adaptativas/ágeis**, e o PMI criou o **Guia Ágil**. No Scrum: papéis (Product Owner, Scrum Master, Time de Desenvolvimento), eventos (Sprint, Planejamento, Reunião Diária, Revisão e Retrospectiva), artefatos (Backlog do Produto, Backlog da Sprint, Incremento). (Veja a aula de metodologias.) O PMBOK 7 (2021) passou a ser orientado a **princípios e domínios de desempenho**, mas **o edital cita a 6ª edição**.

## 17. Erros comuns
1. **Chamar grupos de processos de "fases".**
2. **Esquecer que o termo de abertura autoriza o projeto** e o gerente.
3. **Confundir validar escopo (aceitação do cliente) com controlar a qualidade.**
4. **Trocar a ordem em CV e SV** (é EV menos o outro).
5. **Esquecer que CPI e SPI maiores que 1 são bons.**
6. **Confundir crashing (mais recursos, mais custo) e fast tracking (paralelismo, mais risco).**
7. **Dizer que o caminho crítico é o mais curto** (é o mais longo).
8. **Esquecer que riscos podem ser oportunidades.**
9. **Confundir risco (incerto) com problema (já ocorreu).**
10. **Errar o número de processos** (49) e das áreas (10).

## 18. Resumo
- **Projeto:** temporário, resultado único. **Programa** (projetos relacionados) e **portfólio** (estratégia).
- **49 processos, 5 grupos** (Iniciação 2, Planejamento 24, Execução 10, Monitoramento e controle 12, Encerramento 1) e **10 áreas** (integração, escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições, partes interessadas).
- **Termo de abertura** autoriza; **EAP** decompõe entregas; **caminho crítico** = sequência mais longa; **PERT = (O + 4M + P)/6**.
- **EVM:** CV = EV - AC; SV = EV - PV; CPI = EV/AC; SPI = EV/PV; EAC = BAC/CPI.
- Riscos: evitar, transferir, mitigar, aceitar; VME = probabilidade x impacto.
- Estruturas: funcional, matricial (fraca, balanceada, forte) e projetizada.`},
"trf28_2":{q:[["Segundo o ITIL 4, valor é obtido pela combinação de:", ["Custo e prazo", "Utilidade e garantia", "Pessoas e processos"], 1, "Utilidade (o que o serviço faz) e garantia (como performa: disponibilidade, segurança, capacidade)."], ["Quantos princípios orientadores o ITIL 4 apresenta?", ["4", "7", "9"], 1, "Foco no valor, comece onde está, iterativo com feedback, colaborar, holístico, simples e prático, otimizar e automatizar."], ["Qual das opções NÃO é uma dimensão do ITIL 4?", ["Organizações e pessoas", "Informação e tecnologia", "Orçamento e contratos"], 2, "As quatro são: organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos."], ["Qual o principal objetivo do gerenciamento de incidentes?", ["Encontrar a causa raiz", "Restaurar a operação normal do serviço o mais rápido possível", "Aprovar mudanças"], 1, "Achar a causa raiz é objetivo do gerenciamento de problemas."], ["O que é um erro conhecido?", ["Um incidente resolvido", "Um problema com causa documentada, ainda sem solução definitiva, que pode ter contorno", "Uma mudança emergencial"], 1, "Ele permite resolver incidentes recorrentes com o workaround."], ["Um pedido de reset de senha é, em geral, um(a):", ["Incidente", "Requisição de serviço", "Problema"], 1, "É um pedido padrão e previamente acordado, sem nada quebrado."], ["Qual tipo de mudança é de baixo risco e pré-autorizada?", ["Padrão", "Normal", "Emergencial"], 0, "Segue um procedimento documentado, sem nova avaliação a cada vez."], ["O acordo entre áreas internas de um provedor de serviço é o:", ["SLA", "OLA", "UC"], 1, "SLA é com o cliente, OLA é interno e UC é com fornecedor externo."], ["Quantas atividades tem a cadeia de valor de serviço?", ["4", "6", "8"], 1, "Planejar, melhorar, engajar, desenhar e fazer a transição, obter/construir, entregar e suportar."], ["Qual a principal diferença estrutural entre o ITIL v3 e o ITIL 4?", ["O v3 usa ciclo de vida e processos; o v4 usa o sistema de valor de serviço e práticas", "O v4 elimina a melhoria contínua", "Não há diferenças"], 0, "O v4 também integra Agile, DevOps e Lean."]],e:[["Classifique: (a) o sistema de processos está fora do ar; (b) o usuário pede acesso a uma pasta; (c) a investigação mostra que uma falha no storage causa quedas semanais; (d) trocar a versão do sistema operacional dos servidores.", "(a) **Incidente.** (b) **Requisição de serviço.** (c) **Problema.** (d) **Mudança** (normal, por ter risco relevante)."], ["Um incidente tem alto impacto e baixa urgência. Como determinar a prioridade?", "Prioridade = **impacto x urgência**, normalmente por uma matriz. Impacto alto com urgência baixa costuma resultar em prioridade média-alta, conforme a política da organização."], ["Cite três exemplos de mudanças padrão, normal e emergencial para um tribunal.", "**Padrão:** instalar um aplicativo homologado em uma estação. **Normal:** migrar o banco de dados do processo eletrônico para nova versão. **Emergencial:** aplicar um patch de segurança crítico fora da janela."], ["Qual a diferença entre implantação (deployment) e liberação (release)?", "Implantação **move o componente** (software/hardware) para o ambiente. A liberação torna o serviço ou a funcionalidade **disponível para uso** pelos usuários. Dá para implantar sem liberar (feature desligada)."], ["Explique a diferença entre SLA, OLA e UC com um exemplo de cada.", "**SLA:** disponibilidade de 99,5% prometida aos usuários. **OLA:** a equipe de redes se compromete a restaurar um link em 2 horas para a central de serviço. **UC:** contrato com o fornecedor de links, com atendimento em 4 horas."], ["Como o princípio 'comece onde você está' pode ser aplicado antes de comprar uma nova ferramenta?", "Avaliando o que já existe (processos, ferramentas, conhecimento) e reaproveitando o que funciona, em vez de recomeçar do zero, evitando desperdício e retrabalho."], ["Desenhe como um incidente percorre a cadeia de valor.", "**Engajar** (o usuário registra o chamado) → **Entregar e suportar** (diagnóstico e restauração) → eventualmente **Obter/construir** (peça ou correção) → **Melhorar** (lições aprendidas e prevenção)."], ["Por que o ITIL 4 recomenda 'otimizar antes de automatizar'?", "Porque automatizar um processo ruim apenas faz o erro acontecer mais rápido. Primeiro se simplifica e se corrige o fluxo, depois se automatiza."]],b:`## Antes de começar
Quando o sistema do tribunal cai, muita gente liga ao suporte. Quem atende? Como se prioriza? Como saber se o mesmo erro está se repetindo? Quem autoriza uma atualização que pode derrubar tudo? Esses problemas aparecem em qualquer área de TI, e o **ITIL** (Information Technology Infrastructure Library) reúne as **boas práticas de gerenciamento de serviços de TI** (ITSM) para respondê-los.

**Analogia: o restaurante.** A TI é a cozinha e o salão. O ITIL não ensina a cozinhar (tecnologia), ensina a **organizar o restaurante**: como receber pedidos, atender reclamações, melhorar o cardápio, garantir que o cliente saia satisfeito.

O edital cita o **ITIL v4** (2019). Ele mudou muito em relação ao v3: deixou de ser um **ciclo de vida** com processos rígidos e passou a ser um **sistema de valor** flexível, com **práticas**.

Ao final você será capaz de:
- explicar os conceitos de serviço, valor, utilidade, garantia e produto;
- descrever o Sistema de Valor de Serviço (SVS) e seus componentes;
- citar as 4 dimensões e os 7 princípios orientadores;
- descrever as 6 atividades da cadeia de valor de serviço;
- diferenciar as práticas centrais (incidente, problema, mudança, requisição, central de serviço, nível de serviço);
- explicar o modelo de melhoria contínua e as diferenças entre ITIL v3 e v4.

## 1. Conceitos fundamentais
- **Serviço:** meio de **possibilitar a cocriação de valor**, facilitando os **resultados** que os clientes querem alcançar, **sem que eles gerenciem custos e riscos específicos**.
  - Exemplo: o cliente quer conferir processos; o serviço de consulta processual entrega isso sem o cidadão ter de manter servidores.
- **Valor:** benefícios, utilidade e importância percebidos. É **cocriado** entre provedor e consumidor.
- **Resultado:** o que o cliente quer alcançar. **Produto:** configuração de recursos oferecida (pode incluir vários serviços).
- **Utilidade (utility):** **o que** o serviço faz (**adequação ao propósito**): funcionalidades.
- **Garantia (warranty):** **como** o serviço performa (**adequação ao uso**): disponibilidade, capacidade, continuidade, segurança.
- **Valor = utilidade + garantia**: um serviço útil, mas fora do ar (sem garantia), não entrega valor.
- **Custo e risco:** o consumidor evita assumir custos e riscos; o provedor os assume.
- **Papéis:** **cliente** (define requisitos e **assume a responsabilidade** pelos resultados), **usuário** (usa o serviço), **patrocinador** (autoriza o orçamento). **Provedor de serviço** x **consumidor**.
- **Relacionamento de serviço:** cocriação contínua de valor entre provedor e consumidor (oferta de serviço, provisão e consumo).
- **Organização:** pessoa ou grupo com funções, responsabilidades e metas.

## 2. O Sistema de Valor de Serviço (SVS)
É o **coração do ITIL 4**: mostra como todos os componentes e atividades da organização **trabalham juntos para criar valor**.

**Entrada:** **oportunidade** e **demanda**. **Saída:** **valor**.

**Componentes do SVS:**
1. **Princípios orientadores** (7).
2. **Governança.**
3. **Cadeia de valor de serviço** (6 atividades).
4. **Práticas** (34).
5. **Melhoria contínua.**

    Oportunidade / Demanda  ->  [ Princípios | Governança | Cadeia de valor | Práticas | Melhoria contínua ]  ->  Valor

## 3. As quatro dimensões do gerenciamento de serviços
Todo serviço deve considerar **quatro dimensões** (sob influência de fatores externos: **PESTLE**, de fatores políticos, econômicos, sociais, tecnológicos, legais e ambientais):

1. **Organizações e pessoas:** estrutura, cultura, funções, competências.
2. **Informação e tecnologia:** informação, conhecimento e as tecnologias que a sustentam.
3. **Parceiros e fornecedores:** relações com terceiros, contratos, integração.
4. **Fluxos de valor e processos:** atividades e fluxos que levam à entrega de valor.

## 4. Os sete princípios orientadores
Recomendações **universais** que orientam decisões (herdados do ITIL Practitioner):

1. **Foque no valor** (para o cliente e as partes interessadas).
2. **Comece onde você está** (aproveite o que já existe antes de construir do zero).
3. **Progrida iterativamente, com feedback** (em pequenos passos).
4. **Colabore e promova a visibilidade.**
5. **Pense e trabalhe de forma holística** (visão integrada).
6. **Mantenha simples e prático.**
7. **Otimize e automatize** (otimizar antes de automatizar).

## 5. A cadeia de valor de serviço
Modelo operacional com **6 atividades** que se combinam em **fluxos de valor** diversos (não é sequência fixa):

| atividade | o que faz |
|---|---|
| **Planejar (Plan)** | direção compartilhada: visão, estratégia, portfólio, arquitetura |
| **Melhorar (Improve)** | melhoria contínua em todos os produtos, serviços e práticas |
| **Engajar (Engage)** | entender as necessidades das partes interessadas e manter bom relacionamento |
| **Desenhar e fazer a transição (Design & Transition)** | garantir que produtos e serviços atendam às expectativas de qualidade, custo e prazo |
| **Obter/construir (Obtain/Build)** | garantir que componentes estejam disponíveis quando necessários, nas especificações |
| **Entregar e suportar (Deliver & Support)** | garantir que os serviços sejam entregues e suportados conforme as especificações |

**Exemplo:** um **incidente** entra por **Engajar**, é tratado em **Entregar e suportar**, pode gerar demanda de **Obter/construir** (substituir peça) e alimenta **Melhorar**.

## 6. As 34 práticas
Práticas são **conjuntos de recursos organizacionais** para realizar trabalho ou alcançar objetivo. Substituem os "processos" do ITIL v3. Em **3 grupos**:
- **Práticas gerais de gerenciamento (14):** estratégia, portfólio, arquitetura, **gestão financeira de serviços**, relacionamento, fornecedores, **gestão de riscos**, **segurança da informação**, **melhoria contínua**, gestão de conhecimento, medição e relatórios, mudança organizacional, gestão de força de trabalho e talentos, gestão de projetos.
- **Práticas gerais de gerenciamento de serviços (17):** análise de negócio, **catálogo de serviços**, **design de serviço**, **central de serviço**, **gerenciamento de disponibilidade**, **capacidade e desempenho**, **continuidade de serviço**, **nível de serviço**, **monitoramento e gerenciamento de eventos**, **gerenciamento de incidentes**, **requisição de serviço**, **problemas**, **liberação**, **habilitação de mudanças**, **validação e teste de serviços**, **configuração de serviços** e **gerenciamento de ativos de TI**.
- **Práticas técnicas de gerenciamento (3):** **gerenciamento de implantação**, **gerenciamento de infraestrutura e plataforma**, **desenvolvimento e gerenciamento de software**.

(Saber os grupos e as práticas mais importantes é suficiente; o total é **34**: 14 + 17 + 3.)

## 7. Práticas essenciais
### Gerenciamento de incidentes
**Incidente:** **interrupção não planejada** ou **redução da qualidade** de um serviço. Objetivo: **restaurar a operação normal o mais rápido possível**, minimizando o impacto.
- Priorização: **impacto x urgência = prioridade**.
- **Incidente grave (major):** impacto significativo, com equipe e comunicação dedicadas.
- **Escalonamento:** funcional (para mais especialistas, "níveis 1, 2, 3") e hierárquico (para mais autoridade).
- O foco é **restaurar**, e não achar a causa raiz (isso é do problema).

### Gerenciamento de problemas
**Problema:** **causa, real ou potencial, de um ou mais incidentes**. Objetivo: **reduzir a probabilidade e o impacto de incidentes**, identificando causas e **erros conhecidos**.
- **Erro conhecido:** problema analisado, com causa documentada, mas **ainda sem correção definitiva**; pode ter uma **solução de contorno (workaround)**.
- Fases: **identificação**, **controle** (análise de causa raiz, erro conhecido) e **controle de erros**.
- Técnicas: **5 porquês**, **Ishikawa (espinha de peixe)**, análise de Pareto.
- Pode ser **reativo** (após incidentes) ou **proativo** (antecipa).

**Incidente x problema:** o incidente é "a água vazando"; o problema é "o cano que está furado". O incidente se resolve com um balde (contorno); o problema, trocando o cano.

### Gerenciamento de requisição de serviço
**Requisição de serviço:** pedido do usuário para **algo previamente definido e acordado** (resetar senha, instalar software, acesso a um sistema). **Não é um incidente** (nada quebrou). Costuma ser **pré-aprovada**, de **baixo risco**, com **fluxos padronizados** e **catálogo**.

### Central de serviço (service desk)
**Ponto único de contato** entre o provedor e os usuários. Registra, classifica, resolve ou escala. Tipos: **local**, **centralizada**, **virtual**, **follow-the-sun** (24 horas por turnos entre regiões). Também chamada de **SPOC**.

### Habilitação de mudanças (change enablement)
**Mudança:** **adição, modificação ou remoção** de qualquer coisa que possa **afetar os serviços**. Objetivo: **maximizar o número de mudanças bem-sucedidas** com **riscos avaliados e controlados**.

Três tipos:
| tipo | característica | exemplo |
|---|---|---|
| **Padrão (standard)** | **baixo risco, pré-autorizada**, procedimento documentado | instalar um software aprovado |
| **Normal** | precisa ser **avaliada e autorizada** conforme o risco | atualizar a versão do banco de dados |
| **Emergencial** | precisa ser implementada **o mais rápido possível** (resolver incidente grave) | correção urgente de segurança |

- **Autoridade de mudança:** quem **autoriza**. No ITIL 4, a autoridade deve ser **descentralizada**: o **comitê de mudanças (CAB)** é reservado a mudanças de alto risco; as demais, por quem está mais perto do trabalho (peer review, automação). Para emergenciais, o **ECAB** (comitê emergencial).
- **Solicitação de mudança (RFC)** registra o pedido.

### Gerenciamento de nível de serviço
Define, documenta e **gerencia metas de nível de serviço**.
- **SLA (Service Level Agreement):** acordo entre provedor e **cliente** sobre metas e responsabilidades (ex.: 99,5% de disponibilidade).
- **OLA (Operational Level Agreement):** acordo **entre áreas internas** do provedor.
- **UC (Underpinning Contract):** contrato com **fornecedor externo** que apoia o serviço.
- No ITIL 4, o foco é a **experiência do cliente**, não só números técnicos, e metas de resultado (**SLR**: requisitos).

### Catálogo de serviços
Fonte de informações **consistentes** sobre os serviços e ofertas **aos clientes**.

### Configuração de serviços (SACM)
Mantém informações sobre os **itens de configuração (CIs)** e seus relacionamentos, na **CMDB** (banco de dados de gerenciamento de configuração), dando visão do impacto de mudanças e incidentes.

### Liberação e implantação
- **Gerenciamento de liberação (release):** torna **serviços e funcionalidades disponíveis para uso**.
- **Gerenciamento de implantação (deployment):** move **componentes** (hardware, software) para ambientes de produção ou outros.
- Distinção: a **implantação** coloca o componente no ambiente; a **liberação** o **disponibiliza** aos usuários.

### Outras práticas importantes
- **Monitoramento e gerenciamento de eventos:** **evento** é qualquer mudança de estado com significado para o serviço (informativo, alerta ou exceção).
- **Continuidade, disponibilidade, capacidade e desempenho.**
- **Gerenciamento de ativos de TI** e **gerenciamento do conhecimento**.
- **Segurança da informação** e **gerenciamento de riscos.**

## 8. Melhoria contínua
O **modelo de melhoria contínua** do ITIL 4 tem **7 etapas** (um ciclo):

1. **Qual é a visão?**
2. **Onde estamos agora?**
3. **Para onde queremos ir?**
4. **Como chegamos lá?**
5. **Tomar medidas.**
6. **Alcançamos?**
7. **Como manter o ímpeto?**

Apoia-se em **dados, medição e feedback**. Registro das melhorias: **registro de melhoria contínua (CIR)**.

## 9. Diferenças entre ITIL v3 e ITIL 4
| | ITIL v3 (2011) | ITIL 4 (2019) |
|---|---|---|
| estrutura | **ciclo de vida** (estratégia, desenho, transição, operação, melhoria contínua de serviço) | **sistema de valor de serviço (SVS)** |
| unidade | **26 processos** e 4 funções | **34 práticas** |
| foco | processos e ciclo | **valor, cocriação, agilidade, DevOps, Lean** |
| conceitos | utilidade e garantia | **mantém**, e acrescenta as **4 dimensões** e **7 princípios** |
| integração | | **Agile, DevOps e Lean** |

Funções do v3 (ex.: central de serviço, gerenciamento técnico, de aplicações, de operações de TI) viraram **práticas** no v4. O **ITIL v3** é lembrado pelo **ciclo de vida**: Estratégia de serviço, Desenho de serviço, Transição de serviço, Operação de serviço e Melhoria contínua de serviço.

## 10. O ciclo de vida do ITIL v3 (o vocabulário que o edital usa)
O edital descreve "processos e funções de estratégia, desenho, transição, operação e melhoria", que é a estrutura do **ITIL v3 (2011)**. Convém conhecê-la, pois muitas questões ainda a cobram.

| estágio | pergunta | principais processos |
|---|---|---|
| **Estratégia de serviço** | por que e o que oferecer? | gerenciamento da estratégia, do **portfólio de serviços**, **financeiro**, da **demanda**, de **relacionamento com o negócio** |
| **Desenho de serviço** | como projetar? | **catálogo de serviços**, **níveis de serviço (SLM)**, **disponibilidade**, **capacidade**, **continuidade (ITSCM)**, **segurança da informação**, **fornecedores**, **coordenação do desenho** |
| **Transição de serviço** | como colocar em produção com segurança? | planejamento e suporte da transição, **mudanças**, **ativos de serviço e configuração (SACM)**, **liberação e implantação**, **validação e testes**, **avaliação de mudanças**, **gerenciamento do conhecimento** |
| **Operação de serviço** | como operar no dia a dia? | **eventos**, **incidentes**, **requisições**, **problemas**, **acesso**; funções: **central de serviço**, gerenciamento **técnico**, de **operações de TI**, de **aplicações** |
| **Melhoria contínua de serviço (CSI)** | como melhorar sempre? | modelo de melhoria em 7 passos, **ciclo PDCA**, medição e relatórios |

- **Processo:** conjunto de atividades **estruturadas** para um objetivo, com entradas e saídas. **Função:** unidade organizacional com papéis (central de serviço, por exemplo).
- **Modelo RACI** define quem é Responsável, Aprovador, Consultado e Informado.
- **Utilidade e garantia, SLA/OLA/UC, CMDB** vêm do v3 e continuam valendo no v4.
- **Gerenciamento de mudanças (v3):** tipos **padrão**, **normal** e **emergencial**, com **CAB** e **ECAB**.
- **Gerenciamento de problemas (v3):** controle de problemas e de **erros conhecidos**, com **KEDB** (base de erros conhecidos).

**Macete do ciclo de vida:** "**E**ra **D**ifícil **T**rocar **O**perações **M**elhores" (Estratégia, Desenho, Transição, Operação, Melhoria). A **estratégia fica no centro**, e as outras quatro giram em torno dela, com a melhoria contínua em todas.

## 11. ITIL e outros padrões
- **COBIT:** governança e gestão de TI corporativa (**o quê**). **ITIL:** gestão de serviços (**como**).
- **ISO/IEC 20000:** norma **certificável** de gestão de serviços de TI, alinhada ao ITIL.
- **ISO 27001:** segurança. **DevOps, Agile, Lean:** integram-se ao ITIL 4.

## 12. Erros comuns
1. **Confundir incidente (restaurar) e problema (causa raiz).**
2. **Tratar requisição de serviço como incidente.**
3. **Achar que mudança emergencial dispensa registro.**
4. **Confundir SLA (com o cliente), OLA (interno) e UC (fornecedor externo).**
5. **Dizer que o ITIL 4 é um ciclo de vida** (isso é o v3).
6. **Esquecer que valor = utilidade (o que faz) + garantia (como performa).**
7. **Esquecer o número de práticas (34) e de princípios (7).**
8. **Confundir implantação (deployment) e liberação (release).**
9. **Achar que todo o ITIL é só tecnologia** (inclui pessoas, parceiros e processos, nas 4 dimensões).

## 13. Resumo
- **Serviço:** cocria valor sem o cliente gerir custos e riscos. **Valor = utilidade + garantia.**
- **SVS:** entrada (oportunidade e demanda) e saída (**valor**); componentes: **7 princípios, governança, cadeia de valor (6 atividades), 34 práticas, melhoria contínua**.
- **4 dimensões:** organizações e pessoas; informação e tecnologia; parceiros e fornecedores; fluxos de valor e processos.
- **Cadeia de valor:** planejar, melhorar, engajar, desenhar e fazer a transição, obter/construir, entregar e suportar.
- **Incidente:** restaurar rápido. **Problema:** causa raiz; **erro conhecido** e contorno. **Requisição:** pedido padrão. **Mudança:** padrão, normal, emergencial.
- **SLA** (cliente), **OLA** (interno), **UC** (fornecedor).
- v3 = ciclo de vida (estratégia, desenho, transição, operação, melhoria contínua) e processos; **v4 = sistema de valor e práticas**.`},
"trf21_0":{q:[["Qual modelo de processo é dirigido por riscos?", ["Cascata", "Espiral", "Modelo em V"], 1, "O espiral inclui a análise de riscos em cada volta."], ["Qual tipo de manutenção corrige defeitos?", ["Corretiva", "Adaptativa", "Perfectiva"], 0, "Adaptativa acompanha mudanças no ambiente; perfectiva melhora ou acrescenta funcionalidades."], ["A atualização de um sistema por causa de uma nova resolução do CNJ é uma manutenção:", ["Corretiva", "Adaptativa", "Preventiva"], 1, "Mudou o ambiente (norma), então o sistema se adapta."], ["Verificação responde à pergunta:", ["Estamos construindo o produto certo?", "Estamos construindo o produto corretamente, conforme a especificação?", "O cliente gostou?"], 1, "Validação é a que pergunta se é o produto certo."], ["Qual o objetivo da refatoração?", ["Adicionar funcionalidades", "Melhorar a estrutura interna do código sem alterar o comportamento externo", "Corrigir defeitos de segurança"], 1, "Deve ser apoiada por testes automatizados."], ["Qual característica de projeto é desejável?", ["Alta coesão e baixo acoplamento", "Baixa coesão e alto acoplamento", "Alto acoplamento e alta coesão"], 0, "Módulos fortes por dentro e independentes entre si."], ["No modelo em V, o projeto detalhado corresponde a qual nível de teste?", ["Teste de unidade", "Teste de integração", "Teste de aceitação"], 1, "Requisitos: aceitação; projeto de alto nível: sistema; projeto detalhado: integração; codificação: unidade."], ["Qual técnica de revisão é a mais formal e eficaz na detecção de defeitos?", ["Walkthrough", "Inspeção", "Revisão informal"], 1, "A inspeção tem papéis, checklist e registro."], ["Pontos de função medem:", ["Linhas de código", "Tamanho funcional do ponto de vista do usuário", "Horas trabalhadas"], 1, "São independentes de linguagem e tecnologia."], ["Qual fase do RUP vem logo após a Elaboração?", ["Concepção", "Construção", "Transição"], 1, "Concepção, Elaboração, Construção e Transição."]],e:[["Classifique o tipo de manutenção: (a) corrigir erro de cálculo de custas; (b) migrar o sistema para nova versão do banco de dados; (c) criar um novo relatório; (d) reorganizar o código para facilitar mudanças futuras.", "(a) **Corretiva.** (b) **Adaptativa.** (c) **Perfectiva (evolutiva).** (d) **Preventiva.**"], ["Escolha o modelo mais adequado: (a) sistema crítico com requisitos fechados em contrato; (b) projeto grande, inovador e arriscado; (c) usuários não sabem bem o que querem.", "(a) **Cascata ou modelo em V.** (b) **Espiral.** (c) **Prototipação ou métodos ágeis.**"], ["Explique a diferença entre incremental e iterativo.", "**Incremental:** o sistema cresce com a entrega de partes novas (incrementos). **Iterativo:** o mesmo conjunto é refinado e retrabalhado a cada ciclo. Os dois costumam ser combinados."], ["Diferencie garantia da qualidade e controle da qualidade.", "**Garantia (QA):** atua no **processo**, prevenindo defeitos (padrões, auditorias). **Controle (QC):** atua no **produto**, detectando defeitos (testes, inspeções)."], ["Associe cada característica da ISO 25010 ao exemplo: (a) o sistema volta a operar após queda; (b) o usuário aprende a usá-lo em minutos; (c) funciona no Windows e no Linux.", "(a) **Confiabilidade (recuperabilidade).** (b) **Usabilidade (apreensibilidade).** (c) **Portabilidade.**"], ["Defina baseline em gerência de configuração e diga o que muda após sua criação.", "É uma **versão aprovada** de um item de configuração. Depois dela, qualquer alteração só ocorre por **controle formal de mudanças** (solicitação, análise e aprovação)."], ["Uma equipe atrasada quer adicionar 5 pessoas. Qual lei se aplica e qual o risco?", "**Lei de Brooks**: adicionar pessoas a um projeto atrasado tende a atrasá-lo mais, pelo tempo de treinamento e pela comunicação extra."], ["O que é dívida técnica e como reduzi-la?", "Escolhas rápidas de baixa qualidade que geram custo futuro (como juros). Reduz-se com **refatoração**, **testes automatizados**, revisões de código e planejamento de tempo para melhorar a estrutura."]],b:`## Antes de começar
Construir um programa pequeno sozinho é diferente de construir o sistema de processo eletrônico de um tribunal: muitas pessoas, anos de uso, mudanças constantes na lei, milhões de usuários. Para isso não basta saber programar; é preciso **engenharia**: organizar o trabalho, controlar a qualidade e manter o sistema vivo depois de pronto.

**Engenharia de software** é a aplicação de uma abordagem **sistemática, disciplinada e quantificável** ao desenvolvimento, à operação e à manutenção de software.

**Analogia: construir uma casa.** Casinha de cachorro, qualquer um faz. Um prédio exige projeto, equipes, normas, fiscalização e manutenção. Software de grande porte é o prédio.

Ao final você será capaz de:
- descrever as atividades fundamentais do processo de software;
- comparar os modelos de processo (cascata, V, incremental, espiral, prototipação, RUP, ágil);
- explicar qualidade de software (ISO 25010) e gestão de configuração;
- distinguir os tipos de manutenção e as leis de evolução;
- conhecer métricas e estimativas (pontos de função, COCOMO);
- entender reengenharia, engenharia reversa e refatoração.

## 1. Conceitos básicos
- **Software:** programas, dados, documentação. Não se desgasta fisicamente, mas **se deteriora** com as mudanças.
- **Crise do software (anos 1960):** projetos estouravam prazo e custo e entregavam software ruim; deu origem à engenharia de software (conferência da OTAN, 1968).
- **Processo de software:** conjunto de **atividades** que levam à produção de um software.
- **Método:** como fazer (orientado a objetos, estruturado). **Ferramenta (CASE):** apoio automatizado.
- **Produto de trabalho (artefato):** qualquer coisa produzida (documento, código, modelo).
- **Stakeholders:** todos os afetados.

## 2. Atividades fundamentais do processo
Quatro atividades presentes em quase todo processo:

1. **Especificação:** descobrir **o que** o sistema deve fazer (requisitos), incluindo estudo de viabilidade.
2. **Projeto e implementação:** **projetar** a solução (arquitetura, banco, interfaces) e **codificar**.
3. **Validação (verificação e validação, V&V):** testes e revisões.
   - **Verificação:** "estamos construindo o produto **corretamente**?" (conforme a especificação).
   - **Validação:** "estamos construindo o **produto certo**?" (atende às necessidades reais).
4. **Evolução:** modificar o software ao longo do tempo.

## 3. Modelos de processo
### Cascata (waterfall)
Fases em **sequência**, cada uma só começa quando a anterior termina: requisitos, projeto, implementação, testes, implantação e manutenção.
- **Prós:** simples, documentação forte, fácil de gerenciar.
- **Contras:** rígido; **o cliente só vê o produto no fim**; mudanças são caras; os erros de requisitos aparecem tarde.
- **Quando usar:** requisitos **estáveis e bem conhecidos** (sistemas críticos, contratos fechados).

### Modelo em V
Evolução do cascata: cada fase de desenvolvimento tem uma **fase de teste correspondente**.
- Requisitos ↔ **teste de aceitação**; projeto de alto nível ↔ **teste de sistema**; projeto detalhado ↔ **teste de integração**; codificação ↔ **teste de unidade**.
- Planeja-se o teste desde o início.

### Prototipação
Cria-se um **protótipo** (versão simplificada) para **entender os requisitos** com o usuário. Pode ser **descartável** (jogado fora) ou **evolutivo** (vira o produto).

### Desenvolvimento incremental
O sistema é construído em **partes (incrementos)**, cada uma entregue e usada. **Prós:** valor cedo, feedback, mudanças mais baratas. **Contra:** a arquitetura pode se degradar sem cuidado.

### Evolutivo/iterativo
As versões são **refinadas** em ciclos, cada um revisando o anterior.
- **Incremental x iterativo:** incremental **adiciona** funcionalidades; iterativo **refina/retrabalha** o que existe. Na prática combinam-se (iterativo e incremental).

### Espiral (Boehm)
Ciclos em espiral, cada volta com quatro quadrantes: **definir objetivos**, **analisar riscos**, **desenvolver e validar** e **planejar a próxima volta**. **Dirigido por riscos**; indicado para projetos **grandes e arriscados**; exige boa **análise de riscos**.

### RUP (Rational Unified Process)
Processo **iterativo e incremental**, orientado a casos de uso, centrado na arquitetura, com 4 **fases**: **Concepção (Inception), Elaboração, Construção e Transição**. E 9 **disciplinas** (modelagem de negócio, requisitos, análise e projeto, implementação, teste, implantação, gerência de configuração e mudanças, gerência de projeto, ambiente). Melhores práticas: desenvolver iterativamente, gerenciar requisitos, usar arquitetura baseada em componentes, **modelar visualmente (UML)**, verificar a qualidade continuamente, controlar mudanças. (Veja a aula de metodologias.)

### Métodos ágeis
Valorizam **indivíduos e interações, software funcionando, colaboração com o cliente e resposta a mudanças** (Manifesto Ágil, 2001). Exemplos: Scrum, XP, Kanban.

### Reuso e componentes
**Engenharia de software baseada em componentes (CBSE):** montar sistemas a partir de componentes existentes. Reduz custo e tempo; cuidado com compatibilidade e perda de controle.

### Como escolher
| situação | modelo |
|---|---|
| requisitos estáveis e bem definidos | cascata / V |
| requisitos incertos, usuário precisa ver | prototipação, ágil |
| projeto grande de alto risco | espiral |
| entrega de valor frequente | incremental, ágil |

## 4. Qualidade de software
**Qualidade:** grau em que o produto atende aos **requisitos** e às **necessidades** dos usuários.

### ISO/IEC 25010 (modelo de qualidade do produto, sucessora da ISO 9126)
Oito características:
1. **Adequação funcional** (completude, correção, pertinência).
2. **Eficiência de desempenho** (tempo, recursos, capacidade).
3. **Compatibilidade** (coexistência e interoperabilidade).
4. **Usabilidade** (aprendizado, operação, acessibilidade, proteção contra erros).
5. **Confiabilidade** (maturidade, disponibilidade, tolerância a falhas, recuperabilidade).
6. **Segurança** (confidencialidade, integridade, não repúdio, responsabilização, autenticidade).
7. **Manutenibilidade** (modularidade, reusabilidade, analisabilidade, modificabilidade, testabilidade).
8. **Portabilidade** (adaptabilidade, instalabilidade, substituibilidade).

(Na antiga ISO 9126 eram seis: funcionalidade, confiabilidade, usabilidade, eficiência, manutenibilidade, portabilidade.)

### Requisitos funcionais x não funcionais
- **Funcionais:** o que o sistema **faz** (emitir certidão).
- **Não funcionais:** **como** ele se comporta (desempenho, segurança, usabilidade, disponibilidade).

### Garantia x controle da qualidade
- **Garantia da qualidade (QA):** foca no **processo**, prevenindo defeitos (auditorias, padrões).
- **Controle da qualidade (QC):** foca no **produto**, detectando defeitos (testes, inspeções).

### Revisões e inspeções
Técnicas **estáticas** (sem executar o código): **revisão por pares**, **walkthrough** (informal), **inspeção** (formal, com papéis e checklist; a mais eficaz na detecção de defeitos).

## 5. Gerência de configuração (GCS)
Controla **as mudanças** nos artefatos para que o produto continue **consistente**.
- **Item de configuração (IC):** artefato sob controle (código, documento).
- **Linha de base (baseline):** versão **aprovada**, que só muda por controle formal de mudanças.
- **Controle de versão** (Git): histórico, ramos (branches), mesclagem (merge).
- **Controle de mudanças:** solicitação, análise de impacto, aprovação (comitê), implementação.
- **Construção (build)** e **gerência de liberações** (releases); auditoria de configuração.
- **Atividades:** identificação, controle de versões, controle de mudanças, auditoria e relatórios de status.

## 6. Manutenção e evolução
Depois da entrega, o software precisa **mudar**: é a fase **mais longa e cara** do ciclo de vida (muitas vezes 60% a 80% do custo total).

### Tipos de manutenção
| tipo | motivo | exemplo |
|---|---|---|
| **Corretiva** | **corrigir defeitos** | erro no cálculo de prazo |
| **Adaptativa** | adaptar a **mudanças no ambiente** (lei, SO, banco, hardware) | nova versão do navegador, nova resolução do CNJ |
| **Perfectiva (evolutiva)** | **melhorar ou acrescentar funcionalidades** e desempenho | nova tela de consulta |
| **Preventiva** | **evitar problemas futuros**, melhorar a estrutura | refatoração, documentação |

**Macete:** Corretiva = conserta; Adaptativa = acompanha o ambiente; Perfectiva = melhora; Preventiva = previne.

### Leis de Lehman (evolução de software)
1. **Mudança contínua:** o sistema precisa mudar ou se torna progressivamente inútil.
2. **Complexidade crescente:** sem trabalho para reduzi-la, a complexidade aumenta.
3. **Crescimento contínuo** de funcionalidades.
4. **Qualidade declinante:** a qualidade diminui se não for mantida e adaptada.

### Dívida técnica
Atalhos de projeto/código que **aceleram agora e custam depois** (como juros). Controla-se com refatoração e testes.

### Reengenharia, engenharia reversa, refatoração
- **Engenharia reversa:** analisar o sistema existente para **recuperar o projeto/especificação** (de código a modelo).
- **Reengenharia:** **reestruturar** e reconstruir o sistema legado (inclui engenharia reversa e engenharia progressiva).
- **Refatoração:** **melhorar a estrutura interna** do código **sem mudar o comportamento externo**, apoiada por testes.
- **Reestruturação/migração**, **sistema legado:** antigo, crítico e difícil de mudar.

## 7. Métricas e estimativas
### Pontos de função (APF)
Mede o **tamanho funcional** do software do ponto de vista do **usuário**, independente de tecnologia.
- Componentes: **Entradas Externas (EE), Saídas Externas (SE), Consultas Externas (CE), Arquivos Lógicos Internos (ALI), Arquivos de Interface Externa (AIE)**.
- Cada um recebe complexidade (baixa, média, alta) e peso, gerando os **pontos de função não ajustados**.
- Usada em **contratações públicas** (pagar por ponto de função). Norma: **IFPUG** e ISO 20926.

### COCOMO
Modelo de **estimativa de esforço, prazo e custo** a partir do tamanho (KLOC), em modelos **básico, intermediário e detalhado**; classes **orgânico, semidestacado (semi-embutido) e embutido**.

### Outras
- **Linhas de código (LOC/KLOC)** (limitada). **Pontos de caso de uso.** **Story points** (ágil, tamanho relativo). **Velocidade** (pontos por iteração).
- **Métricas de qualidade:** densidade de defeitos, cobertura de testes, **complexidade ciclomática** (McCabe), acoplamento e coesão.
- **Lei de Brooks:** "adicionar pessoas a um projeto atrasado o atrasa mais" (custo de comunicação).

### Acoplamento e coesão
- **Coesão** (dentro do módulo): quanto mais **alta**, melhor (faz uma coisa bem).
- **Acoplamento** (entre módulos): quanto mais **baixo**, melhor (módulos independentes).
- Meta de bom projeto: **alta coesão e baixo acoplamento**.

## 8. Operação de software
Após a implantação, o software entra em **operação**: monitoramento, backups, suporte a usuários, gestão de incidentes (veja ITIL), gerenciamento de capacidade, segurança e atualizações. **Operações e desenvolvimento** trabalham juntos na cultura **DevOps** (aula seguinte).

## 9. Erros comuns
1. **Confundir verificação** (fez certo?) **e validação** (fez o certo?).
2. **Dizer que o cascata permite voltar livremente.**
3. **Confundir incremental e iterativo.**
4. **Trocar adaptativa por perfectiva** (adaptativa responde ao ambiente; perfectiva melhora).
5. **Achar que refatoração muda o comportamento.**
6. **Querer alta coesão e alto acoplamento** (o correto é alta coesão e baixo acoplamento).
7. **Confundir garantia (processo) com controle da qualidade (produto).**
8. **Esquecer que a manutenção é a fase mais cara.**
9. **Achar que pontos de função medem linhas de código** (medem funcionalidade).

## 10. Resumo
- **Atividades:** especificação, projeto e implementação, validação (V&V), evolução.
- **Modelos:** cascata (sequencial), V (testes espelhados), prototipação, incremental, espiral (riscos), RUP (4 fases), ágeis.
- **Qualidade:** ISO 25010 (8 características); QA (processo) x QC (produto); inspeção como técnica estática mais eficaz.
- **Gerência de configuração:** itens, linhas de base, controle de versão e de mudanças.
- **Manutenção:** corretiva, adaptativa, perfectiva, preventiva; Lehman; dívida técnica; reengenharia, engenharia reversa, refatoração.
- **Métricas:** pontos de função, COCOMO, complexidade ciclomática; alta coesão e baixo acoplamento.`},
"trf21_1":{q:[["Quantos padrões de projeto o GoF catalogou?", ["17", "23", "31"], 1, "Cinco criacionais, sete estruturais e onze comportamentais."], ["Qual padrão garante uma única instância de uma classe?", ["Factory Method", "Singleton", "Prototype"], 1, "Singleton oferece também um ponto global de acesso."], ["Qual padrão converte a interface de uma classe em outra esperada pelo cliente?", ["Adapter", "Facade", "Proxy"], 0, "Funciona como uma tomada adaptadora."], ["Qual padrão notifica automaticamente os dependentes quando o estado de um objeto muda?", ["Strategy", "Observer", "Decorator"], 1, "É a base de publicar e assinar."], ["O que afirma o princípio Aberto/Fechado (OCP)?", ["Classes devem ser abertas para extensão e fechadas para modificação", "Todas as classes devem ser públicas", "Uma classe deve ter um só método"], 0, "Novos comportamentos entram por extensão, sem alterar código existente."], ["Qual característica define uma API REST?", ["É um protocolo binário", "É um estilo arquitetural sem estado (stateless) baseado em recursos e HTTP", "Exige sempre XML"], 1, "Cada requisição leva as informações necessárias."], ["Qual documento descreve o contrato de um serviço SOAP?", ["WSDL", "JSON Schema", "DNS"], 0, "A WSDL descreve operações, tipos e endereço."], ["Qual componente de microsserviços serve como porta de entrada única?", ["Service Registry", "API Gateway", "Circuit Breaker"], 1, "Faz roteamento, autenticação e agregação."], ["O padrão Circuit Breaker serve para:", ["Criptografar dados", "Evitar falhas em cascata interrompendo chamadas a serviços que estão falhando", "Compartilhar banco entre serviços"], 1, "Estados: fechado, aberto e meio-aberto."], ["Qual padrão acrescenta responsabilidades a um objeto dinamicamente, envolvendo-o?", ["Decorator", "Adapter", "Facade"], 0, "Os streams do Java usam Decorator."]],e:[["Classifique cada padrão como criacional, estrutural ou comportamental: Builder, Facade, Strategy, Singleton, Proxy, Observer.", "**Criacionais:** Builder, Singleton. **Estruturais:** Facade, Proxy. **Comportamentais:** Strategy, Observer."], ["Qual padrão usar: (a) várias formas de calcular frete, escolhidas em execução; (b) simplificar o uso de um conjunto de classes complexas; (c) criar objetos complexos passo a passo.", "(a) **Strategy.** (b) **Facade.** (c) **Builder.**"], ["Identifique o princípio SOLID violado: uma classe Relatorio que consulta o banco, formata e envia por e-mail.", "Viola o **SRP** (responsabilidade única): tem vários motivos para mudar. Divida em classes para consulta, formatação e envio."], ["Reescreva o projeto com OCP: um método calcula descontos com if/else para cada tipo de cliente.", "Crie a interface **Desconto** com o método calcular e uma classe por tipo (DescontoVip, DescontoComum). Um novo tipo é uma nova classe, sem alterar as existentes (usando polimorfismo ou Strategy)."], ["Cite 4 vantagens e 3 desvantagens dos microsserviços em relação ao monolito.", "**Vantagens:** escala independente, implantação independente, isolamento de falhas, liberdade tecnológica, equipes autônomas. **Desvantagens:** complexidade operacional, latência e falhas de rede, consistência de dados distribuída, testes e depuração mais difíceis."], ["Explique como o padrão Saga mantém a consistência entre serviços sem transação distribuída.", "Divide a operação em **transações locais** em cada serviço. Se uma etapa falha, são executadas **transações de compensação** que desfazem as anteriores. Pode ser por **coreografia** (eventos) ou **orquestração** (coordenador)."], ["Compare SOAP e REST em três aspectos.", "**Formato:** SOAP usa XML; REST normalmente JSON. **Contrato:** SOAP tem WSDL formal; REST é mais flexível. **Peso/uso:** SOAP é mais pesado e com padrões WS-*; REST é leve e predominante nas APIs web."], ["Qual a diferença entre cliente-servidor em 2 camadas e em 3 camadas?", "**2 camadas:** o cliente (com a lógica) acessa o banco diretamente. **3 camadas:** apresentação, **aplicação (lógica)** e dados em servidores separados, com cliente magro, melhor escalabilidade e manutenção."]],b:`## Antes de começar
Quando um engenheiro civil precisa de uma porta, ele não inventa um modelo de porta a cada prédio: usa **soluções já testadas**. Na programação também há problemas que se repetem: criar um único objeto de configuração, notificar várias telas quando um dado muda, adaptar uma biblioteca antiga. Os **padrões de projeto (design patterns)** são **soluções reutilizáveis** para problemas recorrentes de projeto.

Já a **arquitetura** é o desenho em **grande escala**: como o sistema se divide em camadas, serviços e módulos e como eles conversam.

Ao final você será capaz de:
- aplicar os princípios SOLID e reconhecer os padrões GoF principais;
- descrever MVC, arquitetura em camadas, cliente-servidor (2 e 3 camadas);
- explicar SOA (SOAP, WSDL, ESB) e REST;
- descrever microsserviços (API Gateway, descoberta, circuit breaker, saga) e compará-los ao monolito;
- reconhecer arquitetura orientada a eventos, CQRS e outros estilos.

## 1. Princípios SOLID
Cinco princípios de projeto orientado a objetos:

| letra | princípio | ideia |
|---|---|---|
| **S** | **Responsabilidade Única** (SRP) | uma classe deve ter **um só motivo para mudar** |
| **O** | **Aberto/Fechado** (OCP) | aberta para **extensão**, fechada para **modificação** |
| **L** | **Substituição de Liskov** (LSP) | uma subclasse deve poder **substituir** a superclasse sem quebrar o programa |
| **I** | **Segregação de Interfaces** (ISP) | várias interfaces **pequenas e específicas** são melhores que uma grande |
| **D** | **Inversão de Dependência** (DIP) | dependa de **abstrações**, e não de implementações concretas |

**Exemplos:**
- **SRP:** uma classe Processo que também envia e-mail e gera PDF viola; separe em serviços.
- **OCP:** em vez de um if gigante por tipo de desconto, crie uma interface Desconto e uma classe por tipo; novo tipo = nova classe, sem mexer nas anteriores.
- **LSP:** se Quadrado herda de Retangulo mas quebra o comportamento de mudar largura e altura separadamente, viola.
- **DIP:** a classe de negócio depende de uma interface Repositorio, e não do MySQL diretamente (isso permite trocar o banco; a **injeção de dependência** concretiza o DIP).

Outros: **DRY** (não se repita), **KISS** (mantenha simples), **YAGNI** (você não vai precisar disso), **Lei de Demeter** (fale só com seus amigos próximos), **composição em vez de herança**.

## 2. Padrões de projeto (GoF)
O livro "Design Patterns" (1994), da **Gang of Four (Gamma, Helm, Johnson, Vlissides)**, catalogou **23 padrões** em **3 categorias**:

| categoria | foco | quantidade | padrões |
|---|---|---|---|
| **Criacionais** | **criação de objetos** | 5 | Abstract Factory, Builder, Factory Method, Prototype, Singleton |
| **Estruturais** | **composição** de classes e objetos | 7 | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
| **Comportamentais** | **interação e responsabilidades** | 11 | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

Soma: 5 + 7 + 11 = **23**.

### Criacionais
- **Singleton:** garante **uma única instância** da classe e um ponto global de acesso (configuração, log). Cuidado: dificulta testes e pode causar problemas de concorrência.

        public class Config {
            private static Config instancia;
            private Config() {}
            public static synchronized Config getInstancia() {
                if (instancia == null) instancia = new Config();
                return instancia;
            }
        }

- **Factory Method:** define uma interface para criar um objeto, e **as subclasses decidem qual classe instanciar**.
- **Abstract Factory:** cria **famílias de objetos relacionados** sem especificar as classes concretas (ex.: componentes de interface para Windows ou Linux).
- **Builder:** constrói **objetos complexos passo a passo** (separa a construção da representação).
- **Prototype:** cria objetos **clonando** um protótipo existente.

### Estruturais
- **Adapter:** converte a interface de uma classe em outra que o cliente espera (**"tomada adaptadora"**).
- **Decorator:** **acrescenta responsabilidades dinamicamente** a um objeto, envolvendo-o (em vez de herança). Ex.: streams do Java (BufferedReader envolve FileReader).
- **Facade:** oferece uma **interface simples** para um subsistema complexo.
- **Proxy:** **substituto** que controla o acesso a outro objeto (acesso remoto, carregamento sob demanda, controle de acesso).
- **Composite:** trata **objetos individuais e composições** de forma uniforme (estruturas em árvore, como pastas e arquivos).
- **Bridge:** separa a **abstração** da **implementação**, para variarem independentemente.
- **Flyweight:** **compartilha** objetos para economizar memória.

### Comportamentais
- **Observer:** quando um objeto muda, **notifica automaticamente** os dependentes (publicar/assinar). Base de eventos e do MVC.
- **Strategy:** encapsula **algoritmos intercambiáveis**; escolhe-se em tempo de execução (cálculo de frete, ordenação).
- **Template Method:** define o **esqueleto** de um algoritmo na superclasse, e as subclasses preenchem passos.
- **State:** o comportamento do objeto **muda conforme o estado** (processo: em andamento, suspenso, arquivado).
- **Command:** transforma uma **requisição em objeto** (permite filas, desfazer/refazer).
- **Iterator:** percorre uma coleção **sem expor sua estrutura**.
- **Chain of Responsibility:** passa a requisição por uma **cadeia de manipuladores** até que um a trate (filtros de segurança).
- **Mediator:** centraliza a comunicação entre objetos. **Memento:** salva e restaura o estado (desfazer). **Visitor:** novas operações sem alterar as classes. **Interpreter:** gramática de uma linguagem.

### Dica de prova
Descreva a **intenção**: "garantir uma única instância" = Singleton; "adaptar interface" = Adapter; "notificar dependentes" = Observer; "algoritmos intercambiáveis" = Strategy; "interface simples para subsistema" = Facade; "acrescentar comportamento dinamicamente" = Decorator.

### Padrões de arquitetura/corporativos (outros)
**MVC, DAO** (acesso a dados), **Repository**, **DTO** (objeto de transferência), **Service Layer**, **Injeção de dependência**, **Front Controller**. **Anti-padrões:** God Class, código espaguete, Big Ball of Mud.

## 3. Arquitetura de software
**Arquitetura** é a **estrutura fundamental** de um sistema: seus componentes, as relações entre eles e os princípios que orientam o projeto e a evolução. Decisões arquiteturais são **caras de mudar**.

**Atributos de qualidade (requisitos não funcionais)** dirigem a arquitetura: desempenho, escalabilidade, disponibilidade, segurança, manutenibilidade, testabilidade.

### Arquitetura em camadas
Divide o sistema em **camadas**, cada uma usando só a imediatamente inferior:
1. **Apresentação** (interface).
2. **Negócio (lógica/domínio).**
3. **Acesso a dados (persistência).**
4. **Banco de dados.**

**Vantagens:** separação de responsabilidades, manutenção, reuso, substituição de camadas. **Desvantagens:** pode gerar sobrecarga, e mudanças podem atravessar todas as camadas.

### MVC (Model-View-Controller)
- **Model:** dados e regras de negócio.
- **View:** apresentação.
- **Controller:** recebe as ações do usuário e coordena Model e View.
Separa interface de lógica. Variantes: **MVP**, **MVVM**. Na web: Spring MVC, Angular (influência MVVM).

### Cliente-servidor
- **2 camadas:** cliente (interface e lógica) conversa direto com o servidor de banco de dados. Simples, mas pouco escalável e com lógica espalhada nos clientes (**cliente gordo**).
- **3 camadas:** **apresentação, aplicação (lógica), dados**. A lógica fica em um servidor de aplicação; o cliente é **magro** (navegador). Mais escalável e fácil de manter.
- **N camadas (multicamadas):** subdivide (balanceador, cache, serviços).

## 4. SOA (Arquitetura Orientada a Serviços)
**Serviços** são **funcionalidades de negócio** expostas por interfaces padronizadas, **fracamente acopladas**, que podem ser combinadas para formar processos.

**Analogia: a rede de lojas especializadas.** Em vez de uma loja que faz tudo, há padaria, açougue e farmácia, cada uma com sua função, e você combina os serviços.

### Características
- **Baixo acoplamento**, **reuso**, **interoperabilidade** (independente de plataforma/linguagem), **contratos** claros, **descoberta**, **composição** de serviços.

### Web Services clássicos (SOAP)
- **SOAP:** protocolo de mensagens em **XML**, sobre HTTP (ou outros), com envelope, cabeçalho e corpo.
- **WSDL:** documento XML que **descreve** o serviço (operações, tipos, endereço): o contrato.
- **UDDI:** registro/diretório para publicar e descobrir serviços (pouco usado hoje).
- **WS-*** (WS-Security etc.) para segurança, transações e confiabilidade.
- **ESB (Enterprise Service Bus):** **barramento** central que faz **roteamento, transformação e mediação** entre serviços (pode virar gargalo e ponto único de falha).

### REST
**REST (Representational State Transfer)** é um **estilo arquitetural** (não um protocolo) para APIs sobre HTTP. Restrições:
1. **Cliente-servidor.**
2. **Sem estado (stateless):** cada requisição leva tudo de que o servidor precisa.
3. **Cache.**
4. **Interface uniforme:** recursos identificados por **URI**, manipulados por representações (JSON/XML), mensagens autodescritivas, **HATEOAS** (links na resposta).
5. **Sistema em camadas.**
6. (Opcional) **Código sob demanda.**

Uso dos métodos: **GET** /processos/123 (lê), **POST** /processos (cria), **PUT/PATCH** /processos/123 (atualiza), **DELETE** /processos/123 (remove). **Modelo de maturidade de Richardson:** nível 0 (um endpoint), 1 (recursos), 2 (métodos HTTP e códigos), 3 (HATEOAS).

**SOAP x REST:** SOAP é mais pesado, formal, XML, com padrões de segurança; REST é leve, usa JSON, mais simples e hoje predominante.

## 5. Microsserviços
Arquitetura que estrutura a aplicação como um **conjunto de serviços pequenos, autônomos e independentes**, cada um com **uma responsabilidade de negócio**, **implantável separadamente**, comunicando-se por APIs leves (HTTP/REST, mensageria).

### Monolito x microsserviços
| | monolito | microsserviços |
|---|---|---|
| implantação | uma unidade | serviços independentes |
| escala | tudo junto | **cada serviço isoladamente** |
| tecnologia | única | pode variar por serviço |
| banco de dados | compartilhado | **um por serviço** (database per service) |
| complexidade | simples no início | **operacional alta** (rede, observabilidade) |
| falhas | uma falha pode derrubar tudo | falhas **isoladas** (se bem projetado) |
| equipes | grandes, acopladas | **pequenas e autônomas** |

**Desvantagens:** complexidade distribuída, latência de rede, **consistência de dados**, testes e depuração mais difíceis, necessidade de **DevOps maduro**.

### Componentes e padrões típicos
- **API Gateway:** **porta de entrada única**; roteamento, autenticação, limitação de taxa, agregação. (No Spring: **Spring Cloud Gateway**.)
- **Service Discovery (registro e descoberta):** os serviços se registram e são encontrados dinamicamente (**Eureka**, Consul).
- **Balanceamento de carga** do lado do cliente ou servidor.
- **Configuração centralizada** (Spring Cloud Config).
- **Circuit Breaker (disjuntor):** interrompe chamadas a um serviço que está falhando, evitando **falhas em cascata** (Resilience4j, Hystrix). Estados: **fechado, aberto, meio-aberto**.
- **Retry, timeout, bulkhead (isolamento).**
- **Padrão Saga:** mantém a **consistência entre serviços** sem transação distribuída, com uma sequência de transações locais e **compensações** (coreografia ou orquestração).
- **Database per service**; **CQRS** (separar comandos de consultas) e **Event Sourcing** (guardar eventos em vez do estado).
- **Observabilidade:** logs centralizados, **métricas** (Prometheus), **rastreamento distribuído** (tracing: Zipkin, Jaeger, OpenTelemetry).
- **Contêineres e orquestração:** Docker e Kubernetes.
- **Comunicação:** **síncrona** (REST, gRPC) ou **assíncrona** (mensageria: RabbitMQ, Kafka).
- **Domain-Driven Design (DDD):** modelagem por domínio; **contexto delimitado (bounded context)** orienta a divisão dos serviços.

### Quando usar
Sistemas grandes, com equipes múltiplas e necessidade de escala e entrega independente. Para sistemas pequenos, um **monolito modular** é muitas vezes melhor.

## 6. Outros estilos
- **Orientada a eventos (EDA):** componentes **publicam e consomem eventos** (baixo acoplamento, assíncrona). Broker: Kafka, RabbitMQ.
- **Pipes e filtros**, **cliente-servidor**, **peer-to-peer**, **hexagonal (ports and adapters)**, **Clean Architecture** (dependências apontam para dentro, em direção ao domínio), **serverless/FaaS** (funções na nuvem), **camadas**.
- **Arquitetura corporativa:** **TOGAF**.
- **Documentação:** modelo **C4** (contexto, contêineres, componentes, código), visões 4+1.

## 7. Erros comuns
1. **Confundir o número de padrões** (23: 5, 7 e 11).
2. **Confundir Adapter (adapta interface) com Facade (simplifica um subsistema).**
3. **Confundir Decorator (acrescenta comportamento) com Proxy (controla acesso).**
4. **Achar que REST é protocolo** (é estilo arquitetural).
5. **Esquecer que REST é stateless.**
6. **Achar que microsserviços resolvem tudo** (trazem complexidade).
7. **Compartilhar um único banco entre microsserviços.**
8. **Confundir Observer (notificação) com Strategy (algoritmos intercambiáveis).**
9. **Aplicar herança onde composição serve melhor.**

## 8. Resumo
- **SOLID:** SRP, OCP, LSP, ISP, DIP (injeção de dependência concretiza o DIP).
- **GoF (23):** criacionais (5: Singleton, Factory Method, Abstract Factory, Builder, Prototype), estruturais (7: Adapter, Decorator, Facade, Proxy, Composite, Bridge, Flyweight), comportamentais (11: Observer, Strategy, Template Method, State, Command, Iterator, Chain of Responsibility...).
- **Camadas** (apresentação, negócio, dados), **MVC**, **cliente-servidor** em 2 e 3 camadas.
- **SOA:** serviços de baixo acoplamento; **SOAP/WSDL/UDDI/ESB**; **REST** (stateless, URIs, métodos HTTP, JSON).
- **Microsserviços:** pequenos, autônomos, banco por serviço; **API Gateway, descoberta (Eureka), circuit breaker, saga**; custo de complexidade distribuída.`},
"trf21_2":{q:[["Qual é o nível 3 de maturidade do CMMI?", ["Gerenciado", "Definido", "Em otimização"], 1, "Os processos são padronizados e documentados na organização."], ["Qual o nível mais alto do CMMI por estágios?", ["3", "4", "5"], 2, "Nível 5: Em otimização."], ["No MPS.BR, qual é o nível mais baixo?", ["A", "G", "D"], 1, "A ordem de subida é G, F, E, D, C, B, A."], ["Quantos níveis de maturidade tem o MR-MPS-SW?", ["5", "7", "9"], 1, "São sete: G, F, E, D, C, B e A."], ["Qual instituição mantém o programa MPS.BR?", ["SOFTEX", "ISO", "CNJ"], 0, "A SOFTEX é a associação para a promoção da excelência do software brasileiro."], ["Qual a diferença entre entrega contínua e implantação contínua?", ["Na entrega contínua a liberação para produção exige decisão humana; na implantação contínua ela é automática", "São idênticas", "A implantação contínua exige aprovação manual"], 0, "O código pronto é implantado sozinho quando passa nos testes."], ["O que é infraestrutura como código (IaC)?", ["Descrever a infraestrutura em arquivos versionados e reprodutíveis", "Programar em linguagem de máquina", "Comprar servidores em nuvem"], 0, "Ferramentas: Terraform e Ansible."], ["Qual estratégia de implantação libera a nova versão para uma pequena parcela dos usuários antes de ampliar?", ["Blue-green", "Canary", "Big bang"], 1, "Permite detectar problemas com baixo impacto."], ["O que significa 'shift left' no DevSecOps?", ["Antecipar a segurança para as etapas iniciais do ciclo", "Transferir a segurança para o fim", "Eliminar os testes"], 0, "Falhas achadas cedo são mais baratas de corrigir."], ["Qual ferramenta/técnica analisa o código-fonte sem executá-lo?", ["SAST", "DAST", "Teste de carga"], 0, "O DAST testa a aplicação em execução."]],e:[["Associe cada nível de maturidade do CMMI à sua característica: (a) processos ad hoc; (b) medição estatística; (c) padrão organizacional; (d) melhoria contínua; (e) gerência por projeto.", "(a) **Nível 1 (Inicial).** (b) **Nível 4.** (c) **Nível 3 (Definido).** (d) **Nível 5.** (e) **Nível 2 (Gerenciado).**"], ["Liste as sete áreas de processo do nível 2 do CMMI-DEV.", "**REQM** (requisitos), **PP** (planejamento de projeto), **PMC** (monitoramento e controle), **SAM** (acordos com fornecedores), **MA** (medição e análise), **PPQA** (garantia da qualidade), **CM** (gestão de configuração)."], ["Ordene do menor para o maior os níveis do MPS.BR e indique a quais níveis do CMMI correspondem G/F, C, B e A.", "**G, F, E, D, C, B, A.** Aproximadamente: G/F = nível 2; C = nível 3; B = nível 4; A = nível 5."], ["Monte um pipeline CI/CD simples em etapas.", "Commit no Git → build → testes unitários → análise estática (qualidade e segurança) → empacotar (imagem Docker) → implantar em homologação → testes de integração → aprovação → produção → monitoramento."], ["Compare blue-green e canary.", "**Blue-green:** dois ambientes completos; troca todo o tráfego de uma vez, com rollback rápido. **Canary:** libera a nova versão a uma pequena parcela de usuários e aumenta gradualmente, limitando o impacto de falhas."], ["Cite quatro ferramentas de segurança em um pipeline DevSecOps e o que cada uma faz.", "**SAST** (analisa o código-fonte), **SCA** (vulnerabilidades em dependências), **DAST** (testa a aplicação em execução), **varredura de imagens de contêiner** ou **detecção de segredos** no repositório."], ["Cite as quatro métricas DORA.", "Frequência de implantação, tempo de espera para mudanças (lead time), taxa de falha de mudanças e tempo médio de recuperação (MTTR)."], ["Por que o DevOps é considerado antes de tudo uma cultura?", "Porque depende de **colaboração e responsabilidade compartilhada** entre desenvolvimento e operações, com feedback rápido e melhoria contínua. As ferramentas apenas viabilizam essa cultura."]],b:`## Antes de começar
Duas empresas dizem que fazem software "com qualidade". Como saber qual é mesmo confiável? Um contratante público, como um tribunal, precisa de **evidências**: por isso existem **modelos de maturidade**, que avaliam a **capacidade dos processos** de uma organização de produzir software de forma previsível. Os mais citados são o **CMMI-DEV** (americano) e o **MPS.BR** (brasileiro).

E há uma segunda pergunta: como entregar software **rápido e com segurança**, várias vezes por dia? A resposta moderna é a cultura **DevOps** e, com a segurança incluída desde o início, o **DevSecOps**.

Ao final você será capaz de:
- descrever o CMMI-DEV: níveis de maturidade, de capacidade e áreas de processo;
- descrever o MPS.BR (MR-MPS-SW): os sete níveis (G a A);
- explicar DevOps: cultura, CI/CD, infraestrutura como código, monitoramento;
- explicar DevSecOps e o conceito de shift left;
- distinguir entrega contínua de implantação contínua.

## 1. Maturidade de processos
**Ideia central:** "a qualidade do produto é largamente determinada pela qualidade do processo". Quanto mais **maduro** o processo (definido, medido, melhorado), mais **previsíveis** os resultados.

**Analogia: a cozinha.** Uma cozinha imatura depende do talento do cozinheiro do dia: às vezes sai ótimo, às vezes não. Uma cozinha madura tem receitas padronizadas, medições, treinamento e melhoria: o prato sai sempre igual.

## 2. CMMI (Capability Maturity Model Integration)
Modelo do **SEI** (Software Engineering Institute, da Universidade Carnegie Mellon; hoje mantido pelo **CMMI Institute/ISACA**). O **CMMI-DEV** é voltado a **desenvolvimento** de produtos e serviços (existem também CMMI-SVC, para serviços, e CMMI-ACQ, para aquisição). O edital cita o **CMMI-DEV**; a versão tradicional é a **1.3**, e há a **V2.0**.

### Duas representações (CMMI 1.3)
- **Por estágios (staged):** a organização recebe **um nível de maturidade (1 a 5)**.
- **Contínua:** cada **área de processo** recebe um **nível de capacidade (0 a 3)** (a v1.3 chega ao 3).

### Níveis de maturidade
| nível | nome | característica |
|---|---|---|
| **1** | **Inicial** | processos **ad hoc**, caóticos; sucesso depende de **heróis** |
| **2** | **Gerenciado** | processos **planejados e controlados por projeto**; disciplina básica |
| **3** | **Definido** | processos **padronizados** na organização, **documentados e ajustados** (processo padrão) |
| **4** | **Gerenciado quantitativamente** | processos **medidos e controlados estatisticamente** |
| **5** | **Em otimização** | **melhoria contínua** orientada por dados, e inovação |

**Macete:** 1 caos, 2 gerencia (projetos), 3 define (organização), 4 quantifica (mede), 5 otimiza.

### Níveis de capacidade (representação contínua)
**0 Incompleto**, **1 Executado**, **2 Gerenciado**, **3 Definido**.

### Áreas de processo (22 no CMMI-DEV 1.3)
Agrupadas por categoria:
- **Gestão de projetos:** Planejamento de Projeto (PP), Monitoramento e Controle de Projeto (PMC), Gestão de Requisitos (REQM, nível 2), **Gestão de Acordos com Fornecedores (SAM)**, Gestão Integrada de Projeto (IPM), Gestão de Riscos (RSKM), **Gestão Quantitativa de Projeto (QPM)**.
- **Engenharia:** Desenvolvimento de Requisitos (RD), Solução Técnica (TS), Integração de Produto (PI), Verificação (VER), Validação (VAL).
- **Suporte:** **Gestão de Configuração (CM)**, **Garantia da Qualidade de Processo e de Produto (PPQA)**, **Medição e Análise (MA)**, Análise e Resolução de Decisões (DAR), Análise Causal e Resolução (CAR).
- **Gestão de processos:** Foco no Processo Organizacional (OPF), Definição do Processo Organizacional (OPD), Treinamento Organizacional (OT), **Desempenho do Processo Organizacional (OPP)**, **Gestão do Desempenho Organizacional (OPM)**.

**Por nível de maturidade:**
- **Nível 2 (7 áreas):** REQM, PP, PMC, SAM, MA, PPQA, CM.
- **Nível 3:** RD, TS, PI, VER, VAL, OPF, OPD, OT, IPM, RSKM, DAR.
- **Nível 4:** OPP, QPM.
- **Nível 5:** OPM, CAR.

### Metas e práticas
Cada área tem **metas específicas (SG)** e **práticas específicas (SP)**; e **metas genéricas (GG)** e **práticas genéricas (GP)** que valem para todas, indicando a institucionalização.

### Avaliação
O método **SCAMPI** (classes A, B e C) avalia a aderência (A é a oficial, que gera o nível). O **CMMI V2.0** (2018) mudou a estrutura (práticas por áreas de capacidade, níveis de maturidade 0 a 5 e foco em desempenho).

## 3. MPS.BR (MR-MPS-SW)
**Melhoria de Processo do Software Brasileiro**, programa da **SOFTEX**, criado para tornar a melhoria de processo **acessível a empresas brasileiras**, especialmente pequenas e médias, com custo menor que o do CMMI. É compatível com a **ISO/IEC 12207** (ciclo de vida) e **ISO/IEC 15504/33000** (avaliação) e com o **CMMI-DEV**.

O **Modelo de Referência MR-MPS-SW** tem **sete níveis de maturidade**, de **G (o mais baixo) a A (o mais alto)**:

| nível MPS.BR | nome | correspondência aproximada no CMMI |
|---|---|---|
| **G** | Parcialmente Gerenciado | início do nível 2 |
| **F** | Gerenciado | nível 2 |
| **E** | Parcialmente Definido | parte do nível 3 |
| **D** | Largamente Definido | parte do nível 3 |
| **C** | Definido | nível 3 |
| **B** | Gerenciado Quantitativamente | nível 4 |
| **A** | Em Otimização | nível 5 |

**Macete:** a letra **G** é o primeiro degrau e a **A** é o topo (ao contrário do que se espera). A ordem de subida: **G, F, E, D, C, B, A**.

Os níveis do MPS.BR são mais **graduais** nos primeiros degraus (7 níveis contra 5), facilitando o avanço de pequenas empresas.

### Estrutura do programa MPS.BR
- **MR-MPS-SW** (software), **MR-MPS-SV** (serviços), **MR-MPS-GOV** (governança de TIC).
- **Avaliação:** por **instituições avaliadoras**, com **validade de 3 anos**.
- **Processos do MR-MPS-SW:** **Gerência de Projetos (GPR)**, **Gerência de Requisitos (GRE)**, **Aquisição (AQU)**, **Medição (MED)**, **Garantia da Qualidade (GQA)**, **Gerência de Configuração (GCO)**, **Gerência de Portfólio de Projetos (GPP)**, Gerência de Reutilização (GRU), Desenvolvimento de Requisitos (DRE), Projeto e Construção do Produto (PCP), Integração do Produto (ITP), Verificação (VER), Validação (VAL), **Gerência de Riscos (GRI)**, **Gerência de Decisões (GDE)**, **Desempenho do Processo Organizacional (DFP)**, etc.

## 4. DevOps
**DevOps** (Development + Operations) é uma **cultura e conjunto de práticas** que integra **desenvolvimento e operações** para entregar software **mais rápido, com mais qualidade e confiabilidade**.

**O problema clássico:** desenvolvedores querem **mudar** (entregar novidades); operações querem **estabilidade** (não mudar). Há atritos e entregas lentas e arriscadas ("muro da confusão"). DevOps derruba o muro: **responsabilidade compartilhada**.

**Analogia: a corrida de revezamento.** Em vez de o bastão cair a cada troca entre as equipes, todos treinam juntos a passagem, de forma automatizada e frequente.

### Pilares (CALMS)
- **C**ulture (cultura de colaboração).
- **A**utomation (automação).
- **L**ean (fluxo enxuto, pequenos lotes).
- **M**easurement (medir tudo).
- **S**haring (compartilhar conhecimento).

### O ciclo DevOps (infinito)
**Planejar → Codificar → Construir (build) → Testar → Liberar → Implantar → Operar → Monitorar** e volta ao planejamento.

### Integração Contínua (CI)
Desenvolvedores **integram o código ao repositório compartilhado várias vezes ao dia**; a cada integração, um **servidor automatizado** executa o **build e os testes**, detectando problemas **cedo**.
- Ferramentas: **Jenkins, GitLab CI, GitHub Actions, Azure DevOps, CircleCI**.
- Práticas: repositório único (**Git**), build automatizado, **testes automatizados**, builds rápidos, corrigir builds quebrados imediatamente.

### Entrega Contínua (Continuous Delivery) x Implantação Contínua (Continuous Deployment)
- **CD – Entrega contínua:** todo código aprovado fica **pronto para ser implantado** em produção, mas a **liberação exige decisão humana** (botão).
- **CD – Implantação contínua:** todo código que passa em todos os testes é **implantado automaticamente** em produção, **sem intervenção humana**.

### Pipeline CI/CD
    Commit -> Build -> Testes unitários -> Análise estática -> Empacotar (imagem Docker)
           -> Implantar em homologação -> Testes de integração/aceitação
           -> (aprovação) -> Produção -> Monitorar

### Infraestrutura como código (IaC)
Descrever a infraestrutura (servidores, redes, configurações) em **arquivos de código versionados**, em vez de configurá-la manualmente. **Reprodutível, auditável e rápida.**
- **Provisionamento:** **Terraform**, CloudFormation. **Configuração:** **Ansible** (sem agente, YAML), Puppet, Chef.
- **Declarativa** (descreve o estado desejado) x **imperativa**.
- **Imutabilidade:** em vez de alterar servidores, **substituem-se** por novos (imagens, contêineres).

### Contêineres e orquestração
**Docker** empacota a aplicação com suas dependências; **Kubernetes** orquestra contêineres (escala, recuperação, atualizações **rolling**).

### Estratégias de implantação
- **Rolling update:** substitui as instâncias gradualmente.
- **Blue-green:** dois ambientes idênticos (azul = atual, verde = novo); troca-se o tráfego de uma vez; **rollback rápido**.
- **Canary:** libera para uma **pequena parcela** dos usuários e amplia aos poucos.
- **Feature flags:** liga e desliga funcionalidades sem nova implantação.
- **Rollback** (voltar à versão anterior).

### Monitoramento e observabilidade
**Logs, métricas e rastreamentos (traces)**: os três pilares. Ferramentas: Prometheus, Grafana, ELK/EFK, Zabbix, Jaeger. **SRE** (Site Reliability Engineering) usa **SLI, SLO e SLA** e **orçamento de erros**.

### Métricas DORA (desempenho de entrega)
1. **Frequência de implantação.**
2. **Tempo de espera para mudanças (lead time).**
3. **Taxa de falha de mudanças.**
4. **Tempo médio de recuperação (MTTR).**

## 5. DevSecOps
**DevSecOps** incorpora a **segurança em todas as etapas** do ciclo, de forma **automatizada**, em vez de deixá-la só para o fim. Lema: **"shift left"** (deslocar a segurança para a esquerda, ou seja, para o início do ciclo). Quanto mais cedo se acha uma falha, mais barato corrigi-la.

### Práticas e ferramentas no pipeline
- **Modelagem de ameaças** no desenho.
- **SAST** (análise estática do código-fonte; ex.: SonarQube) na fase de código.
- **SCA** (análise de composição de software): vulnerabilidades em **bibliotecas de terceiros** (dependências); gera **SBOM** (lista de componentes).
- **Detecção de segredos** (senhas e chaves no código).
- **DAST** (teste dinâmico da aplicação em execução; ex.: OWASP ZAP).
- **IAST** (instrumentação durante os testes).
- **Varredura de imagens** de contêineres e **IaC scanning**.
- **Gestão de segredos** (cofres: Vault).
- **Monitoramento contínuo e resposta a incidentes**; **política como código**.
- **Responsabilidade compartilhada**: segurança é de todos.

## 6. Erros comuns
1. **Confundir os níveis do CMMI** (1 a 5) e do MPS.BR (G a A, sete níveis).
2. **Achar que o nível 1 do CMMI é "ruim por definição"** (é o ponto de partida ad hoc).
3. **Dizer que o MPS.BR tem a letra A como o nível mais baixo.**
4. **Confundir entrega contínua (decisão humana) com implantação contínua (automática).**
5. **Achar que DevOps é só ferramenta** (é, antes de tudo, cultura).
6. **Achar que DevSecOps deixa a segurança para o fim.**
7. **Confundir SAST (código-fonte) e DAST (aplicação em execução).**
8. **Confundir maturidade (organização) com capacidade (área de processo).**

## 7. Resumo
- **CMMI-DEV:** maturidade **1 Inicial, 2 Gerenciado, 3 Definido, 4 Gerenciado quantitativamente, 5 Em otimização**; capacidade 0 a 3; áreas de processo (nível 2: REQM, PP, PMC, SAM, MA, PPQA, CM); avaliação SCAMPI.
- **MPS.BR (MR-MPS-SW):** 7 níveis, **G (Parcialmente gerenciado), F, E, D, C, B, A (Em otimização)**; da SOFTEX; compatível com ISO 12207 e CMMI.
- **DevOps:** cultura (CALMS), **CI** (integração contínua), **entrega contínua** x **implantação contínua**, **IaC** (Terraform, Ansible), contêineres, monitoramento; estratégias blue-green, canary, rolling.
- **DevSecOps:** segurança no pipeline (shift left): SAST, DAST, SCA, varredura de imagens e segredos.`},
"trf21_4":{q:[["Qual a duração máxima da Reunião Diária (Daily Scrum)?", ["15 minutos", "30 minutos", "1 hora"], 0, "É timeboxed em 15 minutos, independentemente do tamanho da Sprint."], ["Quem é responsável pelo Backlog do Produto no Scrum?", ["Scrum Master", "Product Owner", "Desenvolvedores"], 1, "O PO maximiza o valor e gerencia o Backlog do Produto."], ["Qual evento do Scrum inspeciona a forma de trabalhar do time para melhorar?", ["Revisão da Sprint", "Retrospectiva da Sprint", "Planejamento da Sprint"], 1, "A Revisão inspeciona o produto, e a Retrospectiva, o processo."], ["Qual a duração máxima de uma Sprint?", ["2 semanas", "1 mês", "3 meses"], 1, "A Sprint tem duração fixa de no máximo um mês."], ["Qual é o compromisso associado ao Incremento no Scrum?", ["Meta da Sprint", "Definição de Pronto", "Meta do Produto"], 1, "A Definição de Pronto descreve a qualidade exigida do incremento."], ["Qual prática do XP envolve dois programadores em um computador?", ["Refatoração", "Programação em pares", "Propriedade coletiva"], 1, "Um dirige (piloto) e o outro revisa (navegador)."], ["Quais são as quatro fases do RUP?", ["Concepção, Elaboração, Construção e Transição", "Análise, Projeto, Código e Teste", "Planejar, Fazer, Verificar e Agir"], 0, "Cada fase tem iterações e termina em um marco."], ["No Kanban, qual prática limita a quantidade de itens simultâneos em cada etapa?", ["Planning Poker", "Limite de WIP", "Retrospectiva"], 1, "O WIP limitado revela gargalos e melhora o fluxo."], ["Pela Lei de Little, qual o lead time com WIP de 12 itens e vazão de 4 itens por semana?", ["3 semanas", "8 semanas", "48 semanas"], 0, "Lead time = WIP / vazão = 12 / 4."], ["Qual NÃO é um desperdício do Lean em software?", ["Troca de tarefas", "Defeitos", "Trabalho em equipe"], 2, "Trabalho em equipe não é desperdício. Os sete incluem trabalho parcial, extras, reaprendizado, trocas, esperas, movimentação e defeitos."]],e:[["Escreva uma história de usuário para consultar o andamento de um processo e dois critérios de aceitação.", "**Como** advogado, **quero** consultar o andamento do processo pelo número, **para** acompanhar prazos. Critérios: (1) aceita número no formato CNJ e valida o dígito; (2) mostra as movimentações em ordem cronológica decrescente."], ["Classifique: (a) 'o time mostra o incremento às partes interessadas'; (b) 'o time decide como melhorar seu trabalho'; (c) 'o time define o que e como entregar na Sprint'.", "(a) **Revisão da Sprint.** (b) **Retrospectiva da Sprint.** (c) **Planejamento da Sprint.**"], ["Um time quer saber se a equipe consegue entregar 40 pontos na próxima Sprint. Que dado histórico usar e como?", "A **velocidade**: média de story points concluídos nas Sprints anteriores. Se a média é 32 a 38, entregar 40 é arriscado e o planejamento deve considerar isso."], ["Calcule o lead time de um Kanban com WIP médio 20 e vazão de 5 itens por semana. O que fazer para reduzi-lo pela metade?", "Lead time = 20 / 5 = **4 semanas**. Reduzir o WIP para 10 (mantida a vazão) leva a **2 semanas**."], ["Relacione cada fase do RUP a um marco: Concepção, Elaboração, Construção, Transição.", "**Concepção:** objetivos do ciclo de vida. **Elaboração:** arquitetura estável. **Construção:** capacidade operacional inicial. **Transição:** lançamento do produto."], ["Aponte dois erros: 'O Scrum Master define as tarefas e cobra os desenvolvedores; o PO é um comitê de três diretores'.", "(1) O SM é um **líder-servidor** que apoia o time e remove impedimentos, **não gerencia** os desenvolvedores, que são **autogerenciáveis**. (2) O PO é **uma única pessoa**, não um comitê."], ["Cite cinco práticas do XP.", "Por exemplo: programação em pares, **TDD**, integração contínua, refatoração, pequenas versões, projeto simples, propriedade coletiva do código, cliente presente, semana de 40 horas."], ["Diferencie lead time e cycle time em um Kanban.", "**Lead time:** do **pedido** do cliente até a entrega (inclui a espera na fila). **Cycle time:** do **início do trabalho** até a entrega (só o tempo de execução)."], ["Compare Scrum e Kanban quanto a cadência, papéis e mudanças.", "**Scrum:** Sprints fixas, papéis definidos (PO, SM, Desenvolvedores), mudanças evitadas durante a Sprint. **Kanban:** fluxo contínuo, sem papéis obrigatórios, mudanças a qualquer momento, com limites de WIP."]],b:`## Antes de começar
Imagine pedir a uma equipe que construa uma casa, sem mostrar nada ao cliente até dois anos depois. Quando ele finalmente vê, descobre que queria uma casa diferente. É o risco dos projetos longos e sequenciais. Os **métodos ágeis** nasceram para reduzir isso: entregar **pouco, com frequência, ouvindo o cliente**.

Esta aula cobre **Scrum, XP, RUP, Lean e Kanban**: três ágeis (Scrum, XP, Kanban), um "enxuto" (Lean) e um processo tradicional iterativo (RUP).

Ao final você será capaz de:
- citar os valores e princípios do Manifesto Ágil;
- descrever papéis, eventos e artefatos do Scrum;
- listar as práticas do XP e seus valores;
- explicar o RUP (fases, disciplinas, melhores práticas);
- explicar os princípios do Lean e os 7 desperdícios;
- usar o Kanban (quadro, WIP, métricas) e comparar com o Scrum.

## 1. O Manifesto Ágil (2001)
Publicado por 17 desenvolvedores nos Estados Unidos. Os **4 valores**: valorizamos mais...

- **Indivíduos e interações** do que processos e ferramentas.
- **Software em funcionamento** do que documentação abrangente.
- **Colaboração com o cliente** do que negociação de contratos.
- **Responder a mudanças** do que seguir um plano.

("Mais" não quer dizer que o item da direita seja ignorado.)

### Os 12 princípios (resumo)
Satisfazer o cliente com **entregas contínuas e adiantadas**; **acolher mudanças**, mesmo tardias; entregar **com frequência** (de semanas a meses, preferindo o menor prazo); **negócio e desenvolvedores juntos** diariamente; **pessoas motivadas**; **conversa face a face** é a mais eficiente; **software funcionando é a principal medida de progresso**; **ritmo sustentável**; **atenção contínua à excelência técnica**; **simplicidade** ("a arte de maximizar o trabalho não realizado"); **equipes autogerenciadas**; **reflexão e ajuste regulares**.

## 2. Scrum
**Scrum** é um **framework** (não é metodologia nem processo prescritivo) **leve** para gerar valor por meio de **soluções adaptativas** para problemas complexos. Baseado no **empirismo** e no **pensamento Lean**.

### Os três pilares do empirismo
1. **Transparência:** o processo e o trabalho são visíveis.
2. **Inspeção:** verificam-se frequentemente o progresso e os artefatos.
3. **Adaptação:** ajusta-se quando algo se desvia.

### Valores
**Comprometimento, foco, abertura, respeito e coragem.**

### O time Scrum (Guia 2020)
Um único time, sem hierarquia interna, com **três responsabilidades (accountabilities)**:
- **Product Owner (PO):** **maximiza o valor** do produto; **gerencia o Backlog do Produto**; é **uma pessoa**, não um comitê.
- **Scrum Master (SM):** **responsável por estabelecer o Scrum** e pela **eficácia do time**; é um **líder-servidor** (remove impedimentos, facilita, orienta); **não é gerente** do time.
- **Desenvolvedores (Developers):** quem **cria qualquer aspecto** do incremento utilizável a cada Sprint (programadores, testadores, analistas...). **Autogerenciáveis**, multifuncionais. Tamanho típico: **10 ou menos pessoas** no time todo.

(Antes de 2020, falava-se de "Time de Desenvolvimento" e dos "3 papéis".)

### Eventos (todos com duração máxima: **timeboxed**)
| evento | finalidade | duração máxima |
|---|---|---|
| **Sprint** | contêiner dos demais eventos; ciclo de trabalho | **até 1 mês** (duração fixa) |
| **Planejamento da Sprint (Sprint Planning)** | define **o que** (valor) e **como** será feito na Sprint; produz a **Meta da Sprint** | **8 h** para Sprint de 1 mês |
| **Reunião diária (Daily Scrum)** | **inspeciona o progresso** rumo à Meta da Sprint e adapta o plano | **15 minutos**, todos os dias, mesmo horário e local |
| **Revisão da Sprint (Sprint Review)** | **inspeciona o resultado** com as partes interessadas e adapta o Backlog | **4 h** para Sprint de 1 mês |
| **Retrospectiva da Sprint** | **inspeciona a própria forma de trabalhar** (pessoas, processos, ferramentas) e planeja melhorias | **3 h** para Sprint de 1 mês |

- Durante a Sprint: **não se fazem mudanças que coloquem a Meta da Sprint em risco**; a qualidade não diminui; o Backlog é refinado; o escopo pode ser **renegociado** com o PO.
- A Sprint só pode ser **cancelada pelo Product Owner**.
- **Refinamento do Backlog** (não é um evento formal): atividade contínua de detalhar e ordenar os itens.

### Artefatos e seus compromissos
| artefato | compromisso | descrição |
|---|---|---|
| **Backlog do Produto** | **Meta do Produto (Product Goal)** | lista **ordenada** de tudo que se sabe necessário; fonte única do trabalho; **dinâmico**; gerenciado pelo PO |
| **Backlog da Sprint** | **Meta da Sprint (Sprint Goal)** | **itens selecionados** + plano para entregá-los; **pertence aos Desenvolvedores** |
| **Incremento** | **Definição de Pronto (Definition of Done, DoD)** | passo concreto rumo à Meta do Produto; **utilizável** e que atende à DoD |

- **Definição de Pronto:** descrição **formal** do estado do incremento quando atende às medidas de qualidade exigidas. Um item que não atende à DoD **não é liberado nem apresentado** na Revisão; volta ao Backlog.
- **Critérios de aceitação:** condições de cada item.

### Histórias de usuário
**Descrições curtas** de funcionalidade, sob a perspectiva do usuário: "**Como** [papel], **quero** [funcionalidade], **para** [benefício]". Boa história segue o **INVEST**: **I**ndependente, **N**egociável, **V**aliosa, **E**stimável, **S**mall (pequena), **T**estável.
- **Épico:** história grande, a ser quebrada. **Tarefas:** passos técnicos.

### Estimativa
- **Story points:** tamanho **relativo** (esforço, complexidade, incerteza), muitas vezes na **sequência de Fibonacci** (1, 2, 3, 5, 8, 13).
- **Planning Poker:** a equipe estima em cartas e discute as diferenças.
- **Velocidade (velocity):** story points concluídos por Sprint, usada para prever.
- **Burndown chart:** trabalho restante x tempo.

## 3. XP (Extreme Programming)
Método ágil criado por **Kent Beck**, focado em **práticas de engenharia** para desenvolver com qualidade sob requisitos que mudam.

### Valores
**Comunicação, simplicidade, feedback, coragem e respeito.**

### Práticas (as clássicas)
- **Jogo do planejamento (planning game):** o cliente prioriza histórias; a equipe estima.
- **Pequenas versões (small releases):** entregas frequentes.
- **Metáfora:** visão compartilhada simples do sistema.
- **Projeto simples (simple design):** o mais simples que funciona.
- **Testes** (inclui **TDD** e **testes de aceitação do cliente**).
- **Refatoração:** melhorar o código sem mudar o comportamento.
- **Programação em pares:** dois programadores em uma máquina (piloto e navegador).
- **Propriedade coletiva do código:** qualquer um altera qualquer parte.
- **Integração contínua.**
- **Semana de 40 horas (ritmo sustentável).**
- **Cliente presente (on-site customer).**
- **Padrões de codificação.**

### Ciclos
Ciclo de **releases** (semanas a meses) e **iterações** (1 a 3 semanas).

### Papéis
Cliente, programador, testador, **coach** (treinador), **tracker** (acompanhador), gerente.

## 4. RUP (Rational Unified Process)
Processo **iterativo e incremental**, da Rational/IBM, baseado na **UML**. **Não é ágil**, mas é **adaptável** (pode ser configurado, por exemplo, no **OpenUP** e no **AUP** ágeis).

### Três características centrais
1. **Dirigido por casos de uso.**
2. **Centrado na arquitetura.**
3. **Iterativo e incremental.**

### Quatro fases (dimensão do tempo)
| fase | objetivo | marco ao final |
|---|---|---|
| **Concepção (Inception)** | **escopo, viabilidade, business case**, riscos iniciais | **objetivos do ciclo de vida** |
| **Elaboração (Elaboration)** | **arquitetura estável**, requisitos principais, riscos maiores tratados | **arquitetura do ciclo de vida** |
| **Construção (Construction)** | desenvolver o produto, **a maior parte do código** | **capacidade operacional inicial** |
| **Transição (Transition)** | **entregar aos usuários**, beta, treinamento | **lançamento do produto** |

Cada fase tem **iterações**.

### Disciplinas (dimensão do conteúdo)
**Seis de engenharia:** modelagem de negócios, **requisitos**, **análise e projeto**, **implementação**, **teste**, **implantação**. **Três de suporte:** **gerência de configuração e mudanças**, **gerência de projeto**, **ambiente**.

### Melhores práticas do RUP (6)
1. Desenvolver **iterativamente**.
2. **Gerenciar requisitos.**
3. Usar **arquitetura baseada em componentes**.
4. **Modelar visualmente** (UML).
5. **Verificar continuamente a qualidade.**
6. **Controlar mudanças.**

### Papéis e artefatos
Papéis (analista de sistemas, arquiteto, desenvolvedor, testador, gerente de projetos); **artefatos** (documento de visão, modelo de casos de uso, modelo de projeto, plano de testes).

## 5. Lean Software Development
Adaptação do **Lean Manufacturing** (**Toyota**) ao software, descrita por **Mary e Tom Poppendieck**. Foco em **eliminar o que não gera valor ao cliente**.

### Sete princípios
1. **Eliminar desperdícios.**
2. **Amplificar o aprendizado.**
3. **Decidir o mais tarde possível** (com responsabilidade).
4. **Entregar o mais rápido possível.**
5. **Dar poder à equipe (empoderar).**
6. **Construir com integridade** (conceitual e percebida).
7. **Ver o todo** (otimizar o sistema inteiro).

### Os sete desperdícios (muda) em software
1. **Trabalho parcialmente pronto.**
2. **Funcionalidades extras** (não solicitadas).
3. **Reaprendizado** (retrabalho de conhecimento).
4. **Troca de tarefas** (multitarefa).
5. **Esperas** (atrasos).
6. **Movimentação** (transferência de conhecimento/artefatos entre pessoas).
7. **Defeitos.**

**Conceitos do Toyota:** **Just-in-Time**, **Kaizen** (melhoria contínua), **Kanban**, **fluxo contínuo**, **mapeamento do fluxo de valor**.

## 6. Kanban
Vem do japonês "cartão visual". Na Toyota, sinalizava a reposição de peças ("puxar o trabalho"). Em software, o **Kanban** (David J. Anderson) é um método para **gerenciar o fluxo de trabalho**, **visualizando-o** e **limitando o trabalho em andamento**.

### Quadro Kanban
Colunas representam o **fluxo** (A fazer, Em andamento, Em revisão, Concluído) e **cartões** representam os itens.

    | Backlog | Fazendo (WIP 3) | Revisão (WIP 2) | Pronto |
    |  [A]    |  [C] [D] [E]    |   [F]           |  [G]   |

### Práticas centrais
1. **Visualizar o fluxo de trabalho.**
2. **Limitar o WIP (work in progress):** número máximo de itens por etapa. **Puxa-se** novo trabalho só quando há capacidade.
3. **Gerenciar o fluxo.**
4. **Tornar as políticas explícitas.**
5. **Implementar ciclos de feedback.**
6. **Melhorar colaborativamente e evoluir experimentalmente.**

### Princípios
**Comece com o que você faz agora**, **concorde em buscar mudanças evolutivas**, **respeite o processo atual e papéis**, **incentive a liderança em todos os níveis**.

### Métricas
- **Lead time:** tempo **total** do pedido até a entrega.
- **Cycle time:** tempo de **trabalho efetivo** (do início da execução à entrega).
- **Throughput (vazão):** itens concluídos por unidade de tempo.
- **WIP.** **Diagrama de fluxo cumulativo (CFD).**
- **Lei de Little:** **Lead time = WIP / Throughput.**

**Exemplo:** WIP médio 12 itens e vazão de 4 itens por semana: lead time = 12 / 4 = **3 semanas**. Para reduzir o prazo, diminua o WIP.

### Gargalos
O WIP limitado **expõe gargalos**: se a coluna "Revisão" está cheia, ninguém puxa novo trabalho até esvaziá-la; a equipe se organiza para destravar.

## 7. Comparando
| | **Scrum** | **XP** | **Kanban** | **RUP** |
|---|---|---|---|---|
| natureza | framework ágil | método ágil de engenharia | método de fluxo | processo iterativo (não ágil) |
| cadência | **Sprints** fixas (até 1 mês) | iterações de 1 a 3 semanas | **fluxo contínuo** | iterações em 4 fases |
| papéis | PO, SM, Desenvolvedores | cliente, programador, coach... | **nenhum obrigatório** | muitos papéis definidos |
| mudança no meio | evitada durante a Sprint | bem-vinda entre iterações | **a qualquer momento** | controlada |
| limite | tempo (timebox) | tempo | **WIP** | |
| foco | gestão e entrega de valor | **práticas técnicas** | otimizar o fluxo | arquitetura e casos de uso |
| medida | velocidade | | lead time, throughput | |

**Scrumban:** combina Scrum (papéis e eventos) com Kanban (fluxo e WIP).

## 8. Escala e outros
- **Escalando o ágil:** **SAFe**, **LeSS**, **Nexus**, **Scrum@Scale**, **Spotify**.
- **Outros ágeis:** **FDD** (orientado a funcionalidades), **DSDM**, **Crystal**, **Design Thinking** e **Lean Startup** (MVP: produto mínimo viável; construir-medir-aprender).
- **Ágil no setor público:** contratação ágil com **pontos de função/UST**, atenção a **instruções normativas** (como a IN SGD) e à necessidade de **documentação mínima** exigida por controle.

## 9. Erros comuns
1. **Dizer que o Scrum é uma metodologia prescritiva** (é um framework).
2. **Achar que o Scrum Master é o gerente do time.**
3. **Esquecer que a reunião diária tem 15 minutos** e é dos **Desenvolvedores**.
4. **Confundir Revisão (o produto) e Retrospectiva (o processo).**
5. **Achar que o Product Owner é um comitê.**
6. **Confundir Backlog do Produto (PO) e Backlog da Sprint (Desenvolvedores).**
7. **Achar que o Kanban tem iterações fixas e papéis obrigatórios.**
8. **Confundir lead time e cycle time.**
9. **Dizer que o XP não usa testes** (testes são centrais: TDD).
10. **Confundir as fases do RUP** (Concepção, Elaboração, Construção, Transição).

## 10. Resumo
- **Manifesto Ágil:** 4 valores e 12 princípios.
- **Scrum:** empirismo (transparência, inspeção, adaptação); **PO, SM, Desenvolvedores**; eventos **Sprint (≤1 mês), Planejamento, Diária (15 min), Revisão, Retrospectiva**; artefatos **Backlog do Produto, Backlog da Sprint, Incremento** (com Meta do Produto, Meta da Sprint e Definição de Pronto).
- **XP:** valores (comunicação, simplicidade, feedback, coragem, respeito); práticas: TDD, par, integração contínua, refatoração, releases pequenas, 40 horas.
- **RUP:** iterativo e incremental; **Concepção, Elaboração, Construção, Transição**; dirigido por casos de uso e centrado na arquitetura.
- **Lean:** 7 princípios e 7 desperdícios; **Kanban:** visualizar, limitar o WIP, gerenciar o fluxo; **Lei de Little:** lead time = WIP / vazão.`},
"trf21_3":{q:[["Quantos diagramas tem a UML 2.5?", ["9", "13", "14"], 2, "São 7 estruturais e 7 comportamentais."], ["Qual diagrama mostra a topologia física, com nós e artefatos?", ["Componentes", "Implantação (deployment)", "Pacotes"], 1, "Ele distribui os artefatos nos nós (servidores e dispositivos)."], ["Qual símbolo representa visibilidade protegida (protected)?", ["+", "-", "#"], 2, "+ é público, - é privado, # é protegido e ~ é de pacote."], ["Qual relacionamento é representado por um losango PREENCHIDO?", ["Agregação", "Composição", "Dependência"], 1, "Na composição, a parte não existe sem o todo."], ["Em casos de uso, o relacionamento que indica comportamento OBRIGATÓRIO reutilizado é:", ["extend", "include", "generalização"], 1, "O include é sempre executado pelo caso base."], ["O diagrama que enfatiza a ordem temporal das mensagens entre objetos é o de:", ["Comunicação", "Sequência", "Classes"], 1, "O tempo corre de cima para baixo nas linhas de vida."], ["Qual diagrama descreve os estados de um objeto e as transições por eventos?", ["Atividades", "Máquina de estados", "Objetos"], 1, "Mostra o ciclo de vida de um objeto."], ["O que representa uma raia (swimlane) em um diagrama de atividades?", ["O responsável por cada ação", "Um banco de dados", "Um erro"], 0, "Organiza as atividades por ator ou setor."], ["A UML é:", ["Um processo de desenvolvimento", "Uma linguagem de programação", "Uma notação gráfica padronizada para modelagem"], 2, "Não define processo nem é linguagem de programação."], ["Qual relação tracejada com triângulo vazado liga uma classe à interface que implementa?", ["Realização", "Generalização", "Associação"], 0, "A generalização é de linha cheia com triângulo vazado."]],e:[["Modele em texto: uma Vara possui vários Servidores (que existem sem a vara); um Processo possui Movimentações que não existem sem ele.", "Vara **o——** Servidor (**agregação**, 1 para 0..*). Processo **◆——** Movimentacao (**composição**, 1 para 0..*)."], ["Desenhe (em texto) a classe 'Parte' com atributos privados nome e cpf e operação pública getNome().", "    +------------------+\n    |      Parte       |\n    +------------------+\n    | - nome: String   |\n    | - cpf: String    |\n    +------------------+\n    | + getNome(): String |\n    +------------------+"], ["No caso de uso 'Protocolar petição' há 'Autenticar usuário' (sempre) e 'Pagar custas' (só se houver cobrança). Indique include e extend.", "'Autenticar usuário': **«include»** (do base para o incluído). 'Pagar custas': **«extend»** (do caso estendido 'Pagar custas' para 'Protocolar petição', com condição)."], ["Quais os diagramas de interação da UML 2.5?", "**Sequência, comunicação, visão geral da interação e temporização.**"], ["Escolha o diagrama: (a) fluxo de aprovação de uma petição com raias por setor; (b) ciclo de vida de um processo; (c) quais servidores e softwares compõem a infraestrutura; (d) o que o usuário pode fazer no sistema.", "(a) **Atividades.** (b) **Máquina de estados.** (c) **Implantação.** (d) **Casos de uso.**"], ["Escreva em texto o diagrama de sequência de um login com alternativa de sucesso e falha.", "Cliente → Sistema: login(u, s). Sistema → Banco: buscar(u). Banco → Sistema: dados. **alt** [senha correta]: Sistema → Cliente: acesso concedido. **else:** Sistema → Cliente: acesso negado."], ["Diferencie diagrama de classes e diagrama de objetos.", "O de **classes** mostra o modelo geral (tipos e relacionamentos). O de **objetos** mostra **instâncias** concretas e seus valores em um instante (p1 : Processo)."], ["Qual a diferença de multiplicidade entre '0..1' e '1..*'?", "`0..1`: zero ou um (opcional). `1..*`: um ou mais (pelo menos um é obrigatório)."]],b:`## Antes de começar
Antes de construir uma casa, o arquiteto desenha **plantas**: uma da estrutura, outra da parte elétrica, outra da hidráulica. Cada desenho mostra **um aspecto** do mesmo prédio. A **UML** (Unified Modeling Language, "linguagem de modelagem unificada") faz isso com software: oferece **diagramas padronizados** para descrever o sistema sob vários ângulos, de modo que analistas, programadores e clientes se entendam.

Ao final você será capaz de:
- explicar o que é a UML e a classificação dos 14 diagramas da versão 2.5;
- ler e desenhar diagramas de classes (visibilidade, multiplicidade, relacionamentos);
- construir diagramas de casos de uso (include, extend, generalização);
- ler diagramas de sequência, atividades e estados;
- reconhecer diagramas de componentes, implantação, pacotes e objetos.

## 1. O que é a UML
- Linguagem **gráfica** padronizada (pelo **OMG**, também é norma **ISO/IEC 19501**) para **especificar, visualizar, construir e documentar** sistemas de software.
- **Não é um método ou processo** (não diz como desenvolver), e **não é uma linguagem de programação**. É uma **notação**.
- Criada nos anos 1990 pela unificação dos métodos de **Booch, Rumbaugh (OMT) e Jacobson (OOSE)**, os "três amigos". Versão atual: **2.5.1**.
- **Independente de processo e de linguagem**, mas muito associada à orientação a objetos e ao **RUP**.

### Para que modelar
Entender o problema, comunicar a solução, planejar a mudança, documentar, **gerar código** (MDA) e **raciocinar** antes de construir. Níveis: **conceitual** (domínio), **de especificação** e **de implementação**.

## 2. Os 14 diagramas da UML 2.5
Divididos em **dois grandes grupos**:

### Diagramas estruturais (7): mostram a **estrutura estática**
1. **Classes.**
2. **Objetos.**
3. **Componentes.**
4. **Estrutura composta.**
5. **Implantação (deployment).**
6. **Pacotes.**
7. **Perfis (profile).**

### Diagramas comportamentais (7): mostram o **comportamento dinâmico**
1. **Casos de uso.**
2. **Atividades.**
3. **Máquina de estados.**
4. **Interação** (um grupo de 4 diagramas):
   - **Sequência.**
   - **Comunicação** (era "colaboração" na 1.x).
   - **Visão geral da interação.**
   - **Temporização (timing).**

**Contagem:** 7 estruturais + 3 comportamentais "diretos" (casos de uso, atividades, máquina de estados) + 4 de interação = **14**. (Os 4 de interação são comportamentais.)

**Para lembrar os estruturais:** Classe, Objeto, Componente, estrutura Composta, Implantação, Pacote e Perfil (a "foto" do sistema). Os comportamentais mostram o "filme".

## 3. Diagrama de classes (o mais importante)
Mostra **classes**, seus **atributos e operações**, e os **relacionamentos** entre elas. É o diagrama **estrutural** central.

### A classe
Retângulo em **três compartimentos**:

    +---------------------+
    |      Processo       |   <- nome
    +---------------------+
    | - numero: String    |   <- atributos
    | - valor: double     |
    | # situacao: String  |
    +---------------------+
    | + getNumero(): String|  <- operações (métodos)
    | + arquivar(): void  |
    +---------------------+

### Visibilidade
| símbolo | significa |
|---|---|
| **+** | **public** |
| **-** | **private** |
| **#** | **protected** |
| **~** | pacote (package) |

### Elementos
- **Classe abstrata:** nome em *itálico* (ou «abstract»). **Interface:** «interface». **Atributo/método estático:** sublinhado. **Atributo derivado:** precedido de **/**.
- **Estereótipos:** entre « » (ex.: «interface», «entity»).

### Multiplicidade (cardinalidade)
| notação | significado |
|---|---|
| **1** | exatamente um |
| **0..1** | zero ou um (opcional) |
| \`*\` ou \`0..*\` | zero ou mais |
| \`1..*\` | um ou mais |
| **2..5** | de dois a cinco |

### Relacionamentos
1. **Associação:** ligação entre classes (linha simples). Pode ter **nome**, **papéis**, **multiplicidade** e **navegabilidade** (seta). Ex.: Juiz — julga — Processo.
2. **Agregação:** associação **"todo-parte"** em que a **parte pode existir sem o todo**. Losango **vazado** no lado do todo. Ex.: Vara agrega Servidores (se a vara fecha, os servidores existem).
3. **Composição:** "todo-parte" **forte**: a **parte não existe sem o todo** (ciclo de vida atrelado). Losango **preenchido (cheio)**. Ex.: Processo compõe Movimentações (apagado o processo, somem as movimentações).
4. **Generalização (herança):** seta com **triângulo vazado** apontando para a **superclasse**. "é um".
5. **Realização:** **linha tracejada** com **triângulo vazado**, da classe para a **interface** que implementa.
6. **Dependência:** **seta tracejada**: uma classe **usa** outra temporariamente (parâmetro, variável local). A mais fraca.
7. **Classe de associação:** atributos da própria associação (associação N:N com dados, como a data de matrícula).

**Do mais fraco ao mais forte:** dependência < associação < agregação < composição.

**Macete:** composição = losango **cheio** = "preenche a vida do outro" (depende totalmente); agregação = losango **vazio**.

### Exemplo em texto
    Pessoa <|--- Servidor <|--- Analista        (generalização)
    Vara  o---- Servidor                         (agregação: 1 vara tem 0..* servidores)
    Processo *---- Movimentacao                  (composição: 1 processo tem 0..* movimentações)
    Processo ---- Parte  (N:N, com classe de associação Papel)
    Documento ..|> Assinavel                     (realização)

## 4. Diagrama de objetos
**Instantâneo** de objetos e seus valores em um momento. Os nomes aparecem **sublinhados** no formato **objeto : Classe** (ex.: p1 : Processo). Mostra **instâncias**; o de classes mostra o **modelo geral**.

## 5. Diagrama de casos de uso
Descreve **o que o sistema faz do ponto de vista do usuário** (requisitos funcionais), sem detalhar como.

### Elementos
- **Ator:** quem **interage** com o sistema (pessoa, outro sistema, tempo). Boneco ou «actor». Fica **fora** da fronteira.
- **Caso de uso:** **função** que entrega valor ao ator (elipse). Nome: **verbo + substantivo** ("Protocolar petição").
- **Fronteira do sistema:** retângulo que delimita o sistema.
- **Associação:** linha entre ator e caso de uso.

### Relacionamentos entre casos de uso
- **«include» (inclusão):** o caso base **sempre** executa o incluído (**obrigatório**, reuso). Seta tracejada **do base para o incluído**. Ex.: "Protocolar petição" «include» "Autenticar usuário".
- **«extend» (extensão):** o comportamento **opcional/condicional** estende o caso base. Seta tracejada **do estendido para o base**. Ex.: "Emitir certidão" ← «extend» "Pagar taxa" (somente se houver cobrança).
- **Generalização:** entre atores (Servidor é Usuário) ou entre casos de uso (Pagar com Cartão especializa Pagar).

**Macete:** include = **inclui sempre** (como o login); extend = **estende às vezes** (se condição).

### Especificação do caso de uso (texto)
Nome, atores, **pré-condições**, **fluxo principal**, **fluxos alternativos e de exceção**, **pós-condições**, regras de negócio.

## 6. Diagrama de sequência
Mostra a **troca de mensagens entre objetos ao longo do tempo**. É o mais usado dos diagramas de interação.

- **Linhas de vida (lifelines):** retângulos no topo com uma **linha tracejada** vertical (o tempo corre **para baixo**).
- **Barras de ativação:** retângulos finos sobre a linha de vida (objeto executando).
- **Mensagens:** setas horizontais:
  - **Síncrona:** seta **cheia** (o remetente espera).
  - **Assíncrona:** seta **aberta** (não espera).
  - **Retorno:** seta **tracejada**.
  - **Criação:** aponta para o novo objeto; **destruição:** um **X**.
- **Fragmentos combinados:** **alt** (alternativas, como if/else), **opt** (opcional), **loop** (repetição), **par** (paralelo), **ref** (referência a outra interação).

### Exemplo (em texto)
    Cliente -> Sistema: login(usuario, senha)
    Sistema -> Banco: buscarUsuario(usuario)
    Banco --> Sistema: dadosUsuario
    alt senha correta
        Sistema --> Cliente: acesso concedido
    else
        Sistema --> Cliente: acesso negado

## 7. Diagrama de comunicação
Mesma informação do de sequência, mas **organizada pela estrutura de ligação entre objetos**, com mensagens **numeradas** (1, 1.1, 2...). Enfatiza **quem se relaciona com quem**; o de sequência enfatiza o **tempo**.

## 8. Diagrama de atividades
Mostra o **fluxo de trabalho/algoritmo**, parecido com um **fluxograma** (processos de negócio, lógica de caso de uso).

- **Nó inicial** (círculo preenchido), **nó final** (círculo com borda: alvo).
- **Ação/atividade** (retângulo arredondado).
- **Decisão** e **junção (merge)** (losango).
- **Bifurcação (fork)** e **união (join)** (barra grossa): **paralelismo**.
- **Raias (swimlanes):** mostram **quem é responsável** por cada ação.
- **Fluxo de objetos**, **fim de fluxo** (X, termina só aquele fluxo).

## 9. Diagrama de máquina de estados
Descreve os **estados** de **um objeto** ao longo da vida e as **transições** causadas por **eventos**.

- **Estado** (retângulo arredondado), **estado inicial** (círculo cheio), **final** (círculo com borda).
- **Transição:** seta rotulada **evento [condição guarda] / ação**.
- Em um estado: **entry**, **do**, **exit**.
- **Estados compostos** (subestados) e **regiões concorrentes**; **histórico**.

**Exemplo (processo):** Distribuído → (receber petição) → Em andamento → (decisão) → Julgado → (arquivar) → Arquivado.

## 10. Componentes, implantação e pacotes
- **Diagrama de componentes:** mostra os **módulos físicos/lógicos** reutilizáveis do sistema (componentes) e suas **interfaces fornecidas (pirulito) e requeridas (soquete)**. Ex.: componentes Autenticação, Processos e Banco.
- **Diagrama de implantação (deployment):** mostra a **topologia física**: **nós** (servidores, dispositivos) e como os **artefatos** (executáveis, JARs) são distribuídos neles; conexões de rede. Ex.: servidor web, servidor de aplicação, banco de dados.
- **Diagrama de pacotes:** **agrupa elementos** em pacotes e mostra as **dependências** entre eles (organização da arquitetura, camadas).
- **Estrutura composta:** estrutura interna de uma classe (partes, portas, conectores).
- **Diagrama de perfis:** **extensões da UML** com estereótipos.
- **Visão geral da interação:** combina diagramas de atividades e de interação. **Temporização:** mudanças de estado ao longo do tempo (sistemas em tempo real).

## 11. Outras noções
- **OCL (Object Constraint Language):** linguagem para **restrições** em modelos.
- **Estereótipos, restrições e notas** como mecanismos de extensão.
- **MDA/MDD:** desenvolvimento dirigido por modelos.
- **Ferramentas:** Astah, Visual Paradigm, Enterprise Architect, PlantUML, draw.io.
- **Bom uso:** modelos **suficientes** (não precisa modelar tudo), alinhados ao código.

## 12. Erros comuns
1. **Confundir agregação (losango vazio) e composição (losango cheio).**
2. **Inverter a seta do extend** (parte do caso que estende para o base).
3. **Trocar include (obrigatório) e extend (opcional).**
4. **Achar que a UML é um processo ou método.**
5. **Confundir diagrama de sequência (tempo) com comunicação (estrutura).**
6. **Esquecer o número de diagramas** (14: 7 estruturais e 7 comportamentais).
7. **Colocar atores dentro da fronteira do sistema.**
8. **Confundir realização (tracejada com triângulo) e generalização (linha cheia com triângulo).**
9. **Confundir visibilidade** (+ público, - privado, # protegido).

## 13. Resumo
- **UML 2.5:** **14 diagramas**: 7 **estruturais** (classes, objetos, componentes, estrutura composta, implantação, pacotes, perfis) e 7 **comportamentais** (casos de uso, atividades, máquina de estados e 4 de interação: sequência, comunicação, visão geral, temporização).
- **Classes:** visibilidade (+ - # ~), multiplicidade, associação, **agregação** (losango vazio), **composição** (cheio), **generalização**, **realização**, dependência.
- **Casos de uso:** atores, casos, **include** (obrigatório) e **extend** (opcional).
- **Sequência:** linhas de vida e mensagens no tempo; fragmentos alt, opt, loop, par.
- **Atividades:** fluxo com fork/join e raias. **Estados:** ciclo de vida de um objeto.
- **Componentes e implantação:** módulos e topologia física.`},
"trf21_5":{q:[["Qual é um requisito não funcional?", ["Permitir cadastrar um usuário", "Responder à consulta em até 2 segundos", "Emitir relatório de processos"], 1, "Desempenho é uma qualidade do sistema, não uma função."], ["Qual atividade descobre os requisitos junto aos stakeholders?", ["Validação", "Elicitação", "Rastreabilidade"], 1, "Elicitação é o levantamento de requisitos."], ["A pergunta 'estamos construindo o produto certo?' define:", ["Verificação", "Validação", "Manutenção"], 1, "Validação confere se atende à necessidade real; verificação confere a conformidade com a especificação."], ["Qual técnica prioriza requisitos em Must, Should, Could e Won't?", ["MoSCoW", "JAD", "Kano"], 0, "MoSCoW classifica o que é essencial e o que fica de fora."], ["Qual NÃO é característica de um bom requisito?", ["Verificável", "Ambíguo", "Rastreável"], 1, "A ambiguidade impede o entendimento e o teste."], ["A observação do trabalho real do usuário é uma técnica chamada:", ["Etnografia", "Brainstorming", "Walkthrough"], 0, "Revela o que o usuário não consegue explicar."], ["Um protótipo descartável serve para:", ["Virar o produto final", "Entender e validar requisitos, sendo jogado fora depois", "Medir o desempenho"], 1, "Já o evolutivo é refinado até virar o sistema."], ["A matriz de rastreabilidade relaciona:", ["Requisitos com sua origem, projeto, código e testes", "Usuários com senhas", "Erros com culpados"], 0, "Permite saber o impacto de cada mudança."], ["Um requisito de domínio vem:", ["Do domínio de aplicação (regras e leis do setor)", "Da escolha do banco de dados", "Da cor do sistema"], 0, "Ex.: regras processuais."], ["JAD (Joint Application Design) é:", ["Uma linguagem de programação", "Um workshop colaborativo com cliente e equipe", "Um tipo de teste"], 1, "Reúne os envolvidos para decidir os requisitos."]],e:[["Classifique em RF ou RNF: (a) gerar certidão em PDF; (b) disponibilidade de 99,9%; (c) cadastrar advogado; (d) cifrar dados em trânsito.", "(a) **RF.** (b) **RNF** (disponibilidade). (c) **RF.** (d) **RNF** (segurança)."], ["Reescreva o requisito ruim 'O sistema deve ser amigável' de forma verificável.", "Por exemplo: 'Um usuário novo deve concluir o protocolo de uma petição em até **5 minutos** sem treinamento, em 90% dos testes de usabilidade'."], ["Aplique MoSCoW: (1) login; (2) tema escuro; (3) protocolar petição; (4) exportar relatório em planilha.", "**Must:** login e protocolar petição. **Could:** tema escuro. **Should:** exportar relatório (desejável, não crítico). A classificação depende do negócio e é negociada."], ["Qual técnica de elicitação usar quando o usuário não sabe explicar bem o que faz? Justifique.", "**Observação (etnografia)** e **prototipação**, porque revelam o conhecimento tácito e permitem reagir a algo concreto."], ["Diferencie verificação e validação com um exemplo.", "**Verificação:** conferir se a tela de cadastro tem os campos listados na especificação. **Validação:** perguntar ao usuário se aquela tela resolve o trabalho dele."], ["Aponte dois problemas em: 'O sistema deve ser rápido, seguro, etc.'.", "'Rápido' e 'seguro' não são mensuráveis (não testáveis) e 'etc.' deixa o requisito **incompleto/ambíguo**."], ["Explique rastreabilidade para frente e para trás.", "**Para frente:** da origem do requisito até projeto, código e teste. **Para trás:** do código ou teste de volta ao requisito que o justifica."], ["Cite as atividades da engenharia de requisitos na ordem.", "Estudo de viabilidade, elicitação, análise e negociação, especificação, validação e gerenciamento (contínuo)."]],b:`## Antes de começar
Um cliente pede ao pedreiro: "quero uma casa confortável". O que é "confortável"? Dois quartos ou quatro? Com garagem? Se ninguém perguntar, o resultado será uma casa que ninguém queria. **Engenharia de requisitos** é a disciplina que descobre, escreve, confere e gerencia **o que o sistema deve fazer** e **com que qualidade**, antes e durante a construção.

Estudos clássicos mostram que a maioria dos defeitos caros nasce em requisitos errados ou faltantes, e quanto mais tarde se descobre, mais caro é corrigir.

Ao final você será capaz de:
- distinguir requisitos funcionais, não funcionais, de negócio e de domínio;
- descrever as atividades da engenharia de requisitos;
- aplicar técnicas de elicitação (entrevista, questionário, observação, prototipação, JAD, brainstorming);
- escrever requisitos bons e identificar requisitos ruins;
- diferenciar verificação e validação e explicar rastreabilidade e gerenciamento de mudanças.

## 1. Conceitos básicos
- **Requisito:** condição ou capacidade que o sistema deve atender para satisfazer uma necessidade de usuário, contrato ou norma (IEEE 610).
- **Stakeholders (partes interessadas):** todos que afetam ou são afetados pelo sistema: usuários, clientes, gestores, desenvolvedores, órgãos de controle.
- **Engenharia de requisitos (ER):** processo de **levantar, analisar, especificar, validar e gerenciar** requisitos.

## 2. Tipos de requisitos
### Pela natureza
| tipo | descrição | exemplo |
|---|---|---|
| **Funcional (RF)** | **o que** o sistema faz: funções, serviços, comportamentos | "O sistema deve permitir protocolar petição eletrônica." |
| **Não funcional (RNF)** | **como** o sistema se comporta: **qualidade e restrições** | "A consulta deve responder em até 2 segundos para 500 usuários simultâneos." |

### Tipos de RNF
**Desempenho**, **disponibilidade**, **confiabilidade**, **segurança** (autenticação, criptografia), **usabilidade**, **portabilidade**, **manutenibilidade**, **escalabilidade**, **interoperabilidade**, **legais e normativos**, **de plataforma/tecnologia** (restrições de projeto).

### Por nível (Sommerville, Wiegers)
- **Requisitos de negócio:** objetivos de alto nível da organização ("reduzir em 30% o tempo de tramitação").
- **Requisitos de usuário:** o que o usuário precisa, em **linguagem natural**, para o cliente ler.
- **Requisitos de sistema:** versão **detalhada e técnica**, base para o projeto. 
- **Requisitos de domínio:** vêm do **domínio** da aplicação (regras do Judiciário, leis).
- **Regras de negócio:** políticas e restrições da organização ("o prazo de recurso é de 15 dias").

**Dica:** RF = verbo ("emitir", "cadastrar"). RNF = adjetivo/qualidade ("rápido", "seguro", "disponível 99,9%").

## 3. Atividades da engenharia de requisitos
1. **Estudo de viabilidade:** vale a pena? É viável técnica, econômica e operacionalmente?
2. **Elicitação (levantamento):** descobrir os requisitos com os stakeholders.
3. **Análise e negociação:** detectar **conflitos, ambiguidades e lacunas**, priorizar, negociar.
4. **Especificação (documentação):** registrar de forma clara.
5. **Validação:** confirmar que os requisitos refletem o que o cliente quer.
6. **Gerenciamento:** controlar mudanças e rastrear ao longo do projeto.

Em processos **ágeis**, essas atividades são **contínuas e incrementais** (histórias, refinamento do backlog), em vez de uma fase única no início.

## 4. Técnicas de elicitação
| técnica | como funciona | ponto forte | cuidado |
|---|---|---|---|
| **Entrevista** | conversa estruturada ou aberta com stakeholders | profundidade | depende do entrevistado; vieses |
| **Questionário** | perguntas escritas para muita gente | alcance | respostas rasas |
| **Observação (etnografia)** | acompanhar o trabalho real | revela o que o usuário **não diz** | demorada |
| **Análise de documentos** | ler normas, manuais, formulários | contexto e regras | pode estar desatualizada |
| **Workshop / JAD (Joint Application Design)** | sessão colaborativa com cliente e equipe | decisão rápida e consenso | exige facilitador |
| **Brainstorming** | geração livre de ideias | criatividade | precisa filtrar depois |
| **Prototipação** | modelo rápido para o usuário reagir | reduz mal-entendidos | pode virar produto sem querer |
| **Cenários e casos de uso** | histórias de interação | clareza | |
| **Histórias de usuário** | ágil | simplicidade | |
| **Reuso de requisitos** | aproveitar projetos semelhantes | rapidez | |
| **Engenharia reversa** | estudar sistema legado | recupera regras | |

### Protótipos
- **Descartável (throw-away):** serve só para entender; jogado fora.
- **Evolutivo:** vira o sistema.
- **Baixa fidelidade** (papel, wireframe) x **alta fidelidade** (tela interativa).

### Dificuldades comuns na elicitação
Usuário **não sabe o que quer**; não consegue **explicar o que faz** (conhecimento tácito); **requisitos mudam**; **stakeholders conflitantes**; **linguagem diferente** (jargão); **fatores políticos**.

## 5. Análise de requisitos
- **Classificar e organizar** (funcionais, não funcionais, por subsistema).
- **Detectar conflitos:** "alta segurança" x "acesso simples". 
- **Priorizar:** técnica **MoSCoW** (**M**ust, **S**hould, **C**ould, **W**on't), **votação**, **matriz de valor x custo**, **Kano**, **AHP**.
- **Modelar:** casos de uso, diagramas de atividades e de classes, **fluxos de dados** e **protótipos**.
- **Negociar** e **estimar** o impacto.

## 6. Especificação
### Documento de requisitos (ERS/SRS)
Segundo a **IEEE 830/ISO 29148**, inclui: introdução, descrição geral, **requisitos específicos** (funcionais, interfaces, desempenho, restrições), apêndices. No ágil, são **backlog** e **histórias com critérios de aceitação**.

### Características de um bom requisito
Um requisito de qualidade é:
- **Completo**, **correto**, **consistente** (sem contradições);
- **Claro e não ambíguo**;
- **Verificável/testável** (há como provar que foi atendido);
- **Necessário**, **viável**, **priorizado**;
- **Rastreável** (tem identificador);
- **Modificável** (fácil de alterar sem efeito cascata).

### Exemplo
- **Ruim:** "O sistema deve ser rápido e fácil de usar."
- **Bom:** "RNF-003: o sistema deve exibir a lista de processos em até **2 segundos** em 95% das consultas com 500 usuários simultâneos."
- **Palavras de alerta (ambiguidade):** "rápido", "amigável", "adequado", "etc.", "e/ou", "deve ser flexível".

**Verbos:** use **"deve"** para obrigatório e **"deveria"** para desejável (convenção da ISO 29148).

## 7. Validação e verificação
- **Verificação:** "**estamos construindo o produto corretamente?**" Confere a conformidade com a **especificação**.
- **Validação:** "**estamos construindo o produto correto?**" Confere se atende à **necessidade real** do cliente.

### Técnicas de validação de requisitos
- **Revisões e inspeções** (formais, com checklist).
- **Prototipação** e **demonstração**.
- **Geração de casos de teste** (se não consigo escrever o teste, o requisito é ruim).
- **Walkthrough.**
- **Validação de consistência** (ferramentas).

## 8. Gerenciamento de requisitos
- **Controle de mudanças:** toda mudança é **solicitada, analisada (impacto), aprovada e registrada**, com baseline (linha de base).
- **Rastreabilidade:** relacionar requisito com origem, projeto, código e teste.
  - **Para frente (forward):** da origem até o código e o teste.
  - **Para trás (backward):** do código até a necessidade.
  - **Matriz de rastreabilidade** é a ferramenta clássica.
- **Versionamento** e **volatilidade** (quanto o requisito muda).
- **Requisitos de alto risco:** os mais voláteis, ambíguos ou complexos.

## 9. Modelos e métricas
- **Casos de uso** (aula UML), **user stories**, **modelagem de processos (BPMN)**, **protótipos**, **glossário**.
- **Análise de pontos de função (APF/IFPUG):** mede o **tamanho funcional** de um sistema a partir de requisitos; muito usada em **contratos públicos**. Conta **funções de dados** (ALI, AIE) e **transacionais** (EE, SE, CE).
- **Pontos de caso de uso**, **story points**.
- **Qualidade de requisitos:** densidade de defeitos, taxa de mudança.

## 10. Requisitos no setor público
- Contratações de TI exigem **artefatos** (documento de oficialização da demanda, estudo técnico preliminar, **termo de referência**) com **requisitos funcionais, não funcionais e de segurança** claros.
- **Requisitos legais e normativos** (LGPD, acessibilidade do **eMAG/WCAG**, resoluções do CNJ).
- **Processo judicial eletrônico:** requisitos de **interoperabilidade (MNI)**, **assinatura digital**, **disponibilidade**.

## 11. Erros comuns
1. **Confundir RF e RNF** ("exportar em PDF" é funcional; "exportar em até 5 s" é não funcional).
2. **Escrever requisitos ambíguos e não testáveis.**
3. **Achar que levantamento é fase única** (nos ágeis é contínuo).
4. **Trocar verificação e validação.**
5. **Esquecer os stakeholders** que não são usuários diretos.
6. **Deixar de rastrear** e permitir mudanças sem análise de impacto.
7. **Confundir protótipo descartável com evolutivo.**
8. **Confundir requisito de usuário (alto nível) com requisito de sistema (detalhado).**

## 12. Resumo
- **ER:** viabilidade, **elicitação**, análise/negociação, **especificação**, **validação**, gerenciamento.
- **RF** (o que faz) x **RNF** (qualidade/restrição); níveis: negócio, usuário, sistema; regras de negócio e de domínio.
- **Técnicas:** entrevista, questionário, observação, JAD, brainstorming, **prototipação**, cenários, análise de documentos.
- **Priorização:** MoSCoW. **Bom requisito:** completo, correto, consistente, claro, **verificável**, rastreável.
- **Verificação** (construir corretamente) x **validação** (construir o produto certo).
- **Rastreabilidade** e **controle de mudanças**; **pontos de função** medem o tamanho funcional.`},
"trf21_6":{q:[["Qual a ordem correta do ciclo do TDD?", ["Green, Red, Refactor", "Red, Green, Refactor", "Refactor, Red, Green"], 1, "Escreve-se um teste que falha, faz-se passar com o mínimo de código e depois refatora-se."], ["Refatorar significa:", ["Adicionar novas funcionalidades", "Corrigir defeitos", "Melhorar a estrutura interna sem mudar o comportamento externo"], 2, "Os testes automatizados garantem que o comportamento se mantém."], ["Para um campo que aceita idade de 18 a 65, os valores limite a testar são:", ["17, 18, 65 e 66", "10, 40 e 80", "0 e 100"], 0, "Os limites ficam nos dois lados de cada fronteira."], ["Qual teste reexecuta casos para garantir que mudanças não quebraram o que funcionava?", ["Regressão", "Fumaça", "Alfa"], 0, "É o candidato ideal à automação."], ["Qual nível de teste verifica a interação entre módulos?", ["Unidade", "Integração", "Aceitação"], 1, "Ele procura defeitos nas interfaces entre componentes."], ["O que é um stub?", ["Um módulo que substitui o componente chamado, devolvendo respostas fixas", "Um tipo de defeito", "Um relatório de testes"], 0, "O driver é quem substitui o chamador."], ["O teste de estresse verifica o sistema:", ["Dentro do uso esperado", "Além do limite de capacidade", "Apenas na instalação"], 1, "O de carga usa o volume esperado."], ["Em um comportamento incorreto observado na execução, temos:", ["Um erro", "Um defeito", "Uma falha"], 2, "O erro humano gera o defeito, que causa a falha."], ["Na pirâmide de testes, qual tipo deve ser mais numeroso?", ["Testes de interface (E2E)", "Testes unitários", "Testes manuais"], 1, "São rápidos, isolados e baratos."], ["Qual técnica é de caixa-branca?", ["Partição de equivalência", "Cobertura de decisão (ramos)", "Análise do valor limite"], 1, "Ela depende de conhecer a estrutura do código."]],e:[["Aplique partição de equivalência e valor limite a um campo de nota de 0 a 10.", "Partições: **inválida (<0)**, **válida (0 a 10)**, **inválida (>10)**. Valores limite: **-1, 0, 10, 11**. Representantes: -5, 5, 15."], ["Descreva o ciclo do TDD para criar uma função que soma dois números.", "**Red:** escrever teste `assertEquals(5, soma(2,3))` que falha. **Green:** implementar `return a+b`. **Refactor:** limpar nomes e duplicações, mantendo o teste verde."], ["Diferencie stub, mock e fake.", "**Stub:** respostas fixas. **Mock:** verifica expectativas de chamadas. **Fake:** implementação funcional simplificada (ex.: banco em memória)."], ["Quantos casos de teste são necessários, no mínimo, para cobertura de decisão de um `if (a && b)`?", "**2:** um em que a decisão `a && b` é verdadeira e outro em que é falsa. Cobertura de condições exigiria que `a` e `b` assumam verdadeiro e falso."], ["Identifique o mau cheiro: um método de 200 linhas que valida, calcula e grava, com trechos copiados. Qual refatoração aplicar?", "**Método longo** e **código duplicado**. Aplicar **extrair método** (validar, calcular, gravar) e consolidar trechos duplicados."], ["Diferencie teste de fumaça e de regressão.", "**Fumaça:** checagem rápida e superficial se o build está estável. **Regressão:** reexecução ampla para ver se mudanças quebraram funcionalidades existentes."], ["Reescreva em Dado/Quando/Então: 'o servidor consulta processo pelo número'.", "**Dado** que o servidor está autenticado; **quando** ele informa um número de processo válido; **então** o sistema exibe os dados e as movimentações do processo."], ["Explique por que 100% de cobertura não garante um software sem defeitos.", "Cobertura mede **quais linhas foram executadas**, não se os **resultados foram verificados** nem se os **requisitos** estão corretos ou completos. Também não cobre combinações de dados e falhas de integração."]],b:`## Antes de começar
Uma fábrica de carros não vende o carro sem testar freios, airbags e motor. Software também precisa ser testado, mas há um detalhe: **testes só mostram a presença de defeitos, nunca provam a ausência deles** (princípio clássico de Dijkstra). Esta aula cobre o que testar, como, quando, e as práticas **TDD** e **refatoração**.

Ao final você será capaz de:
- diferenciar erro, defeito e falha;
- listar os níveis de teste (unitário, integração, sistema, aceitação) e os tipos (funcional, desempenho, segurança, regressão...);
- aplicar técnicas caixa-preta e caixa-branca (partição de equivalência, valor limite, cobertura);
- explicar o ciclo do TDD e a refatoração;
- citar a pirâmide de testes, mocks e integração contínua.

## 1. Conceitos
- **Erro (mistake):** ação humana equivocada.
- **Defeito (bug, fault):** problema no código ou no artefato, resultado do erro.
- **Falha (failure):** comportamento incorreto **observado** na execução, causado por um defeito.
- **Caso de teste:** entradas, condições e **resultado esperado**.
- **Oráculo de teste:** fonte do resultado esperado.
- **Verificação x validação** (aula de requisitos). **QA (garantia da qualidade)** atua no **processo**; **teste (controle da qualidade)** atua no **produto**.

### Sete princípios do teste (ISTQB)
1. O teste **mostra a presença** de defeitos, não sua ausência.
2. **Teste exaustivo é impossível.**
3. **Teste antecipado** economiza.
4. **Defeitos se agrupam** (poucos módulos concentram a maioria).
5. **Paradoxo do pesticida:** repetir os mesmos testes deixa de achar novos defeitos.
6. O teste **depende do contexto**.
7. **Ausência de erros é uma falácia** (sistema sem bugs, mas inútil, não serve).

## 2. Níveis de teste
| nível | o que testa | quem |
|---|---|---|
| **Unidade (unitário)** | menor parte (método, classe) **isolada** | desenvolvedor |
| **Integração** | **interação entre módulos** e interfaces | desenvolvedores/testadores |
| **Sistema** | o sistema **completo**, conforme requisitos | equipe de testes |
| **Aceitação** | se atende ao **usuário/cliente** (UAT; alfa e beta) | cliente/usuário |

### Estratégias de integração
**Big bang** (tudo de uma vez), **top-down** (usa **stubs** para módulos inferiores), **bottom-up** (usa **drivers**), **sanduíche** (misto), **incremental**.
- **Stub:** substitui módulo **chamado** (devolve respostas fixas).
- **Driver:** substitui módulo **chamador**.

### Aceitação
**Alfa:** no ambiente do desenvolvedor, por usuários internos. **Beta:** no ambiente do usuário, com usuários reais.

## 3. Tipos de teste (o que se verifica)
- **Funcional:** o que o sistema faz.
- **Não funcional:** **desempenho** (carga, estresse, volume, pico, resistência/soak), **segurança** (invasão, injeção), **usabilidade**, **compatibilidade**, **confiabilidade**, **recuperação**, **instalação**.
- **Regressão:** reexecutar testes após mudanças para ver se **nada que funcionava quebrou**. Candidato ideal à **automação**.
- **Confirmação (reteste):** conferir se o defeito corrigido foi resolvido.
- **Fumaça (smoke):** verificação **rápida e superficial** de que o build é estável.
- **Sanidade (sanity):** verificação **focada** após uma pequena mudança.
- **Exploratório:** aprender, projetar e executar ao mesmo tempo, sem roteiro rígido.
- **Teste de API/contrato.**

### Desempenho em detalhe
- **Carga:** uso **esperado**. **Estresse:** **além do limite** para ver como falha. **Pico (spike):** aumento súbito. **Resistência (soak/endurance):** uso prolongado (vazamentos de memória). **Volume:** muitos dados. **Escalabilidade.**

## 4. Técnicas de teste
### Caixa-preta (comportamental): sem olhar o código
- **Partição de equivalência:** divide as entradas em **classes** que se comportam igual; testa um representante de cada.
- **Análise do valor limite:** testa as **fronteiras**, onde há mais erros.
- **Tabela de decisão:** combinações de condições e ações.
- **Transição de estados.**
- **Teste de caso de uso/cenário.**
- **Teste combinatório (pairwise).**
- **Adivinhação de erros (error guessing).**

#### Exemplo: partição e valor limite
Um campo aceita idade de **18 a 65** anos.
- **Partições:** inválida (menos de 18), válida (18 a 65), inválida (mais de 65).
- **Valores limite:** **17, 18, 65, 66** (os dois lados de cada fronteira).
- Um representante de cada partição: 10, 40, 80.

### Caixa-branca (estrutural): com o código
- **Cobertura de instruções (statement)**, de **decisões/ramos (branch)**, de **condições**, de **caminhos**.
- **Complexidade ciclomática** (aula de métricas): número de caminhos independentes (mínimo de casos para cobertura de ramos).
- **Teste de fluxo de dados.**

#### Exemplo de cobertura
    if (idade >= 18 && temDocumento) {
        permitir();
    } else {
        negar();
    }
Cobertura de **instruções:** um caso que entra no if e outro no else. Cobertura de **condições:** cada condição (idade>=18; temDocumento) assume verdadeiro e falso. Cobertura de **decisão:** o if inteiro verdadeiro e falso. Cobertura de caminhos: todas as combinações.

### Caixa-cinza
Mistura: conhece algo da estrutura, mas testa pelo comportamento.

### Teste baseado em mutação
Insere **defeitos artificiais (mutantes)** no código para ver se os testes os detectam; mede a **qualidade dos testes**.

## 5. Pirâmide de testes
Proposta por Mike Cohn:

    TOPO:  E2E / UI (poucos, lentos, caros)
    MEIO:  Integração / serviços
    BASE:  Unitários (muitos, rápidos, baratos)

- **Base larga:** muitos **testes unitários** (rápidos, isolados).
- **Meio:** testes de **integração/serviços**.
- **Topo:** poucos testes de **ponta a ponta (E2E)/interface**, lentos e frágeis.
- **Anti-padrão:** o **"sorvete de casquinha"** (muito teste manual e de UI, poucos unitários).

## 6. TDD (Test-Driven Development)
Prática do XP, criada por Kent Beck. **Escreve-se o teste ANTES do código.**

### Ciclo Red-Green-Refactor
1. **Red (vermelho):** escreva um teste que **falha** (a funcionalidade ainda não existe).
2. **Green (verde):** escreva o **mínimo de código** para o teste **passar**.
3. **Refactor (refatorar):** **melhore o código** (remova duplicação), mantendo os testes **verdes**.

Repete-se em ciclos curtos (minutos).

### Exemplo
Teste (JUnit): 
    @Test
    void calculaPrazoRecursoEmDiasUteis() {
        assertEquals(15, calculadora.prazoRecurso());
    }
O teste falha (vermelho), pois o método não existe. Cria-se o método devolvendo 15 (verde). Depois, refatora-se.

### Vantagens
Código **testável** e com **alta cobertura**, **design mais simples**, **rede de segurança** para mudanças, documentação executável.
### Limites
Exige disciplina, não substitui testes de integração e aceitação.

### Variações
- **ATDD (Acceptance TDD)** e **BDD (Behavior-Driven Development):** testes escritos em **linguagem de negócio** (Dado/Quando/Então, **Given/When/Then**, Gherkin; ferramenta **Cucumber**).

    Dado que o advogado está autenticado
    Quando ele protocola uma petição válida
    Então o sistema gera o número do protocolo

## 7. Refatoração
**Melhorar a estrutura interna do código sem alterar seu comportamento externo** (Martin Fowler). Objetivo: legibilidade, manutenção, design.

- **Pré-requisito:** **testes automatizados** para garantir que o comportamento se mantém.
- **Não é** corrigir defeitos nem adicionar funcionalidades.

### Maus cheiros (code smells)
**Código duplicado**, **método longo**, **classe grande (God class)**, **lista longa de parâmetros**, **mudança divergente**, **cirurgia com rifle (shotgun surgery)**, **inveja de recursos (feature envy)**, **obsessão por primitivos**, **comentários excessivos** que mascaram código confuso, **código morto**.

### Refatorações comuns
**Extrair método**, **renomear**, **mover método/campo**, **extrair classe**, **substituir condicional por polimorfismo**, **introduzir variável explicativa**, **remover código morto**.

**Exemplo (extrair método):**
Antes: um método de 80 linhas que valida, calcula e grava. Depois: três métodos curtos (validar, calcular, gravar) chamados em sequência.

## 8. Ferramentas e automação
- **Unitários:** **JUnit** e **TestNG** (Java); **Mockito** (mocks); **pytest** (Python); **Jest** (JS).
- **Dublês de teste (Meszaros):**
  - **Dummy:** objeto que só preenche parâmetro.
  - **Stub:** devolve respostas **fixas**.
  - **Spy:** registra como foi chamado.
  - **Mock:** objeto com **expectativas verificadas** (esperava ser chamado 1 vez).
  - **Fake:** implementação funcional simplificada (banco em memória).
- **Interface:** **Selenium**, **Cypress**, **Playwright**. **API:** **Postman**, **RestAssured**. **Carga:** **JMeter**, **Gatling**, **k6**. **Cobertura:** **JaCoCo**. **Qualidade estática:** **SonarQube**.
- **Integração contínua (CI):** a cada commit, **compilar, rodar testes e analisar** (Jenkins, GitLab CI, GitHub Actions). **Entrega contínua** vai além, mantendo o software sempre pronto para implantação.
- **Testes manuais** x **automatizados:** automatize o **repetitivo e estável** (regressão); mantenha manual o **exploratório e de usabilidade**.

## 9. Gestão do teste
- **Plano de teste:** escopo, abordagem, recursos, cronograma, critérios de entrada e saída, riscos (IEEE 829/ISO 29119).
- **Teste baseado em risco:** priorizar o que causa maior impacto.
- **Gestão de defeitos:** ciclo (novo, atribuído, corrigido, retestado, fechado), **severidade** (gravidade técnica) x **prioridade** (urgência de correção).
- **Métricas:** **cobertura**, **defeitos por KLOC**, **taxa de detecção de defeitos (DDE)**, tempo de correção.
- **Critérios de saída:** quando parar de testar (cobertura atingida, defeitos críticos zerados).

## 10. Erros comuns
1. **Dizer que o teste prova que não há defeitos.**
2. **Confundir erro, defeito e falha.**
3. **Confundir stub (módulo chamado) e driver (chamador).**
4. **Trocar o ciclo do TDD** (Red, Green, Refactor).
5. **Dizer que refatorar muda o comportamento** (não muda).
6. **Confundir carga (esperado) e estresse (além do limite).**
7. **Confundir regressão (nada quebrou) e confirmação (o defeito sumiu).**
8. **Confundir caixa-branca (código) e caixa-preta (comportamento).**
9. **Confundir severidade e prioridade.**
10. **Achar que cobertura de 100% garante ausência de defeitos.**

## 11. Resumo
- **Erro** gera **defeito**, que causa **falha**. Testes mostram presença de defeitos, não ausência.
- **Níveis:** unidade, integração, sistema, aceitação. **Tipos:** funcional, desempenho (carga, estresse), segurança, **regressão**, fumaça, exploratório.
- **Caixa-preta:** partição de equivalência, **valor limite**, tabela de decisão. **Caixa-branca:** cobertura de instrução, decisão, condição, caminho.
- **Pirâmide:** muitos unitários, alguns de integração, poucos E2E.
- **TDD:** **Red, Green, Refactor**; **BDD:** Dado/Quando/Então.
- **Refatoração:** melhorar a estrutura **sem mudar o comportamento**, protegida por testes.
- **CI** executa os testes a cada mudança.`},
"nucleo1_1":{q:[["Qual estrutura segue a regra LIFO (último a entrar, primeiro a sair)?",["Fila","Pilha","Lista encadeada"],1,"A pilha remove sempre o elemento inserido mais recentemente."],["A busca binária exige que o vetor esteja:",["Ordenado","Sem repetições","Vazio"],0,"Ela divide o intervalo ao meio, o que só funciona com dados ordenados."],["O percurso em ordem (esquerda, raiz, direita) de uma árvore binária de busca produz:",["Os valores ordenados","Os valores em ordem inversa","Os valores por nível"],0,"Na ABB, esquerda tem menores e direita tem maiores, então em ordem sai crescente."]],b:`## Vetor (array)
Elementos em posições contíguas da memória. **Acesso por índice em tempo constante**, O(1). Inserir ou remover no meio custa O(n), porque é preciso deslocar elementos.

## Lista encadeada
Cada **nó** guarda o dado e um ponteiro para o próximo. Inserir no início é O(1). Buscar um valor é O(n). Variações: **duplamente encadeada** (aponta para o anterior também) e **circular**.

## Pilha e fila
- **Pilha (LIFO)**: último a entrar, primeiro a sair. Operações: **push** (empilhar), **pop** (desempilhar) e topo. Usos: desfazer ações, chamadas de função e avaliação de expressões.
- **Fila (FIFO)**: primeiro a entrar, primeiro a sair. Operações: enfileirar e desenfileirar. Variações: **deque** (duas pontas) e **fila de prioridade** (implementada com heap).

## Árvores
- Termos: **raiz**, nós, **folhas** (sem filhos), **altura** e grau.
- **Árvore binária**: cada nó tem no máximo 2 filhos.
- Percursos: **pré-ordem** (raiz, esquerda, direita), **em ordem** (esquerda, raiz, direita), **pós-ordem** (esquerda, direita, raiz) e por nível.
- **Árvore binária de busca (ABB)**: à esquerda ficam valores menores, à direita, maiores. Busca média O(log n), mas pode degenerar para O(n) se desbalanceada.
- **AVL** é uma ABB que se mantém balanceada. **Heap** é uma árvore em que o pai é maior (ou menor) que os filhos.

## Tabela hash
Uma **função hash** transforma a chave em um índice. Busca média O(1). **Colisões** (duas chaves no mesmo índice) são tratadas por encadeamento ou endereçamento aberto.

## Busca
- **Sequencial**: percorre um a um, O(n).
- **Binária**: só em vetor **ordenado**. Compara com o meio e descarta metade, O(log n).

## Ordenação
- **Bolha**: troca vizinhos fora de ordem. O(n²).
- **Seleção**: escolhe o menor e coloca na posição. O(n²).
- **Inserção**: insere cada elemento na parte já ordenada. O(n²), mas O(n) em dados quase ordenados.
- **Merge sort**: divide, ordena e intercala. **O(n log n)** sempre e é estável.
- **Quick sort**: escolhe um pivô e particiona. Médio O(n log n), pior caso O(n²).`},
"nucleo1_2":{q:[["Qual a complexidade da busca binária?",["O(n)","O(log n)","O(n²)"],1,"A cada passo o espaço de busca cai pela metade."],["Dois laços aninhados, cada um com n repetições, resultam em:",["O(n)","O(2n)","O(n²)"],2,"Laços aninhados multiplicam: n vezes n."],["O que a notação Big O descreve?",["O tempo exato em segundos","A taxa de crescimento no pior caso","A memória do computador"],1,"Big O mostra como o custo cresce conforme a entrada aumenta, em geral no pior caso."]],b:`## Ideia
A **complexidade** mede como o custo de um algoritmo (tempo ou memória) **cresce** conforme o tamanho n da entrada aumenta. Não mede segundos, e sim a **taxa de crescimento**.

## Notações
- **O (Big O)**: limite superior, em geral o **pior caso**.
- **Ômega**: limite inferior (melhor caso).
- **Theta**: limite justo (quando superior e inferior coincidem).

## Classes mais comuns (da mais rápida para a mais lenta)
- **O(1)**: constante. Ex.: acessar um vetor por índice.
- **O(log n)**: logarítmica. Ex.: busca binária.
- **O(n)**: linear. Ex.: percorrer uma lista.
- **O(n log n)**: Ex.: merge sort.
- **O(n²)**: quadrática. Ex.: bolha, seleção, dois laços aninhados.
- **O(2^n)**: exponencial. Ex.: Fibonacci recursivo ingênuo.
- **O(n!)**: fatorial. Ex.: testar todas as permutações.

## Como calcular
1. Ignore **constantes**: 3n vira n.
2. Ignore **termos menores**: n² + n vira n².
3. Trechos em sequência **somam**: fica o maior.
4. Laços aninhados **multiplicam**.
5. Quando o problema é dividido pela metade a cada passo, aparece o **log n**.

## Complexidade de espaço
Mede a memória extra usada. O merge sort usa O(n) de espaço auxiliar, enquanto o quick sort usa em média O(log n) de pilha.

## Noções de classes de problemas
- **P**: problemas resolvidos em tempo polinomial.
- **NP**: soluções verificáveis em tempo polinomial.
- **NP-completo**: os mais difíceis de NP. Se algum deles tiver solução eficiente, todos terão.

## Dica de prova
Decorar a complexidade de busca e ordenação (tabela acima) e saber calcular a de trechos de código com laços.`},
"nucleo1_3":{q:[["Onde o bytecode Java é executado?",["Na JVM","No compilador","No navegador"],0,"O compilador gera bytecode, e a Máquina Virtual Java (JVM) o executa em qualquer plataforma."],["Qual exceção o compilador obriga a tratar ou declarar com throws?",["RuntimeException","Checked exception","NullPointerException"],1,"Exceções verificadas (checked) exigem try/catch ou throws. As não verificadas herdam de RuntimeException."],["Em Java, uma classe pode:",["Herdar de várias classes","Herdar de uma só classe e implementar várias interfaces","Implementar só uma interface"],1,"Java tem herança simples de classes e permite várias interfaces."]],b:`## Visão geral
Java é uma linguagem **orientada a objetos**, de tipagem estática. O código-fonte é compilado para **bytecode**, que roda na **JVM** (Máquina Virtual Java). Daí vem a portabilidade. Siglas: **JDK** (kit de desenvolvimento, com compilador), **JRE** (ambiente de execução) e **JVM**.

## Tipos
- **Primitivos**: int, long, double, float, boolean, char, byte e short.
- **Referência**: classes, interfaces e arrays. **String** é imutável.
- A memória é gerenciada pelo **Garbage Collector**, que libera objetos sem referência.

## Orientação a objetos
- **Encapsulamento**: atributos private, acesso por getters e setters.
- **Herança**: palavra extends. Java tem **herança simples de classes**.
- **Polimorfismo**: **sobrescrita** (override, mesma assinatura na subclasse) e **sobrecarga** (overload, mesmo nome com parâmetros diferentes).
- **Abstração**: classes abstract (não instanciáveis) e **interfaces** (implements, uma classe pode implementar várias).
- Modificadores de acesso: public, protected, private e padrão (pacote). Também static (pertence à classe) e final (não pode alterar, herdar ou sobrescrever).

## Exceções
- **Checked**: herdam de Exception. Devem ser tratadas (try/catch) ou declaradas (throws).
- **Unchecked**: herdam de RuntimeException (ex.: NullPointerException). Não exigem tratamento.
- Blocos: try, catch e **finally** (sempre executa). **try-with-resources** fecha recursos automaticamente.

## Coleções e generics
- **List** (ArrayList, LinkedList): ordenada, aceita repetidos.
- **Set** (HashSet): sem repetidos.
- **Map** (HashMap): pares chave e valor.
- **Queue**: fila. **Generics** dão segurança de tipo: List de String.

## Java SE 11 e Java EE 8
- **Java SE 11** (versão LTS): cliente HTTP padrão (HttpClient) e novos métodos de String (isBlank, strip, repeat). A palavra var para tipos locais surgiu no Java 10.
- **Java EE 8** (hoje Jakarta EE): plataforma corporativa com Servlets, JSP, EJB, JPA (persistência), JAX-RS (APIs REST) e CDI (injeção de dependências).`},
"nucleo1_4":{q:[["Qual operador compara valor e tipo em JavaScript?",["==","===","="],1,"O === é a igualdade estrita. O == faz conversão de tipos."],["TypeScript é:",["Um superconjunto do JavaScript com tipagem estática","Um banco de dados","Uma biblioteca de interface"],0,"O código TypeScript é compilado (transpilado) para JavaScript."],["Qual palavra declara uma variável que não pode ser reatribuída?",["var","let","const"],2,"const impede nova atribuição. let tem escopo de bloco e permite reatribuir."]],b:`## JavaScript
Linguagem **interpretada**, de tipagem **dinâmica** e fraca. Roda no navegador e no servidor (**Node.js**). Segue o padrão ECMAScript.

## Variáveis e tipos
- **var**: escopo de função e sofre içamento (hoisting). **let**: escopo de bloco. **const**: escopo de bloco e não pode ser reatribuída.
- Tipos primitivos: number, string, boolean, null, undefined, symbol e bigint. O resto é object (inclui arrays e funções).
- **== x ===**: o == converte tipos antes de comparar (0 == "0" é verdadeiro), o === compara valor e tipo (0 === "0" é falso).

## Funções
- Declaração, expressão e **arrow function** (seta). A arrow function **não tem o próprio this**, usa o do contexto.
- Funções são valores: podem ser passadas e retornadas (**callbacks**, **closures**).

## Arrays e objetos
- Métodos comuns: **map** (transforma cada item), **filter** (seleciona) e **reduce** (acumula um valor).
- **JSON**: formato de texto para troca de dados. JSON.parse converte texto em objeto, e JSON.stringify faz o inverso.

## Assíncrono
O JavaScript tem **uma única thread**, e o **event loop** executa tarefas sem travar. Evolução: **callbacks**, depois **Promises** (then e catch) e hoje **async/await**.

## Navegador
O **DOM** é a representação da página em árvore, que o JavaScript manipula. Eventos (click, input) disparam funções.

## TypeScript
- **Superconjunto** do JavaScript com **tipagem estática**, compilado (transpilado) para JavaScript pelo tsc. Os erros de tipo aparecem **antes** de executar.
- Recursos: tipos (string, number, boolean), **any** (desliga a checagem), **unknown** (exige verificação), **interface** e **type**, **enum**, **generics** e tuplas.
- **TypeScript 4.0** trouxe: tuplas variádicas, rótulos em elementos de tupla, inferência de propriedades de classe pelo construtor e unknown permitido na variável do catch.`}
,"bas0_0":{q:[["Leia o texto: O atendimento digital reduziu filas nas agências, mas não eliminou a necessidade de atendimento presencial. Muitos idosos ainda dependem de ajuda para usar aplicativos e, por isso, o serviço presencial continua sendo procurado. Para o gestor, o desafio não é escolher entre um canal ou outro, e sim integrá-los de modo que o cidadão seja atendido sem precisar repetir informações. | Qual alternativa expressa a ideia central do texto?",["O atendimento digital acabou com o atendimento presencial.","O desafio é integrar os atendimentos digital e presencial, sem que o cidadão repita informações.","Os idosos devem aprender a usar aplicativos."],1,"A ideia central é a tese que abrange o texto todo, e a última frase a revela. A primeira alternativa contradiz o texto. A terceira é recomendação que o texto não faz (extrapolação)."],["No mesmo texto, segundo o autor, por que o serviço presencial continua sendo procurado?",["Porque o atendimento digital é caro","Porque muitos idosos dependem de ajuda para usar aplicativos","Porque as filas aumentaram"],1,"É questão de recorrência: a resposta está no texto, introduzida por 'por isso'. 'Caro' e 'filas aumentaram' não aparecem (as filas até diminuíram)."],["No mesmo texto, do trecho reduziu filas é correto inferir que:",["Antes do atendimento digital, as filas eram maiores","Todos os cidadãos migraram para o digital","O atendimento presencial vai acabar"],0,"Reduzir pressupõe que havia mais. As outras alternativas extrapolam: o texto diz que o presencial não foi eliminado."],["No mesmo texto, que valor tem a palavra mas no primeiro período?",["Adição","Oposição (adversativo)","Explicação"],1,"O mas opõe os dois fatos: houve redução de filas, porém o presencial continua necessário."],["Qual afirmativa EXTRAPOLA o texto?",["O governo deve fechar as agências presenciais","Integrar canais exige que o cidadão não precise repetir informações","As filas nas agências diminuíram"],0,"O texto não recomenda fechar agências, aliás defende o contrário. As outras duas estão sustentadas por trechos."],["Na frase Que ótimo, mais uma reunião às 18h de sexta, o autor usa:",["Sentido literal, elogiando","Ironia: quer dizer o contrário do que diz","Linguagem técnica"],1,"A ironia diz o oposto do que pensa. O contexto (reunião tardia numa sexta) revela a crítica."],["Alternativas com palavras como sempre, nunca, apenas e todos exigem atenção porque:",["Estão sempre corretas","Costumam generalizar além do que o texto afirma","Indicam inferência segura"],1,"Termos absolutos costumam ser armadilhas de generalização: basta uma exceção no texto para a alternativa cair."]],b:`## O que é interpretar um texto
Compreender e interpretar são etapas diferentes:
- **Compreensão**: entender o que o texto diz **de forma explícita**, o que está escrito.
- **Interpretação**: concluir o que o texto diz **de forma implícita**, o que se pode deduzir a partir de pistas do texto.

Interpretar **não é inventar**. A regra mais importante da prova: toda conclusão precisa ter **base em um trecho do texto**. Quando a conclusão vem da sua cabeça, e não do texto, ela é **extrapolação**, e é exatamente isso que as bancas usam para derrubar candidatos. Inferência nasce do texto. Extrapolação nasce da opinião do leitor.

## Antes de ler: o método de leitura ativa
Leitura ativa significa ler perguntando e marcando, e não passando o olho. Passo a passo:
1. **Leia o comando da questão primeiro.** Ele diz o que caçar: ideia central, informação explícita, inferência, sentido de uma palavra, finalidade, função de um trecho, "incorreto" ou "exceto".
2. **Observe o título** (quando houver) e a fonte. O título costuma resumir o assunto.
3. **Primeira leitura, inteira e sem pressa**: ache o assunto, a posição do autor e o tom (crítico, neutro, irônico, persuasivo).
4. **Segunda leitura, com lápis**: marque os conectivos (mas, porém, portanto, pois), as palavras de avaliação (apenas, meramente, robusto, suposto), os exemplos e a conclusão.
5. **Volte ao comando** e procure a resposta **no texto**, nunca na memória ou na opinião.
6. **Elimine as alternativas** com base em trechos. Para cada uma, pergunte: o texto diz isso, permite concluir isso, ou contradiz isso?

## Estrutura do texto: tema e ideia central
- **Tema**: o assunto amplo. Exemplo: atendimento ao público.
- **Ideia central (tese)**: o que o texto **afirma** sobre o tema. Exemplo: o atendimento melhora quando há padronização e linguagem clara.
- **Tópico frasal**: a frase que resume o parágrafo, em geral no começo (às vezes no fim).
- Em textos **dissertativos**, a tese costuma aparecer na introdução ou na conclusão, e os parágrafos do meio trazem **argumentos**.

Comandos típicos de ideia central: assinale o que melhor resume o texto; a finalidade do texto é; o autor defende que.
Como acertar:
- Escolha a alternativa que **abrange o texto inteiro**, não a que traz só um detalhe ou um exemplo.
- Uma alternativa pode estar **verdadeira** e ainda assim não ser a ideia central, porque trata só de uma parte.
- Desconfie da alternativa que **acrescenta** algo (opinião, recomendação) que o texto não diz.

## Os tipos de questão mais comuns
1. **Informação explícita (recorrência)**: a resposta está no texto, às vezes com **outras palavras** (paráfrase). Enunciados: segundo o texto, conforme o autor, de acordo com o que foi dito. Localize o trecho e compare.
2. **Ideia central e finalidade**: ver acima.
3. **Inferência**: o que se pode concluir do texto sem que esteja escrito. Enunciados: infere-se, depreende-se, subentende-se, é correto concluir.
4. **Sentido de palavras e expressões** no contexto: substituição por sinônimo sem alterar o sentido, expressões como em tese e na prática, e palavras que elogiam, criticam ou ironizam.
5. **Estrutura e função de trechos**: para que serve o exemplo, o parêntese, a pergunta retórica, a citação.
6. **Coesão e coerência**: a que se refere o pronome, que relação o conectivo estabelece, o que o texto perderia se um trecho fosse retirado.
7. **Estratégias argumentativas**: como o autor tenta convencer.
8. **Reescrita**: a nova frase mantém o sentido da original?
9. **Ambiguidade**: frase que admite mais de uma leitura (a mãe da Ana disse que ela estava cansada: quem estava cansada?).

## Inferência: como "provar" o implícito
Uma inferência **segura** tem três características:
- Está **sustentada por pistas** do texto: vocabulário, conectivos, exemplos, comparações, causa e consequência.
- Pode ser dita numa frase curta: logo, o autor sugere que...
- **Não contradiz** nenhuma parte do texto.

### Pressupostos e subentendidos
- **Pressuposto**: informação que a **própria forma da frase** já garante, mesmo sem ser dita. Marcas: verbos como deixar de, continuar, voltar a, passar a; advérbios como já, ainda, mais; e o verbo reduzir ou aumentar.
  - O atendimento digital reduziu as filas pressupõe que antes havia mais filas.
  - Ele deixou de fumar pressupõe que ele fumava.
  - Ela ainda mora aqui pressupõe que ela morava aqui antes.
- **Subentendido**: conclusão que o leitor tira do **contexto**, mais aberta e mais arriscada. A banca só aceita quando há apoio forte no texto.

### Inferência x extrapolação (exemplo)
Texto: Poucas pessoas aderiram ao novo sistema no primeiro mês.
- Inferência válida: o sistema teve baixa adesão inicial.
- Extrapolação: o sistema é ruim. (O texto não diz o motivo da baixa adesão.)

## Conectivos e o valor que dão ao texto
O conectivo mostra a **relação lógica** entre as ideias. Trocar um conectivo por outro de valor diferente **muda o sentido**, e é assim que a banca cobra reescrita.
- **Adversativos** (oposição): mas, porém, contudo, todavia, entretanto, no entanto.
- **Concessivos** (admite algo, mas não é obstáculo): embora, ainda que, mesmo que, apesar de. Exemplo: Embora houvesse avanços, persistiam falhas.
- **Conclusivos**: portanto, logo, assim, por isso, por conseguinte.
- **Explicativos**: pois (depois do verbo), porque, que.
- **Causais**: porque, já que, visto que, como (no início da oração).
- **Aditivos**: e, além disso, também, nem.
- **Condicionais**: se, caso, desde que, a menos que.
- **Finais**: para, a fim de que.
Atenção: **concessão não é causa**. Como há avanços, persistem falhas trocaria a concessão pela causa e muda o sentido.

## Coesão e coerência
- **Coesão**: os mecanismos que ligam as partes do texto: pronomes (ele, isso, esse, tal), elipse (omissão de um termo já dito), sinônimos, repetição, conectivos. A banca cobra muito a **referência pronominal**: a que o pronome retoma. Regra prática: o pronome costuma retomar o termo **mais próximo** que combina em gênero e número, mas confira pelo sentido.
- **Coerência**: o texto **faz sentido como um todo**: ideias que não se contradizem e que se encadeiam. Um texto pode ter coesão e faltar coerência.

## Sentido figurado, ironia e tom
- **Linguagem denotativa**: sentido literal. **Conotativa**: sentido figurado (metáfora, comparação).
- **Ironia**: dizer o contrário do que se pensa. Pista: contraste entre o elogio e o contexto negativo. Exemplo: Que ótimo, mais uma reunião às 18h de sexta.
- **Tom do autor**: crítico, neutro, irônico, persuasivo. Aparece nos **adjetivos e advérbios** (apenas, meramente, infelizmente, felizmente).
- **Modalizadores** mostram o grau de certeza: certamente, talvez, possivelmente, deve, pode.

## Estratégias argumentativas
- **Exemplificação**: casos concretos para ilustrar a ideia.
- **Argumento de autoridade**: citar especialista, lei ou pesquisa.
- **Dados e estatísticas**.
- **Comparação e analogia**.
- **Causa e consequência**.
- **Contra-argumentação**: apresentar a objeção e respondê-la.
- **Pergunta retórica**: pergunta que não espera resposta, usada para provocar reflexão.

## Tipos e gêneros textuais, na leitura
- **Tipos** (modos de organizar o texto): **narração** (fatos no tempo), **descrição** (características), **exposição/dissertação** (explicar um tema), **argumentação** (defender uma tese) e **injunção** (instruir, com verbos no imperativo ou infinitivo e expressões como deve e recomenda-se).
- **Gêneros** (formatos): notícia, reportagem, editorial, artigo de opinião, crônica, carta, e-mail, ofício, texto legal, divulgação científica, charge, tirinha e infográfico.
- Para **charges e tirinhas**: leia a imagem **junto** com o texto, observe expressões das personagens e o contexto, e procure a crítica ou o humor que nasce do contraste.
- Em **textos legais e oficiais**, a linguagem é formal e impessoal, e a pergunta costuma ser sobre a regra enunciada.

## Exemplo resolvido, passo a passo
Texto:
    O atendimento digital reduziu filas nas agências, mas não eliminou a necessidade de atendimento presencial. Muitos idosos ainda dependem de ajuda para usar aplicativos e, por isso, o serviço presencial continua sendo procurado. Para o gestor, o desafio não é escolher entre um canal ou outro, e sim integrá-los de modo que o cidadão seja atendido sem precisar repetir informações.

**Mapa do texto**: o 1º período traz um contraste (mas): redução de filas x permanência do presencial. O 2º explica a causa (por isso). O 3º revela a **tese**: o desafio é integrar os canais (note a estrutura não é... e sim..., que marca a posição do autor).
- **Ideia central?** Integrar o atendimento digital e o presencial, sem o cidadão repetir informações. Alternativas que falam só dos idosos, ou só das filas, são detalhes.
- **Por que o presencial é procurado?** Porque muitos idosos dependem de ajuda para usar aplicativos. É informação explícita.
- **Inferência de reduziu filas**: antes havia mais filas (pressuposto).
- **Extrapolação**: fechar agências, ou concluir que idosos são os únicos que procuram o presencial. O texto diz muitos idosos, não só idosos.

## Armadilhas mais comuns nas alternativas
- **Extrapolação**: afirma algo que o texto não permite concluir.
- **Generalização**: sempre, nunca, apenas, todos, ninguém. Basta uma exceção para cair.
- **Reducionismo**: toma uma parte como se fosse o todo (típico de ideia central).
- **Inversão**: troca causa por consequência ou o sujeito da ação.
- **Distorção**: muda um detalhe (um número, um prazo, um modalizador: pode virou deve).
- **Alternativa verdadeira que não responde ao comando**: está certa no mundo real, mas o comando pedia o que o texto diz.
- **Ignorar o comando negativo**: incorreta, exceto, não se infere.

## Como as bancas costumam cobrar
- **FGV**: gramática dentro de um contexto, e interpretação com inferência, reescrita, ambiguidade e estrutura do texto. Não é banca de decoreba isolada.
- **Cesgranrio**: tradicionalmente um português mais voltado a gramática (concordância, regência, pontuação), junto com interpretação.
- **Vunesp**: sentido de palavras no contexto, coesão e lacunas que combinam gramática e sentido.
- **Cebraspe**: julgamento de itens como certo ou errado, em que uma palavra trocada muda o julgamento.

## Como treinar
Faça questões **da banca do seu edital**, em ritmo de prova. Para cada erro, anote: o que o comando pedia, que trecho provava a resposta certa e por que a sua alternativa era uma armadilha (extrapolação, generalização, reducionismo...). Releia esse caderno toda semana. Interpretação se aprende pela prática: este conteúdo ensina o método, e as questões o consolidam.`}
};
