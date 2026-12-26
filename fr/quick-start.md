# Démarrage rapide auto-hébergé

Installez Raghim sur votre propre infrastructure en quelques minutes. Vous préférez utiliser l’application hébergée ou connecter un assistant IA ? Consultez [Démarrage rapide de l’API](https://doc.raghim.com/fr/api-quickstart.html) ou [Configuration MCP](https://doc.raghim.com/fr/mcp-setup.html).

Déroulement : Objet de cette page -> Prérequis -> Étapes -> Vérification -> Correctifs courants. Utilisez les commandes exactement telles qu’elles sont présentées pour suivre un parcours testé par copier-coller.

## Prérequis

Assurez-vous que votre système répond aux exigences minimales avant l'installation.

### Exigences Système

- OS : Linux (Ubuntu 20.04+, CentOS 7+)
- RAM : 16 Go minimum, 32 Go ou plus recommandés
- Stockage : 100 Go+ d'espace disque libre
- CPU : 4 cœurs minimum, 8 cœurs recommandés
- GPU / VRAM: GPU NVIDIA avec CUDA pour le modèle de langage, sur cet hôte ou sur un autre serveur de votre réseau. 24 Go+ de VRAM recommandés ; 8 Go minimum pour de petits modèles quantifiés.
- NVIDIA Container Toolkit: Nécessaire quand le GPU est local (permet à Docker d’utiliser le GPU)

### Exigences Logiciels

- Docker : 20.10+
- Docker Compose : 2.0+
- Python : python3 (utilisé par le script de mise à niveau)
- Git : Dernière version

## Installation

Déployez Raghim AI Enterprise avec le paquet de version. Le serveur a besoin d’Internet pendant l’installation pour télécharger les images de conteneurs ; l’application fonctionne ensuite sans.

1

### Télécharger le Package

Après activation de votre licence, téléchargez le dernier paquet sur downloads.raghim.com :

[Télécharger raghim-enterprise-2.0.1.zip](https://downloads.raghim.com/enterprise/raghim-enterprise-2.0.1.zip)

```
# Extract the package
unzip raghim-enterprise-<version>.zip
cd raghim-enterprise-<version>
```

2

### Exécuter l'installateur

Exécutez `install.sh`, qui détecte votre configuration réseau, génère un fichier `.env` avec des secrets et démarre les services.

```
./install.sh
```

Remarque : `install.sh` détecte automatiquement votre configuration réseau et génère un fichier `.env` sécurisé automatiquement — aucune modification manuelle requise pour un déploiement par défaut.

Chargez les poids du modèle : Raghim ne télécharge jamais le modèle de langage. Placez les poids du modèle indiqué dans `VLLM_MODEL` (dans `.env`) dans le volume Docker `vllm_models` avant le démarrage du serveur de modèle. L’installateur indique le nom complet du volume si les poids sont absents.

```
# On a machine with internet access
HF_HOME="$PWD/hf" hf download <your VLLM_MODEL>

# Copy the hf folder to the server, then
docker run --rm -v <vllm_models volume>:/cache -v "$PWD/hf:/src:ro" alpine cp -a /src/. /cache/
./install.sh
```

3

### Vérifier l'Installation

Vérifiez que tous les services fonctionnent correctement.

```
# Run health check
./scripts/health_check.sh
```

## Configuration

Configurez votre système Raghim AI Entreprise pour votre environnement.

### Variables d'Environnement

```
# Essential configuration
JWT_SECRET_KEY=your-secret-key
POSTGRES_PASSWORD=your-secure-password
REDIS_PASSWORD=your-secure-password

# Optional configuration
VLLM_MODEL=<self-hosted-model-default>
FRONTEND_URL=https://<app-domain>
API_URL=https://<api-domain>
```

### Compte administrateur par défaut

Un compte administrateur par défaut est créé automatiquement au premier démarrage. Un mot de passe aléatoire est généré au moment du déploiement et écrit dans votre configuration d'environnement et un fichier de secrets local — ce n'est jamais une valeur fixe par défaut.

```
Username: admin
Password: <generated at deployment time — see your .env / secrets output>
```

Sécurité : Récupérez le mot de passe généré dans la sortie de votre déploiement immédiatement après celui-ci, connectez-vous et définissez votre propre mot de passe. Le système impose un changement de mot de passe à la première connexion et n’accorde aucun accès tant qu’il n’est pas effectué.

## Premiers Pas

Commencez à utiliser votre système Raghim AI Entreprise.

1

### Accéder au Système

Ouvrez votre navigateur et naviguez vers l'URL frontend.

Frontend : `https://<app-domain>`

API : `https://<api-domain>`

2

### Connexion

Utilisez vos identifiants admin pour vous connecter au système.

3

### Téléverser des Documents

Téléversez vos premiers documents pour commencer à construire votre base de connaissances.

- Formats pris en charge : documents bureautiques, tableurs, présentations, Markdown, balisage structuré et fichiers e-mail
- Support OCR pour documents scannés
- Extraction automatique de contenu

4

### Tester les Requêtes IA

Envoyez votre première requête IA pour tester le système.

```
# Example query
"What is the main topic of the uploaded documents?"
```

## Liste de vérification

Exécutez ces vérifications testées par copier-coller après la configuration initiale :

```
# 1) Containers and health
docker compose -f docker-compose/docker-compose.yml --env-file .env ps
curl -s https://<api-domain>/<health-endpoint>

# 2) Model server reachable from the backend
docker compose -f docker-compose/docker-compose.yml --env-file .env exec backend sh -c 'curl -s $VLLM_BASE_URL/v1/models'

# 3) Frontend reachability
curl -I https://<app-domain>
```

## Prochaines Étapes

Explorez les fonctionnalités avancées et les options de personnalisation.

### Configuration Avancée

- Gestion des Utilisateurs : Créer des utilisateurs et assigner des rôles
- Configuration Organisation : Configurer la structure organisationnelle
- Paramètres de Sécurité : Configurer l'authentification et le chiffrement
- Intégration API : Configurer l'accès API pour les applications

### Ressources Supplémentaires

- [Guide de Déploiement](https://doc.raghim.com/fr/deployment-guide.html) - Instructions de déploiement détaillées
- [Guide d'Intégration](https://doc.raghim.com/fr/integration-guide.html) - Intégration API et widget
- [Guide de Sécurité](https://doc.raghim.com/fr/security-guide.html) - Configuration de sécurité et conformité
- [Dépannage](https://doc.raghim.com/fr/troubleshooting.html) - Problèmes courants et solutions

### Support

Besoin d'aide ? Contactez notre équipe de support :

- Email : contact@raghim.com
- Support Technique : Disponible pour les clients Entreprise
- Documentation : Guides et références complets
