// service-worker.js — gerado pelo Mini SK em 03/12/2026, 16:45:31
// Não precisa mexer: ele guarda sozinho o que o app usa.
const PREFIXO = 'sk-caca-bug-';
const CACHE = PREFIXO + 'mx7yslbw';
// Lista feita automaticamente (para funcionar sem internet logo após instalar)
const GUARDAR = [
  "./",
  "./css/app.css",
  "./favicon.ico",
  "./ferramentas/ai-code-studio.js",
  "./ferramentas/analisador-corretor.js",
  "./ferramentas/analisador-projeto.js",
  "./ferramentas/analisador-universal.js",
  "./ferramentas/caca-sql.js",
  "./ferramentas/catalogador.js",
  "./ferramentas/cirurgiao-juridico.js",
  "./ferramentas/cirurgiao.js",
  "./ferramentas/comparador-versoes.js",
  "./ferramentas/corretor-auto.js",
  "./ferramentas/dependencias.js",
  "./ferramentas/desembrulhar.js",
  "./ferramentas/dissecador.js",
  "./ferramentas/dividir-juntar.js",
  "./ferramentas/gerador-eas.js",
  "./ferramentas/leitor.js",
  "./ferramentas/mapeador.js",
  "./ferramentas/meu-chat/css/app.css",
  "./ferramentas/meu-chat/docs/cacabug.md",
  "./ferramentas/meu-chat/docs/laboratorio.md",
  "./ferramentas/meu-chat/docs/meuchat.md",
  "./ferramentas/meu-chat/docs/minisk.md",
  "./ferramentas/meu-chat/docs/sk-juridico-html.md",
  "./ferramentas/meu-chat/icons/icon-192.png",
  "./ferramentas/meu-chat/icons/icon-512.png",
  "./ferramentas/meu-chat/index.html",
  "./ferramentas/meu-chat/js/00-base.js",
  "./ferramentas/meu-chat/js/10-banco.js",
  "./ferramentas/meu-chat/js/12-nuvem.js",
  "./ferramentas/meu-chat/js/14-entrada.js",
  "./ferramentas/meu-chat/js/20-provedores.js",
  "./ferramentas/meu-chat/js/30-memoria.js",
  "./ferramentas/meu-chat/js/33-contextos.js",
  "./ferramentas/meu-chat/js/34-guia.js",
  "./ferramentas/meu-chat/js/35-jeito.js",
  "./ferramentas/meu-chat/js/36-gasto.js",
  "./ferramentas/meu-chat/js/37-arquivos.js",
  "./ferramentas/meu-chat/js/38-codigos.js",
  "./ferramentas/meu-chat/js/39-qr.js",
  "./ferramentas/meu-chat/js/40-voz.js",
  "./ferramentas/meu-chat/js/41-pronto.js",
  "./ferramentas/meu-chat/js/42-testar.js",
  "./ferramentas/meu-chat/js/43-links.js",
  "./ferramentas/meu-chat/js/44-docs.js",
  "./ferramentas/meu-chat/js/45-mesa.js",
  "./ferramentas/meu-chat/js/50-internet.js",
  "./ferramentas/meu-chat/js/60-previa.js",
  "./ferramentas/meu-chat/js/70-texto.js",
  "./ferramentas/meu-chat/js/80-chat.js",
  "./ferramentas/meu-chat/js/85-config.js",
  "./ferramentas/meu-chat/js/87-cofre.js",
  "./ferramentas/meu-chat/js/90-backup.js",
  "./ferramentas/meu-chat/js/95-ponte-lab.js",
  "./ferramentas/meu-chat/js/99-app.js",
  "./ferramentas/meu-chat/js/janela-pc.js",
  "./ferramentas/meu-chat/js/lib/cofre-arquivo.js",
  "./ferramentas/meu-chat/js/lib/guia-maikon.js",
  "./ferramentas/meu-chat/js/lib/guia-versoes.js",
  "./ferramentas/meu-chat/js/lib/jszip.min.js",
  "./ferramentas/meu-chat/js/lib/nuvem-neon.js",
  "./ferramentas/meu-chat/js/nuvem-embutida.js",
  "./ferramentas/meu-chat/LEIA-ME.txt",
  "./ferramentas/meu-chat/manifest.json",
  "./ferramentas/meu-chat/README.md",
  "./ferramentas/meu-chat/sw.js",
  "./ferramentas/montar.py",
  "./ferramentas/oficina-v4.js",
  "./ferramentas/ordem.txt",
  "./ferramentas/playground.js",
  "./ferramentas/preparador.js",
  "./ferramentas/procurar.js",
  "./ferramentas/projeto-lab.js",
  "./ferramentas/pwa.js",
  "./ferramentas/raiox-pacotes.js",
  "./ferramentas/raiox-projetos.js",
  "./ferramentas/raiox-zip.js",
  "./ferramentas/raiox.js",
  "./ferramentas/scanner-pro.js",
  "./ferramentas/triagem.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-16.png",
  "./icons/icon-32.png",
  "./icons/icon-48.png",
  "./icons/icon-72.png",
  "./icons/icon-96.png",
  "./icons/icon-128.png",
  "./icons/icon-144.png",
  "./icons/icon-152.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-384.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./icons/maskable.svg",
  "./index.html",
  "./js/00-core.js",
  "./js/20-zip.js",
  "./js/30-projeto.js",
  "./js/40-ferramentas.js",
  "./js/45-organizar.js",
  "./js/46-limpo.js",
  "./js/47-abrir-github.js",
  "./js/50-relatorios.js",
  "./js/60-comparar.js",
  "./js/70-ia.js",
  "./js/80-terminal.js",
  "./js/99-app.js",
  "./js/janela-pc.js",
  "./js/lib/expo-core.js",
  "./js/lib/organizar-core.js",
  "./js/lib/plano-core.js",
  "./js/tema.js",
  "./LEIA-ME.md",
  "./lib/acorn.min.js",
  "./lib/diff-LICENSE.txt",
  "./lib/diff.min.js",
  "./lib/jszip-LICENSE.md",
  "./lib/jszip.min.js",
  "./lib/pako.min.js",
  "./manifest.json",
  "./README.md",
  "./sw.js"
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(GUARDAR.map((u) => c.add(u).catch(() => null)))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIXO) && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Primeiro a internet (sempre a versão nova); sem internet, a cópia guardada.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then((c) => c.put(req, copia)); }
      // Igual ao Workbox da Replit: página que não existe (rota do app) abre o index
      if (res.status === 404 && req.mode === 'navigate') return caches.match('./').then((r) => r || fetch('./'));
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then((r) => r || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
