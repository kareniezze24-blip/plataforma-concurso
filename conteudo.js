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
,"nucleo0_0":{q:[["Qual propriedade ACID garante que a transação é tudo ou nada?",["Atomicidade","Isolamento","Durabilidade"],0,"Atomicidade: ou todas as operações da transação são aplicadas, ou nenhuma."],["Qual anomalia ocorre ao ler dados que outra transação ainda não confirmou?",["Leitura suja (dirty read)","Leitura fantasma","Deadlock"],0,"Dirty read é ler dado não confirmado (sem COMMIT)."],["A linguagem procedural do SQL Server é:",["PL/SQL","T-SQL","PL/pgSQL"],1,"T-SQL (SQL Server), PL/SQL (Oracle), PL/pgSQL (PostgreSQL)."]],b:`## O que é um SGBD
O **Sistema Gerenciador de Banco de Dados** é o software que armazena e controla os dados. Suas funções principais:
- Armazenar e recuperar dados com eficiência (índices, otimizador de consultas).
- Garantir **integridade** (chaves, restrições).
- Controlar **acesso** (usuários e permissões).
- Controlar **concorrência** (vários usuários ao mesmo tempo).
- **Recuperar** dados após falhas (log de transações, backup).

## Propriedades ACID de uma transação
- **Atomicidade**: tudo ou nada.
- **Consistência**: o banco sai de um estado válido para outro estado válido.
- **Isolamento**: transações simultâneas não se atrapalham.
- **Durabilidade**: depois do COMMIT, os dados persistem mesmo com falha.

## Níveis de isolamento (do mais fraco ao mais forte)
- **Read Uncommitted**: permite leitura suja.
- **Read Committed**: evita leitura suja. É o padrão no PostgreSQL, SQL Server e Oracle.
- **Repeatable Read**: evita também leitura não repetível. É o padrão do MySQL/InnoDB.
- **Serializable**: evita também leituras fantasmas. É o mais seguro e o mais lento.

## Os SGBDs que aparecem em edital
- **PostgreSQL**: código aberto, objeto-relacional, usa **MVCC** (versões das linhas, leitores não bloqueiam escritores), suporta JSON/JSONB e é extensível. Linguagem procedural: **PL/pgSQL**.
- **MySQL**: código aberto, hoje da Oracle. O mecanismo **InnoDB** é transacional (ACID, chaves estrangeiras). O antigo MyISAM não tem transações.
- **SQL Server**: da Microsoft, roda em Windows e Linux. Linguagem **T-SQL**. Ferramenta: SSMS.
- **Oracle Database**: comercial, muito usado em grandes organizações. Linguagem **PL/SQL**. Possui o recurso RAC (cluster).

## Objetos de um banco
Tabelas, **índices** (aceleram a busca), **views** (consultas salvas), **stored procedures** e **functions** (código no servidor) e **triggers** (disparam automaticamente em INSERT, UPDATE ou DELETE).

## Dica de prova
Cobram muito a diferença entre ACID, níveis de isolamento e anomalias, e associar cada SGBD à sua linguagem procedural.`},
"nucleo0_1":{q:[["Na tabela de exemplo, quanto valem COUNT(*) e COUNT(depto_id) sobre funcionario?",["6 e 6","6 e 5","5 e 5"],1,"São 6 funcionários, mas Fábio tem depto_id NULL, e COUNT(coluna) ignora NULL. Logo, 6 e 5."],["Quantas linhas devolve o INNER JOIN entre funcionario e departamento?",["5","6","7"],0,"Só Ana, Bruno, Carla, Diego e Elisa têm departamento correspondente. Fábio (NULL) e Jurídico (sem funcionários) ficam de fora."],["Quantas linhas devolve o FULL JOIN entre as duas tabelas?",["6","7","5"],1,"5 correspondências, mais Fábio sem departamento e mais Jurídico sem funcionário: 7."],["A consulta SELECT nome FROM departamento WHERE id NOT IN (SELECT depto_id FROM funcionario) devolve:",["Jurídico","Nenhuma linha","Todos os departamentos"],1,"A subconsulta contém NULL (Fábio). Com NOT IN, a comparação com NULL vira desconhecida e nenhuma linha passa. Use NOT EXISTS ou filtre IS NOT NULL."],["Qual o DENSE_RANK de Bruno (salário 6000) ordenando por salário decrescente?",["2","3","4"],1,"Salários: 8000 (1), 7000 (2), 6000 e 6000 (3), 5000 (4), 4000 (5). Bruno fica em 3."],["Qual o RANK de Carla (salário 5000) na mesma ordenação?",["4","5","6"],1,"O RANK pula posições após empate: 1, 2, 3, 3, 5, 6. Carla fica em 5."],["Qual comando é inválido?",["SELECT depto_id, COUNT(*) FROM funcionario GROUP BY depto_id HAVING COUNT(*) > 1","SELECT depto_id FROM funcionario WHERE COUNT(*) > 1","SELECT AVG(salario) FROM funcionario"],1,"Funções de agregação não podem ficar no WHERE, pois ele filtra linhas antes de agrupar. Para filtrar grupos, use HAVING."],["SELECT salario * 12 AS anual FROM funcionario WHERE anual > 80000 gera:",["Erro, pois o alias não existe ainda no WHERE","Os funcionários com anual maior que 80000","Todas as linhas"],0,"O WHERE executa antes do SELECT, então o alias ainda não existe. Repita a expressão: WHERE salario * 12 > 80000."]],b:`## Antes de começar
SQL (Structured Query Language) é a linguagem padrão para conversar com bancos relacionais. É **declarativa**: você diz **o que** quer, e o banco decide **como** buscar. Esta aula usa duas tabelas pequenas para você acompanhar cada resultado à mão.

Tabela departamento (id, nome):
    1 | TI
    2 | RH
    3 | Vendas
    4 | Jurídico

Tabela funcionario (id, nome, salario, depto_id):
    1 | Ana    | 8000 | 1
    2 | Bruno  | 6000 | 1
    3 | Carla  | 5000 | 2
    4 | Diego  | 7000 | 3
    5 | Elisa  | 6000 | 3
    6 | Fábio  | 4000 | NULL

Repare em dois detalhes de propósito: Fábio **não tem departamento** (NULL) e o Jurídico **não tem funcionários**. Eles vão aparecer nas pegadinhas.

## 1. SELECT, WHERE e ORDER BY
O SELECT escolhe **colunas**, o WHERE escolhe **linhas**, o ORDER BY ordena.
    SELECT nome, salario FROM funcionario WHERE salario BETWEEN 5000 AND 7000 ORDER BY salario DESC, nome
Resultado, passo a passo: BETWEEN é inclusivo, então entram 5000, 6000 e 7000. Ana (8000) e Fábio (4000) saem.
    Diego | 7000
    Bruno | 6000
    Elisa | 6000
    Carla | 5000
Os dois com 6000 foram desempatados pelo nome, na ordem alfabética.

Operadores úteis no WHERE:
- Comparação: igual (=), diferente (!= ou o símbolo menor-maior), maior, menor, maior ou igual, menor ou igual.
- **IN** (lista de valores), **BETWEEN** (intervalo), **LIKE** (padrão de texto: % é qualquer sequência e _ é um caractere). Exemplo: nome LIKE 'A%' acha nomes que começam com A.
- **IS NULL** e **IS NOT NULL**. Nunca escreva = NULL, pois a comparação com NULL nunca é verdadeira.
- **DISTINCT** remove linhas repetidas do resultado. **LIMIT n** (PostgreSQL e MySQL), **TOP n** (SQL Server) ou **FETCH FIRST n ROWS ONLY** (Oracle e padrão SQL) limitam a quantidade.

## 2. Funções de agregação, GROUP BY e HAVING
**COUNT, SUM, AVG, MIN e MAX** resumem várias linhas em uma. Sem GROUP BY, o resultado é uma linha só:
    SELECT COUNT(*), COUNT(depto_id), AVG(salario) FROM funcionario
    6 | 5 | 6000
COUNT(*) conta linhas (6). COUNT(depto_id) **ignora NULL** (5). A média é 36000 dividido por 6, igual a 6000.

Com **GROUP BY**, o banco forma grupos e calcula por grupo:
    SELECT depto_id, COUNT(*) AS qtd, AVG(salario) AS media FROM funcionario GROUP BY depto_id
    1    | 2 | 7000
    2    | 1 | 5000
    3    | 2 | 6500
    NULL | 1 | 4000
Note que o NULL forma o **seu próprio grupo**. Regra de ouro: toda coluna do SELECT que não está dentro de uma função de agregação precisa estar no GROUP BY.

**WHERE** filtra linhas **antes** de agrupar. **HAVING** filtra grupos **depois**:
    SELECT depto_id, COUNT(*) FROM funcionario GROUP BY depto_id HAVING COUNT(*) >= 2
Só os departamentos 1 e 3 passam. Escrever WHERE COUNT(*) >= 2 dá erro.

## 3. JOIN: juntando tabelas
O JOIN combina linhas de duas tabelas por uma condição, normalmente chave estrangeira igual a chave primária.

**INNER JOIN**: só quem tem correspondência dos dois lados.
    SELECT f.nome, d.nome FROM funcionario f INNER JOIN departamento d ON f.depto_id = d.id
Devolve **5 linhas**: Ana-TI, Bruno-TI, Carla-RH, Diego-Vendas, Elisa-Vendas. Fábio some (sem departamento) e o Jurídico some (sem funcionário).

**LEFT JOIN**: tudo da tabela da esquerda, mais as correspondências. Sem correspondência, as colunas da direita vêm NULL.
    SELECT f.nome, d.nome FROM funcionario f LEFT JOIN departamento d ON f.depto_id = d.id
Devolve **6 linhas**: as 5 anteriores mais Fábio com departamento NULL.

**RIGHT JOIN** faz o inverso. Com funcionario RIGHT JOIN departamento saem **6 linhas**: as 5 mais o Jurídico com funcionário NULL.

**FULL JOIN** traz tudo dos dois lados: 5 + Fábio + Jurídico = **7 linhas**.

**CROSS JOIN** é o produto cartesiano: cada linha com todas da outra. Aqui seriam 6 vezes 4, igual a 24 linhas.

**Anti-join** (quem não tem correspondência): LEFT JOIN e filtro IS NULL na chave da direita.
    SELECT d.nome FROM departamento d LEFT JOIN funcionario f ON f.depto_id = d.id WHERE f.id IS NULL
    Jurídico

**Autojoin**: a tabela se junta a ela mesma, usando apelidos diferentes (por exemplo, funcionário e seu gerente).

## 4. Subconsultas
Um SELECT dentro de outro.

**Escalar** (devolve um valor), no WHERE:
    SELECT nome FROM funcionario WHERE salario > (SELECT AVG(salario) FROM funcionario)
A média é 6000, então saem Ana (8000) e Diego (7000).

**IN e EXISTS**: IN compara com uma lista, EXISTS pergunta se a subconsulta devolve alguma linha.

**Correlacionada**: usa coluna da consulta externa e é reavaliada para cada linha. Quem ganha mais que a média do próprio departamento:
    SELECT f.nome FROM funcionario f WHERE f.salario > (SELECT AVG(salario) FROM funcionario WHERE depto_id = f.depto_id)
Média do depto 1 é 7000, e só Ana passa. No depto 2 a média é 5000, e Carla empata, então não passa. No depto 3 a média é 6500, e só Diego passa. Fábio fica de fora (comparação com NULL). Resultado: Ana e Diego.

**A pegadinha clássica do NOT IN.** Querendo os departamentos sem funcionários:
    SELECT nome FROM departamento WHERE id NOT IN (SELECT depto_id FROM funcionario)
A lista contém um NULL (Fábio). Comparar com NULL dá "desconhecido", e **nenhuma linha** é devolvida, nem o Jurídico. Soluções: NOT EXISTS, o anti-join acima, ou acrescentar WHERE depto_id IS NOT NULL na subconsulta.

## 5. Operações de conjunto
- **UNION**: junta resultados e **remove duplicados**. **UNION ALL** junta e **mantém** duplicados (mais rápido).
- **INTERSECT**: só o que está nos dois. **EXCEPT** (no Oracle, **MINUS**): o que está no primeiro e não no segundo.
- As consultas precisam ter o mesmo número de colunas e tipos compatíveis.

## 6. CASE e tratamento de NULL
    SELECT nome, CASE WHEN salario >= 7000 THEN 'alto' WHEN salario >= 5000 THEN 'medio' ELSE 'baixo' END AS faixa FROM funcionario
O CASE avalia na ordem e usa o primeiro WHEN verdadeiro. Para Ana, Diego: alto. Bruno, Carla, Elisa: médio. Fábio: baixo.
**COALESCE(a, b)** devolve o primeiro valor não nulo. COALESCE(depto_id, 0) troca NULL por 0.

## 7. Funções de janela
Calculam sobre um conjunto de linhas **sem juntá-las**: cada linha continua no resultado. Forma geral: função() OVER (PARTITION BY ... ORDER BY ...). PARTITION BY divide em grupos, e ORDER BY define a ordem dentro do grupo.

Ranking por salário decrescente:
    SELECT nome, salario, ROW_NUMBER() OVER (ORDER BY salario DESC) AS rn, RANK() OVER (ORDER BY salario DESC) AS rk, DENSE_RANK() OVER (ORDER BY salario DESC) AS dr FROM funcionario
    Ana   | 8000 | 1 | 1 | 1
    Diego | 7000 | 2 | 2 | 2
    Bruno | 6000 | 3 | 3 | 3
    Elisa | 6000 | 4 | 3 | 3
    Carla | 5000 | 5 | 5 | 4
    Fábio | 4000 | 6 | 6 | 5
- **ROW_NUMBER**: numeração única, sem empates (o desempate entre Bruno e Elisa é arbitrário se não houver outro critério).
- **RANK**: empates dividem a posição e **há salto** depois (3, 3, 5).
- **DENSE_RANK**: empates dividem a posição e **não há salto** (3, 3, 4).

Soma por departamento em cada linha, sem agrupar:
    SELECT nome, depto_id, SUM(salario) OVER (PARTITION BY depto_id) AS total_depto FROM funcionario
Ana e Bruno mostram 14000, Carla 5000, Diego e Elisa 13000, Fábio 4000.

**Total acumulado** (soma corrente) ordenando por id:
    SELECT id, salario, SUM(salario) OVER (ORDER BY id) AS acumulado FROM funcionario
    8000, 14000, 19000, 26000, 32000, 36000

**LAG e LEAD** pegam o valor da linha anterior e da seguinte. **NTILE(n)** divide em n faixas.

Padrão muito cobrado, **o maior salário de cada departamento**:
    SELECT * FROM (SELECT nome, depto_id, salario, ROW_NUMBER() OVER (PARTITION BY depto_id ORDER BY salario DESC) AS rn FROM funcionario) t WHERE rn = 1
Não dá para usar a função de janela direto no WHERE, por isso ela vai numa subconsulta.

## 8. Ordem lógica de execução
O banco executa nesta ordem, que é diferente da escrita: **FROM e JOIN, WHERE, GROUP BY, HAVING, SELECT (incluindo funções de janela), DISTINCT, ORDER BY, LIMIT**. Consequências:
- O WHERE não enxerga apelidos criados no SELECT.
- O ORDER BY enxerga os apelidos.
- Funções de janela só podem aparecer no SELECT e no ORDER BY.

## 9. Comandos de manipulação, em resumo
    INSERT INTO departamento (id, nome) VALUES (5, 'Compras')
    UPDATE funcionario SET salario = salario * 1.1 WHERE depto_id = 1
    DELETE FROM funcionario WHERE id = 6
**UPDATE e DELETE sem WHERE afetam a tabela inteira.** Em transações, COMMIT confirma e ROLLBACK desfaz. TRUNCATE esvazia a tabela (DDL, mais rápido, geralmente sem rollback). DROP apaga a estrutura.

## Como estudar isto
Refaça à mão cada resultado acima antes de olhar a resposta. Prova de concurso costuma dar uma tabela pequena como esta e pedir **quantas linhas** ou **qual resultado** uma consulta devolve. Os exercícios abaixo seguem esse formato.`},
"nucleo0_2":{q:[["Uma tabela está em 2FN quando, além da 1FN:",["Não tem dependência transitiva","Não tem dependência parcial da chave composta","Todo determinante é chave candidata"],1,"2FN elimina dependências parciais em relação à chave primária composta."],["Um relacionamento N:N é implementado no modelo relacional com:",["Uma chave estrangeira na tabela maior","Uma tabela associativa com duas chaves estrangeiras","Duplicando as colunas"],1,"Cria-se uma tabela intermediária com as chaves das duas entidades."],["A integridade referencial é garantida por:",["Chave primária","Chave estrangeira","Índice"],1,"A chave estrangeira exige que o valor exista na tabela referenciada."]],b:`## Modelos de dados
- **Conceitual** (DER, entidade-relacionamento): independente de SGBD. Mostra entidades, atributos e relacionamentos.
- **Lógico** (modelo relacional): tabelas, colunas e chaves.
- **Físico**: tipos, índices e detalhes do SGBD escolhido.

## Elementos do DER
- **Entidade**: algo sobre o qual guardamos dados (Aluno, Curso). **Atributo**: característica (nome, matrícula). Pode ser simples, composto, multivalorado ou derivado.
- **Relacionamento** e **cardinalidade**: 1:1, 1:N e N:N.
- **Entidade fraca**: depende de outra para existir.

## Chaves
- **Superchave**: conjunto de atributos que identifica a linha.
- **Chave candidata**: superchave mínima. **Chave primária (PK)**: a candidata escolhida (única e não nula).
- **Chave estrangeira (FK)**: referencia a PK de outra tabela.
- **Integridade de entidade**: PK não pode ser nula. **Integridade referencial**: toda FK deve apontar para um valor existente.

## Do DER para tabelas
- 1:N: coloca-se a FK no lado N.
- N:N: cria-se uma **tabela associativa** com as PKs das duas entidades como FKs.
- Atributo multivalorado: vira uma tabela própria.

## Normalização
Organiza os dados para reduzir **redundância** e **anomalias** de inserção, atualização e exclusão.
- **1FN**: atributos **atômicos**, sem grupos repetidos nem multivalorados.
- **2FN**: está na 1FN e **sem dependência parcial** (nenhum atributo depende de só parte da chave composta).
- **3FN**: está na 2FN e **sem dependência transitiva** (atributo não-chave dependendo de outro não-chave).
- **BCNF**: todo determinante é uma chave candidata.

Exemplo: em Pedido(id_pedido, id_cliente, nome_cliente), nome_cliente depende de id_cliente, que não é a chave. Isso é dependência transitiva. A solução é separar a tabela Cliente.

## Desnormalização
Em data warehouses aceita-se redundância para ganhar desempenho de leitura.`},
"nucleo0_3":{q:[["Como se chama um arquivo de migração versionada do Flyway?",["R__carga.sql","V2__criar_tabela.sql","migrate.sql"],1,"Migrações versionadas começam com V, número da versão, dois sublinhados e a descrição."],["Para que serve a tabela flyway_schema_history?",["Guardar os dados da aplicação","Registrar as migrações já aplicadas","Fazer backup"],1,"Ela guarda versão, descrição, checksum e data de cada migração aplicada."],["O que acontece se alguém altera um arquivo de migração já aplicado?",["Nada","O checksum não confere e o validate falha","O Flyway reaplica sozinho"],1,"Migrações aplicadas devem ser imutáveis: o Flyway compara checksums."]],b:`## Para que serve
**Versionar o banco de dados** é tratar a estrutura (tabelas, índices, dados de referência) como código: cada mudança vira um arquivo versionado, aplicado em ordem em todos os ambientes (desenvolvimento, homologação, produção). O **Flyway** é uma das ferramentas mais usadas para isso, junto com o Liquibase.

## Como funciona
1. Você escreve scripts SQL (ou Java) na pasta de migrações.
2. O Flyway cria a tabela **flyway_schema_history** no banco.
3. Ao rodar, ele compara os arquivos com o histórico e aplica **só as migrações novas**, em ordem de versão.

## Tipos de migração
- **Versionadas**: V1__criar_tabela_cliente.sql, V2__adicionar_coluna_email.sql. Rodam uma única vez, em ordem.
- **Repetíveis**: R__recria_views.sql. Rodam de novo sempre que o conteúdo (checksum) mudar.
- **Undo**: desfazem uma versão (recurso de edições pagas).

## Regras importantes
- Padrão do nome: prefixo (V ou R), versão, **dois sublinhados**, descrição e .sql.
- Migrações aplicadas são **imutáveis**: o Flyway guarda um **checksum**, e alterar um arquivo já aplicado faz a validação falhar. Para corrigir, crie uma nova migração.

## Comandos principais
- **migrate**: aplica as migrações pendentes.
- **info**: mostra o estado de cada migração.
- **validate**: confere os checksums.
- **baseline**: marca um banco existente como ponto de partida.
- **repair**: corrige o histórico. **clean**: apaga tudo (nunca em produção).

## Onde se encaixa
Integra-se ao **CI/CD** e a frameworks como o Spring Boot, que roda o Flyway ao iniciar a aplicação. Aparece nos editais do TJTO e do TRF-3.`}
,"nucleo1_0":{q:[["Qual o resultado de 7 mod 3?",["2","1","3"],1,"mod é o resto da divisão: 7 dividido por 3 dá 2 e sobra 1."],["A condicional P → Q é falsa somente quando:",["P é falsa e Q é verdadeira","P é verdadeira e Q é falsa","P e Q são falsas"],1,"A implicação só é falsa quando a premissa é verdadeira e a conclusão é falsa."],["Na recursão, o caso base serve para:",["Repetir indefinidamente","Encerrar as chamadas recursivas","Declarar variáveis"],1,"Sem caso base a função chamaria a si mesma sem parar."]],b:`## O que é um algoritmo
Uma **sequência finita e ordenada de passos** que resolve um problema. Todo algoritmo é feito de três estruturas básicas:
- **Sequência**: os comandos executam um após o outro.
- **Decisão**: SE condição ENTÃO ... SENÃO ... (também ESCOLHA/CASO).
- **Repetição**: PARA (número conhecido de vezes), ENQUANTO (testa antes) e REPITA...ATÉ (testa depois, executa ao menos uma vez).

## Variáveis, tipos e operadores
- Tipos básicos: inteiro, real, caractere/texto e lógico (verdadeiro ou falso).
- **Aritméticos**: soma, subtração, multiplicação, divisão, **div** (divisão inteira) e **mod** (resto).
- **Relacionais**: igual, diferente, maior, menor, maior ou igual, menor ou igual.
- **Lógicos**: E, OU, NÃO. O E só é verdadeiro se os dois lados forem verdadeiros. O OU só é falso se os dois lados forem falsos.
- Precedência: parênteses, depois NÃO, depois multiplicação e divisão, depois soma e subtração, depois relacionais, depois E, depois OU.

## Representação e teste de mesa
Algoritmos se escrevem em **pseudocódigo** (portugol) ou **fluxograma** (losango = decisão, retângulo = processamento, paralelogramo = entrada e saída). O **teste de mesa** é simular o algoritmo à mão, anotando o valor das variáveis a cada passo. Cai muito em prova.

Exemplo: soma = 0; PARA i DE 1 ATÉ 5: soma = soma + i. No fim, soma vale 15.

## Funções, parâmetros e recursão
- Passagem **por valor**: a função recebe uma cópia. **Por referência**: a função altera a variável original.
- **Recursão**: a função chama a si mesma. Precisa de um **caso base** (condição de parada). Exemplo: fatorial(n) = n × fatorial(n-1), com fatorial(0) = 1.

## Lógica proposicional (cai em Matemática e Raciocínio Lógico)
- Conectivos: negação (~), conjunção (E), disjunção (OU), condicional (se...então) e bicondicional (se e somente se).
- A condicional P → Q é **falsa apenas** quando P é verdadeira e Q é falsa.
- Equivalências importantes: P → Q equivale a ~P OU Q e também a ~Q → ~P (contrapositiva).
- Negação de P → Q: P E ~Q.
- **De Morgan**: ~(P E Q) = ~P OU ~Q, e ~(P OU Q) = ~P E ~Q.`},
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
};
