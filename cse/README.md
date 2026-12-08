# Mission CSE : l'Académie SSCT

Jeu de formation des élus CSE en santé, sécurité et conditions de travail (5 ateliers, 33 cas, mode Architecte pour le formateur).

- **Version formateur** : `cse/mission-cse-ssct.html` (mode Architecte, export / import JSON).
- **Version stagiaire** : `cse/mission-cse-ssct-stagiaire.html` (sans mode Architecte, 33 cas d'origine, sauvegarde séparée de la version formateur). Le bilan donne une note sur 20 (4 points par atelier, premier passage de chaque cas, cas non traité = 0) et le détail des réponses justes et fausses. Le bouton « Envoyer mon bilan au formateur » l'envoie dans le Google Sheet d'archivage.
- **Réception des bilans** : `cse/google-apps-script/Code.gs`, à coller dans le Google Sheet « Mission CSE – Résultats stagiaires » (Extensions > Apps Script), puis à déployer en application Web. L'URL obtenue (finissant par `/exec`) se met dans la constante `RESULTS_ENDPOINT` de `cse/src/App.jsx`, avant de recompiler. Tant qu'elle est vide, le bouton copie le bilan au lieu de l'envoyer.
- Fichiers autonomes : React et Tailwind compilés à l'intérieur, aucune dépendance externe.
- **Code source** : `cse/src/App.jsx`.
- Les cas ajoutés dans le mode Architecte et la progression sont sauvegardés dans le navigateur de l'appareil (pas sur un serveur). Pour réutiliser un pack de cas, passez par l'export / import JSON.

## Regénérer le fichier HTML après modification du source

```bash
npm i react@18 react-dom@18 lucide-react esbuild tailwindcss@3
# main.jsx : import App from './App.jsx'; createRoot(document.getElementById('root')).render(<App />)
npx esbuild main.jsx --bundle --minify --format=iife --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=out.js
# version stagiaire : ajouter --define:__TRAINEE__=true
npx tailwindcss -c tailwind.config.js -i in.css -o out.css --minify   # content: ['./App.jsx']
```

Puis intégrer `out.css` dans une balise `<style>` et `out.js` dans une balise `<script>` placée après `<div id="root"></div>`.
