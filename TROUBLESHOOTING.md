# 🔧 Guide de Dépannage Rapide

## ❌ Problème : "Erreur API Groq"

### Solution :

1. **Vérifiez que le fichier `.env.local` existe** à la racine du projet
   
2. **Vérifiez que votre clé API est correcte** dans `.env.local` :
   ```
   GROQ_API_KEY=gsk_VotreCléIci
   ```
   ⚠️ La clé doit commencer par `gsk_`

3. **Redémarrez le serveur** après avoir créé/modifié `.env.local` :
   - Arrêtez le serveur (Ctrl+C)
   - Relancez : `npm run dev`

### Comment obtenir une clé API Groq (2 minutes) :

1. **Allez sur** : https://console.groq.com
2. **Créez un compte** (gratuit, pas de carte bancaire requise)
3. **Cliquez sur "API Keys"** dans le menu de gauche
4. **Créez une nouvelle clé** : "Create API Key"
5. **Copiez la clé** (elle commence par `gsk_`)
6. **Collez-la** dans votre fichier `.env.local`

## ⚠️ Problème : Vulnérabilités npm

### Solution rapide :
```bash
# Supprimez node_modules et package-lock.json
rm -rf node_modules package-lock.json

# Réinstallez avec les dernières versions
npm install
```

## 🔄 Redémarrage complet

Si rien ne fonctionne :

```bash
# 1. Arrêtez le serveur (Ctrl+C)

# 2. Supprimez les caches
rm -rf node_modules .next package-lock.json

# 3. Réinstallez tout
npm install

# 4. Vérifiez .env.local
cat .env.local

# 5. Relancez
npm run dev
```

## ✅ Checklist avant de lancer :

- [ ] Fichier `.env.local` existe à la racine
- [ ] La clé API commence par `gsk_`
- [ ] Le serveur a été redémarré après création du `.env.local`
- [ ] Port 3000 n'est pas utilisé par une autre application

## 📞 Besoin d'aide ?

Vérifiez les logs dans le terminal pour voir le message d'erreur exact.
