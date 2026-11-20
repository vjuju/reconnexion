# 🌱 Reconnexion

Site vitrine de **Reconnexion** : *le numérique au service de vos liens*.
Proposition de remplacement de [reconnexion.coop](https://reconnexion.coop/), construite à partir du contenu « Reconnexion v3 ».

Site statique (HTML + CSS + un peu de JS), sans build, prêt pour **GitHub Pages**.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Contenu de la page (une seule page, sections ancrées) |
| `styles.css` | Palette lichen / sapin / mousse / pollen, typographies Young Serif + Atkinson Hyperlegible, responsive |
| `script.js` | Menu mobile |
| `.nojekyll` | Sert les fichiers tels quels sur GitHub Pages |

## Publier sur GitHub Pages

1. **Settings → Pages**
2. *Source* : **Deploy from a branch**, branche `main`, dossier `/ (root)`
3. Le site sera en ligne sur `https://vjuju.github.io/Reconnexion/`

Pour utiliser le domaine `reconnexion.coop`, ajouter un fichier `CNAME` contenant `reconnexion.coop` et pointer le DNS vers GitHub Pages.

## À compléter

- Le bouton **Prendre contact** pointe vers `https://reconnexion.coop/contact` : à remplacer par une adresse e-mail ou un formulaire.

## Photos

Images [Unsplash](https://unsplash.com) (licence Unsplash), chargées depuis leur CDN, avec crédit des photographes en pied de page.

## Principes de design

- **Un seul geste fort** : le réseau de l'accueil (trois photos reliées par des fils qui se dessinent au chargement). C'est la seule animation du site.
- **Typographie** : Young Serif pour les titres, Atkinson Hyperlegible (conçue pour la lisibilité) pour le texte.
- **Structure porteuse de sens** : numérotation réservée à la méthode (vraie séquence), pastilles en anneau reprenant le logo pour les modules.
- Accessibilité : focus visible, `prefers-reduced-motion` respecté, contrastes AA, responsive jusqu'à 320px.
