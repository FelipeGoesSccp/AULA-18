# LogiTrack POD – Comprovante Geo-Fotográfico de Entregas

App mobile (React + Vite + Tailwind + Capacitor + Supabase) para motoristas comprovarem entregas com foto, GPS e notificação local.

## Telas do aplicativo

Capturas do app rodando em um celular Android (APK gerado pelo GitHub Actions).

| Login | Dashboard | Nova entrega |
|:---:|:---:|:---:|
| <img src="docs/screenshots/01-login.jpeg" width="220"> | <img src="docs/screenshots/02-dashboard.jpeg" width="220"> | <img src="docs/screenshots/03-nova-entrega.jpeg" width="220"> |

| Permissão da câmera | Permissão de localização | Formulário preenchido |
|:---:|:---:|:---:|
| <img src="docs/screenshots/04-permissao-camera.jpeg" width="220"> | <img src="docs/screenshots/05-permissao-gps.jpeg" width="220"> | <img src="docs/screenshots/06-formulario-preenchido.jpeg" width="220"> |

| Permissão de notificação | Histórico de entregas |
|:---:|:---:|
| <img src="docs/screenshots/07-permissao-notificacao.jpeg" width="220"> | <img src="docs/screenshots/08-historico.jpeg" width="220"> |

## 1. Instalar dependências
```bash
npm install
```
Requisitos: Node 20+, e para Android local: JDK 21 e Android Studio.

## 2. Configurar o Supabase
1. Crie um projeto em https://supabase.com.
2. **SQL Editor → New query**: cole todo o conteúdo de `supabase/schema.sql` e clique em **Run** (uma única vez). Isso cria a tabela `entregas_comprovantes`, o RLS, o bucket `canhotos-entrega` e as políticas do Storage.
3. Confira em **Storage** se o bucket `canhotos-entrega` existe (público).
4. Para testar rápido, em **Authentication → Providers → Email** desative "Confirm email" (ou confirme o e-mail após o cadastro).

## 3. Variáveis de ambiente
```bash
cp .env.example .env
```
Em **Project Settings → API** copie:
- `VITE_SUPABASE_URL` = Project URL
- `VITE_SUPABASE_ANON_KEY` = chave `anon` / publishable (**nunca** a `service_role`)

## 4. Rodar localmente
```bash
npm run dev
```
No navegador a câmera usa o modal do `@ionic/pwa-elements` e o GPS pede permissão ao navegador (use `localhost` ou HTTPS).

## 5. Android (Capacitor)
A pasta `android/` já está no repositório, com as permissões de câmera, localização e notificações.
```bash
npm run cap:sync     # build do Vite + cap sync android
npm run cap:open     # abre no Android Studio
```
No Android Studio: **Build → Build Bundle(s)/APK(s) → Build APK(s)**. O arquivo fica em `android/app/build/outputs/apk/debug/app-debug.apk`.
Ou pelo terminal: `cd android && ./gradlew assembleDebug` (as variáveis `.env` precisam existir antes do `npm run build`).

## 6. GitHub + APK automático
```bash
git init && git add . && git commit -m "LogiTrack POD"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/logitrack-pod.git
git push -u origin main
```
No GitHub: **Settings → Secrets and variables → Actions → New repository secret**, crie:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Cada push na `main` executa `.github/workflows/android.yml`. Para baixar o APK: aba **Actions** → execução mais recente → **Artifacts** → `logitrack-pod-apk`.
(Também dá para rodar manualmente em **Run workflow**.)

## Testes sugeridos
1. Cadastro → login → logout (rotas protegidas redirecionam ao login).
2. Nova Entrega: validações vazias → câmera → GPS → Confirmar.
3. Supabase: linha em `entregas_comprovantes` e arquivo em `canhotos-entrega/<user_id>/`.
4. Notificação "Entrega Baixada com Sucesso" aparece após salvar (no Android 13+ aceite a permissão).
5. Histórico mostra foto, coordenadas, data e apenas as suas entregas.

## Segurança
- O frontend usa só a chave pública; RLS ativo; INSERT exige `auth.uid() = user_id`; upload só na pasta do próprio usuário.
- A política SELECT pedida na especificação usa `USING (true)`. O app filtra por `user_id`, e o `schema.sql` traz um bloco opcional (comentado) para o banco impor isso também.
