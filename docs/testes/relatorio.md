# Relatório de testes

Este documento registra os testes do Portal de Língua Portuguesa (Vocábulo): o que foi testado, como e qual foi o resultado.

## Ambiente

| Item | Valor |
| ---- | ----- |
| Data | 29/11/2026 |
| Servidor | Produção local (`npx next build` e `npx next start`) |
| Banco | PostgreSQL real no Supabase, com os dados do `prisma/seed.js` |
| Ferramenta | `curl` no terminal, para chamar a API e as páginas |
| Navegador | Conferência visual no computador (1366×768), no tablet (768×1024) e no celular (375×812) |

A saída completa dos testes da API e das páginas está em [`evidencias/testes-api-e-paginas.txt`](evidencias/testes-api-e-paginas.txt).

## 1. API: leitura

As rotas de leitura são públicas, porque o site precisa delas para mostrar o conteúdo.

| Teste | Esperado | Resultado |
| ----- | -------- | --------- |
| `GET /api/noticias` | 200 e a lista de notícias | ✅ 200, 25 notícias |
| `GET /api/noticias/1` | 200 e a notícia 1 | ✅ 200 |
| `GET /api/noticias/abc` | 400, id inválido | ✅ 400, "O ID enviado não é um número válido." |
| `GET /api/noticias/99999` | 404, não existe | ✅ 404, "Registro não encontrado." |
| `GET /api/noticias?titulo=enem` | 200 e só as notícias com "enem" no título | ✅ 200 |
| `GET /api/videos` | 200 e a lista de vídeos | ✅ 200, 16 vídeos |
| `GET /api/videos/1` | 200 e o vídeo 1 | ✅ 200 |
| `GET /api/questoes` | 200 e a lista de questões | ✅ 200, 25 questões |
| `GET /api/questoes/1` | 200 e a questão 1 | ✅ 200 |

## 2. API: escrita sem login

Criar, editar e excluir só podem funcionar com login, e essa verificação é feita no back-end (RNF04). Sem login, a API deve responder 401 em todas as rotas de escrita.

| Teste | Esperado | Resultado |
| ----- | -------- | --------- |
| `POST /api/noticias` | 401 | ✅ 401, "Faça login para continuar." |
| `PUT /api/noticias/1` | 401 | ✅ 401 |
| `DELETE /api/noticias/1` | 401 | ✅ 401 |
| `POST /api/videos` | 401 | ✅ 401 |
| `PUT /api/videos/1` | 401 | ✅ 401 |
| `DELETE /api/videos/1` | 401 | ✅ 401 |
| `POST /api/questoes` | 401 | ✅ 401 |
| `PUT /api/questoes/1` | 401 | ✅ 401 |
| `DELETE /api/questoes/1` | 401 | ✅ 401 |

Nenhum registro foi alterado ou apagado nesses testes.

## 3. Páginas

| Página | Esperado | Resultado |
| ------ | -------- | --------- |
| `/` | Abre com as últimas notícias do banco | ✅ 200 |
| `/noticias` | Lista as 25 notícias (manchete, destaques e lista) | ✅ 200 |
| `/noticias/1` | Abre o detalhe da notícia | ✅ 200 |
| `/noticias/99999` | Mostra a página de "não encontrada" | ✅ Mostra a página 404 própria do portal |
| `/videos` | Lista os vídeos do banco | ✅ 200 |
| `/sobre` | Abre | ✅ 200 |
| `/simulado`, `/dicas`, `/carreiras`, `/estagio` | Abrem com o conteúdo | ✅ 200 |
| `/admin` sem login | Manda para a tela de login | ✅ 307, redireciona para o login do Clerk |

## 4. Responsividade

O site foi aberto no navegador em três tamanhos de tela:

| Tela | O que foi conferido | Resultado |
| ---- | ------------------- | --------- |
| Computador (1366×768) | Cabeçalho com as abas, título e foto do topo, cartões em grade, rodapé | ✅ |
| Tablet (768×1024) | Menu vira botão, faixa e abas se ajustam | ✅ |
| Celular (375×812) | Cabeçalho vira uma barra só, menu abre em um cartão, grades viram uma coluna; nenhuma das 9 páginas rola para o lado | ✅ |

## 5. Teste automatizado com Cypress

O teste obrigatório do projeto (login e cadastro de uma notícia) está em [`cypress/e2e/cadastro-noticia.cy.js`](../../cypress/e2e/cadastro-noticia.cy.js). Ele roda contra o back-end real e um **PostgreSQL de teste** (um segundo projeto no Supabase, configurado no `.env.test`), sem mocks.

