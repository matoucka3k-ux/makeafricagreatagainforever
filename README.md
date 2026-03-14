# MAKE AFRICA GREAT AGAIN — Site Web

Site e-commerce statique avec intégration PayPal Business.

## Structure

```
maga-site/
├── index.html        ← page principale
├── style.css         ← styles
├── app.js            ← logique + PayPal
├── images/
│   ├── tee-front.jpg ← photo du t-shirt (à ajouter)
│   └── cap-front.jpg ← photo de la casquette (à ajouter)
└── README.md
```

## ⚙️ Configuration PayPal

1. Connecte-toi sur [developer.paypal.com](https://developer.paypal.com)
2. Va dans **My Apps & Credentials**
3. Passe en mode **Live** (production) ou **Sandbox** (test)
4. Crée ou sélectionne une app → copie le **Client ID**
5. Dans `app.js`, ligne 16, remplace :
   ```js
   const PAYPAL_CLIENT_ID = "YOUR_PAYPAL_CLIENT_ID";
   ```
   par ton vrai Client ID.

## 🖼️ Images produits

Ajoute tes photos dans le dossier `images/` :
- `tee-front.jpg` — photo du t-shirt (ratio 4:5 recommandé)
- `cap-front.jpg` — photo de la casquette (ratio 4:5 recommandé)

## 🚀 Déploiement sur GitHub Pages

1. Crée un repo GitHub (ex: `maga-site`)
2. Upload tous les fichiers à la racine du repo
3. Va dans **Settings → Pages → Source → main branch → / (root)**
4. Le site sera disponible sur `https://ton-pseudo.github.io/maga-site/`

## 🧪 Tester PayPal en sandbox

Pour tester sans vraie transaction :
- Utilise un Client ID Sandbox depuis developer.paypal.com
- Connecte-toi avec un compte PayPal sandbox acheteur

## Notes

- Le site est 100% statique, aucun serveur requis
- Compatible GitHub Pages, Vercel, Netlify
- Paiement entièrement géré côté PayPal (sécurisé)
