# AWS Developer Associate Quiz Tool

Cette application est un outil de quiz interactif conçu pour vous aider à préparer la certification AWS Certified Developer - Associate (DVA-C02). Elle propose des questions par domaine et un quiz complet, avec des explications détaillées pour chaque réponse.

## Comment utiliser l'application

Pour lancer l'application, suivez les étapes ci-dessous :

1.  **Naviguer vers le répertoire de l'application**:
    ```bash
    cd aws-quiz-tool
    ```

2.  **Installer les dépendances**:
    Assurez-vous d'avoir `pnpm` installé. Si ce n'est pas le cas, vous pouvez l'installer via `npm`:
    ```bash
    npm install -g pnpm
    ```
    Ensuite, installez les dépendances du projet :
    ```bash
    pnpm install
    ```

3.  **Lancer le serveur de développement**:
    ```bash
    pnpm run dev --host
    ```
    Cela démarrera l'application sur `http://localhost:5173/` (ou une autre adresse si le port est déjà utilisé). Vous pouvez accéder à l'application via votre navigateur web.

## Structure du projet

-   `src/data/quizData.js`: Contient les questions du quiz, organisées par domaine.
-   `src/components/QuizApp.jsx`: Le composant React principal de l'application de quiz.
-   `src/App.jsx`: Le point d'entrée de l'application React.
-   `public/`: Contient les assets statiques.
-   `package.json`: Fichier de configuration du projet et des dépendances.

## Fonctionnalités

-   Quiz par domaine spécifique (Développement, Sécurité, Déploiement, Dépannage et Optimisation)
-   Quiz complet couvrant tous les domaines
-   Questions à choix multiples
-   Explications détaillées pour chaque réponse
-   Suivi du score et pourcentage de réussite
-   Interface utilisateur intuitive et réactive

## Personnalisation

Vous pouvez ajouter ou modifier les questions du quiz en éditant le fichier `src/data/quizData.js`.

N'hésitez pas à explorer le code source pour comprendre comment l'application fonctionne et l'adapter à vos besoins spécifiques.


