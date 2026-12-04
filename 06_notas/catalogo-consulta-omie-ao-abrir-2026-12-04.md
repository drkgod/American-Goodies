# Catálogo consulta o Omie toda vez que a tela abre (04/12/2026)

- `pocketbase/hooks/pcp_piloto.js` (produto de conferência M011001, SPEC-2-001) faz até 3 consultas ao Omie (ConsultarProduto, ConsultarEstrutura, ListarLocaisEstoque) a cada abertura do Catálogo, sem intervalo mínimo nem guarda de bloqueio.
- Em 04/12 a tela mostrou "ConsultarProduto status 500". A causa não foi confirmada; consumo repetido é uma hipótese.
- Risco: contraria a regra de esperar 60 s para repetir a mesma consulta e pode contribuir para novo bloqueio.
- Proposta, aguardando o dono: só consultar quando alguém clicar, respeitando a guarda de bloqueio.
