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
Cette branche (`arval-white-label`) utilise Arval par défaut ; `?brand=cnp` rétablit CNP. Valeurs Arval : vert #00915A vérifié, le reste est à confirmer avec la charte.

## Données du parcours
- À saisir : VIN, montant financé (10 000–150 000 €), durée (12–72 mois), date d'effet, SIRET, représentant, contact, bénéficiaires effectifs.
- Via API (à brancher à partir du VIN) : immatriculation, marque, modèle, version.
- Criblage LCB-FT (codes 10 à 50) simulé à la validation : `?lcbft=30` (suspendu) ou `?lcbft=40`/`50` (bloqué). Messages provisoires, en attente de la Conformité.
- Hors parcours : n° de contrat, assureur, période (demandés au sinistre), formule/plafond, fréquence de paiement, mandat SEPA.

Schéma et règles : `src/lib/subscription.ts`.
