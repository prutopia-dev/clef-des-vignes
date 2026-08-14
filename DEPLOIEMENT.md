# Déploiement — La Clef des Vignes

Même architecture que pour Plessé Arts Martiaux : GitHub Pages (hébergement) + Cloudflare Worker (domaine custom + cache).

```
GitHub (repo avec tous les fichiers)
    ↓
Cloudflare Workers (domaine custom clefdesvignes.prutopia.net)
    ↓ (worker.js = reverse proxy)
GitHub Pages ([USER].github.io/[REPO])
    ↓
index.html + assets
```

## ⚠️ À vérifier avant de pousser en ligne

Domaine configuré : **clefdesvignes.prutopia.net** (sous-domaine).

Comme c'est un sous-domaine, la zone **`prutopia.net` doit être gérée sur Cloudflare** (DNS chez Cloudflare) pour pouvoir y rattacher le Worker en étape 4 ci-dessous — sinon le Custom Domain ne pourra pas être créé.

Pensez aussi à compléter dans `index.html` : adresse postale, téléphone, noms des professeurs, année de création (recherche `[…]` dans le fichier). L'adresse e-mail de contact a été générée automatiquement en `contact@clefdesvignes.prutopia.net` — remplacez-la si vous préférez une autre adresse (Gmail, etc.).

## Étapes

1. **Créer le repo GitHub** et y pousser tous les fichiers (`index.html`, `robots.txt`, `sitemap.xml`, `CNAME`, `wrangler.jsonc`, `worker.js`).
2. **Activer GitHub Pages** sur ce repo (Settings → Pages → Source : branche `main`, dossier `/`).
   → Ça vous donne `https://[USER].github.io/[REPO]`, vérifiez que le site s'affiche là.
3. **Créer le Worker sur Cloudflare** :
   - `wrangler deploy` (ou copier/coller `worker.js` dans l'éditeur Cloudflare)
   - Dans Worker → Settings → Variables, ajouter `GITHUB_ORIGIN` = `https://[USER].github.io/[REPO]` (sans slash final)
4. **Brancher le domaine custom** sur Cloudflare :
   - La zone `prutopia.net` doit être active sur Cloudflare (DNS)
   - Worker → Settings → Triggers → Custom Domains → ajouter `clefdesvignes.prutopia.net`
   - Cloudflare crée automatiquement l'enregistrement DNS nécessaire pour le sous-domaine
5. **Tester** : ouvrir `https://clefdesvignes.prutopia.net`, vérifier desktop + mobile, vérifier que le formulaire, les onglets horaires et les pop-up "matériel" fonctionnent.

## Fichiers de ce dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Le site complet (CSS + JS inline) |
| `robots.txt` | Référence le sitemap, autorise l'indexation |
| `sitemap.xml` | Une seule entrée (page d'accueil) |
| `CNAME` | Domaine custom pour GitHub Pages |
| `wrangler.jsonc` | Config Cloudflare Worker |
| `worker.js` | Reverse proxy GitHub Pages → Cloudflare, cache 5 min |
