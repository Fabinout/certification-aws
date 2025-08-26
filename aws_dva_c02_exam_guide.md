# AWS Certified Developer - Associate (DVA-C02) Exam Guide

## Introduction
L'examen AWS Certified Developer - Associate (DVA-C02) est destiné aux personnes qui occupent un rôle de développeur. L'examen valide la capacité d'un candidat à démontrer sa maîtrise du développement, des tests, du déploiement et du débogage des applications basées sur le cloud AWS.

L'examen valide également la capacité d'un candidat à accomplir les tâches suivantes :
* Développer et optimiser des applications sur AWS.
* Empaqueter et déployer en utilisant des flux de travail d'intégration continue et de livraison continue (CI/CD).
* Sécuriser le code et les données de l'application.
* Identifier et résoudre les problèmes d'application.

## Description du candidat cible
Le candidat cible doit avoir 1 an ou plus d'expérience pratique dans le développement et la maintenance d'applications utilisant les services AWS.

## Connaissances générales en informatique recommandées
Le candidat cible doit posséder les connaissances générales en informatique suivantes :
* Maîtrise d'au moins un langage de programmation de haut niveau.
* Compréhension de la gestion du cycle de vie des applications.
* Compréhension de base des applications axées sur le cloud pour écrire du code.
* Capacité à développer des applications fonctionnelles.
* Expérience dans l'utilisation des outils de développement.

## Connaissances AWS recommandées
Le candidat cible doit être capable d'accomplir les tâches suivantes :
* Développer et sécuriser des applications en utilisant les API de service AWS, l'interface de ligne de commande AWS (AWS CLI) et les SDK.
* Utiliser un pipeline CI/CD pour déployer des applications sur AWS.

## Tâches professionnelles hors du champ d'application pour le candidat cible
La liste suivante contient les tâches professionnelles que le candidat cible n'est pas censé être capable d'effectuer. Cette liste n'est pas exhaustive. Ces tâches sont hors du champ d'application de l'examen :
* Concevoir des architectures (par exemple, systèmes distribués, microservices, schémas de base de données et modélisation).
* Concevoir et créer des pipelines CI/CD.
* Administrer les utilisateurs et les groupes IAM.
* Administrer les serveurs et les systèmes d'exploitation.
* Concevoir l'infrastructure réseau AWS (par exemple, Amazon Virtual Private Cloud [Amazon VPC], AWS Direct Connect).

## Contenu de l'examen

### Types de réponses
Il existe deux types de questions à l'examen :
* Choix multiples : Une réponse correcte et trois réponses incorrectes (distracteurs).
* Réponses multiples : Deux réponses correctes ou plus parmi cinq options de réponse ou plus.

Les questions sans réponse sont considérées comme incorrectes ; il n'y a pas de pénalité pour les suppositions. L'examen comprend 50 questions qui affectent votre score.

### Contenu non noté
L'examen comprend 15 questions non notées qui n'affectent pas votre score. AWS recueille des informations sur les performances de ces questions non notées pour les évaluer en vue d'une utilisation future en tant que questions notées. Ces questions non notées ne sont pas identifiées à l'examen.

### Résultats de l'examen
L'examen AWS Certified Developer - Associate (DVA-C02) a une désignation de réussite ou d'échec. L'examen est noté par rapport à une norme minimale établie par des professionnels AWS qui suivent les meilleures pratiques et directives de l'industrie de la certification.

Vos résultats pour l'examen sont rapportés sous forme de score pondéré de 100 à 1 000. Le score minimum de réussite est de 720. Votre score indique vos performances globales à l'examen et si vous avez réussi. Les modèles de notation pondérée aident à égaliser les scores sur plusieurs formes d'examen qui peuvent avoir des niveaux de difficulté légèrement différents.

Votre rapport de score peut contenir un tableau de classifications de vos performances à chaque niveau de section. L'examen utilise un modèle de notation compensatoire, ce qui signifie que vous n'avez pas besoin d'obtenir un score de réussite dans chaque section. Vous n'avez besoin de réussir que l'examen global.

