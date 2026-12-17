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
"nucleo1_0":{q:[["Qual o resultado de 7 mod 3?",["2","1","3"],1,"mod é o resto da divisão: 7 dividido por 3 dá 2 e sobra 1."],["A condicional P → Q é falsa somente quando:",["P é falsa e Q é verdadeira","P é verdadeira e Q é falsa","P e Q são falsas"],1,"A implicação só é falsa quando a premissa é verdadeira e a conclusão é falsa."],["Na recursão, o caso base serve para:",["Repetir indefinidamente","Encerrar as chamadas recursivas","Declarar variáveis"],1,"Sem caso base a função chamaria a si mesma sem parar."]],b:`## O que é um algoritmo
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
