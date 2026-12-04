# CA-4-35 — busca de segredo (04/12/2026) — parcial

- **Onde se procurou:** repositório do projeto na v0.0.222 (11/11), em `pocketbase/` e `src/`, e a cópia em `07-sistemas/pcp/codigo/`.
- **Termos:** app_key, app_secret, OMIE_APP, token, Bearer, senha e password, além de chamadas de definir senha e de atribuições de chave.
- **Resultado:** nenhum valor de chave ou senha escrito nos arquivos. Chaves e senhas vêm de `$secrets.get(...)`; as demais ocorrências são nomes de variável e de campo.
- **Hooks temporários** `pcp_tmp_teste_omie` e `pcp_tmp_forma_omie`: lidos no servidor, só comentário. `pcp_diag_*` não aparecem na lista atual do servidor.
- **Falta para fechar o critério:** a busca nos arquivos na versão atual do servidor; mudanças feitas depois de 11/11 não foram lidas todas.
