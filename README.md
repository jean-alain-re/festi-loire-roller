# Festi'Loire Roller

Site one-page de la Festi'Loire Roller (grand week-end roller en région nantaise). HTML / CSS / JS pur : aucun framework, aucun build.

## Structure

- `index.html` : toute la page (rubriques Accueil, Le festival, Randos, Inscriptions, Infos pratiques, Contact)
- `css/style.css` : styles (couleurs du logo en variables CSS en haut du fichier)
- `js/main.js` : menu mobile, scrollspy, vidéo YouTube au clic, formulaire de contact
- `img/` : images (WebP + quelques JPG/PNG)

## En local

```sh
python3 -m http.server 8000
```
puis ouvrir http://localhost:8000.

## Contribuer et aperçu

Chaque pull request (depuis une branche du dépôt) déclenche `.github/workflows/pr-preview.yml` : un aperçu est publié sur GitHub Pages et l'URL est commentée dans la PR. Il est supprimé à la fermeture de la PR.

Prérequis (une fois) : *Settings → Pages → Source : Deploy from a branch → `gh-pages` / `(root)`*.

## Production

Hébergée sur Netlify : `netlify.toml` publie la racine du dépôt telle quelle (pas de commande de build) et gère la redirection `/inscription` vers HelloAsso.
