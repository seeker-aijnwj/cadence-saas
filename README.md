# Cadence SaaS — MVP v0.1.0

Cadence est un SaaS modulaire destiné à aider à suivre certains cycles de la vie quotidienne.

## Modules du MVP

- Cycle menstruel : saisie du premier jour des règles, estimation du cycle suivant, ovulation, fenêtre fertile et règles.
- Historique local.
- Tableau de bord.
- Mode clair / sombre.
- Paramètres : durée moyenne du cycle et durée des règles.
- Export JSON.
- Suppression des données locales.
- Préparation Firebase optionnelle.

## Important

Les dates du module menstruel sont des **estimations**. Un calcul à partir du seul premier jour des règles ne peut pas prédire précisément l'ovulation ou les prochaines règles. Le MVP permet donc de modifier la durée moyenne du cycle et la durée des règles et affiche clairement qu'il ne s'agit pas d'un dispositif médical ni d'une méthode contraceptive.

Exemple :
- cycle de 28 jours démarrant le 14 avril → prochaine période estimée autour du 12 mai ;
- cycle de 35 jours démarrant le 14 avril → prochaine période estimée autour du 19 mai.

Cela permet notamment de comprendre pourquoi l'exemple "14 avril → 3/4 mai → 19 mai" correspond davantage à un cycle d'environ 35 jours qu'à un cycle standard de 28 jours.

## Installation

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite.

## Build GitHub Pages

Le projet utilise `base: "./"` afin de fonctionner plus facilement sur GitHub Pages.

```bash
npm run build
npm run deploy
```

Avant `deploy`, crée un dépôt GitHub puis configure le champ `homepage`/Pages selon ton organisation si nécessaire.

## Firebase optionnel

1. Créer un projet Firebase.
2. Activer Authentication et Firestore si tu veux la synchronisation.
3. Copier `.env.example` vers `.env.local`.
4. Renseigner les variables Firebase.
5. Relancer `npm run dev`.

Le MVP reste fonctionnel sans Firebase : les données sont conservées dans `localStorage`.

## Suite recommandée

V0.2 : comptes, profils et authentification.
V0.3 : calendrier menstruel plus riche et symptômes.
V0.4 : module Budget.
V0.5 : PWA/offline avancé.
V1.0 : backend sécurisé, multi-tenant, abonnements, analytics et règles de confidentialité.
