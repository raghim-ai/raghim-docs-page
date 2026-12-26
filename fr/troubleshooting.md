# Guide de Dépannage

Problèmes courants et solutions pour le Plateforme d'agents IA entreprise Raghim AI

Démarche de diagnostic : Reproduire -> vérifier l’état de santé -> isoler le service -> appliquer le correctif -> revérifier le comportement du point de terminaison.

## Problèmes de Connexion

### Site Inaccessible

Symptômes : « Ce site est inaccessible » ou « ERR_CONNECTION_REFUSED »

#### Solutions :

- Vérifiez que les conteneurs sont en cours d’exécution : `docker ps`
- Vérifiez les paramètres du pare-feu (ports 80, 443)
- Utilisez l’adresse IP externe pour les déploiements sur VM
- Tester depuis le serveur : curl -k https:///api/health
- Vérifiez la liaison Docker : assurez-vous que les conteneurs écoutent sur 0.0.0.0

### API Ne Répond Pas

Symptômes : L’API du backend renvoie des délais d’expiration ou des erreurs de connexion

#### Solutions :

- Vérifiez l’état du conteneur backend : `docker logs raghim-backend`
- Vérifiez les connexions à la base de données
- Vérifiez les limites de ressources (CPU/mémoire)
- Redémarrez le service backend
- Vérifiez la connectivité réseau entre les conteneurs

### Connexion WebSocket Échouée

Symptômes : Le chat en direct ou les fonctions en temps réel ne fonctionnent pas

#### Solutions :

- Vérifiez la connexion WebSocket du chat en direct dans l’onglet réseau de votre navigateur
- Vérifiez la configuration du proxy dans Nginx
- Recherchez les erreurs WebSocket dans la console du navigateur
- Assurez-vous que le navigateur prend en charge WebSocket
- Vérifiez que le pare-feu autorise les ports WebSocket

### Échecs de connecteurs

Symptômes : les flux utilisant des connecteurs externes échouent, expirent ou renvoient des erreurs

#### Solutions :

- Consultez les journaux : `docker compose -f docker-compose/docker-compose.yml --env-file .env logs --tail=100 backend worker`
- Définissez `EGRESS_NETWORK=true` dans .env et relancez `./install.sh` pour ouvrir une route vers l’extérieur
- Vérifiez qu’un administrateur de l’organisation a activé le connecteur dans les paramètres de sécurité

## Problèmes de Performance

### Réponses IA Lentes

Symptômes : Les réponses de l’IA prennent plus de 10 secondes

#### Solutions :

- Vérifiez que le conteneur vLLM fonctionne : `docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.gpu.yml --env-file .env --profile gpu ps`
- Vérifiez la disponibilité du GPU : `nvidia-smi`
- Réduisez la taille du modèle ou utilisez des modèles quantifiés
- Diminuez `VLLM_MAX_MODEL_LEN` si vous n’avez pas besoin de contextes longs
- Préchargez les modèles auto-hébergés avant de servir du trafic

### Utilisation Mémoire Élevée

Symptômes : Le système manque de mémoire

#### Solutions :

- Diminuez `CELERY_CONCURRENCY` : chaque processus worker de traitement des documents charge sa propre copie du modèle d’embedding (environ 2,5 Go)
- Utilisez un `VLLM_MODEL` plus petit
- Augmentez la RAM du système

### Traitement Documents Lent

Symptômes : L’import et le traitement des documents sont trop longs

#### Solutions :

- Vérifiez l’état du conteneur pgvector
- Vérifiez que le modèle d’embedding est chargé
- Utilisez des modèles d’embedding plus rapides
- Vérifiez les performances d’E/S du disque
- Optimisez la stratégie de découpage

## Problèmes de Déploiement

### Docker Compose Échoue

Symptômes : Les conteneurs ne démarrent pas ou s’arrêtent immédiatement

#### Solutions :

- Vérifiez la version de Docker : `docker --version`
- Vérifiez la version de Docker Compose : `docker compose version`
- Vérifiez l’espace disque disponible
- Consultez les journaux : `docker compose -f docker-compose/docker-compose.yml --env-file .env logs`
- Vérifiez les conflits de ports

### Échec du téléchargement de l'image

Symptômes : `install.sh` ou `docker compose up` échoue lors du téléchargement des images de conteneurs

#### Solutions :

