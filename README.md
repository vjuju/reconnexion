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
| `styles.css` | Styles communs (palette citron / jaune / turquoise / menthe / sarcelle, Bricolage Grotesque + Nunito) |
| `script.js` | Menu mobile, schéma de liens, carrousel des modules |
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

- **Pictogrammes** dessinés en SVG dans `index.html` (carrousel des modules) : formes molles, trames de points, cadres, feuilles et soleils, avec un léger tremblé de trait (filtres `#trait` et `#trait-fin`). Pas de hachures : les textures sont uniquement des trames de points en fondu (`#points`, `#points-fin`, `#points-clairs` + masque `#fondu`).
- **Couleurs** : citron `#C9E52B`, jaune `#FFD71F`, turquoise `#2EC4AE`, menthe `#A6ECDC`, sarcelle profonde `#0B4A40` (l'« encre »).
- **Typographie** : Bricolage Grotesque pour les titres, Nunito pour le texte.
- **Bannière forêt** assombrie, texte et navigation en blanc sur chaque page.
- **Carrousel** des modules : défilement natif (doigt, molette, clavier) et boutons précédent / suivant.
- **Dégradés** soleil, pousse, lagon et nuit (`#g-…` en SVG, `--g-…` en CSS) et trame de points en fondu, repris sur les boutons, repères, barres, bannières et bandeau de contact.
- **Apparition** de chaque section au défilement (fondu et montée, pictos qui se posent), une seule fois, désactivée si l'utilisateur réduit les animations.
- Les pictogrammes sont générés par un script (formes, motifs) puis figés dans le HTML.
- Accessibilité : focus visible, `prefers-reduced-motion` respecté, contrastes AA, responsive jusqu'à 320px.
