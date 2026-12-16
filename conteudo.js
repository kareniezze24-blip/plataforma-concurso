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
"nucleo0_1":{q:[["Qual cláusula filtra grupos depois do GROUP BY?",["WHERE","HAVING","ORDER BY"],1,"WHERE filtra linhas antes de agrupar. HAVING filtra os grupos."],["COUNT(coluna) em relação a COUNT(*):",["Conta também os NULL","Ignora valores NULL","É idêntico"],1,"COUNT(coluna) ignora NULL. COUNT(*) conta todas as linhas."],["Qual JOIN retorna todas as linhas da tabela da esquerda, mesmo sem correspondência?",["INNER JOIN","LEFT JOIN","CROSS JOIN"],1,"LEFT JOIN mantém todas as linhas da esquerda e completa com NULL."]],b:`## Grupos de comandos
- **DDL** (definição): CREATE, ALTER, DROP, TRUNCATE.
- **DML** (manipulação): INSERT, UPDATE, DELETE e SELECT (em alguns livros, DQL).
- **DCL** (controle): GRANT, REVOKE.
- **TCL** (transação): COMMIT, ROLLBACK, SAVEPOINT.

## Ordem de escrita e de execução do SELECT
Escrevemos: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY. O banco executa nesta ordem lógica: **FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY**. Por isso um apelido (alias) criado no SELECT não pode ser usado no WHERE.

## Exemplo de agregação
SELECT depto, COUNT(*) FROM funcionario WHERE ativo = 1 GROUP BY depto HAVING COUNT(*) > 5 ORDER BY depto
- **WHERE** filtra linhas antes de agrupar. **HAVING** filtra os grupos depois.
- Funções de agregação: COUNT, SUM, AVG, MIN, MAX. Todas, exceto COUNT(*), **ignoram NULL**.

## JOINs
- **INNER JOIN**: só linhas com correspondência nas duas tabelas.
- **LEFT JOIN**: todas da esquerda, mais as correspondentes da direita (NULL se não houver).
- **RIGHT JOIN**: o inverso. **FULL JOIN**: todas de ambos os lados.
- **CROSS JOIN**: produto cartesiano (todas as combinações).

## NULL
NULL significa valor desconhecido. Nunca use = NULL: use **IS NULL** ou **IS NOT NULL**. Qualquer comparação com NULL resulta em desconhecido (lógica de três valores).

## Subconsultas
Um SELECT dentro de outro, no WHERE, no FROM ou no SELECT. Operadores comuns: IN, EXISTS, ANY e ALL. Uma subconsulta **correlacionada** usa colunas da consulta externa e é executada para cada linha dela.

## Funções de janela (window functions)
Calculam valores sobre um conjunto de linhas **sem agrupá-las** (cada linha continua aparecendo).
- Estrutura: função() OVER (PARTITION BY coluna ORDER BY coluna).
- **ROW_NUMBER()**: numeração sequencial, sem empates.
- **RANK()**: empates recebem o mesmo número e há saltos (1, 1, 3).
- **DENSE_RANK()**: empates recebem o mesmo número, sem saltos (1, 1, 2).
- SUM(valor) OVER (PARTITION BY depto): soma por departamento em cada linha.

## Pontos que mais caem
- Diferença entre WHERE e HAVING e a ordem de execução.
- Tipos de JOIN e resultado de cada um.
- Tratamento de NULL e COUNT(*) x COUNT(coluna).
- RANK x DENSE_RANK x ROW_NUMBER.`},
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
};
