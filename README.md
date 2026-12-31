# Rachat de franchise véhicule – Parcours de souscription conseiller

React + TypeScript + Tailwind v4 + composants shadcn-style (Radix). Maquettes : « Souscription – Conseiller – France » (Figma/PDF).

## Démarrer
```bash
npm install
npm run dev
```
Démo : https://arnaudskm.github.io/rachat-franchise-conseiller/ (Pages, source : GitHub Actions).

## Marque blanche
Tout le thème (couleurs, logo, police, rayon) est dans `src/brand.config.ts`.
Changer de marque : `?brand=arval` dans l'URL ou `VITE_BRAND=arval` au build. Les valeurs Arval sont provisoires.

## Données du parcours
- À saisir : VIN, montant financé (10 000–150 000 €), durée (12–72 mois), date d'effet, SIRET, représentant, contact, bénéficiaires effectifs.
- Via API (à brancher à partir du VIN) : immatriculation, marque, modèle, version.
- Criblage LCB-FT (codes 10 à 50) simulé à la validation : `?lcbft=30` (suspendu) ou `?lcbft=40`/`50` (bloqué). Messages provisoires, en attente de la Conformité.
- Hors parcours : n° de contrat, assureur, période (demandés au sinistre), formule/plafond, fréquence de paiement, mandat SEPA.

Schéma et règles : `src/lib/subscription.ts`.
