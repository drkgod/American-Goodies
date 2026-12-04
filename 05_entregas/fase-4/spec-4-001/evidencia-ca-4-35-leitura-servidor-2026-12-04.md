# CA-4-35: leitura de arquivos direto do servidor (04/12/2026)

## O que foi lido
Os 152 arquivos do servidor do projeto Skip 62774 (`pocketbase/hooks` e `pocketbase/migrations`):
primeiro os que chamam o Omie ou mexem com senha e conta; depois os demais, em lotes: as 98 rotas
(`pocketbase/hooks`) e as 54 migrações. A contagem "cerca de 165" dos registros anteriores estava errada. Da pasta `src/` (176 arquivos), todos verificados: serviços, acesso, login,
senha, usuários e regras em `src/lib/pcp` e componentes e todas as telas, sem chave nem senha no código.

## Resultado
- Nenhuma chave, senha ou token escrito no código desses 152 arquivos.
- As chaves do Omie e as senhas iniciais vêm de `$secrets.get(...)`.
- `pcp_tmp_teste_omie.js` e `pcp_tmp_forma_omie.js` só têm comentário.
- Nenhum `pcp_diag_*` aparece na lista de arquivos do servidor.

## Cópia (espelho)
- 1º lote: 8 arquivos atualizados e 2 acrescentados; 16 já estavam iguais.
- 2º lote (15 arquivos): 2 atualizados; os demais já estavam iguais.
- 3º lote (18 arquivos): 4 atualizados; os demais já estavam iguais.
- 4º lote (18 arquivos): 2 atualizados; os demais já estavam iguais.
- 5º lote (25 arquivos, as últimas rotas): 4 atualizados; os demais já estavam iguais.
- 6º e 7º lotes (as últimas 44 migrações): 1 atualizado (0049, só formatação). Cópias com endereços de
  conta ocultados continuam ocultadas. 0019 e 0021 a 0025 seguem sem conteúdo; 0027 e 0028, sem o endereço.
- Regras de acesso abertas criadas nas migrações 0002 e 0026 foram fechadas pelas migrações 0004 e 0052.
- 6 migrações com lista de contas de pessoas ficaram só com um aviso no espelho. As versões anteriores
  continuam no histórico do repositório.

## O que falta
A leitura terminou: 328 arquivos (98 rotas, 54 migrações e 176 de `src/`). A busca pelos termos do critério não achou valor de chave ou senha (`busca-CA-4-35.txt`).
Falta só a prova no formato da SPEC: o teste automático `--test-name-pattern "CA-4-35"` ainda não existe e este computador não tem Node. A tarefa segue em andamento.

Sexto lote: o mapa do banco (`src/lib/pocketbase/schema.json`) foi verificado por busca automática, não linha a linha, sem chave ou senha. Nele, das 50 coleções, só a de usuários tem regra de acesso para quem está logado (as demais passam pelo servidor); essa regra permite à pessoa excluir a própria conta. Não foi testado nem alterado.