| Passo | O que o Cypress faz | O que ele confere |
| ----- | ------------------- | ----------------- |
| 1 | Abre o site e chama o `/admin` sem login | O link "Painel" leva ao `/admin`, e o `/admin` responde 307 para a tela de login do Clerk |
| 2 | Faz login no Clerk com a conta administrativa de teste (`+cypress`) | O Clerk mostra o usuário logado com o e-mail da conta de teste |
| 3 | Abre o painel | Aparecem o título "Painel" e "Conectado como administrador" |
| 4 | Clica em "Nova notícia", preenche os campos e salva | A API responde 201, aparece o aviso "Registro criado com sucesso!" e a notícia entra na tabela |
| 5 | Busca a notícia em `GET /api/noticias` | Ela está no banco com título, resumo, conteúdo, data e imagem iguais aos enviados |
| 6 | Abre `/noticias` | A notícia aparece na listagem pública (como manchete, por ter a data mais recente) |
| 7 | Abre a notícia | Título, data por extenso, os dois parágrafos e a imagem (carregada) estão certos |
| Limpeza | Exclui a notícia pelo painel | Aparece o aviso de exclusão, e a API não encontra mais a notícia |

**Resultado (29/11/2026):** ✅ 2 testes, 2 passaram, em 41 segundos. A notícia de teste foi apagada no fim, e o banco de teste continua com as 25 notícias do seed.

Evidências:

- Vídeo da execução: [`evidencias/cypress-cadastro-noticia.mp4`](evidencias/cypress-cadastro-noticia.mp4)
- Saída do terminal: [`evidencias/cypress-resultado.txt`](evidencias/cypress-resultado.txt)
- Prints de cada passo, tirados pelo próprio Cypress durante o teste, em [`evidencias/prints/`](evidencias/prints/):

| Print | O que mostra |
| ----- | ------------ |
| `passo-1-portal.png` | Página inicial do portal, antes do login |
| `passo-2-login.png` | Site depois do login com a conta de teste |
| `passo-3-painel.png` | Painel administrativo aberto, com a tabela de notícias do banco |
| `passo-4a-formulario.png` | Formulário de nova notícia preenchido |
| `passo-4b-cadastrada.png` | Aviso "Registro criado com sucesso!" e a notícia na tabela |
| `passo-5-banco.png` | Conferências em verde de que a notícia foi salva no banco com os dados certos |
| `passo-6-lista.png` | A notícia como manchete na listagem pública `/noticias` |
| `passo-7-detalhe.png` | Página de detalhe da notícia, com título, data, texto e imagem |
| `limpeza.png` | Aviso de exclusão da notícia de teste |

**Como o login funciona no teste:** o Clerk bloqueia robôs na tela de login. Por isso o teste usa o pacote oficial `@clerk/testing`, que libera o robô só durante o teste. O Cypress pede ao Clerk, pelo servidor (com a chave secreta, que nunca vai para o navegador), um token de login de uso único para a conta de teste, válido por 5 minutos, e entra com ele. O login é real: a sessão é criada pelo Clerk e o servidor libera o `/admin` por causa dela.

**Erro de hidratação ignorado:** o Cypress injeta um script na página para controlá-la, e o React acusa que o HTML ficou diferente do que o servidor mandou (erros 418, 423 e 425). O teste ignora só esses erros. Qualquer outro erro do site faz o teste falhar.

## 6. Simulado (teste manual no navegador)

| Teste | Esperado | Resultado |
| ----- | -------- | --------- |
| Abrir `/simulado` | Mostra a tela de início com o botão para começar | ✅ |
| Começar | Mostra uma questão por vez, com as alternativas A a E e as bolinhas numeradas das 25 questões | ✅ |
| Escolher uma alternativa | A alternativa fica marcada e a bolinha da questão fica como respondida | ✅ |
| Clicar numa bolinha | Vai direto para aquela questão | ✅ |
| Finalizar faltando questões | Aviso de quantas faltam, e o simulado não é corrigido | ✅ |
| Responder as 25 e finalizar | Mostra a nota e o placar com acertos, erros e porcentagem | ✅ |
| Correção | Acertos em verde e erros em vermelho, com a alternativa correta e a explicação de cada questão | ✅ |
| Refazer | Limpa as respostas e volta para a primeira questão | ✅ |
| Celular (375×812) | Alternativas em uma coluna e bolinhas quebrando em linhas | ✅ |

> Em 06/12, depois destes testes, o menu do celular passou a abrir numa gaveta lateral e as bolinhas do simulado viraram a paginação do Ant Design, com barra de progresso. A lógica do simulado não mudou; os resultados acima são do teste de 29/11.

## 7. Testes da API no Postman

A coleção está em [`postman/vocabulo.postman_collection.json`](postman/vocabulo.postman_collection.json), com o ambiente em [`postman/vocabulo-local.postman_environment.json`](postman/vocabulo-local.postman_environment.json). Cada requisição tem um teste automático que confere o status e a resposta. Os testes rodaram em `http://localhost:3000`, com o site ligado no **banco de teste** (`node --env-file=.env.test node_modules/next/dist/bin/next start -p 3000`), para não mexer nas notícias de verdade.

