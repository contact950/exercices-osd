# Mission CSE : l'Académie SSCT

Jeu de formation des élus CSE en santé, sécurité et conditions de travail (5 ateliers, 33 cas, mode Architecte pour le formateur).

- **Jeu en ligne** : `cse/mission-cse-ssct.html` (fichier autonome : React et Tailwind compilés à l'intérieur, aucune dépendance externe).
- **Code source** : `cse/src/App.jsx`.
- Les cas ajoutés dans le mode Architecte et la progression sont sauvegardés dans le navigateur de l'appareil (pas sur un serveur). Pour réutiliser un pack de cas, passez par l'export / import JSON.

## Regénérer le fichier HTML après modification du source

```bash
npm i react@18 react-dom@18 lucide-react esbuild tailwindcss@3
# main.jsx : import App from './App.jsx'; createRoot(document.getElementById('root')).render(<App />)
npx esbuild main.jsx --bundle --minify --format=iife --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=out.js
npx tailwindcss -c tailwind.config.js -i in.css -o out.css --minify   # content: ['./App.jsx']
```

Puis intégrer `out.css` dans une balise `<style>` et `out.js` dans une balise `<script>` placée après `<div id="root"></div>`.
