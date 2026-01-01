# 🚀 GUIDE DE DÉPLOIEMENT RAPIDE (15 MINUTES)

## ⚡ Étapes Simples pour Mettre Votre Site en Ligne

### ÉTAPE 1 : Télécharger le code sur votre machine

1. Ouvrez votre terminal
2. Allez dans le dossier où vous voulez le projet :

```bash
cd ~/Documents  # ou tout autre dossier
```

3. Si vous avez reçu le code en ZIP :

```bash
# Décompressez et entrez dans le dossier
cd transfo-digitale-site
```

### ÉTAPE 2 : Installer les dépendances

```bash
npm install
```

⏱️ Attendez 2-3 minutes (téléchargement des packages)

### ÉTAPE 3 : Tester en local (optionnel mais recommandé)

```bash
npm run dev
```

Ouvrez votre navigateur : `http://localhost:3000`

✅ Vérifiez que tout fonctionne  
❌ Si erreur, vérifiez que Node.js 18+ est installé : `node --version`

### ÉTAPE 4 : Créer un repository GitHub

#### Option A : Via l'interface GitHub (plus simple)

1. Allez sur [github.com](https://github.com)
2. Cliquez sur le bouton "+" en haut à droite > "New repository"
3. Nom du repository : `transfo-digitale-site`
4. Laissez "Public" (ou "Private" si vous préférez)
5. **NE COCHEZ PAS** "Add README"
6. Cliquez "Create repository"

#### Option B : Via le terminal

```bash
# Dans le dossier transfo-digitale-site
git init
git add .
git commit -m "Premier commit - Site de transformation digitale"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/transfo-digitale-site.git
git push -u origin main
```

**Remplacez** `VOTRE-USERNAME` par votre nom d'utilisateur GitHub

### ÉTAPE 5 : Déployer sur Vercel (GRATUIT)

1. **Connectez-vous à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez "Sign Up" (ou "Login" si vous avez déjà un compte)
   - Choisissez "Continue with GitHub"
   - Autorisez Vercel à accéder à GitHub

2. **Importez votre projet**
   - Cliquez sur "Add New..." > "Project"
   - Vous verrez la liste de vos repositories GitHub
   - Cliquez "Import" à côté de `transfo-digitale-site`

3. **Configurez (automatique)**
   - Vercel détecte automatiquement qu'il s'agit de Next.js
   - **Framework Preset** : Next.js (détecté automatiquement)
   - **Build Command** : `npm run build` (déjà bon)
   - **Output Directory** : `out` (déjà bon)
   - Laissez tout par défaut

4. **Déployez !**
   - Cliquez sur le bouton bleu "Deploy"
   - Attendez 2-3 minutes ⏱️
   - Vous verrez des confettis 🎉 quand c'est prêt

5. **Votre site est en ligne !**
   - URL : `https://transfo-digitale-site-XXXX.vercel.app`
   - Cliquez sur "Visit" pour voir votre site

### ÉTAPE 6 : Personnaliser l'URL (optionnel)

1. Dans Vercel Dashboard, cliquez sur votre projet
2. Allez dans "Settings" > "Domains"
3. Modifiez le domaine Vercel :
   - Par exemple : `christiankoffi.vercel.app`
   - Cliquez "Add" puis confirmez

---

## 🎉 FÉLICITATIONS !

Votre site est maintenant en ligne et accessible 24/7 partout dans le monde !

## 📝 Modifier Votre Site

### Pour faire des changements :

1. **Modifiez les fichiers** sur votre ordinateur
2. **Testez en local** : `npm run dev`
3. **Envoyez sur GitHub** :

```bash
git add .
git commit -m "Description des changements"
git push
```

4. **Vercel déploie automatiquement** (2-3 minutes)
5. Rafraîchissez votre site : les changements sont visibles !

---

## 🆘 Aide Rapide

### Problème : `npm: command not found`

**Solution** : Node.js n'est pas installé

```bash
# Sur Mac (avec Homebrew)
brew install node

# Sur Ubuntu/Debian
sudo apt install nodejs npm

# Sur Windows
# Téléchargez depuis https://nodejs.org
```

### Problème : Erreur lors du build Vercel

**Solution** : Vérifiez les logs dans Vercel

1. Cliquez sur le déploiement qui a échoué
2. Lisez les erreurs dans les logs
3. Généralement : erreur de syntaxe TypeScript ou import manquant

### Problème : Page blanche après déploiement

**Solution** : Videz le cache de votre navigateur (Ctrl+Shift+R)

---

## ✅ Checklist Complète

- [ ] Code téléchargé sur votre machine
- [ ] `npm install` exécuté avec succès
- [ ] Site testé en local (`npm run dev`)
- [ ] Repository GitHub créé
- [ ] Code poussé sur GitHub
- [ ] Compte Vercel créé
- [ ] Projet importé dans Vercel
- [ ] Déploiement réussi
- [ ] Site accessible via l'URL Vercel
- [ ] URL personnalisée (optionnel)

---

## 📞 Besoin d'aide ?

1. Relisez ce guide étape par étape
2. Vérifiez la documentation officielle :
   - [Next.js Docs](https://nextjs.org/docs)
   - [Vercel Docs](https://vercel.com/docs)
3. Contactez-moi !

---

**Temps total estimé : 15 minutes** ⏱️

**Coût total : 0€** 💰
