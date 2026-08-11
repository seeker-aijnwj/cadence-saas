// ═══════════════════════════════════════════════════════════
//  REGISTRE DES MODULES
//  Pour ajouter un nouveau module (ex. Budget), il suffit de :
//  1. Créer src/modules/budget/BudgetPage.jsx
//  2. L'ajouter ci-dessous
//  3. Aucune autre partie de l'app n'a besoin d'être modifiée.
// ═══════════════════════════════════════════════════════════

import CyclePage from './cycle/CyclePage.jsx'

export const modules = [
  {
    id: 'cycle',
    path: '/cycle',
    nom: 'Cycle menstruel',
    icone: '🌙',
    description: 'Suivez vos règles, votre ovulation et votre fenêtre fertile.',
    couleur: '#8B1E3F',
    composant: CyclePage,
    disponible: true,
  },
  {
    id: 'budget',
    path: '/budget',
    nom: 'Budget mensuel',
    icone: '💰',
    description: 'Planifiez et suivez vos revenus et dépenses chaque mois.',
    couleur: '#2F6B4F',
    composant: null,
    disponible: false,
  },
  {
    id: 'autres',
    path: '/autres-cycles',
    nom: 'Autres cycles',
    icone: '🔄',
    description: 'Abonnements, entretiens périodiques, habitudes récurrentes…',
    couleur: '#8A6D1F',
    composant: null,
    disponible: false,
  },
]

export const getModule = (id) => modules.find((m) => m.id === id)
