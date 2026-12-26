# Guide de Déploiement

Guide entreprise de déploiement de la plateforme d’agents IA Raghim AI

Parcours de déploiement : Choisir le mode de déploiement -> Configurer l’environnement -> Déployer -> Vérifier l’état -> Appliquer la procédure de retour arrière ou de correction.

## Prérequis

### Exigences Système

- Système d’exploitation : Linux 64 bits avec Docker (une version récente d’Ubuntu ou de Debian est recommandée)
- RAM : 16 Go minimum, 32 Go ou plus recommandés
- Stockage : 100 Go+ d'espace disque libre (images de l'application environ 30 Go ; l'image vLLM et les poids du modèle, 8 à 50 Go selon le modèle, en plus)
- Processeur : 4 cœurs minimum, 8 cœurs recommandés
- GPU / VRAM : GPU NVIDIA compatible CUDA pour le modèle de langage, sur cet hôte ou sur un autre serveur de votre réseau. 24 Go de VRAM ou plus recommandés ; 8 Go minimum pour les petits modèles quantifiés. Raghim exécute des modèles ouverts sur votre propre serveur vLLM ; il n’utilise pas de fournisseurs de modèles dans le cloud.

### Exigences Logiciels

- Docker : 20.10+
- Docker Compose : 2.0+
- Outils : bash, openssl, curl et python3 (utilisés par les scripts d’installation et de mise à niveau)
- Accès au registre : l’hôte doit pouvoir joindre Docker Hub pour télécharger les images à l’installation et à la mise à niveau

## Architecture du Système

Comprendre l'architecture du système Raghim AI Entreprise pour un déploiement optimal.

#### Couche d'Accès Externe

• Chiffrement HTTPS/TLS

• Limitation du débit

• Pare-feu (votre infrastructure)

• Configuration CORS

• Restrictions de domaine des widgets

• Analyse antivirus des fichiers téléversés

#### Authentification et Autorisation

• Authentification par jeton JWT

• Authentification multi-facteurs (MFA)

• Authentification unique (SSO)

• Contrôle d'accès basé sur les rôles (RBAC)

• Reconnaissance et confiance des appareils

• Gestion de session

#### Couche de Sécurité Applicative

• Validation et assainissement des entrées

• Détection avancée des menaces

• Détection de lutte de l'IA

• Surveillance des activités suspectes

• Stockage chiffré des identifiants

• Protection contre l'injection de prompt

• Détection et masquage des données personnelles

• Traitement de documents bancaires

#### Couche de Protection des Données

• Stockage chiffré des secrets

• Politiques de sécurité de base de données

• Isolation des données multi-locataires

• Sauvegarde et restauration automatisées

• Journal d’audit signé

• Politiques de rétention des données

• Contrôles d’appui à vos travaux de conformité

• Surveillance des événements de sécurité

#### Appui à la conformité

Des contrôles qui appuient votre programme de conformité. Aucune certification n’est revendiquée.

### Aperçu de l'Architecture

- Couche frontend : Application React avec proxy Nginx
- Couche backend : Application Python basée sur FastAPI
- Couche base de données : PostgreSQL + Redis + pgvector
- Couche IA : modèles ouverts servis par vLLM sur votre propre GPU
- Couche de sécurité : Sécurité à plusieurs niveaux avec chiffrement et contrôles d’accès

## Déploiement du pack

Un pack de déploiement autonome — une configuration Docker Compose et un petit ensemble de scripts d'installation/exploitation.

1

### Télécharger le Package

Après activation de votre licence, téléchargez le dernier paquet sur downloads.raghim.com :

