# Procédure de déploiement

Ordre : Supabase, puis backend (Render), puis interface (Vercel).

## 1. Supabase (première installation ou migration)

Dans SQL Editor :

- Nouvelle base : exécuter `civilestimateur-backend/supabase/schema.sql`, puis `migration-expiration-credits.sql`
  et `migration-plancher-lecture.sql` (absentes du schéma).
- Base existante : exécuter seulement les migrations manquantes, dans cet ordre : `migration-credits.sql`,
  `migration-expiration-credits.sql`, `migration-plancher-lecture.sql`. Pour les preuves de confirmation,
  exécuter la section « Migration preuves de confirmation » de `schema.sql`.

Connexion Google : `docs/AUTH-GOOGLE.md` du dépôt de l’interface.

## 2. Backend (Render)

1. **Avant** de pousser le code, renseigner les variables (liste : `civilestimateur-backend/.env.example`) :
   - `NODE_ENV=production`
   - `EMAIL_ADMIN` (obligatoire)
   - `FEDAPAY_WEBHOOK_SECRET` (obligatoire si `FEDAPAY_SECRET_KEY` est renseignée, hors version gratuite)
   - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ANTHROPIC_API_KEY`,
     `RESEND_API_KEY`, `EMAIL_FROM`, `ALLOWED_ORIGINS`, `FEDAPAY_SECRET_KEY`, `FEDAPAY_CALLBACK`
2. Sur un service existant, conserver les réglages actuels. Pour un nouveau service, tout le dépôt doit être présent
   (le backend importe `../../src`) : ne pas définir de « Root Directory » ; Build Command
   `cd civilestimateur-backend && npm install && npx puppeteer browsers install chrome`, Start Command
   `cd civilestimateur-backend && npm start` (à valider au premier déploiement).
3. FedaPay → Webhooks : `https://<backend>/api/fedapay/webhook`, événement `transaction.approved`.
4. Vérifier `https://<backend>/api/health` et les journaux de démarrage (lignes `[config]`).

## 3. Interface (Vercel)

1. Variables : `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_GRATUITE`
   (même mode que `APP_GRATUITE` du backend).
2. Build `npm run build`, dossier publié `dist`.
3. Après tout changement de variable `VITE_*`, redéployer.

## 4. Contrôles après mise en ligne

- Connexion Google, création d’un projet, DQE affiché avec la mention « à valider par un ingénieur ».
- Export PDF.
- Un paiement d’essai (clé sandbox) avec réception de l’e-mail de confirmation.

## En cas de problème

Revenir au déploiement précédent depuis Render et Vercel (Rollback). Les migrations SQL sont additives et restent en place.

## Mise à jour du moteur

Si `src/` ou `data/` changent : publier un nouveau tag, puis mettre ce tag dans le `package.json` de l’interface
et relancer `npm install`.