Chaque section de l'examen a une pondération spécifique, de sorte que certaines sections ont plus de questions que d'autres. Le tableau des classifications contient des informations générales qui mettent en évidence vos forces et vos faiblesses. Soyez prudent lorsque vous interprétez les commentaires au niveau de la section.

### Plan du contenu
Ce guide d'examen comprend les pondérations, les domaines de contenu et les tâches pour l'examen. Ce guide ne fournit pas une liste exhaustive du contenu de l'examen. Cependant, un contexte supplémentaire pour chaque tâche est disponible pour vous aider à vous préparer à l'examen.

L'examen a les domaines de contenu et les pondérations suivants :
* **Domaine de contenu 1 : Développement avec les services AWS (32 % du contenu noté)**
* **Domaine de contenu 2 : Sécurité (26 % du contenu noté)**
* **Domaine de contenu 3 : Déploiement (24 % du contenu noté)**
* **Domaine de contenu 4 : Dépannage et optimisation (18 % du contenu noté)**

## Domaine de contenu 1 : Développement avec les services AWS

### Tâche 1 : Développer du code pour les applications hébergées sur AWS.

**Connaissances de :**
* Modèles architecturaux (par exemple, événementiel, microservices, monolithique, chorégraphie, orchestration, fanout)
* Idempotence
* Différences entre les concepts avec état et sans état
* Différences entre les composants fortement couplés et faiblement couplés
* Modèles de conception tolérants aux pannes (par exemple, tentatives avec backoff exponentiel et jitter, files d'attente de lettres mortes)
* Différences entre les modèles synchrones et asynchrones

**Compétences en :**
* Création d'applications tolérantes aux pannes et résilientes dans un langage de programmation (par exemple, Java, C#, Python, JavaScript, TypeScript, Go)
* Création, extension et maintenance d'API (par exemple, transformations de réponse/requête, application de règles de validation, remplacement de codes d'état)
* Écriture et exécution de tests unitaires dans des environnements de développement (par exemple, en utilisant AWS Serverless Application Model [AWS SAM])
* Écriture de code pour utiliser les services de messagerie
* Écriture de code qui interagit avec les services AWS en utilisant les API et les SDK AWS
* Gestion du streaming de données en utilisant les services AWS

### Tâche 2 : Développer du code pour AWS Lambda.

**Connaissances de :**
* Mappage de source d'événements
* Applications sans état
* Tests unitaires
* Architecture événementielle
* Scalabilité
* L'accès aux ressources privées dans les VPC à partir du code Lambda

