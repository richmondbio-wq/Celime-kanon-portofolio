# Portfolio AI Creator — GitHub Pages

## Structure
- `index.html` : accueil
- `portfolio.html` : compétences et projets
- `services.html` : offres
- `commande.html` : formulaire de commande
- `contact.html` : contact
- `content/site.json` : contenu modifiable
- `admin/` : interface Decap CMS
- `assets/css/style.css` : design
- `assets/js/app.js` : logique et animations

## Mise en ligne GitHub Pages
1. Crée un dépôt GitHub public.
2. Envoie tous les fichiers à la racine.
3. Dans Settings → Pages, choisis GitHub Actions / déploiement depuis la branche `main` selon l'option proposée.
4. Ouvre l'URL GitHub Pages.

## Administration sans coder
L'interface `/admin/` utilise Decap CMS. Elle permet de modifier le contenu et d'envoyer des images.
Important : le backend GitHub de Decap nécessite une authentification OAuth côté serveur/proxy ; ne mets jamais un Personal Access Token GitHub directement dans JavaScript.

## Vidéos
Pour les vidéos lourdes, il est préférable de les héberger sur YouTube/Vimeo/Cloudinary et d'ajouter leur URL au portfolio plutôt que de remplir le dépôt GitHub. Les petites vidéos peuvent être ajoutées dans `assets/videos/`.

## Formulaire
Le formulaire de commande ouvre actuellement le logiciel de messagerie du visiteur via `mailto:`.
Pour recevoir les demandes même quand le visiteur n'a pas configuré de client email, branche ensuite Formspree, Web3Forms ou un backend/API.
