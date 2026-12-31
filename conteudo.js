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
,"nucleo0_0":{q:[["Em uma transferência bancária, o servidor cai depois de debitar a conta A e antes de creditar a B. Qual propriedade ACID garante que o débito seja desfeito?",["Isolamento","Atomicidade","Durabilidade"],1,"Atomicidade: a transação é tudo ou nada. Sem o COMMIT, o banco usa o log para desfazer o débito na recuperação."],["T1 lê um saldo de 1000. T2 altera para 500 e confirma. T1 lê de novo e vê 500. Essa anomalia se chama:",["Leitura suja","Leitura não repetível","Leitura fantasma"],1,"Mesma linha lida duas vezes com valores diferentes, porque outra transação confirmou no meio: leitura não repetível."],["Qual par está correto quanto ao nível de isolamento padrão?",["PostgreSQL: Read Committed; MySQL/InnoDB: Repeatable Read","PostgreSQL: Serializable; MySQL/InnoDB: Read Committed","PostgreSQL: Repeatable Read; Oracle: Serializable"],0,"PostgreSQL, SQL Server e Oracle usam Read Committed por padrão. O InnoDB do MySQL usa Repeatable Read."],["No PostgreSQL, ao pedir o nível Read Uncommitted, você obtém na prática:",["Leitura suja permitida","Comportamento de Read Committed","Serializable"],1,"A documentação do PostgreSQL informa que Read Uncommitted se comporta como Read Committed: leitura suja nunca ocorre."],["Duas transações esperam, cada uma, um bloqueio que a outra detém. O que o SGBD faz?",["Espera para sempre","Detecta o deadlock e aborta uma das transações (a vítima)","Desliga o servidor"],1,"O SGBD detecta o ciclo de espera e cancela uma das transações. A aplicação deve tentar de novo."],["Qual o efeito de criar um índice em uma coluna?",["Acelera consultas, mas deixa INSERT, UPDATE e DELETE mais lentos","Acelera tudo, inclusive escritas","Só ocupa espaço, sem efeito na velocidade"],0,"Ao escrever, o banco também precisa atualizar o índice. Por isso não se indexa tudo."],["Qual a diferença entre uma view comum e uma view materializada?",["Nenhuma","A materializada armazena o resultado da consulta; a comum é só uma consulta salva","A comum armazena dados; a materializada não"],1,"A view comum executa a consulta a cada uso. A materializada guarda o resultado e precisa ser atualizada (refresh)."],["A linguagem procedural PL/SQL pertence a qual SGBD?",["Oracle","SQL Server","PostgreSQL"],0,"PL/SQL é do Oracle, T-SQL do SQL Server e PL/pgSQL do PostgreSQL."]],b:`## O que é um SGBD e por que ele existe
Imagine guardar os dados de um banco em arquivos de texto. Dois atendentes salvando o mesmo arquivo ao mesmo tempo corrompem tudo, ninguém controla quem pode ler o quê e, se a energia cair no meio de uma gravação, o arquivo fica pela metade. O **Sistema Gerenciador de Banco de Dados (SGBD)** é o software que resolve esses problemas. Um **banco de dados** é o conjunto organizado de dados. O **SGBD** é o programa que o gerencia. O conjunto dos dois, mais as aplicações, forma o **sistema de banco de dados**.

O que o SGBD faz:
- **Armazena e recupera** dados com eficiência (índices e otimizador de consultas).
- Garante **integridade**: chaves, restrições (NOT NULL, UNIQUE, CHECK, chave estrangeira).
- Controla **acesso**: usuários, papéis e permissões (GRANT e REVOKE).
- Controla **concorrência**: muitos usuários ao mesmo tempo sem se atrapalharem.
- **Recupera** dados após falhas, usando log de transações e backup.
- Mantém o **dicionário de dados (catálogo)**: o banco que descreve o próprio banco (tabelas, colunas, índices).

## Como o SGBD funciona por dentro (visão geral)
Quando você envia um comando SQL:
1. O **analisador** confere a sintaxe e as permissões.
2. O **otimizador** escolhe o **plano de execução** (por exemplo, usar um índice ou varrer a tabela inteira). O comando EXPLAIN mostra esse plano.
3. O **executor** roda o plano, lendo páginas de dados do **buffer (cache em memória)** e, se faltar, do disco.
4. Alterações são primeiro registradas no **log de transações** (write-ahead log, no PostgreSQL; redo log, no Oracle e no MySQL; transaction log, no SQL Server) e só depois gravadas nos arquivos de dados. Esse log é o que permite a recuperação.

## Transação e propriedades ACID
**Transação** é um conjunto de operações tratado como uma unidade. Exemplo clássico, transferir R$ 100 da conta A para a B:
    BEGIN
    UPDATE conta SET saldo = saldo - 100 WHERE id = 'A'
    UPDATE conta SET saldo = saldo + 100 WHERE id = 'B'
    COMMIT
- **Atomicidade**: ou as duas atualizações valem, ou nenhuma. Se o servidor cair depois da primeira, na recuperação o SGBD **desfaz** o débito usando o log.
- **Consistência**: o banco passa de um estado válido para outro válido. Se existe a regra CHECK (saldo >= 0) e o débito deixaria a conta negativa, a transação é rejeitada.
- **Isolamento**: se outra transação consultar as contas durante a transferência, não enxerga um estado intermediário (dinheiro sumido).
- **Durabilidade**: depois do COMMIT, o resultado sobrevive a queda de energia, porque o log foi gravado em disco antes de confirmar.

Comandos: BEGIN (ou START TRANSACTION), **COMMIT** (confirma), **ROLLBACK** (desfaz tudo), **SAVEPOINT** (ponto de retorno parcial).

## Isolamento: as três anomalias
Com várias transações simultâneas, podem ocorrer:

**Leitura suja (dirty read)**: ler dado que outra transação alterou e ainda não confirmou.
    T1: UPDATE conta SET saldo = 500 WHERE id = 'A'    (era 1000, sem COMMIT)
    T2: SELECT saldo FROM conta WHERE id = 'A'          (lê 500)
    T1: ROLLBACK                                         (saldo volta a 1000)
T2 usou um valor que **nunca existiu** de fato.

**Leitura não repetível (non-repeatable read)**: ler a mesma linha duas vezes e obter valores diferentes.
    T1: SELECT saldo ... (lê 1000)
    T2: UPDATE saldo = 500 e COMMIT
    T1: SELECT saldo ... (lê 500)

**Leitura fantasma (phantom read)**: repetir uma consulta por condição e obter **linhas a mais ou a menos**.
    T1: SELECT COUNT(*) FROM funcionario WHERE depto_id = 1    (2)
    T2: INSERT de novo funcionário no depto 1 e COMMIT
    T1: SELECT COUNT(*) FROM funcionario WHERE depto_id = 1    (3)
A diferença: não repetível é sobre **uma linha que mudou**. Fantasma é sobre **um conjunto que ganhou ou perdeu linhas**.

## Níveis de isolamento do padrão SQL
    Nível            | Leitura suja | Não repetível | Fantasma
    Read Uncommitted | possível     | possível      | possível
    Read Committed   | não          | possível      | possível
    Repeatable Read  | não          | não           | possível
    Serializable     | não          | não           | não
Quanto mais forte o nível, mais proteção e **menos desempenho** (mais espera ou mais transações abortadas). **Serializable** faz o resultado equivaler a executar as transações uma de cada vez.

Padrões que as provas cobram:
- **PostgreSQL**: padrão **Read Committed**. Internamente só implementa três níveis: pedir Read Uncommitted resulta em Read Committed, e o Repeatable Read dele também impede fantasmas (é mais forte que o mínimo do padrão).
- **MySQL (InnoDB)**: padrão **Repeatable Read**.
- **SQL Server**: padrão **Read Committed**.
- **Oracle**: padrão **Read Committed**. Oferece também Serializable e somente leitura, mas não tem Read Uncommitted nem Repeatable Read.

## Como o SGBD implementa isolamento
- **Bloqueios (locks)**: compartilhado (S) para leitura e exclusivo (X) para escrita. O protocolo **two-phase locking (2PL)** garante serializabilidade: fase de aquisição e fase de liberação, sem voltar a adquirir.
- **MVCC (controle de concorrência multiversão)**: guarda versões das linhas, e cada transação enxerga um instantâneo (snapshot). **Leitores não bloqueiam escritores e vice-versa.** PostgreSQL, Oracle e MySQL/InnoDB usam MVCC.
- **Deadlock**: T1 espera um bloqueio de T2, e T2 espera um de T1. O SGBD detecta o ciclo e **aborta uma das transações** (a vítima), que a aplicação deve repetir.

## Os SGBDs que mais caem em edital
**PostgreSQL**
- Código aberto, licença permissiva (licença PostgreSQL). Modelo **objeto-relacional**: tipos próprios, herança de tabelas, arrays, JSON e JSONB.
- MVCC com versões antigas guardadas na própria tabela, limpas pelo **VACUUM**. Log: **WAL**.
- Linguagem procedural: **PL/pgSQL**. Extensível (por exemplo, PostGIS para dados geográficos). Replicação por streaming.

**MySQL**
- Código aberto (GPL, com versão comercial), mantido pela Oracle. Arquitetura com **mecanismos de armazenamento plugáveis**: o **InnoDB** é transacional (ACID, chaves estrangeiras, MVCC, padrão atual) e o antigo **MyISAM** não tem transações nem chave estrangeira.
- Replicação nativa. Procedimentos armazenados no estilo SQL/PSM.

**SQL Server (Microsoft)**
- Comercial, roda em Windows e Linux. Linguagem **T-SQL**. Ferramenta principal: SSMS.
- Alta disponibilidade: Always On, espelhamento e log shipping. Tem edição gratuita limitada (Express).

**Oracle Database**
- Comercial, muito usado em grandes empresas. Linguagem **PL/SQL**. Usa **undo** para versões antigas e **redo log** para recuperação.
- **RAC** (Real Application Clusters): várias instâncias acessando o mesmo banco para alta disponibilidade. Tem edição gratuita (XE).

## Objetos de um banco de dados
- **Tabela**: onde ficam os dados. **Restrições**: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, CHECK, DEFAULT.
- **Índice**: estrutura auxiliar que acelera buscas. O tipo mais comum é a **árvore B (B-tree)**. Existem também índices hash e bitmap (Oracle). **Custo**: ocupa espaço e deixa escritas mais lentas. A chave primária já cria um índice automaticamente.
- **View**: consulta salva com nome, funciona como tabela virtual. Serve para simplificar consultas e restringir acesso. A **view materializada** guarda o resultado e precisa ser atualizada (refresh).
- **Stored procedure**: código guardado no servidor, executado por CALL ou EXEC. **Function**: devolve um valor e pode ser usada dentro de um SELECT.
- **Trigger**: dispara automaticamente em INSERT, UPDATE ou DELETE, **antes (BEFORE)** ou **depois (AFTER)**, por linha ou por comando. Uso típico: auditoria.
- **Sequence / auto incremento**: geração de números únicos para chaves.

## Backup e recuperação
- **Completo (full)**: copia tudo. **Incremental**: só o que mudou desde o último backup de qualquer tipo. **Diferencial**: o que mudou desde o último completo.
- **Lógico** (um script SQL, como pg_dump e mysqldump) x **físico** (cópia dos arquivos de dados).
- **Recuperação até um ponto no tempo (PITR)**: restaura o backup completo e reaplica o log até o momento desejado, por exemplo, um minuto antes de um DELETE errado.
- **Replicação** (cópia contínua para outro servidor) melhora disponibilidade, mas **não substitui backup**, pois um erro também é replicado.

## Como estudar
Saiba explicar ACID com o exemplo da transferência, desenhar a tabela de níveis de isolamento de memória e dar o padrão de cada SGBD. As bancas gostam de perguntas do tipo "qual anomalia ocorre neste cenário" e "qual SGBD usa PL/SQL".`},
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
"nucleo0_2":{q:[["Matricula(aluno, disciplina, nome_disciplina, nota), com chave primária (aluno, disciplina). Qual forma normal é violada?",["1FN","2FN","3FN"],1,"nome_disciplina depende só de disciplina, que é parte da chave composta. É dependência parcial, e isso viola a 2FN."],["Funcionario(id, nome, id_cargo, nome_cargo), com chave primária id. Qual forma normal é violada?",["2FN","3FN","Nenhuma"],1,"id determina id_cargo, e id_cargo determina nome_cargo. É dependência transitiva entre atributos não chave: viola a 3FN. Não é 2FN porque a chave é simples."],["Qual dessas colunas viola a 1FN?",["telefones com valor 2199999, 2188888 numa mesma célula","nome com valor Ana Souza","data de nascimento"],0,"A 1FN exige valores atômicos. Vários telefones numa célula é atributo multivalorado: deve virar uma tabela própria."],["Aula(aluno, disciplina, professor), onde cada professor leciona uma única disciplina (professor determina disciplina). A tabela está:",["Em 3FN e BCNF","Em 3FN, mas não em BCNF","Na 1FN apenas"],1,"professor é determinante, mas não é chave candidata. Como disciplina é atributo primo, a 3FN passa, mas a BCNF exige que todo determinante seja chave candidata."],["Um relacionamento N:N entre Aluno e Curso vira, no modelo relacional:",["Uma FK na tabela Aluno","Uma tabela associativa com as chaves dos dois lados","Uma coluna multivalorada"],1,"Cria-se a tabela Matricula(id_aluno, id_curso) com duas chaves estrangeiras, que juntas formam a chave primária."],["Em Pedido(id_pedido, id_cliente) com FK para Cliente e ON DELETE CASCADE, excluir um cliente:",["Falha sempre","Exclui também os pedidos dele","Deixa id_cliente NULL nos pedidos"],1,"CASCADE propaga a exclusão. RESTRICT bloquearia e SET NULL poria NULL."],["Em uma tabela onde id é único, {id, nome} é:",["Chave candidata","Superchave, mas não chave candidata","Chave estrangeira"],1,"Superchave é qualquer conjunto que identifica a linha. Candidata é a superchave mínima, e aqui só id já basta."]],b:`## O problema que a modelagem resolve
Imagine controlar pedidos numa única planilha, repetindo em cada linha o nome do cliente, o nome do produto e o preço. Isso causa três tipos de problema, as **anomalias**:
- **Inserção**: para cadastrar um produto novo, é preciso inventar um pedido (ou deixar campos vazios).
- **Atualização**: se o preço de um produto mudar, é preciso alterar todas as linhas onde ele aparece. Esquecer uma deixa o banco **inconsistente**.
- **Exclusão**: ao apagar o último pedido de um cliente, os dados do cliente somem junto.

A causa é a **redundância**. A modelagem e a normalização existem para eliminá-la.

## As três etapas da modelagem
- **Modelo conceitual (DER)**: independente de tecnologia. Descreve entidades, atributos e relacionamentos do negócio.
- **Modelo lógico (relacional)**: tabelas, colunas, chaves. Aqui acontece a normalização.
- **Modelo físico**: tipos de dados, índices e detalhes do SGBD escolhido.

## Modelo entidade-relacionamento (DER)
- **Entidade**: algo sobre o qual guardamos dados (Cliente, Pedido). **Entidade fraca**: só existe ligada a outra (por exemplo, Dependente de Funcionário) e herda parte da identificação dela.
- **Atributo**: característica da entidade. Pode ser **simples**, **composto** (endereço = rua + número), **multivalorado** (vários telefones), **derivado** (idade, calculada a partir da data de nascimento) ou **identificador**.
- **Relacionamento**: associação entre entidades (Cliente FAZ Pedido). **Grau**: quantas entidades participam (binário é o mais comum).
- **Cardinalidade**: 1:1, 1:N e N:N. **Participação**: total (obrigatória) ou parcial (opcional).
- **Generalização e especialização**: entidade geral e especializações (Pessoa, com Aluno e Professor).

## Chaves e integridade
- **Superchave**: qualquer conjunto de atributos que identifica a linha de forma única.
- **Chave candidata**: superchave **mínima** (sem atributos sobrando).
- **Chave primária (PK)**: a candidata escolhida. Única e **nunca nula**.
- **Chave alternativa**: candidata que não foi escolhida como primária.
- **Chave estrangeira (FK)**: coluna que referencia a PK de outra tabela.
- **Integridade de entidade**: a PK não pode ser nula. **Integridade referencial**: toda FK deve ser NULL ou apontar para um valor que existe na tabela referenciada.
- **Ações referenciais** quando a linha referenciada é excluída ou alterada: **RESTRICT/NO ACTION** (impede), **CASCADE** (propaga), **SET NULL** (coloca NULL) e **SET DEFAULT**.

## Do DER para tabelas (mapeamento)
- Entidade vira tabela, e atributo simples vira coluna.
- **1:N**: a FK vai para o lado N. Exemplo: Pedido(id_pedido, data, id_cliente), com FK para Cliente.
- **N:N**: cria-se uma **tabela associativa**. Exemplo: Matricula(id_aluno, id_curso, data), com PK composta pelas duas FKs.
- **1:1**: a FK pode ir em qualquer lado (de preferência no lado de participação total), com restrição UNIQUE.
- **Atributo multivalorado**: vira tabela própria. Exemplo: Telefone(id_cliente, numero).
- **Atributo composto**: vira colunas separadas. **Atributo derivado**: em geral não se armazena.

## Dependência funcional
Dizemos que **X determina Y** (X → Y) quando cada valor de X corresponde a **um único** valor de Y. Exemplos: cpf → nome; cod_produto → nome_produto; (num_pedido, cod_produto) → quantidade.
- **Dependência total**: o atributo depende da chave inteira.
- **Dependência parcial**: com **chave composta**, o atributo depende só de **parte** da chave.
- **Dependência transitiva**: A → B e B → C, com B **não chave**. Então A determina C por intermédio de B.
- **Atributo primo**: faz parte de alguma chave candidata. **Não primo**: não faz parte de nenhuma.

## Normalização passo a passo (exemplo completo)
Partimos de dados de pedidos, na forma como chegariam de uma planilha. Suponha: num_pedido determina data e cliente; cod_cliente determina nome e cidade do cliente; cod_produto determina nome e preço; e a quantidade depende do pedido e do produto juntos.

Dados originais (cada pedido tem uma lista de itens dentro da mesma linha):
    Pedido 1 | 10/03 | C1 | Ana   | Niterói  | itens: (P1, Caneta, 2,00, qtd 10) e (P2, Caderno, 15,00, qtd 2)
    Pedido 2 | 11/03 | C2 | Bruno | Campinas | itens: (P1, Caneta, 2,00, qtd 5)

**1FN: valores atômicos, sem grupos repetidos.** Uma linha por item, com chave primária composta (num_pedido, cod_produto):
    num_pedido | data  | cod_cliente | nome_cliente | cidade   | cod_produto | nome_produto | preco | qtd
    1          | 10/03 | C1          | Ana          | Niterói  | P1          | Caneta       | 2,00  | 10
    1          | 10/03 | C1          | Ana          | Niterói  | P2          | Caderno      | 15,00 | 2
    2          | 11/03 | C2          | Bruno        | Campinas | P1          | Caneta       | 2,00  | 5
Repare na redundância: o nome Ana e a cidade Niterói se repetem, e a Caneta com seu preço também.

**2FN: está na 1FN e não tem dependência parcial.** Com a chave (num_pedido, cod_produto), as dependências parciais são: num_pedido → data, cod_cliente, nome_cliente, cidade (depende só do pedido) e cod_produto → nome_produto, preco (depende só do produto). Só a qtd depende da chave inteira. Decomposição:
    Pedido(num_pedido, data, cod_cliente, nome_cliente, cidade)
    Produto(cod_produto, nome_produto, preco)
    ItemPedido(num_pedido, cod_produto, qtd)
A chave de ItemPedido continua composta, e as duas partes são FKs.

**3FN: está na 2FN e não tem dependência transitiva.** Em Pedido, num_pedido → cod_cliente e cod_cliente → nome_cliente, cidade. Atributos não chave dependem de outro não chave. Decomposição:
    Cliente(cod_cliente, nome_cliente, cidade)
    Pedido(num_pedido, data, cod_cliente)
    Produto(cod_produto, nome_produto, preco)
    ItemPedido(num_pedido, cod_produto, qtd)
Pronto: o nome do cliente existe em **um só lugar**. Mudar a cidade da Ana é um único UPDATE, e as anomalias desapareceram. Na prática, em ItemPedido costuma-se guardar também o preço praticado na venda, porque o preço do produto muda com o tempo e o histórico não pode mudar. Isso é uma decisão de projeto, não uma violação.

**Regra de memória para provas:** na 3FN, todo atributo não chave depende "da chave, de toda a chave e somente da chave".

## BCNF (Boyce-Codd)
**Definição:** uma relação está em BCNF se, para toda dependência funcional X → Y não trivial, **X é uma superchave** (todo determinante é chave candidata). A BCNF corrige um caso em que a 3FN deixa passar.

Exemplo clássico: Aula(aluno, disciplina, professor), onde **cada professor leciona só uma disciplina** (professor → disciplina), e um aluno cursa cada disciplina com um professor. As chaves candidatas são (aluno, disciplina) e (aluno, professor).
- Está em **3FN**: disciplina é atributo primo, e a 3FN abre exceção para dependências que levam a atributos primos.
- **Não está em BCNF**: professor é determinante, mas professor sozinho não é chave candidata.
Decomposição: Professor(professor, disciplina) e Matricula(aluno, professor).

## Outras formas normais
- **4FN**: elimina dependências multivaloradas (dois fatos independentes e multivalorados na mesma tabela, como habilidades e idiomas de uma pessoa).
- **5FN**: elimina dependências de junção.
- Nas provas e na prática, o foco é 1FN, 2FN, 3FN e BCNF.

## Desnormalização
Normalizar reduz redundância, mas exige mais JOINs. Em consultas muito frequentes ou em **data warehouses**, aceita-se redundância de forma planejada para ganhar desempenho de leitura.

## Como as provas cobram
- Dada uma tabela com a chave e as dependências, dizer **qual forma normal é violada**: chave composta com atributo ligado a só uma parte indica 2FN, e atributo não chave determinando outro não chave indica 3FN.
- Identificar chaves candidatas, superchaves e atributos primos.
- Decompor a tabela e dizer quais tabelas e FKs resultam.
- Mapear DER para tabelas, sobretudo N:N com tabela associativa.`},
"nucleo0_3":{q:[["Qual nome de arquivo é uma migração versionada válida do Flyway?",["V2__adicionar_coluna_email.sql","V2_adicionar_coluna_email.sql","2__adicionar_coluna_email.sql"],0,"O padrão exige o prefixo V, a versão, DOIS sublinhados, a descrição e a extensão .sql."],["Existem as migrações V1, V2, V10 e V3. Em que ordem o Flyway as aplica?",["V1, V10, V2, V3","V1, V2, V3, V10","V10, V3, V2, V1"],1,"A ordem é pelo número da versão (comparação numérica), e não alfabética."],["Quando uma migração repetível (R__) é executada?",["Uma única vez","Sempre que o checksum do arquivo muda, depois das versionadas pendentes","A cada nova versão, antes das versionadas"],1,"Repetíveis não têm versão. São reaplicadas quando o conteúdo muda e rodam depois das versionadas."],["Você editou o arquivo V2, que já tinha sido aplicado. O que acontece no próximo migrate?",["O Flyway reaplica o V2 automaticamente","A validação falha por diferença de checksum","Nada, o arquivo é ignorado"],1,"O checksum gravado no histórico não bate com o do arquivo. Para mudar algo, crie uma nova migração."],["Qual comando coloca sob controle do Flyway um banco que já existia e já tem dados?",["clean","baseline","repair"],1,"O baseline registra um ponto de partida, e as migrações com versão até esse ponto são ignoradas."],["Qual o nome da tabela que o Flyway cria para registrar as migrações?",["schema_log","flyway_schema_history","migrations_table"],1,"Por padrão, flyway_schema_history. Nas versões antigas chamava-se schema_version."],["O que o comando clean faz?",["Remove migrações com erro","Apaga todos os objetos dos schemas configurados","Recalcula os checksums"],1,"O clean elimina tabelas, views e demais objetos. Nunca deve ser usado em produção."]],b:`## O problema que o Flyway resolve
Pense num sistema com três ambientes: desenvolvimento, homologação e produção. Um desenvolvedor cria uma coluna nova no banco dele, o código passa a depender dela, e alguém precisa lembrar de rodar o mesmo ALTER TABLE nos outros dois ambientes, na ordem certa. Quando alguém esquece, o sistema quebra só em produção. Além disso, ninguém sabe dizer em qual versão do banco cada ambiente está.

A solução é tratar o esquema do banco como **código**: cada mudança vira um arquivo de script, versionado junto com a aplicação (no Git), e uma ferramenta aplica esses scripts **em ordem, uma única vez**, em qualquer ambiente, guardando um registro do que já foi aplicado. O **Flyway** é uma dessas ferramentas. Isso se chama **migração de banco de dados** (database migration), e o conjunto da prática é o **versionamento de banco de dados**.

## Conceitos fundamentais
**Migração (migration)** é toda mudança no banco, seja de estrutura (criar, alterar ou remover tabelas, índices e chaves) ou de dados (carga inicial, correções). Podem ser escritas em **SQL** ou em **Java**, e podem ter vários comandos.

Existem três tipos:
- **Versionadas (V)**: têm **versão** (única), **descrição** e **checksum**. São as mais comuns. São aplicadas **em ordem e exatamente uma vez**. Usos típicos: criar, alterar e remover tabelas, índices e chaves estrangeiras, e carregar dados de referência.
- **Repetíveis (R)**: têm descrição e checksum, mas **não têm versão**. Em vez de rodar uma vez, são **reaplicadas toda vez que o checksum muda**. Dentro de uma execução, **sempre rodam por último**, depois de todas as versionadas pendentes, em ordem alfabética da descrição. Usos típicos: recriar views, procedures, functions e triggers.
- **Undo (U)**: desfazem uma migração versionada. Estão disponíveis apenas nas edições pagas (Teams).

## Como nomear os arquivos
O Flyway só reconhece arquivos que seguem o padrão:
    V1__criar_tabela_cliente.sql
    V1_1__adicionar_email_ao_cliente.sql
    V2__popular_tabela_de_estados.sql
    R__views_de_relatorios.sql
Partes do nome:
- **Prefixo**: V (versionada), U (undo) ou R (repetível).
- **Versão**: números separados por **sublinhado simples**, que viram pontos (V1_1 é a versão 1.1). Repetíveis não têm versão.
- **Separador**: **dois sublinhados** (__).
- **Descrição**: os sublinhados viram espaços. É só informativa.
- **Sufixo**: .sql por padrão.
Prefixos, separador e sufixo são configuráveis. A ordem de aplicação é **numérica pela versão**: V1, V2, V3, V10 (e não V1, V10, V2, V3).

## A tabela de histórico
Na primeira execução, o Flyway cria no banco a tabela **flyway_schema_history** (nas versões antigas chamava-se schema_version). Ela guarda, para cada migração aplicada: a **ordem de instalação**, a **versão**, a **descrição**, o tipo (SQL, Java, BASELINE...), o **script**, o **checksum**, **quem aplicou**, **quando**, o **tempo de execução** e se teve **sucesso**. É por ela que o Flyway sabe em que versão o banco está.

O **checksum** é um número calculado a partir do conteúdo do arquivo (CRC32 nas migrações SQL). Serve para **detectar alterações acidentais** em migrações já aplicadas.

## O que acontece quando você roda o migrate
1. O Flyway procura os scripts nas **locations** configuradas (por exemplo, db/migration).
2. Lê a tabela de histórico (criando-a se o banco for novo).
3. **Valida** as migrações já aplicadas, comparando checksum, versão e descrição com os arquivos. Isso acontece por padrão (validateOnMigrate).
4. Aplica as **pendentes**, em ordem de versão, cada uma dentro de uma transação. Em bancos com DDL transacional (como o PostgreSQL), uma falha desfaz a migração inteira. Em bancos em que comandos DDL fazem commit implícito (como MySQL e Oracle), uma falha no meio pode deixar o banco parcialmente alterado.
5. Registra cada uma na tabela de histórico.
6. Por fim, aplica as **repetíveis** cujo checksum mudou.

## Exemplo passo a passo
Pasta db/migration com três arquivos: V1__criar_cliente.sql, V2__criar_pedido.sql, V3__adicionar_email.sql.
- **Execução 1** num banco vazio: aplica V1, V2 e V3 nessa ordem. O histórico terá 3 linhas.
- Você cria **V4__criar_indice_email.sql**. **Execução 2**: o Flyway vê que V1 a V3 já constam no histórico, valida os checksums e aplica **só o V4**.
- Alguém edita o V2, que já foi aplicado, para acrescentar uma coluna. **Execução 3**: o checksum do V2 é diferente do registrado, e a validação **falha**. O migrate não prossegue.
- **Como corrigir**: reverter o arquivo ao conteúdo original e criar uma **nova migração** (V5) com a mudança desejada. Se a edição foi proposital e inofensiva (por exemplo, só um comentário), o comando **repair** realinha o checksum no histórico.
**Regra de ouro: migração já aplicada é imutável.** Mudou de ideia? Crie uma nova.

## Comandos principais
- **migrate**: leva o banco até a última versão, aplicando as pendentes.
- **info**: mostra o estado de cada migração. Estados comuns: **Pending** (ainda não aplicada), **Success**, **Failed**, **Missing** (aplicada, mas o arquivo sumiu), **Out of order** (aplicada fora de ordem), **Ignored**, **Future** (no histórico com versão maior que qualquer arquivo local) e, nas repetíveis, **Outdated** (aplicada, mas o arquivo mudou) e **Superseded**.
- **validate**: confere se o histórico bate com os arquivos (checksums, versões, descrições e arquivos faltantes).
- **baseline**: para um banco **que já existia** com dados e estrutura. Registra uma versão de partida (padrão: 1) no histórico, e as migrações com versão menor ou igual a ela são ignoradas. A partir daí, só as novas são aplicadas.
- **repair**: remove do histórico as entradas de migrações que falharam e realinha checksums e descrições com os arquivos atuais.
- **clean**: **apaga todos os objetos** dos schemas configurados. Serve para ambientes de teste. **Nunca em produção**, e as versões recentes vêm com ele desabilitado por padrão.
- **undo**: desfaz a última migração versionada (edição paga).

## Ordem de aplicação e migrações fora de ordem
Por padrão, o Flyway **não aplica** uma migração com versão menor que a última já aplicada: ela fica como **ignorada**, e isso é tratado como erro na validação. Isso evita que duas pessoas criem migrações concorrentes e o banco fique diferente entre ambientes. Existe a opção **outOfOrder**, desligada por padrão, que permite aplicar a migração atrasada.

## Onde o Flyway roda
- **Linha de comando (CLI)**, **Maven** e **Gradle** (plugins) e em **contêineres Docker**.
- Integrado a frameworks como o **Spring Boot**: com a dependência do Flyway no projeto, ele roda **automaticamente quando a aplicação sobe**, antes de ela usar o banco. Por padrão, procura os scripts em db/migration, no classpath.
- Em esteiras de **CI/CD**, como etapa antes da implantação.
Também aceita **placeholders** (variáveis substituídas nos scripts) e **callbacks** (scripts ou código executados em eventos, como antes e depois do migrate).

## Boas práticas
- **Uma mudança lógica por migração**, com nomes descritivos.
- **Nunca editar** migração aplicada.
- Manter **estrutura (DDL)** e **carga de dados** em migrações separadas.
- Guardar as migrações no **Git**, junto com o código.
- Testar a migração numa **cópia** do banco antes de produção.
- Para mudanças sem parada do sistema, usar o padrão **expandir e contrair**: primeiro **adicionar** a coluna nova (compatível com o código antigo), depois publicar o código que a usa e só **numa migração posterior** remover a coluna antiga.

## Flyway x Liquibase
- **Flyway**: abordagem centrada em **scripts SQL** versionados por nome de arquivo. Simples.
- **Liquibase**: descreve as mudanças em **changelogs** (XML, YAML, JSON ou SQL) formados por **changesets**, cada um identificado por **id, autor e arquivo**, e registra tudo na tabela **DATABASECHANGELOG**. Dá mais suporte a **rollback** e a mudanças independentes de SGBD.

## Como as provas cobram
- Reconhecer o **nome correto** do arquivo (dois sublinhados e prefixo V ou R).
- Saber que migração **aplicada não pode ser alterada** (falha por checksum) e o papel do **repair**.
- Diferenciar **versionada** (uma vez, em ordem) de **repetível** (quando o checksum muda, por último).
- Usar **baseline** para bancos legados e conhecer a tabela **flyway_schema_history**.
- Saber que o Flyway **migra o esquema**, enquanto o SGBD (PostgreSQL, MySQL etc.) é quem armazena os dados.`},
"nucleo1_0":{q:[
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
