## 1. Fonctions JavaScript prédéfinies utilisées
 
### Tableaux
 
| Fonction | Rôle | Retourne | Si rien trouvé / tableau vide |
|---|---|---|---|
| `filter(fn)` | Garde les éléments pour lesquels `fn` est vraie | Un **nouveau tableau** | Tableau vide `[]` |
| `find(fn)` | Cherche le **premier** élément qui correspond | Un **élément** (objet) | `undefined` |
| `map(fn)` | Transforme chaque élément | Un **nouveau tableau** | Tableau vide `[]` |
| `reduce(fn, départ)` | Réduit le tableau à une seule valeur (somme...) | Une **valeur** (nombre, objet...) | La valeur de départ (par exemple `0`) |
| `forEach(fn)` | Exécute `fn` pour chaque élément | `undefined` | Ne fait rien |
| `sort(fn)` | Trie le tableau | Le **même tableau**, trié (il est modifié) | Tableau vide `[]` |
| `includes(x)` | Vérifie si `x` est présent (tableau ou texte) | Un **booléen** | `false` |
| `push(x)` | Ajoute `x` à la fin | La **nouvelle longueur** (nombre) | - |
| `join("")` | Assemble les éléments en texte | Une **chaîne** | Chaîne vide `""` |
| `[...tab]` | Crée une copie du tableau | Un **nouveau tableau** | `[]` |
| `new Set(tab)` | Supprime les doublons | Un **Set** | Set vide |
 
### Texte et nombres
 
| Fonction | Rôle | Retourne |
|---|---|---|
| `toLowerCase()` | Met le texte en minuscules | Une **chaîne** |
| `trim()` | Supprime les espaces au début et à la fin | Une **chaîne** |
| `split("·")` | Découpe un texte en morceaux | Un **tableau** de chaînes |
| `localeCompare(b)` | Compare deux textes (gère les accents), utile pour trier A-Z | Un **nombre** : négatif (a avant b), `0` (égaux), positif (a après b) |
| `Number(x)` | Convertit en nombre | Un **nombre**, ou `NaN` si impossible |
| `Date.now()` | Date actuelle en millisecondes | Un **nombre** (utilisé pour créer un `id` unique) |
| `regex.test(texte)` | Teste un texte avec une expression régulière | Un **booléen** |
 
### Objets
 
| Fonction | Rôle | Retourne |
|---|---|---|
| `Object.assign(cible, source)` | Copie les propriétés de `source` dans `cible` (utilisé pour la modification) | L'**objet cible** |
| `{ ...objet }` | Copie les propriétés d'un objet | Un **nouvel objet** |
 
### DOM (page web)
 
| Fonction | Rôle | Retourne | Si l'élément n'existe pas |
|---|---|---|---|
| `getElementById(id)` | Trouve **un** élément par son `id` | Un **élément** | `null` |
| `querySelector(sel)` | Trouve le **premier** élément correspondant au sélecteur CSS | Un **élément** | `null` |
| `querySelectorAll(sel)` | Trouve **tous** les éléments correspondants | Une **NodeList** (liste d'éléments) | Liste vide |
| `closest(sel)` | Remonte vers le parent le plus proche qui correspond | Un **élément** | `null` |
| `addEventListener(type, fn)` | Écoute un événement (`click`, `input`, `change`, `submit`) | `undefined` | - |
| `classList.add / remove` | Ajoute / retire une classe CSS | `undefined` | - |
| `classList.toggle(classe, état)` | Ajoute ou retire une classe selon `état` | Un **booléen** | - |
| `classList.contains(classe)` | Vérifie la présence d'une classe | Un **booléen** | - |
| `textContent` / `innerHTML` / `value` | Lire ou modifier le texte, le HTML ou la valeur d'un champ | Une **chaîne** (en lecture) | - |
| `dataset.id` | Lit l'attribut `data-id` | Une **chaîne** | `undefined` |
| `form.reset()` | Vide les champs du formulaire | `undefined` | - |
| `preventDefault()` | Empêche le comportement par défaut (rechargement de la page à l'envoi d'un formulaire) | `undefined` | - |
| `confirm(message)` | Affiche une fenêtre OK / Annuler | Un **booléen** (`true` si OK) | - |
 
### Asynchrone et erreurs
 
| Fonction | Rôle | Retourne |
|---|---|---|
| `fetch(url)` | Envoie une requête HTTP | Une **Promise** qui donne un objet `Response` |
| `response.ok` | Indique si la requête a réussi | Un **booléen** |
| `response.json()` | Convertit la réponse en objet JavaScript | Une **Promise** qui donne un objet ou un tableau |
| `await` | Attend la fin d'une Promise | Le **résultat** de la Promise |
| `throw new Error(msg)` | Lance une erreur | Interrompt la fonction et passe au `catch` |
| `try / catch / finally` | Intercepte les erreurs (`finally` s'exécute toujours) | - |
 
---
 
## 2. À retenir : tableau vide, `undefined`, `null`
 
| Cas | Résultat |
|---|---|
| `filter` sans résultat | `[]` (tableau vide) |
| `map` sur un tableau vide | `[]` |
| `find` sans résultat | `undefined` |
| `reduce` sur un tableau vide (avec valeur de départ `0`) | `0` |
| `getElementById` / `querySelector` introuvable | `null` |
| Fonction sans `return` | `undefined` |
| `Number("abc")` | `NaN` |
 