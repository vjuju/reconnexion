# 🌱 Reconnexion

Site vitrine de **Reconnexion** : *le numérique au service de vos liens*.
Proposition de remplacement de [reconnexion.coop](https://reconnexion.coop/), construite à partir du contenu « Reconnexion v3 ».

Site statique (HTML + CSS + un peu de JS), sans build, prêt pour **GitHub Pages**.

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : participatif, publics, modules, aperçu du réseau, services, forfait, FAQ, contact |
| `reseau.html` | Le réseau social universel : constat, solution, trois libertés, webinaire, bénéfices, applications, technique |
| `cooperative.html` | La coopérative : SCIC, collèges, équipe opérationnelle, rôles, sociétaires, partenaires |
| `styles.css` | Styles communs (palette lichen / sapin / mousse / pollen, Young Serif + Atkinson Hyperlegible) |
| `script.js` | Menu mobile et dessin du schéma de liens |
| `images/` | Logo (version blanche pour les bannières sombres) et portraits de l'équipe |
| `.nojekyll` | Sert les fichiers tels quels sur GitHub Pages |

## Publier sur GitHub Pages

1. **Settings → Pages**
2. *Source* : **Deploy from a branch**, branche `main`, dossier `/ (root)`
3. Le site est en ligne sur https://vjuju.github.io/reconnexion/ et se redéploie automatiquement à chaque push sur `main` (une à deux minutes).

Pour utiliser le domaine `reconnexion.coop`, ajouter un fichier `CNAME` contenant `reconnexion.coop` et pointer le DNS vers GitHub Pages.

## À compléter

- Les liens « Nous écrire », agenda, contribuer, coin technique, mentions légales et politique IA pointent encore vers reconnexion.coop.
- L'équipe et les sociétaires sont figés dans le HTML : à mettre à jour à la main (le site actuel les lit depuis Grist).

## Photos

Images [Unsplash](https://unsplash.com) (licence Unsplash), chargées depuis leur CDN, avec crédit des photographes en pied de page.

## Principes de design

- **Bannière forêt** assombrie, texte et navigation en blanc sur chaque page.
- **Un seul geste animé** : le schéma de liens de l'accueil, qui se dessine quand il devient visible.
- **Typographie** : Young Serif pour les titres, Atkinson Hyperlegible (conçue pour la lisibilité) pour le texte.
- **Structure porteuse de sens** : numérotation réservée à la méthode (vraie séquence), pastilles en anneau reprenant le logo pour les modules.
- Accessibilité : focus visible, `prefers-reduced-motion` respecté, contrastes AA, responsive jusqu'à 320px.
