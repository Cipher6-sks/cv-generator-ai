# 🎯 CV & Lettre de Motivation IA

Application de génération automatique de CV et lettres de motivation propulsée par l'intelligence artificielle (LLM Llama 3.3 via Groq - 100% gratuit).

## ✨ Fonctionnalités

- 📝 Génération automatique de CV professionnels
- 💌 Création de lettres de motivation personnalisées
- 📄 Export en PDF
- 🎨 Interface moderne et responsive
- 🤖 Propulsé par Llama 3.3 (gratuit via Groq API)
- ⚡ Déploiement gratuit sur Vercel

## 🚀 Installation

### 1. Installer les dépendances

```bash
npm install
```

### 2. Obtenir une clé API Groq (GRATUIT)

1. Aller sur https://console.groq.com
2. Créer un compte (gratuit)
3. Générer une clé API
4. Copier la clé

### 3. Configuration

Créer un fichier `.env.local` à la racine du projet:

```bash
GROQ_API_KEY=votre_clé_api_groq_ici
```

### 4. Lancer l'application

```bash
npm run dev
```

L'application sera accessible sur http://localhost:3000

## 📦 Déploiement sur Vercel (GRATUIT)

### Option 1: Via l'interface Vercel

1. Créer un compte sur https://vercel.com (gratuit)
2. Installer Vercel CLI: `npm i -g vercel`
3. Se connecter: `vercel login`
4. Déployer: `vercel`
5. Ajouter la variable d'environnement:
   - Aller sur le dashboard Vercel
   - Settings → Environment Variables
   - Ajouter `GROQ_API_KEY` avec votre clé

### Option 2: Via GitHub

1. Pusher votre code sur GitHub
2. Connecter votre repo à Vercel
3. Ajouter `GROQ_API_KEY` dans les variables d'environnement
4. Déployer automatiquement

## 🛠️ Technologies

- **Frontend**: Next.js 14 + React + TypeScript
- **Styling**: Tailwind CSS
- **LLM**: Llama 3.3 70B via Groq API (gratuit)
- **PDF**: jsPDF + html2canvas
- **Déploiement**: Vercel (gratuit)

## 📋 Utilisation

1. Remplir le formulaire avec vos informations
2. Cliquer sur "Générer CV" ou "Générer Lettre"
3. Visualiser le résultat dans la prévisualisation
4. Exporter en PDF

## 💡 Limites Gratuites

- **Groq API**: 30 requêtes/minute (largement suffisant)
- **Vercel**: Bande passante et builds illimités pour projets personnels

## 🔧 Structure du Projet

```
cv-generator/
├── app/
│   ├── api/
│   │   ├── generate-cv/route.ts      # API génération CV
│   │   └── generate-lettre/route.ts  # API génération lettre
│   ├── globals.css                    # Styles globaux
│   ├── layout.tsx                     # Layout principal
│   └── page.tsx                       # Page d'accueil
├── public/                            # Assets statiques
├── .env.example                       # Exemple variables env
├── package.json                       # Dépendances
└── README.md                          # Documentation
```

## 📝 License

MIT

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

Créé avec ❤️ et IA
