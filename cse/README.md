# Réveil Prévention – Mission Vitalia Santé

Jeu de révision interactif pour les élus CSE et acteurs de la prévention : 8 défis notés (enjeux, chiffres AT/MP, obligations de l'employeur, délégation, responsabilités civile et pénale, faute inexcusable, acteurs de la prévention, statut du CSE, posture en réunion) et 1 atelier d'expression libre non noté.

- **Jeu** : `cse/reveil-prevention-vitalia.html` (fichier unique ; Tailwind CSS et la police Inter sont chargés depuis Internet).
- **Anciennes adresses** : `cse/mission-cse-ssct.html` et `cse/mission-cse-ssct-stagiaire.html` redirigent vers ce jeu, en conservant les paramètres de l'adresse (`?sheet=...`). L'ancien jeu « Mission CSE : l'Académie SSCT » reste consultable dans l'historique Git.

## Corrigé

Le corrigé (onglet 3 de « Formateur & Sheets ») reste masqué pendant le parcours. Il s'affiche en bas de l'écran de bilan une fois les 9 défis terminés, et l'onglet 3 redevient accessible. Le formateur peut l'ouvrir à tout moment avec l'adresse `reveil-prevention-vitalia.html?formateur=1`.

## Collecte des résultats dans Google Sheets

1. Dans le Google Sheet de collecte : **Extensions > Apps Script**, coller le script fourni dans le jeu (bouton **Formateur & Sheets**, onglet 1, « Copier le script »), enregistrer.
2. **Déployer > Nouveau déploiement > Application Web** ; exécuter en tant que : Moi ; accès : Tout le monde. Copier l'URL `.../exec`.
3. Dans le jeu, onglet 1 : coller l'URL, **Enregistrer**, puis **Envoyer une ligne de test**.
4. Onglet 2 : récupérer le lien stagiaires pré-connecté (`?sheet=...`) et son QR code.
