# TP 1 : Création d'une application React simple (Composants et Props)
Introduction

Dans ce TP, j’ai réalisé une application simple avec React afin de comprendre le fonctionnement des composants et des props. L’objectif était de créer plusieurs composants réutilisables et de les utiliser dans une application principale.

Création du projet

Pour commencer, j’ai créé un nouveau projet React en utilisant Create React App. J’ai utilisé le terminal pour générer la structure du projet et lancer l’application dans le navigateur.

J’ai exécuté les commandes suivantes :

npx create-react-app tp-react
cd tp-react
npm start

<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-08 225016" src="https://github.com/user-attachments/assets/34bcedb4-667b-4e97-a67a-358d452144d5" />
<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-08 225048" src="https://github.com/user-attachments/assets/9a33535e-47ef-40e3-83ef-2b41f2983e95" />
<img width="1871" height="311" alt="Capture d&#39;écran 2026-03-08 225120" src="https://github.com/user-attachments/assets/cab1c250-24a6-452b-9d65-ac825322a9a7" />
<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-08 225137" src="https://github.com/user-attachments/assets/a2296a7f-93d6-4932-9bd2-749cdf96430f" />
<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-08 225436" src="https://github.com/user-attachments/assets/0d1f1998-615a-4178-9cde-1a78f8d00da0" />

Après cela, l’application s’est ouverte automatiquement dans le navigateur sur l’adresse http://localhost:3000.

<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-08 224904" src="https://github.com/user-attachments/assets/a04acdab-2c0e-476b-ba1b-67ed1222ac7e" />

Création des composants

Ensuite, j’ai créé plusieurs composants dans le dossier src afin de structurer l’application et organiser le code.
Composant HelloWorld

J’ai créé un premier composant appelé HelloWorld qui affiche simplement un message "Hello World". Ce composant m’a permis de comprendre la structure d’un composant React simple.

Composant Greeting

Après cela, j’ai créé un composant Greeting qui utilise les props pour afficher un message personnalisé avec un prénom. Grâce à ce composant, j’ai appris comment transmettre des données d’un composant parent vers un composant enfant.

Composant Profil

Ensuite, j’ai développé le composant Profil qui affiche le nom d’un utilisateur et sa photo. Dans ce composant, j’ai utilisé PropTypes afin de vérifier le type des données reçues dans les props.

<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-08 235840" src="https://github.com/user-attachments/assets/32166187-73d6-487c-bfff-219f429dac1c" />

Composant Voiture

J’ai également créé un composant Voiture qui affiche les informations d’une voiture, notamment la marque, le modèle et la couleur. Ce composant est utilisé plusieurs fois dans l’application avec des données différentes.

Composant ListeCourses

Enfin, j’ai créé un composant ListeCourses qui permet d’afficher une liste d’éléments en utilisant la méthode map() de JavaScript. J’ai utilisé ce composant pour afficher deux listes différentes dans l’application.

<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-09 001455" src="https://github.com/user-attachments/assets/9cde1c21-0b89-49f9-b8e1-73e636fd928e" />
<img width="1920" height="1080" alt="Capture d&#39;écran 2026-03-09 001511" src="https://github.com/user-attachments/assets/59e5a3ce-a0a6-47ba-a592-106a0e77a092" />


Structure du projet

Dans mon projet, les fichiers principaux sont organisés dans le dossier src et les images sont placées dans le dossier public.

Les composants créés sont :

HelloWorld.js

Greeting.js

Profil.js

Voiture.js

ListeCourses.js

Conclusion

Grâce à ce TP, j’ai appris à créer et utiliser des composants dans React, à passer des données avec les props et à organiser une application React en plusieurs fichiers. Ce travail m’a permis de mieux comprendre la structure d’une application React simple.




