# 📝 To-Do App

Application de gestion de tâches full-stack construite avec la stack MERN.

##  Fonctionnalités

-  Authentification JWT (Register / Login)
-  CRUD tâches complètes (Ajouter, Modifier, Supprimer, Marquer comme complétée)
-  Filtrage des tâches (Toutes, Actives, Complétées)
-  Upload d'avatar utilisateur
-  Design responsive avec DaisyUI & Tailwind CSS

##  Stack Technique

| Frontend | Backend |
|----------|---------|
| React 18 + Vite | Node.js + Express |
| Tailwind CSS | MongoDB + Mongoose |
| DaisyUI | JWT Auth |
| Lucide React | Multer (uploads) |

##  Captures d'écran

### Page d'inscription
![Register](screenshots/Register.PNG)

### Page de connexion
![Login](screenshots/Login.PNG)

### To-Do List
![Todo List](screenshots/TodoList.PNG)

##  Installation

```bash
# Cloner
git clone https://github.com/bouchraelaili/mern-todo-app.git
cd mern-todo-app

# Backend
cd backend
npm install
# Créer .env avec PORT, MONGO_URI, JWT_SECRET
npm run dev

# Frontend (nouveau terminal)
cd frontend
npm install
npm run dev
