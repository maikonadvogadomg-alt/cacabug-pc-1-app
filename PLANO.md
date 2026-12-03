# 📋 Plano do projeto: cacabug-pc (1)

_Gerado em 03/12/2026, 16:43:31 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 124 |
| Linhas | 9.491 |
| Telas/páginas | 3 |
| Rotas do backend | 5 |
| Chamadas do app | 9 |
| Tabelas do banco | 0 |
| Variáveis de ambiente | 14 |

**Linguagens:** JavaScript (95), Markdown (10), Outros (5), Imagem (4), HTML (3), JSON (3), CSS (2), YAML (1), Python (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 29 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🔌 O app chama 4 endereço(s) que o backend deste projeto NÃO tem — veja "O que falta no backend"
3. 🔐 Criar um .env.example com: AI_INTEGRATIONS_GEMINI_API_KEY, AI_INTEGRATIONS_GEMINI_BASE_URL, BASE_PATH, DADOS_EM, DATABASE_URL, DATAJUD_KEY, GITHUB_STEP_SUMMARY, LOCALAPPDATA, PONTE_BASE, PONTE_CODIGO, PONTE_PORTA, PORT… (os valores você coloca no servidor, nunca no código)

## 🚀 Por onde começa
- `app/ferramentas/meu-chat/index.html`
- `app/index.html`

## ⌨️ Comandos (package.json)
| Pasta | Comando | O que roda |
|---|---|---|
| . | `npm run programa` | `electron .` |
| . | `npm run exe` | `electron-builder --win nsis portable --x64 --publish never` |

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `app/ferramentas/meu-chat/index.html` | app/ferramentas/meu-chat/index.html |
| `app/index.html` | app/index.html |
| `electron/navegador.html` | electron/navegador.html |

## 🖥️ Rotas do backend
| Método | Rota | Arquivo |
|---|---|---|
| GET | `/api/ementas` | app/ferramentas/raiox-projetos.js |
| POST | `/api/ementas` | app/ferramentas/raiox-projetos.js |
| POST | `/api/documentos` | app/ferramentas/raiox-projetos.js |
| POST | `/api/importar` | app/ferramentas/raiox-projetos.js |
| POST | `/api/ai/stream` | app/ferramentas/raiox-projetos.js |

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| POST | `/models/${encodeURIComponent(c.modelo)}:generateContent` | app/ferramentas/cirurgiao.js |
| POST | `/messages` | app/ferramentas/cirurgiao.js |
| POST | `/chat/completions` | app/ferramentas/cirurgiao.js |
| GET | `/api/data` | app/ferramentas/corretor-auto.js |
| POST | `/api/documentos` | app/ferramentas/raiox-projetos.js |
| GET | `/api/ementas/${id}` | app/ferramentas/raiox-projetos.js |
| POST | `/api/export/docx` | app/ferramentas/raiox-projetos.js |
| POST | `/api/ai/stream` | app/ferramentas/raiox-projetos.js |
| GET | `/api/` | electron/faxina.cjs |

## 🔌 O que falta no backend
O app chama estes endereços, mas **nenhuma rota deste projeto responde**. Ou o backend ficou na Replit, ou está em outro projeto. Para recriar, cada linha vira uma rota:

| Método | Endereço | Quem chama |
|---|---|---|
| GET | `/api/data` | app/ferramentas/corretor-auto.js |
| GET | `/api/ementas/${id}` | app/ferramentas/raiox-projetos.js |
| POST | `/api/export/docx` | app/ferramentas/raiox-projetos.js |
| GET | `/api/` | electron/faxina.cjs |

## 💤 Rotas que o app não usa
- GET `/api/ementas` — app/ferramentas/raiox-projetos.js
- POST `/api/ementas` — app/ferramentas/raiox-projetos.js
- POST `/api/importar` — app/ferramentas/raiox-projetos.js

## 🗄️ Banco de dados
_Nenhuma tabela encontrada._

## 🔐 Variáveis de ambiente (configurar no servidor)
- `AI_INTEGRATIONS_GEMINI_API_KEY`
- `AI_INTEGRATIONS_GEMINI_BASE_URL`
- `BASE_PATH`
- `DADOS_EM`
- `DATABASE_URL`
- `DATAJUD_KEY`
- `GITHUB_STEP_SUMMARY`
- `LOCALAPPDATA`
- `PONTE_BASE`
- `PONTE_CODIGO`
- `PONTE_PORTA`
- `PORT`
- `REPL_ID`
- `TESTE_SAIR`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- api.openai.com
- api.groq.com
- openrouter.ai
- generativelanguage.googleapis.com
- api.anthropic.com
- console.groq.com
- platform.openai.com
- console.anthropic.com

## 🌐 Serviços de fora que ele acessa
- abcdxyz.supabase.co
- aistudio.google.com
- api-dashboard.search.brave.com
- api-publica.datajud.cnj.jus.br
- api.allorigins.win
- api.anthropic.com
- api.codetabs.com
- api.deepseek.com
- api.exemplo.com
- api.github.com
- api.groq.com
- api.mistral.ai
- api.openai.com
- api.perplexity.ai
- api.search.brave.com
- api.tavily.com
- api.x.ai
- app.tavily.com
- cdn.jsdelivr.net
- cdn.tailwindcss.com
- cdnjs.cloudflare.com
- codeload.github.com
- console.anthropic.com
- console.groq.com
- cors-anywhere.herokuapp.com
- corsproxy.io
- esm.sh
- expo.dev
- fonts.googleapis.com
- fonts.gstatic.com
- generativelanguage.googleapis.com
- github.com
- google.serper.dev
- jsonp.afeld.me
- meuchat.local
- ollama.com
- openapi.monica.im
- openrouter.ai
- platform.deepseek.com
- platform.openai.com
- pypi.org
- r.jina.ai
- raw.github.com
- raw.githubusercontent.com
- registry.npmjs.org
- serper.dev
- stuartk.com
- stuk.github.io
- thingproxy.freeboard.io
- u.expo.dev
- unpkg.com
- www.calculojuridico.com.br
- www.npmjs.com
- www.perplexity.ai
- www.stf.jus.br
- www.stj.jus.br
- www.tjmg.jus.br
- xxxx.supabase.co

## 📦 Peças principais (dependências)
`msedge-tts` · `pg` · `ws`

## 🧹 Arquivos com coisa da Replit
- app/ferramentas/analisador-projeto.js
- app/ferramentas/analisador-universal.js
- app/ferramentas/catalogador.js
- app/ferramentas/cirurgiao.js
- app/ferramentas/comparador-versoes.js
- app/ferramentas/corretor-auto.js
- app/ferramentas/mapeador.js
- app/ferramentas/meu-chat/js/14-entrada.js
- app/ferramentas/meu-chat/js/33-contextos.js
- app/ferramentas/meu-chat/js/lib/guia-maikon.js
- app/ferramentas/meu-chat/js/lib/guia-versoes.js
- app/ferramentas/montar.py
- app/ferramentas/oficina-v4.js
- app/ferramentas/preparador.js
- app/ferramentas/procurar.js
- app/ferramentas/projeto-lab.js
- app/ferramentas/raiox-pacotes.js
- app/ferramentas/raiox-projetos.js
- app/ferramentas/raiox-zip.js
- app/ferramentas/raiox.js
- app/js/30-projeto.js
- app/js/46-limpo.js
- app/js/47-abrir-github.js
- app/js/60-comparar.js
- app/js/80-terminal.js
- app/js/99-app.js
- app/js/lib/expo-core.js
- app/js/lib/plano-core.js
- electron/main.cjs

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Variáveis: cadastrar 14 variável(is) no servidor (lista acima).
4. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
5. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 .github/
│  └─ 📁 workflows/
│     └─ programa-exe.yml
├─ 📁 app/
│  ├─ 📁 css/
│  │  └─ app.css
│  ├─ 📁 ferramentas/
│  │  ├─ 📁 meu-chat/
│  │  │  ├─ 📁 css/
│  │  │  │  └─ app.css
│  │  │  ├─ 📁 docs/
│  │  │  │  ├─ cacabug.md
│  │  │  │  ├─ laboratorio.md
│  │  │  │  ├─ meuchat.md
│  │  │  │  ├─ minisk.md
│  │  │  │  └─ sk-juridico-html.md
│  │  │  ├─ 📁 icons/
│  │  │  │  ├─ icon-192.png
│  │  │  │  └─ icon-512.png
│  │  │  ├─ 📁 js/
│  │  │  │  ├─ 📁 lib/
│  │  │  │  │  ├─ cofre-arquivo.js
│  │  │  │  │  ├─ guia-maikon.js
│  │  │  │  │  ├─ guia-versoes.js
│  │  │  │  │  ├─ jszip.min.js
│  │  │  │  │  └─ nuvem-neon.js
│  │  │  │  ├─ 00-base.js
│  │  │  │  ├─ 10-banco.js
│  │  │  │  ├─ 12-nuvem.js
│  │  │  │  ├─ 14-entrada.js
│  │  │  │  ├─ 20-provedores.js
│  │  │  │  ├─ 30-memoria.js
│  │  │  │  ├─ 33-contextos.js
│  │  │  │  ├─ 34-guia.js
│  │  │  │  ├─ 35-jeito.js
│  │  │  │  ├─ 36-gasto.js
│  │  │  │  ├─ 37-arquivos.js
│  │  │  │  ├─ 38-codigos.js
│  │  │  │  ├─ 39-qr.js
│  │  │  │  ├─ 40-voz.js
│  │  │  │  ├─ 41-pronto.js
│  │  │  │  ├─ 42-testar.js
│  │  │  │  ├─ 43-links.js
│  │  │  │  ├─ 44-docs.js
│  │  │  │  ├─ 45-mesa.js
│  │  │  │  ├─ 50-internet.js
│  │  │  │  ├─ 60-previa.js
│  │  │  │  ├─ 70-texto.js
│  │  │  │  ├─ 80-chat.js
│  │  │  │  ├─ 85-config.js
│  │  │  │  ├─ 87-cofre.js
│  │  │  │  ├─ 90-backup.js
│  │  │  │  ├─ 95-ponte-lab.js
│  │  │  │  ├─ 99-app.js
│  │  │  │  ├─ janela-pc.js
│  │  │  │  └─ nuvem-embutida.js
│  │  │  ├─ index.html
│  │  │  ├─ LEIA-ME.txt
│  │  │  ├─ manifest.json
│  │  │  ├─ README.md
│  │  │  └─ sw.js
│  │  ├─ ai-code-studio.js
│  │  ├─ analisador-corretor.js
│  │  ├─ analisador-projeto.js
│  │  ├─ analisador-universal.js
│  │  ├─ caca-sql.js
│  │  ├─ catalogador.js
│  │  ├─ cirurgiao-juridico.js
│  │  ├─ cirurgiao.js
│  │  ├─ comparador-versoes.js
│  │  ├─ corretor-auto.js
│  │  ├─ dependencias.js
│  │  ├─ desembrulhar.js
│  │  ├─ dissecador.js
│  │  ├─ dividir-juntar.js
│  │  ├─ gerador-eas.js
│  │  ├─ leitor.js
│  │  ├─ mapeador.js
│  │  ├─ montar.py
│  │  ├─ oficina-v4.js
│  │  ├─ ordem.txt
│  │  ├─ playground.js
│  │  ├─ preparador.js
│  │  ├─ procurar.js
│  │  ├─ projeto-lab.js
│  │  ├─ pwa.js
│  │  ├─ raiox-pacotes.js
│  │  ├─ raiox-projetos.js
│  │  ├─ raiox-zip.js
│  │  ├─ raiox.js
│  │  ├─ scanner-pro.js
│  │  └─ triagem.js
│  ├─ 📁 icons/
│  │  ├─ icon-192.png
│  │  └─ icon-512.png
│  ├─ 📁 js/
│  │  ├─ 📁 lib/
│  │  │  ├─ expo-core.js
│  │  │  ├─ organizar-core.js
│  │  │  └─ plano-core.js
│  │  ├─ 00-core.js
│  │  ├─ 20-zip.js
│  │  ├─ 30-projeto.js
│  │  ├─ 40-ferramentas.js
│  │  ├─ 45-organizar.js
│  │  ├─ 46-limpo.js
│  │  ├─ 47-abrir-github.js
│  │  ├─ 50-relatorios.js
│  │  ├─ 60-comparar.js
│  │  ├─ 70-ia.js
│  │  ├─ 80-terminal.js
│  │  ├─ 99-app.js
│  │  ├─ janela-pc.js
│  │  └─ tema.js
│  ├─ 📁 lib/
│  │  ├─ acorn.min.js
│  │  ├─ diff-LICENSE.txt
│  │  ├─ diff.min.js
│  │  ├─ jszip-LICENSE.md
│  │  ├─ jszip.min.js
│  │  └─ pako.min.js
│  ├─ index.html
│  ├─ LEIA-ME.md
│  ├─ manifest.json
│  ├─ README.md
│  └─ sw.js
├─ 📁 electron/
│  ├─ faxina.cjs
│  ├─ instalar.nsh
│  ├─ main.cjs
│  ├─ navegador.html
│  ├─ ponte.cjs
│  ├─ preload-nav.cjs
│  ├─ preload.cjs
│  ├─ saude.cjs
│  ├─ terminal.cjs
│  └─ voz.cjs
├─ .gitignore
├─ LEIA-ME.md
└─ package.json
```