**Compétences en :**
* Configuration des fonctions Lambda en définissant des variables d'environnement et des paramètres (par exemple, mémoire, concurrence, délai d'attente, exécution, gestionnaire, couches, extensions, déclencheurs, destinations)
* Gestion du cycle de vie des événements et des erreurs en utilisant le code (par exemple, destinations Lambda, files d'attente de lettres mortes)
* Écriture et exécution de code de test en utilisant les services et outils AWS
* Intégration des fonctions Lambda avec les services AWS
* Optimisation des fonctions Lambda pour des performances optimales

### Tâche 3 : Utiliser les magasins de données dans le développement d'applications.

**Connaissances de :**
* Bases de données relationnelles et non relationnelles
* Opérations de création, lecture, mise à jour et suppression (CRUD)
* Clés de partition à haute cardinalité pour un accès équilibré aux partitions
* Options de stockage cloud (par exemple, fichier, objet, bases de données)
* Modèles de cohérence des bases de données (par exemple, fortement cohérent, éventuellement cohérent)
* Différences entre les opérations de requête et de balayage
* Clés et indexation Amazon DynamoDB
* Stratégies de mise en cache (par exemple, write-through, read-through, lazy loading, TTL)
* Niveaux et gestion du cycle de vie d'Amazon Simple Storage Service (Amazon S3)
* Différences entre les modèles de stockage de données éphémères et persistants

**Compétences en :**
* Sérialisation et désérialisation des données pour assurer la persistance dans un magasin de données
* Utilisation, gestion et maintenance des magasins de données
* Gestion des cycles de vie des données
* Utilisation des services de mise en cache des données

## Domaine de contenu 2 : Sécurité

### Tâche 1 : Implémenter l'authentification et/ou l'autorisation pour les applications et les services AWS.

**Connaissances de :**
* Fédération d'identité (par exemple, Security Assertion Markup Language [SAML], OpenID Connect [OIDC], Amazon Cognito)
* Jetons de porteur (par exemple, JSON Web Token [JWT], OAuth, AWS Security Token Service [AWS STS])
* La comparaison des pools d'utilisateurs et des pools d'identité dans Amazon Cognito
* Politiques basées sur les ressources, politiques de service et politiques de principal
* Contrôle d'accès basé sur les rôles (RBAC)
* Autorisation d'application qui utilise les ACL
* Le principe du moindre privilège
* Différences entre les politiques gérées par AWS et les politiques gérées par le client
* Gestion des identités et des accès

**Compétences en :**
* Utilisation d'un fournisseur d'identité pour implémenter l'accès fédéré (par exemple, Amazon Cognito, AWS Identity and Access Management [IAM])
* Sécurisation des applications en utilisant des jetons de porteur
* Configuration de l'accès programmatique à AWS
* Effectuer des appels authentifiés aux services AWS
* Assumer un rôle IAM
* Définir les autorisations pour les principaux

### Tâche 2 : Implémenter le chiffrement en utilisant les services AWS.

**Connaissances de :**
* Chiffrement au repos et en transit
* Gestion des certificats (par exemple, AWS Private Certificate Authority)
* Protection des clés (par exemple, rotation des clés)
* Différences entre le chiffrement côté client et le chiffrement côté serveur
* Différences entre les clés AWS Key Management Service (AWS KMS) gérées par AWS et gérées par le client

**Compétences en :**
* Utilisation de clés de chiffrement pour chiffrer ou déchiffrer des données
* Génération de certificats et de clés SSH à des fins de développement
* Utilisation du chiffrement au-delà des limites des comptes
* Activation et désactivation de la rotation des clés

### Tâche 3 : Gérer les données sensibles dans le code de l'application.

**Connaissances de :**
* Classification des données (par exemple, informations personnellement identifiables [PII], informations de santé protégées [PHI])
* Variables d'environnement
* Gestion des secrets (par exemple, AWS Secrets Manager, AWS Systems Manager Parameter Store)
* Gestion sécurisée des identifiants

**Compétences en :**
* Chiffrement des variables d'environnement qui contiennent des données sensibles
* Utilisation des services de gestion des secrets pour sécuriser les données sensibles
* Assainissement des données sensibles

## Domaine de contenu 3 : Déploiement

### Tâche 1 : Préparer les artefacts d'application à déployer sur AWS.

**Connaissances de :**
* Façons d'accéder aux données de configuration d'application (par exemple, AWS AppConfig, Secrets Manager, Parameter Store)
* Options d'empaquetage, de couches et de configuration de déploiement Lambda
* Outils de contrôle de version basés sur Git (par exemple, Git)
* Images de conteneurs

**Compétences en :**
* Gestion des dépendances du module de code (par exemple, variables d'environnement, fichiers de configuration, images de conteneurs) au sein du package
* Organisation des fichiers et d'une structure de répertoires pour le déploiement d'applications
* Utilisation des référentiels de code dans les environnements de déploiement
* Application des exigences d'application pour les ressources (par exemple, mémoire, cœurs)

### Tâche 2 : Tester les applications dans les environnements de développement.

**Connaissances de :**
* Fonctionnalités des services AWS qui effectuent le déploiement d'applications
* Tests d'intégration qui utilisent des points de terminaison fictifs
* Versions et alias Lambda

**Compétences en :**
* Test du code déployé en utilisant les services et outils AWS
* Réalisation d'une intégration fictive pour les API et résolution des dépendances d'intégration
* Test des applications en utilisant des points de terminaison de développement (par exemple, configuration des étapes dans Amazon API Gateway)
* Déploiement des mises à jour de la pile d'applications vers des environnements existants (par exemple, déploiement d'un modèle AWS SAM vers un environnement de staging différent)

### Tâche 3 : Automatiser les tests de déploiement.

**Connaissances de :**
* Étapes d'API Gateway
* Branches et actions dans le flux de travail d'intégration continue et de livraison continue (CI/CD)
* Tests logiciels automatisés (par exemple, tests unitaires, tests fictifs)

**Compétences en :**
* Création d'événements de test d'application (par exemple, charges utiles JSON pour tester Lambda, API Gateway, ressources AWS SAM)
* Déploiement de ressources API vers divers environnements
* Création d'environnements d'application qui utilisent des versions approuvées pour les tests d'intégration (par exemple, alias Lambda, balises d'image de conteneur, branches AWS Amplify, environnements AWS Copilot)
* Implémentation et déploiement de modèles d'infrastructure en tant que code (IaC) (par exemple, modèles AWS SAM, modèles AWS CloudFormation)
* Gestion des environnements dans les services AWS individuels (par exemple, différenciation entre le développement, les tests et la production dans API Gateway)

