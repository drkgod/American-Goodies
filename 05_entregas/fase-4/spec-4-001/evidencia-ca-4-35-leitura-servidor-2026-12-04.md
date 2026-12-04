# CA-4-35: leitura de arquivos direto do servidor (04/12/2026), parcial

## O que foi lido
108 arquivos do projeto Skip 62774, dos 152 do servidor (`pocketbase/hooks` e `pocketbase/migrations`):
primeiro os que chamam o Omie ou mexem com senha e conta; depois mais quatro lotes de rotas. As 98 rotas
(`pocketbase/hooks`) estão lidas, e 10 das 54 migrações. A contagem "cerca de 165" dos registros anteriores estava errada. A pasta `src/` não foi lida nesta rodada.

## Resultado
- Nenhuma chave, senha ou token escrito no código desses 108 arquivos.
- As chaves do Omie e as senhas iniciais vêm de `$secrets.get(...)`.
- `pcp_tmp_teste_omie.js` e `pcp_tmp_forma_omie.js` só têm comentário.
- Nenhum `pcp_diag_*` aparece na lista de arquivos do servidor.

## Cópia (espelho)
- 1º lote: 8 arquivos atualizados e 2 acrescentados; 16 já estavam iguais.
- 2º lote (15 arquivos): 2 atualizados; os demais já estavam iguais.
- 3º lote (18 arquivos): 4 atualizados; os demais já estavam iguais.
- 4º lote (18 arquivos): 2 atualizados; os demais já estavam iguais.
- 5º lote (25 arquivos, as últimas rotas): 4 atualizados; os demais já estavam iguais.
- 6 migrações com lista de contas de pessoas ficaram só com um aviso no espelho. As versões anteriores
  continuam no histórico do repositório.

## O que falta
Ler as 44 migrações restantes e `src/`. O critério continua aberto.
