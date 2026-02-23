# 🚀 Projet Express + TypeScript — Guide complet

## 🟢 1. Les étapes complètes de création du projet

---

### ✅ Étape 1 : Initialiser le projet Node

```bash
npm init -y
```

> 👉 Crée `package.json` — la carte d'identité du projet : nom, scripts, dépendances.

---

### ✅ Étape 2 : Installer Express

```bash
npm install express
```

> 👉 Express = framework pour créer ton serveur web.

---

### ✅ Étape 3 : Installer TypeScript et les types

```bash
npm install -D typescript ts-node-dev @types/express @types/node
```

| Package | Rôle |
|---|---|
| `typescript` | Le compilateur TS |
| `ts-node-dev` | Exécuter `.ts` sans compiler à la main |
| `@types/express` | Types d'Express |
| `@types/node` | Types de Node.js |

> 💡 Sans `@types/...`, TypeScript serait aveugle 👨‍🦯

---

### ✅ Étape 4 : Créer tsconfig.json

```bash
npx tsc --init
```

> 👉 Génère le fichier magique : `tsconfig.json` — le cerveau de TypeScript.

---

### ✅ Étape 5 : Créer la structure du projet

```
src/
 ├── controllers/
 ├── routes/
 ├── models/
 └── index.ts
```

> 👉 Le dossier `src` permet de séparer le code source (`src`) du code compilé (`dist`).

---

### ✅ Étape 6 : Scripts dans package.json

```json
"scripts": {
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
  "build": "tsc",
  "start": "node dist/index.js"
}
```

| Commande | Action |
|---|---|
| `npm run dev` | Lance le serveur en développement |
| `npm run build` | Compile TS → JS |
| `npm start` | Exécute le JS compilé |

---

## 🟣 2. Comprendre tsconfig.json (ligne par ligne)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true
  }
}
```

---

### 🔹 `"target": "ES2020"`

Définit la version JavaScript générée en sortie.

| Valeur | Usage |
|---|---|
| `ES5` | Compatible vieux navigateurs |
| `ES2020` | Moderne (Node.js récent) ✅ |

---

### 🔹 `"module": "commonjs"`

Définit le système de modules utilisé.

- `commonjs` → `require()` (Node classique) ✅
- `esnext` → `import/export`

> On choisit `commonjs` car Node + `ts-node-dev` = plus stable.

---

### 🔹 `"rootDir": "./src"`

Indique à TypeScript où se trouve le code source.

> TS sait : *"Mon code est dans `src/`"*

---

### 🔹 `"outDir": "./dist"`

Dossier de destination du code compilé JS.

Après `npm run build` :

```
dist/
  index.js
  controllers/
  routes/
```

---

### 🔹 `"strict": true`

Active le mode **professeur sévère** 👨‍🏫 — inclut notamment :

- `noImplicitAny`
- `strictNullChecks`
- `strictFunctionTypes`

```ts
let x;          // ❌ interdit
let x: number;  // ✅
```

---

### 🔹 `"esModuleInterop": true`

Permet d'utiliser la syntaxe d'import classique :

```ts
// ✅ Avec esModuleInterop
import express from "express";

// ❌ Sans esModuleInterop
import * as express from "express";
```

> Sans ça → erreurs bizarres.

---

## 🧩 Options bonus importantes

```json
{
  "compilerOptions": {
    "noImplicitAny": true,
    "strictNullChecks": true,
    "resolveJsonModule": true,
    "skipLibCheck": true
  }
}
```

| Option | Description |
|---|---|
| `noImplicitAny` | Interdit les variables sans type explicite |
| `strictNullChecks` | Force à vérifier `null` et `undefined` |
| `resolveJsonModule` | Permet d'importer des fichiers `.json` |
| `skipLibCheck` | Ignore les erreurs dans `node_modules` (plus rapide) |

---

## 🎯 Pourquoi TypeScript est puissant ?

TypeScript te permet de définir :

- **Types** et **interfaces**
- **Fonctions typées**
- **Objets contrôlés**
- **Classes**, **enums**, **generics**

```ts
function add(a: number, b: number): number {
  return a + b;
}

add("5", 3); // ❌ Erreur à la compilation
add(5, 3);   // ✅
```

---

## 🧠 Résumé pédagogique

| Étape | Action |
|---|---|
| 1️⃣ | `npm init` |
| 2️⃣ | Installer Express |
| 3️⃣ | Installer TypeScript + types |
| 4️⃣ | Configurer `tsconfig.json` |
| 5️⃣ | Créer la structure `src/` |
| 6️⃣ | Ajouter les scripts |
| 7️⃣ | Coder 💻 |
| 8️⃣ | `npm run dev` |
| 9️⃣ | `npm run build` |
| 🔟 | `npm start` |

> 🎮 Et `tsconfig.json` = **les règles du jeu**