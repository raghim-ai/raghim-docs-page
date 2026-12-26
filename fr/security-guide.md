# Guide de Sécurité

Guide de sécurité complet pour le Plateforme d'agents IA entreprise Raghim AI

Parcours de sécurité : Contrôles d’identité -> Protection des données -> Contrôles réseau -> Audit/conservation -> Revue d’audit.

## Authentification

Mécanismes d'authentification sécurisés pour protéger l'accès à votre système Raghim AI Entreprise.

### Authentification par jeton JWT

- Authentification basée sur jeton sécurisée
- Les sessions durent 60 minutes par défaut ; chaque organisation peut fixer sa propre durée
- La déconnexion révoque le jeton

### Authentification Multi-Facteurs

- Prise en charge MFA basée sur TOTP
- Codes de récupération de secours
- Les organisations peuvent imposer la MFA

### Authentification unique (SSO)

- OpenID Connect (OIDC) / OAuth 2.0
- Fournisseurs d’identité compatibles OIDC (Okta, Azure AD, Google Workspace, etc.)

Les fournisseurs d’identité basés sur SAML figurent sur la feuille de route du produit. La prise en charge actuelle du SSO nécessite un fournisseur d’identité compatible OIDC.

### Gestion de Session

- Gestion sécurisée des sessions
- Expiration automatique de session
- Invalidation de session

## Autorisation

Contrôle d'accès basé sur les rôles et gestion des permissions.

### Rôles dans l’organisation

- Propriétaire : organisation, membres et facturation ; désigne les Auditeurs
- Administrateur : membres, widgets, collections et tableau de bord du support
- Membre : travaille avec les collections de documents
- Créateur de widgets : gère les widgets de chat
- Lecteur : aucune autorisation de gestion
- Auditeur : une autorisation distincte, accordée uniquement par le propriétaire, pour lire et exporter le journal d’audit de l’organisation et les conversations archivées du personnel. Un rôle seul, y compris administrateur, ne donne pas cet accès.

## Chiffrement des Données

Comment les identifiants et le trafic sont protégés, et ce que vous devez protéger vous-même.

### Données au Repos

- Stockage chiffré des identifiants et secrets sensibles
- Les secrets du serveur sont en clair dans .env et secrets/ : restreignez-en l’accès
- Les documents et la base de données ne sont pas chiffrés par l’application : utilisez le chiffrement de disque

### Données en Transit

- TLS via le proxy inverse intégré (TLS_MODE : internal, custom ou auto)
- TLS_MODE=off sert en HTTP simple : à utiliser uniquement derrière votre propre terminaison TLS
- Communication API sécurisée

### Chiffrement des Identifiants et Secrets

- Jetons OAuth et identifiants de connecteurs chiffrés au repos
- Clés de chiffrement configurables, propres à chaque environnement
- Échec explicite plutôt qu'un repli silencieux en clair
- Isolation des secrets par organisation

### Gestion des Clés

- Stockage sécurisé des clés
- Clés configurées par environnement, jamais intégrées au code
- Clés de secours prises en charge pour la continuité lors des migrations

## Sécurité Réseau

Contrôles de sécurité réseau et mécanismes de protection.

### Configuration du Pare-feu

```
# Recommended firewall rules
- Allow HTTPS (443) from trusted networks
- Allow SSH (22) from admin IPs only
- Block all other incoming traffic
- Put DDoS protection in front of internet-facing installs
```

### Contrôles d'Accès IP

- Limitation de débit : limite les tentatives de connexion et les requêtes des widgets pour freiner les abus
- Restrictions de domaine des widgets : Limiter les widgets intégrables aux domaines approuvés

### Configuration CORS

```
# Secure CORS settings
Access-Control-Allow-Origin: https://yourdomain.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Max-Age: 86400
```

## Journalisation d'Audit

Un journal d’audit signé et vérifiable.

### Intégrité