### Tâche 4 : Déployer du code en utilisant les services CI/CD AWS.

**Connaissances de :**
* Outils de contrôle de version basés sur Git (par exemple, Git)
* Approbations manuelles et automatisées dans AWS CodePipeline
* Accès aux configurations d'application depuis AWS AppConfig et Secrets Manager
* Flux de travail CI/CD qui utilisent les services AWS
* Déploiement d'applications qui utilisent les services et outils AWS (par exemple, CloudFormation, AWS Cloud Development Kit [AWS CDK], AWS SAM, AWS CodeArtifact, AWS Copilot, Amplify, Lambda)
* Options d'empaquetage de déploiement Lambda
* Étapes d'API Gateway et domaines personnalisés
* Stratégies de déploiement (par exemple, canary, bleu/vert, rolling)

**Compétences en :**
* Mise à jour des modèles IaC existants (par exemple, modèles AWS SAM, modèles CloudFormation)
* Gestion des environnements d'application en utilisant les services AWS
* Déploiement d'une version d'application en utilisant des stratégies de déploiement
* Committing de code vers un référentiel pour invoquer des actions de construction, de test et de déploiement
* Utilisation de flux de travail orchestrés pour déployer du code vers différents environnements
* Réalisation de rollbacks d'application en utilisant des stratégies de déploiement existantes
* Utilisation d'étiquettes et de branches pour la gestion des versions et des releases
* Utilisation des configurations d'exécution existantes pour créer des déploiements dynamiques (par exemple, utilisation de variables de staging d'API Gateway dans les fonctions Lambda)

## Domaine de contenu 4 : Dépannage et optimisation

### Tâche 1 : Aider à une analyse des causes profondes.

**Connaissances de :**
* Systèmes de journalisation et de surveillance
* Langages pour les requêtes de journaux (par exemple, Amazon CloudWatch Logs Insights)
* Visualisations de données
* Outils d'analyse de code
* Codes d'erreur HTTP courants
* Exceptions courantes générées par les SDK
* Cartes de service dans AWS X-Ray

**Compétences en :**
* Débogage du code pour identifier les défauts
* Interprétation des métriques, journaux et traces d'application
* Interrogation des journaux pour trouver des données pertinentes
* Implémentation de métriques personnalisées (par exemple, format de métrique intégré CloudWatch [EMF])
* Examen de la santé de l'application en utilisant des tableaux de bord et des informations
* Dépannage des échecs de déploiement en utilisant les journaux de sortie de service

### Tâche 2 : Instrumenter le code pour l'observabilité.

**Connaissances de :**
* Traçage distribué
* Différences entre la journalisation, la surveillance et l'observabilité
* Journalisation structurée
* Métriques d'
(Content truncated due to size limit. Use page ranges or line ranges to read remaining content)