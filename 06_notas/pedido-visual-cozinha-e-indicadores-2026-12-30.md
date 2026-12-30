# Pedido do dono (30/12/2026): novo visual da operação, indicadores e ligação com a TV

**Origem:** pedido do dono, por texto colado na conversa. Registrado aqui porque muda o rumo do acabamento (a proposta A foi aprovada em 11/11) e traz escopo novo. Quem decide o que entra na fase é o consultor.

## O que o dono pediu

- **Foco principal:** o design de toda a operação, no mesmo sistema (Skip, projeto 62774).
- **Visual:** sóbrio, premium e fácil de ler. Cores: chocolate `#3C2615`, menu `#24160C`, fundo `#FBFAF9`, texto secundário `#6B5A4E`, linhas `#DDD6D0`, um destaque caramelo `#C67A35`; verde `#2E7044` e vermelho `#B3341F` só para situação. Fonte Barlow Condensed em títulos e números (testar nas tabelas). Logo no menu e no login. Nome do produto antes do código.
- **Ordem das telas:** 1) cozinha no celular (produto em destaque, quanto falta, dois botões grandes "Produzi" e "Perdi"; retirada, devolução, histórico e insumos em segundo plano; uso com uma mão); 2) painel da fábrica (programado, produzido e perdido hoje; só o que precisa de decisão; sem blocos vazios); 3) Conferências, Ordens, Programação e o resto.
- **Primeiro passo combinado:** só a tela 1, com imagem do antes e do depois em tamanho de celular, e esperar o ok do dono.
- **Indicadores (fase 2 do pedido):** produção sobre o programado (aprovado ÷ programado no momento da publicação); perda de produto separada de perda de insumo; quilos com peso por produto (produto sem peso = pendência, nunca zero); OPs do dia sem apontamento.
- **TV das metas (fase 3 do pedido):** endereço só de leitura, com chave própria no cabeçalho, devolvendo por dia: data, programado, produzido, perda, quilos e OPs sem apontamento. Sem nome de pessoa, cliente ou custo.

## Divergências com o que existe

- O texto cita React + Vite em `web/`, Supabase, Hostinger, função `omie-lancar` e 21 pessoas de outubro. O sistema aqui é o Skip (PocketBase), sem esses itens. Tratado como o mesmo projeto, por confirmação do dono. As partes que dependem de Supabase/Hostinger não se aplicam.
- A tela da cozinha aqui é **Apontamentos** (uma tela só). Não existem "Apontar" e "ApontarOP".
- Na produção não há programação publicada: a tela só mostra o aviso vazio. O "antes" real é esse aviso; o "depois" precisa de dado de demonstração marcado.

## O que entra no acabamento e o que vai ao consultor

- **Só visual (cabe nas SPECs 4-002 a 4-006):** cores, fonte, logo, hierarquia da tela, botões grandes, esconder blocos vazios, ordem produto antes do código. Não muda regra, cálculo, permissão, rota nem gravação no Omie.
- **Vai ao consultor (escopo novo):** os indicadores, o peso por produto (novo cadastro), o endereço da TV e a troca da proposta A pelo novo padrão. "Produzi" e "Perdi" como botões só valem se a tela continuar gravando o mesmo registro de hoje (realizado e perda declarada), sem mudar regra.