Nos prints aparecem o método, a URL, o body enviado (raw, em JSON) e a resposta da API.

**Sem login:** a leitura é pública, e criar, editar e excluir são bloqueados no back-end.

| Nº | Requisição | O que confere | Resultado | Print |
| -- | ---------- | ------------- | --------- | ----- |
| 01 | `GET /api/noticias` | Lista as notícias do banco | ✅ 200 | [ver](evidencias/postman/01-noticias-get-lista.webp) |
| 02 | `GET /api/noticias/1` | A notícia 1 | ✅ 200 | [ver](evidencias/postman/02-noticias-get-id.webp) |
| 03 | `GET /api/noticias/abc` | Id inválido | ✅ 400 | [ver](evidencias/postman/03-noticias-get-id-invalido-400.webp) |
| 04 | `GET /api/noticias/99999` | Registro inexistente | ✅ 404 | [ver](evidencias/postman/04-noticias-get-inexistente-404.webp) |
| 05 | `POST /api/noticias` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/05-noticias-post-sem-login-401.webp) |
| 06 | `PUT /api/noticias/1` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/06-noticias-put-sem-login-401.webp) |
| 07 | `DELETE /api/noticias/1` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/07-noticias-delete-sem-login-401.webp) |
| 08 | `GET /api/videos` | Lista os vídeos do banco | ✅ 200 | [ver](evidencias/postman/08-videos-get-lista.webp) |
| 09 | `GET /api/videos?titulo=crase` | Só os vídeos com "crase" no título | ✅ 200 | [ver](evidencias/postman/09-videos-get-filtro-titulo.webp) |
| 10 | `GET /api/videos/1` | O vídeo 1 | ✅ 200 | [ver](evidencias/postman/10-videos-get-id.webp) |
| 11 | `POST /api/videos` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/11-videos-post-sem-login-401.webp) |
| 12 | `PUT /api/videos/1` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/12-videos-put-sem-login-401.webp) |
| 13 | `DELETE /api/videos/1` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/13-videos-delete-sem-login-401.webp) |
| 14 | `GET /api/questoes` | Lista as questões do banco | ✅ 200 | [ver](evidencias/postman/14-questoes-get-lista.webp) |
| 15 | `GET /api/questoes/1` | A questão 1 | ✅ 200 | [ver](evidencias/postman/15-questoes-get-id.webp) |
| 16 | `POST /api/questoes` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/16-questoes-post-sem-login-401.webp) |
| 17 | `PUT /api/questoes/1` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/17-questoes-put-sem-login-401.webp) |
| 18 | `DELETE /api/questoes/1` | Sem login: bloqueado | ✅ 401 | [ver](evidencias/postman/18-questoes-delete-sem-login-401.webp) |

**CRUD com login (notícias):** o Postman pede ao Clerk um token de sessão da conta de teste antes de cada requisição de escrita. A chave secreta do Clerk fica só no Postman de quem roda o teste e nunca vai para o GitHub. A notícia criada é excluída no final, e o banco de teste continua como estava.

| Nº | Requisição | O que confere | Resultado | Print |
| -- | ---------- | ------------- | --------- | ----- |
| 19 | `POST /api/noticias (com login)` | Cria a notícia de teste | ✅ 201 | [ver](evidencias/postman/19-crud-post-criar-201.webp) |
| 20 | `PUT /api/noticias/{id} (com login)` | Atualiza o título | ✅ 200 | [ver](evidencias/postman/20-crud-put-editar-200.webp) |
| 21 | `GET /api/noticias/{id}` | Mostra a notícia já editada | ✅ 200 | [ver](evidencias/postman/21-crud-get-editada-200.webp) |
| 22 | `POST /api/noticias sem título (com login)` | Validação: título obrigatório | ✅ 400 | [ver](evidencias/postman/22-crud-post-sem-titulo-400.webp) |
| 23 | `DELETE /api/noticias/{id} (com login)` | Exclui a notícia de teste | ✅ 200 | [ver](evidencias/postman/23-crud-delete-excluir-200.webp) |
| 24 | `GET /api/noticias/{id}` | Confirma que foi excluída | ✅ 404 | [ver](evidencias/postman/24-crud-get-excluida-404.webp) |

## Conclusão

Todos os testes passaram:

- os 29 testes da API e das páginas pelo terminal;
- os 2 testes do Cypress, com o fluxo completo de login, cadastro pelo painel, gravação no PostgreSQL, listagem pública e detalhe da notícia;
- as 24 requisições no Postman, que mostram a leitura pública, o bloqueio de criar, editar e excluir sem login, e o CRUD completo com login, incluindo a validação de campo obrigatório;
- o simulado, testado à mão no navegador.

A API devolve os dados do banco real, responde com mensagens claras para id inválido, registro inexistente e campo vazio, e só permite alterar o conteúdo com login, verificado no back-end.
