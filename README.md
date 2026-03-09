# Todo App – Application de gestion de tâches

Ce projet est une application web simple permettant de gérer des tâches (Todo List).  
Elle a été réalisée dans le cadre d’un test technique afin de développer une petite application permettant d’ajouter, afficher et supprimer des tâches via une interface simple.

L'objectif du projet est également d'explorer plusieurs notions importantes du développement web comme la création d'une API backend, l'intégration d'une base de données et certaines bonnes pratiques de sécurité.

---

# Fonctionnalités

L'application permet de :

- Ajouter une tâche
- Afficher la liste des tâches
- Supprimer une tâche
- Gérer les tâches via une API backend
- Enregistrer les données dans une base de données

---

# Technologies utilisées

Ce projet utilise les technologies suivantes :

- Node.js
- Express.js
- MongoDB
- JavaScript
- HTML / CSS

---

# Structure du projet

L'application est organisée de la manière suivante :
todo-app/

app.js
package.json
package-lock.json

models/
Task.js
User.js

routes/
taskRoutes.js
userRoutes.js

controllers/
security.js

public/
index.html
script.js
style.css

---

# Description des dossiers

## models

Ce dossier contient les modèles de données utilisés dans l'application.

- **Task.js** : modèle représentant une tâche
- **User.js** : modèle représentant un utilisateur

Ces modèles permettent de structurer les données enregistrées dans la base de données.

---

## routes

Ce dossier contient les routes de l'API.

Les routes permettent de définir les différentes actions possibles sur l'application :

- récupérer les tâches
- ajouter une tâche
- supprimer une tâche
- gérer les utilisateurs

---

## controllers

Ce dossier contient certains fichiers liés à la logique de sécurité de l'application.

Le fichier **security.js** contient des éléments permettant d'appliquer certaines bonnes pratiques de sécurité dans l'application.

---

## public

Ce dossier contient la partie **front-end** de l'application.

- **index.html** : interface utilisateur
- **script.js** : gestion des interactions avec l'API
- **style.css** : style de l'application

---

# API

L'application expose une API simple.

### Récupérer les tâches

GET /tasks

### Ajouter une tâche

POST /tasks

### Supprimer une tâche

DELETE /tasks/:id

---

# Lancer le projet

1. Installer les dépendances
npm install

2. Lancer le serveur
node app.js
http://localhost:3000

---

# Objectif du projet

Ce projet m'a permis de :

- comprendre le fonctionnement d'une API REST
- apprendre à structurer un projet Node.js
- connecter une application à une base de données
- découvrir certaines pratiques de sécurisation d'application web

---

# Auteur

Amine Tikerouine