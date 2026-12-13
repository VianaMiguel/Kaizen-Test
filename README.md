# Kaizen Hub Test — site para submissão na TikTok for Developers

Site estático de demonstração pronto para hospedar e submeter como app na TikTok for Developers. Não precisa de backend, banco de dados nem chaves de API: tudo roda no navegador.

## O que foi criado

| Arquivo | Função |
|---|---|
| `index.html` | Landing page do produto |
| `authorize.html` | Tela de autorização (sandbox) que demonstra o Login Kit |
| `app.html` | Dashboard onde a integração é "usada" |
| `callback/index.html` | Redirect URI do OAuth (`/callback`) |
| `terms.html` | Termos de Serviço (URL para o formulário) |
| `privacy.html` | Política de Privacidade (URL para o formulário) |
| `css/styles.css` | Visual compartilhado |
| `js/app.js` | Fluxo de clique Autorizar → dashboard |
| `assets/favicon.svg` | Ícone do site |

## Rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python -m http.server 8000
# acesse http://localhost:8000
```

Fluxo para testar: `index.html` → botão **Conectar com TikTok** → `authorize.html` → **Autorizar e continuar** → `app.html`.

## Publicar (para obter as URLs)

Opção mais simples: **GitHub Pages**.

1. Faça commit e push dos arquivos para o repositório `VianaMiguel/Kaizen-Test` (branch `main`).
2. No GitHub, vá em **Settings → Pages**.
3. Em *Build and deployment*, selecione **Deploy from a branch** → branch `main` → pasta `/ (root)` → **Save**.
4. Aguarde alguns minutos. O site ficará em:
   `https://vianamiguel.github.io/Kaizen-Test/`
5. As páginas legais ficam em:
   - Termos: `https://vianamiguel.github.io/Kaizen-Test/terms.html`
   - Privacidade: `https://vianamiguel.github.io/Kaizen-Test/privacy.html`

> Substitua o domínio acima se você hospedar em outro lugar. O domínio do vídeo demo **precisa ser o mesmo** do `Website URL` informado no formulário.

## Preenchimento do formulário TikTok

Use estes valores (copie e cole, ajustando o domínio se necessário):

- **App name:** `Kaizen Hub Test`
- **Category:** `Others`
- **Description:**
  `A web app that lets users manage all their social media content in one place. It connects a TikTok account via Login Kit to display the user's basic profile info inside a content dashboard for scheduling and analytics.`
- **Terms of Service URL:** `https://vianamiguel.github.io/Kaizen-Test/terms.html`
- **Privacy Policy URL:** `https://vianamiguel.github.io/Kaizen-Test/privacy.html`
- **Platforms:** marque apenas `Web` (desmarque Desktop, Android e iOS se não houver apps nessas plataformas — isso evita atraso na revisão).
- **Products:** adicione `Login Kit`.
- **Scopes:** adicione somente `user.info.basic`.
- **Redirect URI / Callback URL:** `https://vianamiguel.github.io/Kaizen-Test/callback` (página em `callback/index.html`).
- **App review — descrição (campo de 1000 caracteres):**

```
Kaizen Hub Test is a web app for managing social media content in one place.

Integration with TikTok (Login Kit, scope user.info.basic):
1. The user clicks "Conectar com TikTok" on the landing page.
2. The user is taken to the TikTok OAuth authorize screen ("authorize.html"), where the app requests only the user.info.basic scope (username, display name and profile picture).
3. After the user authorizes, the app receives the authorization code and opens the dashboard ("app.html"), where the connected TikTok account is shown in the sidebar and in a "Conta TikTok conectada com sucesso" banner.

The dashboard demonstrates where the integration is used: it displays the connected TikTok profile and a content management area with recent posts, scheduling status and performance analytics.

This is a sandbox demonstration for review purposes. No real user data is collected or stored. Only Login Kit and the user.info.basic scope are used; no other products or scopes were added.
```

## Vídeo demo (end-to-end)

O vídeo pronto para upload está em `demo-video/kaizen-tiktok-demo.mp4` (36 s, 1920x1080, 30 fps, MP4/H.264 com AAC, ~1 MB). Ele mostra, em sequência, a landing page com a URL pública, o clique em “Conectar com TikTok”, a tela de autorização sandbox com o escopo `user.info.basic`, o clique em “Autorizar” e o dashboard com a conta TikTok conectada.

Roteiro usado (~30–60 s), caso queira regravar:

1. Abra `https://vianamiguel.github.io/Kaizen-Test/` — mostre a landing e o nome "Kaizen Hub Test".
2. Clique em **Conectar com TikTok** — mostre a tela `authorize.html` com o app "Kaizen Hub Test", a tag **AMBIENTE SANDBOX** e a permissão `user.info.basic` visível.
3. Clique em **Autorizar e continuar**.
4. No dashboard `app.html`, mostre o banner **Conta TikTok conectada com sucesso**, o texto `Login Kit · escopo user.info.basic autorizado` e a conta na sidebar.
5. Role pelo dashboard mostrando métricas e a tabela de publicações (onde a integração é usada).
6. Volte ao início ou encerre.

Dicas: use o domínio real do site no vídeo, mantenha o escopo `user.info.basic` legível na tela e não adicione produtos/scopes que não aparecem no vídeo.

## Ícone 1024x1024

O arquivo pronto para upload está em `assets/app-icon.png` (1024x1024, ~34 KB, fundo preto com o logo do TikTok em branco/ciano/vermelho). O source vetorial está em `assets/app-icon.svg` e o favicon do site em `assets/favicon.svg`.

## Observação importante

Este é um site de **demonstração estática**: a tela de autorização simula o fluxo OAuth e não troca códigos com a API da TikTok. Isso atende ao requisito de vídeo demo em sandbox. Se você precisar de uma integração real (troca de `code` por `access_token` e chamada ao `/user/info/`), será necessário adicionar um backend com seu `client_key` e `client_secret`.
