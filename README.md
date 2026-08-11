# 🌙 Cadence

SaaS modulaire pour piloter les cycles de la vie : cycle menstruel, budget mensuel,
et d'autres rythmes récurrents — le tout au même endroit.

**Statut actuel :** module *Cycle menstruel* fonctionnel (calcul + historique local).
Modules *Budget* et *Autres cycles* à venir avec le financement.

## Stack technique

- **React 19** + **Vite** — build ultra-rapide, zéro backend requis pour démarrer
- **react-router-dom** (`HashRouter`) — compatible nativement avec GitHub Pages
  (pas de configuration serveur nécessaire, pas de 404 au rafraîchissement)
- **localStorage** — les données restent sur l'appareil de l'utilisateur (aucun
  serveur, aucun coût, respect de la vie privée par défaut). À terme, un vrai
  backend pourra remplacer ce stockage sans changer l'UI (voir `useLocalStorage`).
- **Architecture modulaire** — chaque fonctionnalité (`src/modules/<nom>`) est
  indépendante et s'enregistre dans `src/modules/registry.js`. Ajouter un module
  Budget ne nécessite de toucher à rien d'autre.

## Démarrer en local

```bash
npm install
npm run dev
```

L'application est accessible sur http://localhost:5173

## Déployer sur GitHub Pages

1. **Renommez le dépôt** ou notez son nom exact (ex. `cadence-app`).
2. Dans `vite.config.js`, remplacez `base: '/cadence/'` par
   `base: '/nom-exact-de-votre-repo/'`.
3. Poussez ce projet sur GitHub, sur la branche `main`.
4. Dans les paramètres du dépôt GitHub → **Settings → Pages** → *Source*,
   sélectionnez **GitHub Actions**.
5. À chaque `push` sur `main`, le workflow `.github/workflows/deploy.yml`
   construit le site et le publie automatiquement.
6. Votre app sera disponible sur
   `https://<votre-utilisateur>.github.io/<nom-du-repo>/`.

Vous pouvez aussi déclencher un déploiement manuel depuis l'onglet **Actions**
du dépôt GitHub (bouton *Run workflow*).

## Structure du projet

```
src/
  modules/
    registry.js          # liste centrale des modules du SaaS
    cycle/
      cycleEngine.js      # logique pure de calcul du cycle
      CyclePage.jsx        # UI : formulaire, résumé, phases, historique
  components/
    Sidebar.jsx            # navigation entre modules
  pages/
    Dashboard.jsx           # accueil listant tous les modules
  hooks/
    useLocalStorage.js       # persistance générique, réutilisable par tout module
  styles/
    global.css                # design system (couleurs, typographie, composants)
```

## Ajouter un nouveau module (ex. Budget)

1. Créez `src/modules/budget/BudgetPage.jsx` (et son moteur `budgetEngine.js`
   si la logique est complexe, sur le modèle de `cycleEngine.js`).
2. Dans `src/modules/registry.js`, ajoutez une entrée avec `disponible: true`
   et `composant: BudgetPage`.
3. C'est tout — la sidebar, le routeur et le dashboard se mettent à jour
   automatiquement.

## Avertissement

Les calculs du module Cycle sont des **estimations** basées sur un cycle moyen.
Ils ne remplacent pas un avis médical.
