# Regressão de 15/12/2026

Código do GitHub sincronizado pelo dono em 15/12 (commit `3247de8`, com as correções de 08/12), mais os testes `tests/pcp/spec-*.test.mjs` do espelho. Node 26.15. Comando: `node --import ./registrar.mjs --no-warnings --test tests/pcp/`. O `registrar.mjs` só acrescenta `.ts` e `.tsx` nos imports sem extensão.

**Resultado: 426 testes, 410 passaram, 16 falharam.**

Os testes de 13 arquivos de `src/lib/pcp/` só existem no espelho; o projeto no Skip não os tem. Foram copiados do espelho para rodar (`acoes-faturamento`, `alertas`, `assistente`, `exportacao`, `historico-vendas`, `loop-alertas`, `loop-perguntas`, `preparacao-pedido`, `producao-fontes`, `recebimento`, `relatorios`, `tratamento-alertas`, `unidades`).

## Falhas que são da obra de acabamento (SPEC-4-004 e 4-005)

- **CA-4-15:** "replay" aparece em 5 telas e há texto com nome interno nos componentes das leituras do Omie.
- **CA-4-17:** o estado `carregando` (ProtectedArea) e `erro_acesso` (TesteOmie) não têm rótulo no dicionário.
- **CA-4-20:** cor fixa em Conferências e a palavra "Carregando" visível em NumerosNoventa.
- **CA-4-21:** os estados `recusado`, `aceito`, `ativa` e `invalidada` não têm grupo de selo.

## Falhas que não são da obra

- `spec-1-001`, `spec-1-002` e `spec-1-003` (`test.skipIf` não existe no Node: testes de integração pensados para o bun) e os testes com o mesmo defeito de nome, como "provider", "isolamento" e "navegação".
- `spec-2-002-reprogramacao`, `spec-2-003-ponto` e `spec-2-006-rascunho`: erro de sintaxe ao carregar TypeScript no Node.
- `spec-2-004-revisao` (T4-neg): o teste espera negar a aprovação com fila bloqueada, mas o código diz de propósito que divergência não nega a aprovação. Teste desatualizado em relação ao código; decisão do consultor.

## Depois das correções (15/12/2026, Skip v0.0.265, ref f30134a, publicado)

**426 testes, 414 passaram, 12 falharam.** CA-4-15, 17, 20 e 21 passaram. As 12 falhas que restam são as listadas acima como "não são da obra".

O que mudou: os dois textos com nome interno dentro de modelos de texto (leituras de histórico e números dos 90 dias), a palavra "Carregando" do botão dos números (virou "Atualizando…"), as duas cores fixas de Conferências (agora cores do tema) e o dicionário de estados: `carregando` e `erro_acesso` ganharam rótulo, e `aceito`, `ativa`, `invalidada`, `recusado`, `carregando` e `erro_acesso` ganharam grupo de selo.

Os "replay" apontados na primeira rodada eram falso alarme: estão na lista de exceções `spec-4-004.excecoes.json`, que eu não tinha copiado para a primeira rodada.

Publicação: o código publicado foi conferido no pacote do site (textos novos presentes, cores fixas ausentes). A conferência pelas telas ficou pendente porque a sessão do usuário de teste expirou.
