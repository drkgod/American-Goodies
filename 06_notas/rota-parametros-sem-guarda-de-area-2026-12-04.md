# Rota de parâmetros sem guarda por área (04/12/2026)

Visto na leitura do servidor: `GET /backend/v1/pcp/parametros` (`pcp_parametros_estado.js`) exige login, mas não confere perfil ativo nem área. Qualquer conta autenticada lê a versão aprovada dos parâmetros. Nada foi alterado; conferir contra a guarda por área da SPEC-4-001.
