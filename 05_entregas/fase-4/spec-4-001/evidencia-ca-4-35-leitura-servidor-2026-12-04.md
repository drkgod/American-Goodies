# CA-4-35: leitura de arquivos direto do servidor (04/12/2026), parcial

## O que foi lido
32 arquivos do projeto Skip 62774, de cerca de 165 do servidor (`pocketbase/hooks` e `pocketbase/migrations`):
os que chamam o Omie ou mexem com senha e conta, lidos nesta rodada. A pasta `src/` não foi lida nesta rodada.

## Resultado
- Nenhuma chave, senha ou token escrito no código desses 32 arquivos.
- As chaves do Omie e as senhas iniciais vêm de `$secrets.get(...)`.
- `pcp_tmp_teste_omie.js` e `pcp_tmp_forma_omie.js` só têm comentário.
- Nenhum `pcp_diag_*` aparece na lista de arquivos do servidor.

## Cópia (espelho)
- 8 arquivos atualizados e 2 acrescentados; 16 já estavam iguais.
- 6 migrações com lista de contas de pessoas ficaram só com um aviso no espelho. As versões anteriores
  continuam no histórico do repositório.

## O que falta
Ler os demais arquivos do servidor e `src/`. O critério continua aberto.
