# 🚀 Site Transformation Digitale - Christian Koffi

Site web professionnel pour expertise en transformation digitale, intelligence artificielle et data science.

## ✨ Caractéristiques

- **Next.js 14** avec App Router
- **Tailwind CSS** pour le design
- **TypeScript** pour la sécurité du code
- **Framer Motion** pour les animations
- **Responsive** mobile & desktop
- **SEO optimisé**
- **Performance maximale**

## 📋 Prérequis

- Node.js 18+ installé sur votre machine
- Un compte GitHub (gratuit)
- Un compte Vercel (gratuit)

## 🛠️ Installation Locale

### 1. Cloner ce projet

```bash
# Dans votre terminal
git clone <votre-repo-url>
cd transfo-digitale-site
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 🌍 Déploiement sur Vercel (GRATUIT)

### Méthode 1 : Via l'interface Vercel (Recommandée)

1. **Poussez votre code sur GitHub**

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Connectez-vous à Vercel**
   - Allez sur [vercel.com](https://vercel.com)
   - Cliquez sur "Sign Up" ou "Login"
   - Connectez-vous avec votre compte GitHub

3. **Importez votre projet**
   - Cliquez sur "Add New Project"
   - Sélectionnez votre repository GitHub
   - Vercel détectera automatiquement Next.js

4. **Configurez (optionnel)**
   - Build Command: `npm run build` (déjà configuré)
   - Output Directory: `out` (déjà configuré)
   - Laissez le reste par défaut

5. **Déployez !**
   - Cliquez sur "Deploy"
   - Attendez 2-3 minutes
   - Votre site est en ligne ! 🎉

### Méthode 2 : Via CLI Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
```

## 📦 Structure du Projet

```
transfo-digitale-site/
├── app/
│   ├── globals.css              # Styles globaux
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Page d'accueil
│   ├── ia-data/
│   │   └── page.tsx            # Page IA & Data
│   ├── gestion-projet/         # À créer
│   ├── experience-client/      # À créer
│   ├── conduite-changement/    # À créer
│   ├── formation/              # À créer
│   ├── excellence-operationnelle/ # À créer
│   ├── innovation/             # À créer
│   ├── realisations/           # À créer
│   ├── blog/                   # À créer
│   ├── ressources/             # À créer
│   ├── a-propos/               # À créer
│   └── contact/                # À créer
├── components/
│   ├── Navigation.tsx          # Menu de navigation
│   └── Footer.tsx              # Pied de page
├── public/                     # Images et fichiers statiques
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 📝 Prochaines Étapes

### Semaine 2-3 : Contenu

1. **Créer les pages manquantes**
   - Copier la structure de `app/ia-data/page.tsx`
   - Adapter le contenu pour chaque pilier

2. **Ajouter des images**
   - Créer le dossier `public/images`
   - Ajouter vos photos, logos, screenshots
   - Utiliser dans les pages avec `<Image>`

3. **Créer le blog**
   - Utiliser Markdown pour les articles
   - Créer `app/blog/[slug]/page.tsx`

### Semaine 4 : Outils

1. **Google Analytics**
   - Créer un compte GA4
   - Ajouter le tracking ID dans `app/layout.tsx`

2. **Formulaire de contact**
   - S'inscrire sur Formspree (gratuit)
   - Créer `app/contact/page.tsx`

3. **Newsletter**
   - S'inscrire sur Brevo (gratuit)
   - Intégrer le formulaire

## 🎨 Personnalisation

### Modifier les couleurs

Éditez `tailwind.config.js` :

```javascript
colors: {
  primary: {
    500: '#f97316',  // Changez cette couleur
  },
}
```

### Modifier le logo

Éditez `components/Navigation.tsx` :

```tsx
<div className="w-12 h-12 ...">
  CK  // Changez les initiales
</div>
```

### Ajouter votre photo

```tsx
// Dans app/page.tsx, remplacez la section hero
<img src="/images/votre-photo.jpg" alt="Christian Koffi" />
```

## 🔧 Scripts Disponibles

```bash
npm run dev      # Lancer en développement
npm run build    # Build pour production
npm run start    # Lancer en production localement
npm run lint     # Vérifier le code
```

## 🌐 URLs après Déploiement

- **Site principal** : `https://christiankoffi.vercel.app`
- **Dashboard Vercel** : [vercel.com/dashboard](https://vercel.com/dashboard)

## 📱 Domaine Personnalisé (Optionnel)

Quand vous aurez un budget :

1. Acheter un domaine (ex: `christiankoffi.tech`)
2. Dans Vercel Dashboard :
   - Settings > Domains
   - Add Domain
   - Suivre les instructions DNS

## 💡 Astuces

- **Déploiement automatique** : Chaque push sur GitHub = déploiement auto sur Vercel
- **Preview deployments** : Chaque branche = URL de preview
- **Rollback** : Revenir à une version précédente en 1 clic
- **Analytics** : Statistiques de trafic gratuites dans Vercel

## 🐛 Problèmes Courants

### Erreur de build

```bash
# Nettoyer et réinstaller
rm -rf node_modules .next
npm install
npm run build
```

### Port 3000 déjà utilisé

```bash
# Utiliser un autre port
npm run dev -- -p 3001
```

## 📧 Support

Si vous avez des questions :
1. Vérifiez la documentation Next.js : [nextjs.org/docs](https://nextjs.org/docs)
2. Documentation Vercel : [vercel.com/docs](https://vercel.com/docs)
3. Contactez-moi !

## 📄 Licence

© 2026 Christian Koffi. Tous droits réservés.

---

**Fait avec ❤️ en Côte d'Ivoire**
