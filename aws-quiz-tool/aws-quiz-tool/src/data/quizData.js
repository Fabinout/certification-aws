export const quizData = {
  "Développement avec AWS Services": [
    {
      id: 1,
      question: "Qu'est-ce qu'AWS Lambda?",
      options: [
        "Un service de base de données",
        "Un service de calcul serverless",
        "Un service de stockage",
        "Un service de réseau"
      ],
      correctAnswer: 1,
      explanation: "AWS Lambda est un service de calcul serverless qui exécute du code en réponse à des événements sans gestion de serveurs."
    },
    {
      id: 2,
      question: "Quelle est la différence principale entre SQS Standard et SQS FIFO?",
      options: [
        "Standard est plus rapide, FIFO est plus lent",
        "Standard ne garantit pas l'ordre, FIFO garantit l'ordre",
        "Standard est payant, FIFO est gratuit",
        "Il n'y a pas de différence"
      ],
      correctAnswer: 1,
      explanation: "SQS Standard ne garantit pas l'ordre des messages mais offre un débit illimité, tandis que SQS FIFO garantit l'ordre mais avec un débit limité."
    },
    {
      id: 3,
      question: "Comment optimiser les performances de lecture dans DynamoDB?",
      options: [
        "Utiliser des index secondaires globaux",
        "Augmenter la capacité de lecture provisionnée",
        "Implémenter DAX (DynamoDB Accelerator)",
        "Toutes les réponses ci-dessus"
      ],
      correctAnswer: 3,
      explanation: "Toutes ces méthodes peuvent optimiser les performances de lecture dans DynamoDB selon le cas d'usage."
    }
  ],
  "Sécurité": [
    {
      id: 4,
      question: "Quelle est la meilleure pratique pour stocker des clés API dans une application Lambda?",
      options: [
        "Variables d'environnement en clair",
        "Hardcoder dans le code",
        "AWS Secrets Manager",
        "Fichier de configuration"
      ],
      correctAnswer: 2,
      explanation: "AWS Secrets Manager est la meilleure pratique pour stocker des informations sensibles comme les clés API."
    },
    {
      id: 5,
      question: "Que permet Amazon Cognito User Pools?",
      options: [
        "Gérer l'authentification des utilisateurs",
        "Stocker des fichiers utilisateur",
        "Gérer les permissions IAM",
        "Chiffrer les données"
      ],
      correctAnswer: 0,
      explanation: "Amazon Cognito User Pools permet de gérer l'authentification et l'autorisation des utilisateurs pour vos applications."
    }
  ],
  "Déploiement": [
    {
      id: 6,
      question: "Quelle stratégie de déploiement minimise les risques lors de la mise en production?",
      options: [
        "Big bang deployment",
        "Blue/Green deployment",
        "Rolling deployment",
        "Canary deployment"
      ],
      correctAnswer: 3,
      explanation: "Le déploiement Canary minimise les risques en déployant d'abord sur un petit pourcentage d'utilisateurs."
    },
    {
      id: 7,
      question: "Quel service AWS permet de déployer l'infrastructure as code?",
      options: [
        "CodeCommit",
        "CodeBuild",
        "CloudFormation",
        "CodeDeploy"
      ],
      correctAnswer: 2,
      explanation: "AWS CloudFormation permet de déployer et gérer l'infrastructure AWS en tant que code."
    }
  ],
  "Dépannage et Optimisation": [
    {
      id: 8,
      question: "Comment identifier la cause d'une latence élevée dans une application serverless?",
      options: [
        "CloudWatch Logs uniquement",
        "AWS X-Ray tracing",
        "CloudTrail",
        "AWS Config"
      ],
      correctAnswer: 1,
      explanation: "AWS X-Ray permet de tracer les requêtes à travers les services et d'identifier les goulots d'étranglement."
    },
    {
      id: 9,
      question: "Quel service permet de surveiller les métriques d'une application AWS?",
      options: [
        "CloudTrail",
        "CloudWatch",
        "X-Ray",
        "Config"
      ],
      correctAnswer: 1,
      explanation: "Amazon CloudWatch collecte et surveille les métriques, logs et événements de vos ressources AWS."
    }
  ]
};

export const getDomains = () => Object.keys(quizData);

export const getQuestionsByDomain = (domain) => quizData[domain] || [];

export const getAllQuestions = () => {
  return Object.values(quizData).flat();
};