- Vérifiez que le serveur peut joindre Docker Hub (requis à l’installation et à la mise à niveau, pas en fonctionnement)
- Vérifiez l’espace disque disponible
- Relancez `docker compose -f docker-compose/docker-compose.yml --env-file .env pull`
- Vérifiez l’état du démon Docker
- Redémarrez le service Docker si nécessaire

### Configuration Environnement

Symptômes : Les services démarrent mais se comportent de façon inattendue

#### Solutions :

- Vérifiez la syntaxe du fichier .env
- Vérifiez que toutes les variables requises sont définies
- Vérifiez les valeurs et les formats des variables
- Utilisez le programme d’installation interactif pour une configuration correcte
- Consultez la documentation des variables d’environnement

### Traitement des documents bloqué

Symptômes : Les documents importés restent indéfiniment à l’état « processing »

#### Solutions :

- Vérifiez le conteneur worker : `docker logs raghim-worker`
- Vérifiez que le worker est en cours d’exécution : `docker ps | grep raghim-worker`
- Vérifiez la connectivité du worker à Redis (Celery utilise Redis comme broker)
- Redémarrez le worker : `docker restart raghim-worker`
- Vérifiez dans les journaux du worker que le modèle d’embedding est disponible
- Vérifiez l’espace disque disponible : `df -h`

## Problèmes de Base de Données

### Connexion PostgreSQL Échouée

Symptômes : Erreurs de connexion à la base de données dans les journaux

#### Solutions :

- Vérifiez le conteneur PostgreSQL : `docker logs raghim-postgres`
- Vérifiez les identifiants de la base de données dans .env
- Vérifiez l’initialisation de la base de données
- Vérifiez la connectivité réseau
- Vérifiez l’espace disque de la base de données

### Problèmes Connexion Redis

Symptômes : Les opérations de cache échouent

#### Solutions :

- Vérifiez le conteneur Redis : `docker logs raghim-redis`
- Vérifiez la configuration du mot de passe Redis
- Vérifiez l’utilisation de la mémoire par Redis
- Redémarrez le conteneur Redis
- Vérifiez les paramètres de persistance de Redis

### Problèmes pgvector / recherche vectorielle

Symptômes : La recherche vectorielle ne fonctionne pas ou ne renvoie aucun résultat

#### Solutions :

- pgvector s’exécute dans PostgreSQL — vérifiez : `docker logs raghim-postgres`
- Vérifiez que PostgreSQL est en bon état : `docker ps | grep raghim-postgres`
- Vérifiez que l’extension pgvector est installée : connectez-vous à la base de données et exécutez `SELECT * FROM pg_extension WHERE extname = 'vector';`
- Vérifiez que le modèle d’embedding est chargé et accessible
- Vérifiez l’initialisation des collections dans les journaux du backend : `docker logs raghim-backend`
- Remarque : il n’y a pas de conteneur de base de données vectorielle distinct — pgvector fait partie du service PostgreSQL

## Problèmes GPU

### Le serveur de modèles redémarre en boucle

Symptômes : le conteneur raghim-vllm redémarre et le backend ne devient jamais opérationnel

#### Solutions :

- Lisez le journal : `docker logs raghim-vllm --tail 50`
- Modèle introuvable : chargez les poids de `VLLM_MODEL` dans le volume `vllm_models` (guide de déploiement)

### GPU Non Détecté

Symptômes : Le système bascule sur le processeur

#### Solutions :

- Installez le runtime NVIDIA Docker
- Vérifiez la disponibilité du GPU : `nvidia-smi`
- Vérifiez l’installation de CUDA
- Vérifiez `VLLM_BASE_URL` dans .env
- Vérifiez le support GPU de Docker : `docker run --rm --gpus all nvidia/cuda:12.0.0-base-ubuntu22.04 nvidia-smi`

### Problèmes Mémoire GPU

Symptômes : Erreurs de mémoire CUDA insuffisante

#### Solutions :

- Diminuez `VLLM_GPU_MEMORY_UTILIZATION` ou `VLLM_MAX_MODEL_LEN`
- Utilisez un `VLLM_MODEL` plus petit ou quantifié
- Vérifiez l’utilisation de la mémoire GPU : `nvidia-smi`
- Redémarrez les conteneurs pour libérer la mémoire GPU

### Le service d'inférence auto-hébergé ne démarre pas

