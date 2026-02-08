# Mettre le site Le Club Auto en ligne avec Netlify

Le site est prêt à être déployé en statique. Voici trois façons de le mettre en ligne sur Netlify.

---

## Option 1 : Déploiement par glisser-déposer (le plus simple)

1. Rendez-vous sur **[app.netlify.com](https://app.netlify.com)** et connectez-vous (ou créez un compte gratuit).
2. Sur le tableau de bord, trouvez la zone **« Drag and drop your site output folder here »** (ou **« Déployer manuellement »**).
3. Dans l’Explorateur Windows, ouvrez le dossier **ASSETS LE CLUB AUTO** (celui qui contient `index.html`, `login.html`, le dossier `blog`, `assets`, etc.).
4. Glissez-déposez **tout le contenu** de ce dossier (ou le dossier entier) dans la zone Netlify.
5. Netlify déploie le site et vous donne une URL du type `https://nom-aleatoire-123.netlify.app`.
6. Pour utiliser un nom personnalisé : **Domain settings** → **Options de domaine** → **Add custom domain** ou **Change site name** pour un sous-domaine `votresite.netlify.app`.

**Important :** déposez bien le contenu du projet (fichiers à la racine + dossiers `blog`, `assets`, `PHOTO LCA`, etc.). La page d’accueil doit être `index.html` à la racine du déploiement.

---

## Option 2 : Déploiement via Git (GitHub / GitLab / Bitbucket)

1. Créez un dépôt Git avec votre projet (par ex. sur [GitHub](https://github.com)).
2. Poussez tout le contenu du dossier **ASSETS LE CLUB AUTO** dans ce dépôt.
3. Sur **[app.netlify.com](https://app.netlify.com)** : **Add new site** → **Import an existing project**.
4. Choisissez **GitHub** (ou GitLab / Bitbucket), autorisez Netlify, puis sélectionnez le dépôt du site.
5. Paramètres de build :
   - **Build command** : laisser vide.
   - **Publish directory** : `.` (ou laisser vide).
6. Cliquez sur **Deploy site**.
7. À chaque push sur la branche connectée, Netlify redéploiera automatiquement le site.

Le fichier `netlify.toml` à la racine du projet indique déjà à Netlify de publier le dossier courant sans commande de build.

---

## Option 3 : Netlify CLI (ligne de commande)

1. Installez Node.js si besoin : [nodejs.org](https://nodejs.org).
2. Installez Netlify CLI :
   ```bash
   npm install -g netlify-cli
   ```
3. Dans un terminal, placez-vous dans le dossier du projet :
   ```bash
   cd "C:\Users\IUT\Documents\ASSETS LE CLUB AUTO"
   ```
4. Connectez-vous à Netlify :
   ```bash
   netlify login
   ```
5. Déployez (brouillon) :
   ```bash
   netlify deploy
   ```
   Quand on vous demande **Publish directory**, tapez `.` (point).
6. Pour mettre en production :
   ```bash
   netlify deploy --prod
   ```

---

## Après le déploiement

- Vérifiez que la page d’accueil, la page de connexion (`/login.html`), les articles du blog (`/blog/...`) et les images s’affichent correctement.
- Le formulaire de contact (Web3Forms) fonctionne aussi sur Netlify : aucune configuration supplémentaire n’est nécessaire.
- Pour un nom de domaine personnalisé (ex. `www.leclubauto.fr`) : **Domain settings** → **Add custom domain** et suivez les instructions Netlify (DNS).

Si vous indiquez si vous préférez **glisser-déposer**, **Git** ou **CLI**, on peut détailler uniquement cette option étape par étape.
