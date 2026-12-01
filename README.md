# Projet Docker et Kubernetes

## Membres de l'equipe
- Tasnim Majdouba
- Maha Achek

## Sujet
Conteneurisation et orchestration locale d'une application avec Docker et Kubernetes.

## Description
Application de gestion des etudiants basee sur trois services :
- Frontend : React et Vite
- Backend : Node.js et Express
- Base de donnees : MongoDB

## Technologies
- Docker et Docker Compose
- Kubernetes et Minikube
- MongoDB
- React, Node.js et Express

## Fonctionnalites
- Ajouter, consulter, modifier et supprimer des etudiants (CRUD).
- Rechercher des etudiants.
- Persistance des donnees avec PersistentVolumeClaim.
- Mise a l'echelle automatique du Backend avec HPA.

## Execution avec Docker Compose

1. Installer Docker Desktop.
2. Copier le fichier d'exemple :
   `Copy-Item backend/.env.example backend/.env`
3. Lancer :
   `docker compose up -d --build`
4. Frontend : http://localhost:8080
5. Backend : http://localhost:5002

## Kubernetes
Les fichiers de configuration Kubernetes sont dans le dossier `k8s/`.
Le deploiement local utilise Minikube.

## Captures d'ecran
Disponibles dans `rapport/captures/`.

## Demonstration video

- Video 1 : https://drive.google.com/file/d/1I9z5w6y4YmCfb0QSjcMFS7x4nyOLkPD7/view?usp=drive_link
- Video 2 : https://drive.google.com/file/d/1KBciCDpboOhKuEQrAzJGNo6a6ZXaaUT_/view?usp=drive_link
## Securite
Les fichiers contenant des informations sensibles ne sont pas inclus dans ce depot.