Symptômes : Service LLM auto-hébergé inaccessible après activation du profil GPU

#### Solutions :

- Vérifiez que le profil GPU fonctionne : `docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.gpu.yml --env-file .env --profile gpu ps`
- Vérifiez que le runtime NVIDIA Docker est installé et détecté
- Vérifiez les paramètres du pare-feu
- Vérifiez que `VLLM_BASE_URL` dans `.env` pointe vers le service vLLM

## Problèmes d'Authentification

### Connexion Échouée

Symptômes : Impossible de se connecter avec des identifiants valides

#### Solutions :

- Vérifiez l’état du compte utilisateur dans la base de données
- Vérifiez le hachage des mots de passe
- Vérifiez la configuration du secret JWT
- Consultez les journaux d’authentification
- Réinitialisez le mot de passe de l’utilisateur si nécessaire

### Token Expiré

Symptômes : Erreurs « Token expired »

#### Solutions :

- Vérifiez les paramètres d’expiration JWT
- Reconnectez-vous (les sessions ne sont pas renouvelées)
- Vérifiez la synchronisation de l’horloge système
- Vérifiez la cohérence de la clé secrète JWT
- Vérifiez la durée de session de l’organisation

### Permission Refusée

Symptômes : Accès refusé à des utilisateurs valides

#### Solutions :

- Vérifiez le rôle et les autorisations de l’utilisateur
- Vérifiez l’appartenance à l’organisation
- Vérifiez les politiques d’accès aux ressources
- Passez en revue la configuration RBAC
- Mettez à jour les autorisations de l’utilisateur si nécessaire

### Échec de la connexion SSO

Symptômes : Les redirections de connexion OIDC échouent, renvoient des erreurs ou reviennent en boucle à la page de connexion

#### Solutions :

- Vérifiez `SSO_ENABLED=true` dans .env et que le domaine de l’utilisateur figure dans `SSO_ALLOWED_EMAIL_DOMAINS` (vide, tout compte de votre fournisseur d’identité est accepté)
- Vérifiez que `SSO_OIDC_DISCOVERY_URL` est accessible depuis l’intérieur du conteneur backend
- Confirmez que `SSO_CLIENT_ID` et `SSO_CLIENT_SECRET` correspondent aux paramètres de votre fournisseur d’identité
- Assurez-vous que l’URI de redirection enregistrée dans votre IdP correspond à la route de rappel SSO de la plateforme
- Recherchez les erreurs OIDC dans les journaux du backend : `docker logs raghim-backend`
- Vérifiez que votre IdP est accessible depuis le réseau du serveur (non bloqué par un pare-feu)

## Outils de Diagnostic

Utilisez ces outils intégrés pour diagnostiquer et résoudre les problèmes :

### Script Vérification Santé

```
# Run comprehensive health check
./scripts/health_check.sh
```

Vérifie tous les services, endpoints et fournit des informations de statut.

### Sauvegarde manuelle

```
./scripts/backup_now.sh
```

### Exporter une sauvegarde

```
./scripts/export_backup.sh --list
./scripts/export_backup.sh <destination-folder>
```

### Journaux des services

```
./scripts/logs.sh backend --errors
```

Conseil : Exécutez les outils de diagnostic régulièrement pour identifier les problèmes potentiels avant qu'ils ne deviennent problématiques. Tous les outils fournissent une sortie détaillée et des recommandations pour la résolution.

## Obtenir de l'Aide Supplémentaire

Si vous rencontrez encore des problèmes après avoir essayé les solutions ci-dessus :

### Support Entreprise

Pour les clients Entreprise avec contrats de support actifs :

- Email : contact@raghim.com
- Support technique prioritaire
- Accès direct à l'équipe d'ingénierie
- Solutions et configurations personnalisées

### Ressources Documentation

Ressources supplémentaires pour le dépannage :

- [Guide de Déploiement](https://doc.raghim.com/fr/deployment-guide.html)
- [Référence API](https://doc.raghim.com/fr/api-reference.html)
- [Guide de Sécurité](https://doc.raghim.com/fr/security-guide.html)
- Référence codes d'erreur

### Support Communauté

Pour questions générales et aide communautaire :

- Issues GitHub (pour documentation)
- Communauté utilisateurs Entreprise
- Partage de bonnes pratiques
- Demandes de fonctionnalités