- Les entrées sont signées avec AUDIT_HMAC_KEY et chaînées
- La chaîne est vérifiée chaque jour
- Seconde copie facultative hors du serveur, proposée à l’installation
- Les événements peuvent être envoyés à votre SIEM par webhook (Admin > Paramètres système)

### Ce qui est enregistré

- Connexions, changements de droits et de configuration, accès aux données et appels d’outils
- Les entrées de chat contiennent des références (documents, modèle, empreintes), pas le texte des messages
- Les valeurs sensibles sont masquées dans les journaux et les dossiers de décision

### Accès et conservation

- L’export du journal de l’organisation et les conversations archivées exigent la permission d’auditeur
- Les conversations du personnel sont archivées 7 ans par défaut (réglable)
- Les entrées de conformité et d’accès aux données sont conservées 7 ans, les événements de sécurité 1 an, les événements système 90 jours

## Architecture de Sécurité

Approche de sécurité multi-couches assurant une protection complète.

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

• SSO via OpenID Connect (OIDC)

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

### Aperçu de la Couche de Sécurité

- Couche d’accès externe : Sécurité réseau, protection DDoS et contrôles d’accès
- Authentification et autorisation : Authentification multifacteur, RBAC et confiance des appareils
- Sécurité applicative : Détection des menaces, chiffrement des identifiants et protection des données personnelles
- Protection des données : Chiffrement des secrets, journal d’audit signé et conservation
- Aide à la conformité : Des contrôles qui appuient vos propres travaux de conformité

## Fonctionnalités de Sécurité Avancée

Capacités de sécurité de niveau entreprise pour les industries réglementées.

### Sécurité des connecteurs de bases de données externes

- Application de la sécurité au niveau des lignes sur les bases de données clientes connectées
- Accès aux requêtes limité et circonscrit
- Isolation des requêtes par client
- Isolation multi-tenant des données au niveau applicatif

### Détection Avancée des Menaces

- Algorithmes de détection de lutte IA
- Surveillance des activités suspectes
- Déclencheurs d'escalade automatisés
- Analyse en temps réel des événements de sécurité
- Détection des injections de prompt et assainissement des entrées
- Analyse antimalware des fichiers téléversés (compatible ClamAV)

### Traitement de documents bancaires et financiers

- Analyse des données personnelles avant indexation, avec une règle par collection : allow (par défaut), warn ou block
- Flux de traitement basés sur des modèles de documents
- Prise en charge de l'intégration de flux réglementés

### Sécurité de Base de Données

- Systèmes d'autorisations multi-niveaux
- Journalisation des événements de sécurité
- Contrôle d'accès basé sur l'équipe
- Détection d'activités suspectes

## Conformité et Standards

Des contrôles qui appuient vos travaux de conformité. Nous ne revendiquons aucune certification ni audit tiers ; la validation de votre déploiement vous revient.

### Détection et traitement des données personnelles

```
# Documents : analysés avant indexation
- Numéros de carte, IBAN, codes bancaires
- Numéros d’identité nationale et de passeport
- Règle par collection : allow (par défaut), warn ou block
- Les documents ne sont pas anonymisés

# Requêtes au modèle (LLM_PII_MASK_ENABLED, activé par défaut)
- Numéros de carte, IBAN et d’identité, adresses e-mail, téléphones
- Les noms et adresses ne sont pas masqués
```

### Conservation et gouvernance des données

```
# Conservation
- Conversations archivées du personnel : 7 ans par défaut, réglable par organisation
- Journal d’audit : jusqu’à 7 ans selon le type d’événement
- Conservation liée au consentement : courte par défaut (heures, pas années)
- Fichiers de traitement temporaires : purgés automatiquement
```

## Sécuriser votre déploiement

Une installation auto-hébergée est exploitée et surveillée par vous. Raghim n’y a pas accès.

- Passez aux nouvelles versions
- Sauvegardez la base de données et gardez une copie hors du serveur
- Chiffrez le disque et restreignez l’accès à .env
- Surveillez les journaux et les alertes d’audit
- Menez vos propres tests de sécurité avant la mise en production
