# 🌿 FloraDesk
 
Application web de gestion d'inventaire pour une pépinière, développée en **JavaScript Vanilla** (sans framework).
 
## Fonctionnalités
 
- **Tableau de bord (KPIs)** : nombre de références en stock, quantité totale, valeur totale (DH), calculés avec `filter` et `reduce`
- **Inventaire** : grille responsive de cartes, chargement initial depuis `data/plants.json`
- **CRUD complet** : ajout, modification, suppression (avec confirmation), formulaire validé par Regex
- **Alerte stock critique** : badge affiché quand la quantité est inférieure ou égale à 5
- **Recherche, filtre et tri** : par nom, par catégorie, par prix, par quantité
- **Météo** : météo actuelle selon la ville (API Open-Meteo) avec conseil d'entretien, loader et gestion des erreurs
 
## Technologies
 
HTML5 · CSS3 (Tailwind CSS) · JavaScript (ES Modules) · JSON · Git/GitHub · API Open-Meteo
 
## Structure du projet
 
```
FloraDesk/
├── index.html
├── input.css / output.css
├── data/plants.json
└── js/
    ├── main.js         # logique principale et DOM
    ├── api.js          # fetch (plantes, météo)
    ├── kpis.js         # calcul des indicateurs
    ├── validation.js   # validation Regex
    └── filters.js      # recherche, filtre, tri
```
 
## Installation
 
git clone https://github.com/hamzaelmouka/FloraDesk.git
cd FloraDesk
npm install
npm run dev

 
Ouvrir ensuite `index.html` avec l'extension **Live Server** de VS Code
(le chargement du fichier JSON nécessite un serveur local).
 
##  Git
 
- Branches : `main`, `develop`, `feature/*`
- Commits conventionnels (`feat:`, `fix:`, `style:`, `docs:`, `chore:`)
## Captures d'écran
![image](screen/Capture.png)