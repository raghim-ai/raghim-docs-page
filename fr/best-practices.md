# Bonnes Pratiques

Bonnes pratiques d'optimisation, sécurité et déploiement pour Raghim AI Entreprise

Parcours opérationnel : Établir une référence -> appliquer les contrôles -> superviser -> itérer à partir des métriques et des enseignements tirés des incidents.

## Bonnes Pratiques Déploiement

Suivez ces directives pour un déploiement et une configuration optimaux.

### Configuration Environnement

- Utilisez des serveurs dédiés pour la production
- Implémentez une segmentation réseau appropriée
- Configurez les règles de pare-feu de manière appropriée
- Utilisez des certificats SSL/TLS

### Planification Ressources

- Prévoyez assez de RAM (16 Go minimum, 32 Go+ recommandés) ; chaque processus de traitement des documents a besoin d’environ 2,5 Go
- Planifiez l'accélération GPU si disponible
- Assurez-vous d'un espace de stockage adéquat
- Surveillez l'utilisation des ressources

### Stratégie Sauvegarde

- Sauvegardes régulières de base de données
- Sauvegardes de stockage de documents
- Sauvegardes de fichiers de configuration
- Testez les procédures de restauration

### Gestion Mises à Jour

- Planifiez des mises à jour régulières
- Testez les mises à jour dans l'environnement de staging
- Maintenez les procédures de retour en arrière
- Documentez les procédures de mise à jour

### Gestion des services optionnels

- N’activez la pile de supervision que si votre hôte dispose de ressources suffisantes (ajoute environ 2 à 4 Go de RAM)
- Examinez régulièrement les journaux des connecteurs pour repérer les erreurs d’intégration
- Désactivez les connecteurs inutilisés pour réduire la surface d’attaque
- Utilisez les profils Docker Compose pour choisir les services optionnels démarrés au lancement

## Bonnes Pratiques Sécurité

Implémentez des mesures de sécurité complètes pour votre déploiement.

### Authentification & Autorisation

- Mots de Passe Forts : Appliquez des politiques de mots de passe complexes
- Authentification Multi-Facteurs : Activez l'MFA pour tous les utilisateurs
- Accès Basé sur les Rôles : Implémentez l'accès au moindre privilège
- Gestion de Session : Configurez des délais d'expiration de session appropriés

### Protection Données

- Chiffrement : Activez le chiffrement au repos et en transit
- Contrôles d'Accès : Implémentez la liste blanche IP
- Classification des Données : Classifiez et protégez les données sensibles
- Politiques de Rétention : Implémentez des politiques de rétention des données

### Sécurité Réseau

- HTTPS Uniquement : Appliquez HTTPS pour toutes les communications
- Règles de Pare-feu : Configurez des règles de pare-feu restrictives
- Accès VPN : Utilisez VPN pour l'accès distant
- Protection DDoS : Implémentez la protection DDoS

### API & Integration Security

- Disable API docs in production: La documentation API (`/docs`, `/redoc`) est désactivée par défaut ; laissez `ENABLE_API_DOCS` vide ou à `false` en production
- Scope CORS precisely: Définissez `ALLOWED_ORIGINS` avec la liste exacte de vos domaines — n’utilisez jamais de caractères génériques en production
- Widget domain control: N’ajoutez à `WIDGET_DOMAINS` que des domaines de confiance ; retirez-les quand l’intégration n’est plus nécessaire
- Connector least-privilege: N’accordez aux connecteurs de flux que les autorisations minimales nécessaires ; désactivez les connecteurs inutilisés
- Rotate JWT secret periodically: Renouvelez `JWT_SECRET_KEY` selon votre calendrier de rotation des identifiants ; toutes les sessions actives sont alors invalidées

## Optimisation Performance

Optimisez les performances système pour une meilleure expérience utilisateur.

### Optimisation Système

```
# Performance tuning (.env)
CELERY_CONCURRENCY=<set by the installer from CPU and RAM>
VLLM_GPU_MEMORY_UTILIZATION=0.90
VLLM_MAX_MODEL_LEN=<context-length>
# Disable API documentation in production
ENABLE_API_DOCS=false
```

### Optimisation Base de Données

- Pool de Connexions : Configurez des tailles de pool appropriées
- Indexation : Créez des index de base de données appropriés
- Optimisation des Requêtes : Surveillez et optimisez les requêtes lentes
- Maintenance Régulière : Planifiez la maintenance de base de données

### Stratégie Cache

- Configuration Redis : Optimisez les paramètres Redis
- Politiques de Cache : Implémentez un TTL de cache approprié
- Préchauffage du Cache : Préchargez les données fréquemment accédées
- Surveillance du Cache : Surveillez les taux de réussite du cache

## Gestion Données

Bonnes pratiques pour la gestion des documents et données.

### Organisation Documents

- Use meaningful collection names
- Implement document tagging
- Create logical folder structures
- Nettoyage régulier des anciens documents

### Qualité Données

- Validez les formats de documents
- Vérifiez la précision OCR
- Surveillez la qualité du traitement
- Implémentez des contrôles de qualité

### Gestion Stockage

- Monitor storage usage
- Implement compression
- Archive old data
- Anticipez la croissance

### Sauvegarde & Récupération

- Automated daily backups
- Test restore procedures
- Offsite backup storage
- Disaster recovery planning

## Surveillance & Maintenance

Implémentez des procédures complètes de surveillance et maintenance.

### Surveillance Système

- Contrôles de Santé : Implémentez des contrôles de santé automatisés
- Métriques de Performance : Surveillez l'utilisation CPU, mémoire et disque
- Suivi des Erreurs : Configurez la surveillance et l'alerte d'erreurs
- Analyse des Logs : Révision et analyse régulières des logs
- Worker monitoring: Surveillez le conteneur `raghim-worker` en plus des services principaux — les échecs de traitement des documents apparaissent ici en premier : `docker logs raghim-worker`
- État des services connecteurs : Vérifiez périodiquement que tous les conteneurs des connecteurs fonctionnent ; leurs pannes font échouer sans message les appels d’outils des flux

### Surveillance Activité Utilisateur

- Logs d'Accès : Surveillez les modèles d'accès utilisateur
- Analytiques d'Utilisation : Suivez les métriques d'utilisation du système
- Événements de Sécurité : Surveillez les incidents de sécurité
- Rapports de Conformité : Générez des rapports de conformité
- Piste d’audit : le propriétaire de l’organisation désigne des auditeurs, qui la consultent et l’exportent sous Administration

### Planning Maintenance

```
# Recommended maintenance schedule
Daily:
- Check system health
- Review error logs
- Monitor resource usage

Weekly:
- Update security patches
- Review user access
- Clean temporary files

Monthly:
- Full system backup
- Performance review
- Security audit
- Update documentation

Quarterly:
- Disaster recovery test
- Capacity planning review
- Security assessment
- Training updates
```

### Configuration Alertes

- Alertes Système : Seuils d'utilisation CPU, mémoire, disque
- Alertes de Service : Surveillance de disponibilité des services
- Alertes de Sécurité : Tentatives de connexion échouées, activité suspecte
- Alertes de Performance : Seuils de temps de réponse