[Télécharger raghim-enterprise-2.0.1.zip](https://downloads.raghim.com/enterprise/raghim-enterprise-2.0.1.zip)

```
# Extract the package
unzip raghim-enterprise-2.0.1.zip
cd raghim-enterprise-2.0.1
```

2

### Charger les poids du modèle (serveurs avec GPU)

Le programme d’installation ne télécharge jamais de modèle, et le serveur de modèles ne démarre pas sans eux. Créez d’abord `.env`, vérifiez-y `VLLM_MODEL`, puis copiez ce modèle au format du cache Hugging Face dans le volume `vllm_models`. Faites de même pour `VLLM_TRAINING_MODEL` si vous entraînez des modèles. Le modèle d’embedding est déjà intégré à l’image applicative.

```
./install.sh --write-env-only          # writes .env, starts nothing
grep -E '^VLLM_(TRAINING_)?MODEL=' .env

# On a machine with internet access (Hugging Face CLI)
HF_HOME=./hf hf download <value-of-VLLM_MODEL>

# On the server, after copying the ./hf folder there
docker volume create docker-compose_vllm_models
docker run --rm -v docker-compose_vllm_models:/cache -v "$PWD/hf:/src:ro" alpine cp -a /src/hub /cache/
```

Si votre modèle ne renvoie pas de texte de raisonnement séparé, définissez `VLLM_REASONING_PARSER=` (vide) dans `.env`, sinon les réponses sont vides.

3

### Exécuter l'installateur

Exécutez `install.sh`, qui détecte automatiquement votre configuration réseau, génère un `.env` sécurisé avec des secrets générés, télécharge les images de conteneurs requises et démarre la pile.

```
./install.sh
```

Remarque : Au premier lancement, vous serez invité à vérifier la configuration d'environnement générée avant le démarrage de la pile.

4

### Déploiement automatisé / CI

Pour les environnements CI/CD ou non surveillés, définissez votre configuration via des variables d'environnement avant l'exécution — le même script ignore les invites interactives lorsqu'il détecte un shell non interactif.

```
# Automated deployment (non-interactive)
./install.sh
```

Avertissement : Le déploiement non interactif génère tout de même des secrets aléatoires forts, mais vérifiez le fichier .env résultant avant d'exposer le déploiement au trafic de production.

## Mise à niveau

Sauvegardez la base de données, puis lancez le script de mise à niveau depuis le dossier de la version avec la version voulue. Il télécharge les nouvelles images, redémarre la pile et attend le backend ; les migrations de base de données s’exécutent au démarrage.

```
./scripts/backup_now.sh
./upgrade.sh <version>
```

## Licence et activation

Un nouveau déploiement démarre avec un essai d'évaluation limité dans le temps ; une licence déjà activée qui expire bénéficie d'une période de grâce de renouvellement distincte. L'application nécessite une licence activée une fois la fenêtre d'essai ou de grâce écoulée.

### Fonctionnement

- Un déploiement tout neuf, jamais activé, fonctionne avec un court essai d'évaluation sans configuration requise — une fois celui-ci terminé sans licence activée, l'application nécessite une activation pour continuer à traiter les requêtes.
- Un déploiement déjà activé dont la licence a expiré bénéficie d'une courte période de grâce de renouvellement distincte, et non d'un nouvel essai.
- L'activation fonctionne dans des environnements entièrement hors ligne / isolés : le déploiement génère une demande d'activation spécifique au système, que vous échangez contre un fichier de licence signé — aucune connexion internet persistante n'est requise pour le fonctionnement continu.

### Obtenir une licence

Activez ou achetez une licence sur [raghim.com](https://www.raghim.com/login), ou contactez [sales@raghim.com](mailto:sales@raghim.com). Le tableau de bord administrateur affiche à tout moment l’état de votre licence et le temps d’essai ou de grâce restant.

## Réseau et connecteurs

La version auto-hébergée ne nécessite aucune connexion à Internet en fonctionnement. L’installation et la mise à niveau nécessitent l’accès à Docker Hub pour télécharger les images, et sur les serveurs GPU utilisant apt, le programme peut installer le NVIDIA Container Toolkit. L’application fonctionne sur un réseau Docker interne sans route vers l’extérieur, et le code refuse aussi les adresses externes.

- Pendant l'installation, l'installateur demande si l'application doit joindre d'autres systèmes (connecteurs, pages web publiques, ou services de votre réseau comme une base de données, un serveur mail, le SSO ou un serveur GPU séparé). La réponse est enregistrée dans EGRESS_NETWORK du fichier .env.
- Les connecteurs (Google, Microsoft, Slack, WhatsApp) sont désactivés par défaut. Un administrateur de l'organisation active chacun dans les paramètres de sécurité et choisit s'il est visible par tous les membres ou seulement par les administrateurs. Ils utilisent les clés d'application de votre organisation, jamais celles de Raghim.
- L'accès au web public (import de pages web et de sitemaps publics, envoi de webhooks vers des adresses publiques) est un interrupteur séparé, désactivé par défaut. Chaque changement de ces interrupteurs est enregistré dans le journal d'audit.
- Par défaut, HTTPS utilise un certificat créé sur votre serveur (TLS_MODE=internal). Utilisez TLS_MODE=custom pour votre propre certificat, ou TLS_MODE=auto pour Let’s Encrypt si le serveur est joignable depuis internet.

## Déploiement Cloud

Déployez sur des plateformes cloud avec support GPU externe pour des performances accrues.

### Déploiement GPU auto-hébergé

1

#### Provisionner un hôte équipé d'un GPU

- Toute machine équipée d'un GPU NVIDIA — matériel local ou instance GPU cloud louée — exécutant le pack de déploiement standard
- Choisissez une image Linux récente avec le runtime NVIDIA Docker installé
- Configurez l'accès par clé SSH

2

#### Démarrer le service d'inférence auto-hébergé

`./install.sh` détecte un GPU NVIDIA et démarre le serveur de modèles, une fois les poids chargés. Pour le démarrer manuellement :

```
# Start the stack with the GPU profile
docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.gpu.yml --env-file .env --profile gpu up -d
# When EGRESS_NETWORK=true, also add:
#   -f docker-compose/docker-compose.connectors.yml
```

## Configuration

Configurez votre déploiement à l'aide de variables d'environnement et de fichiers de configuration.

### Variables d'Environnement

|  Variable |  Description |  Valeur par défaut |
| --- | --- | --- |
|  `JWT_SECRET_KEY` |  Secret JWT pour l'authentification |  Généré |
|  `POSTGRES_PASSWORD` |  Mot de passe de la base de données |  Généré |
|  `REDIS_PASSWORD` |  Mot de passe du cache Redis |  Généré |
|  `GPU_ENABLED` |  Activer l'accélération GPU |  selon la détection du GPU |
|  `FRONTEND_URL` |  URL d'accès Frontend |  `https://<app-domain>` |
|  `API_URL` |  URL de l'API Backend |  `https://<api-domain>` |
|  `WIDGET_DOMAINS` |  Domaines d'intégration du widget |  Vide |

### Configuration des Modèles

```
# Models (override in .env)
# The embedding model is bundled in the image and loaded offline
VLLM_MODEL=<model-name>   # the installer writes a default; weights must be loaded first
# The bundled vllm container, or a vLLM server elsewhere on your network (needs EGRESS_NETWORK=true)
VLLM_BASE_URL=http://vllm:8000

# Model server tuning
VLLM_MAX_MODEL_LEN=12288
VLLM_GPU_MEMORY_UTILIZATION=0.90
```

## Commandes Compose manuelles

Installez avec `./install.sh`. Au quotidien, lancez ces commandes depuis le dossier de la version. Sur un serveur GPU, ajoutez `-f docker-compose/docker-compose.gpu.yml --profile gpu` ; si `EGRESS_NETWORK=true`, ajoutez `-f docker-compose/docker-compose.connectors.yml` à toute commande `up`.

```
# Start or update the stack
docker compose -f docker-compose/docker-compose.yml --env-file .env up -d

# Check services
docker compose -f docker-compose/docker-compose.yml --env-file .env ps
curl -sk https://<app-domain>/api/health

# Follow backend logs
docker compose -f docker-compose/docker-compose.yml --env-file .env logs -f backend
```

## Services facultatifs et intégrés

### Pile de supervision

Le paquet de déploiement comprend une pile de supervision facultative (Prometheus, Grafana et exportateurs de métriques) activable via un profil Docker Compose. Ces services sont désactivés par défaut afin d’économiser les ressources sur les petits déploiements.

```
# Enable monitoring stack (Prometheus + Grafana + exporters)
docker compose -f docker-compose/docker-compose.yml --env-file .env --profile monitoring up -d

# Check monitoring services
docker ps | grep -E "raghim-prometheus|raghim-grafana"
```

Remarque sur les ressources : La pile de supervision ajoute environ 2 à 4 Go de RAM. Vérifiez que votre hôte dispose d’une capacité suffisante avant de l’activer.

### Connecteurs

Les connecteurs s’exécutent dans le backend ; il n’y a pas de conteneurs de connecteurs séparés. Les réglages se font dans l’application. En cas d’échec d’un connecteur, consultez les journaux du backend et du worker.

```
docker compose -f docker-compose/docker-compose.yml --env-file .env logs --tail=50 backend worker
```

## Vérification du Déploiement

Vérifiez que votre déploiement fonctionne correctement en utilisant les contrôles d'état fournis.

### Contrôle d'État

```
# Run comprehensive health check
./scripts/health_check.sh
```

Ceci vérifiera tous les services et fournira des informations d'état.

### État des Services

```
# Check running containers
docker compose -f docker-compose/docker-compose.yml --env-file .env ps

# View service logs
docker compose -f docker-compose/docker-compose.yml --env-file .env logs -f
```

### URLs d'Accès

Frontend : `https://<app-domain>`

API Backend : `https://<api-domain>`

Contrôle d’état : `https://<api-domain>/api/health`

État du worker : `docker logs raghim-worker`

## Problèmes Courants

### Connexion Refusée

Symptômes : "Ce site est inaccessible" ou "ERR_CONNECTION_REFUSED"

#### Solutions :

- Vérifiez si les conteneurs sont en cours d'exécution :
- Vérifiez les paramètres du pare-feu (ports 80, 443)
- Utilisez l'IP externe pour les déploiements VM
- Testez depuis le serveur :

### GPU Non Détecté

Symptômes : Réponses IA lentes, GPU non utilisé

#### Solutions :

- Installez le runtime NVIDIA Docker
- Vérifiez `VLLM_BASE_URL` dans .env et que le conteneur vLLM tourne
- Vérifiez l'installation CUDA
- Vérifiez la disponibilité du GPU : nvidia-smi

### Problèmes de Mémoire

Symptômes : Erreurs de mémoire insuffisante, performances lentes

#### Solutions :

- Augmentez la RAM du système
- Réduisez `CELERY_CONCURRENCY` : chaque processus de traitement des documents charge sa propre copie du modèle d’embedding (environ 2,5 Go)
- Réduisez `VLLM_GPU_MEMORY_UTILIZATION` ou `VLLM_MAX_MODEL_LEN`, ou utilisez un `VLLM_MODEL` plus petit
- Utilisez des modèles plus petits

### Connexion Base de Données

Symptômes : Erreurs de connexion à la base de données ou échecs de la recherche vectorielle

#### Solutions :

- Vérifiez l’état du conteneur PostgreSQL : `docker logs raghim-postgres`
- Vérifiez les identifiants de la base de données dans .env
- Vérifiez la connectivité réseau entre les conteneurs
- Consultez les journaux de la base de données : `docker ps | grep raghim-postgres`
- Remarque : pgvector est intégré à PostgreSQL — aucun conteneur ni port distinct n’est utilisé pour une base de données vectorielle
