# Référence API

Documentation de l’API entreprise de la plateforme d’agents IA Raghim AI

Remarque : les noms d’opérations figurant sur cette page sont fictifs. Les routes et schémas exacts sont communiqués lors de l’intégration technique. Pour des appels fonctionnels, consultez le [guide de démarrage rapide de l’API](https://doc.raghim.com/fr/api-quickstart.html).

## Authentification

Tous les endpoints API nécessitent une authentification sauf pour la connexion et l'inscription.

POST /api/token

Authentifier l'utilisateur et recevoir un token JWT

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

#### Réponse :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/<register-operation>

Inscrire un nouveau compte utilisateur

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

GET /api/<current-user-operation>

Obtenir les informations de l'utilisateur actuel

#### En-têtes :

```
Authorization: Bearer <token>
```

POST /api/<mfa-verify-operation>

Vérifier un code d’authentification multifacteur et terminer la connexion

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Gestion Documents

Téléverser, traiter et gérer les documents dans des collections.

POST /api/documents/<upload-operation>

Téléverser des documents pour traitement

#### Requête :

```
Content-Type: multipart/form-data

{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

#### Réponse :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

GET /api/documents/<collection-operation>

Lister toutes les collections de documents

#### Réponse :

```
[
  {
    "note": "Representative structure only",
    "details": "Field-level contracts are shared with approved integrators"
  }
]
```

## Chat & IA

Interagir avec les modèles IA pour les questions-réponses et l'analyse de documents.

POST /api/chat/<message-operation>

Envoyer un message à l'interface de chat IA

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

#### Réponse (Streaming) :

```
{
  "note": "Server-sent event stream; detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Système Chat en Direct

Chat en temps réel avec capacités de transfert d'agent.

GET /api/live-chat/<conversation-operation>

Obtenir les sessions de chat actives

#### Réponse :

```
[
  {
    "note": "Representative structure only",
    "details": "Field-level contracts are shared with approved integrators"
  }
]
```

POST /api/live-chat/<handoff-accept-operation>

Accepter la demande de transfert

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Intégration Bancaire

Endpoints spécialisés pour le traitement de documents financiers.

POST /api/banking/<workflow-operation>

Traiter les documents bancaires avec chiffrement

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/banking/<upload-operation>

Téléverser des documents bancaires et financiers pour traitement

#### Requête :

```
Content-Type: multipart/form-data

{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Fonctions Admin

Endpoints administratifs pour la gestion du système.

GET /api/admin/<user-operation>

Lister tous les utilisateurs (admin uniquement)

POST /api/admin/<user-operation>

Créer un nouvel utilisateur (admin uniquement)

GET /api/admin/<metrics-operation>

Obtenir les métriques et statistiques du système

## Analytiques

Endpoints d'analytiques et de rapports.

GET /api/analytics/<usage-operation>

Obtenir les analytiques d'utilisation

## Widgets

Endpoints de gestion et d'intégration de widgets.

POST /api/widgets/<create-or-manage-operation>

Créer un nouveau widget de chat

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/widgets/<embed-code-operation>

Obtenir le code d'intégration du widget

## Agent Flows

Créez, déclenchez et surveillez des flux d’agents — des chaînes automatisées à plusieurs étapes qui combinent la recherche RAG, l’exécution d’outils, la logique conditionnelle et les étapes d’approbation humaine.

GET /api/agent/<flows-list-operation>

Lister les flux d’agents disponibles pour l’utilisateur authentifié

#### Réponse :

```
[
  {
    "note": "Representative structure only",
    "details": "Field-level contracts are shared with approved integrators"
  }
]
```

POST /api/agent/<flow-run-operation>

Trigger an agent flow run (streaming SSE response)

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

GET /api/agent/<flow-run-status-operation>

Vérifier l’état d’une exécution de flux en cours ou terminée

## MCP Tools

Gérez les configurations de serveurs Model Context Protocol (MCP) et les outils enregistrés.

GET /api/<mcp-server-list-operation>

Lister les serveurs MCP configurés et leurs outils disponibles

POST /api/<mcp-server-configure-operation>

Enregistrer ou mettre à jour la configuration d’un serveur MCP

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Voice

Points de terminaison de transcription et de synthèse vocales.

POST /api/voice/<transcription-operation>

Transcrire un fichier audio en texte (reconnaissance vocale)

#### Requête :

```
Content-Type: multipart/form-data

{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

POST /api/voice/<synthesis-operation>

Synthétiser un texte en audio (synthèse vocale)

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Organizations

Gestion multi-tenant des organisations, invitations de membres, attribution de rôles et sous-groupes d'équipe.

GET /api/<organization-list-operation>

Lister les organisations auxquelles appartient l’utilisateur actuel

POST /api/<organization-invite-operation>

Inviter un utilisateur dans une organisation avec un rôle donné

#### Corps de Requête :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Conversations

Récupérez et gérez l’historique et les transcriptions des conversations.

GET /api/conversations/<list-operation>

Lister les conversations de l’utilisateur authentifié

DELETE /api/conversations/<delete-operation>/{conversation_id}

Supprimer une conversation et son historique de messages

POST /api/<feedback-operation>

Enregistrer l’évaluation ou la correction d’un utilisateur sur une réponse de l’IA

## Connecteurs externes

Connexions basées sur OAuth vers des sources de stockage cloud et SaaS tierces.

GET /api/<connector-list-operation>

Lister les connecteurs externes configurés pour une organisation

POST /api/<connector-authorize-operation>

Lancer un flux d’autorisation OAuth pour un connecteur pris en charge

#### Réponse :

```
{
  "note": "Detailed schema available in approved technical onboarding",
  "stability": "Versioned per deployment profile"
}
```

## Flux d'approbation

Politiques d'approbation et files d'attente pour encadrer les actions automatisées sensibles.

GET /api/<approval-list-operation>

Lister les demandes d’approbation en attente

POST /api/<approval-decision-operation>

Approuver ou rejeter une action en attente

## Facturation

Niveau d'abonnement, solde de crédits et accès au portail de facturation.

GET /api/billing/<status-operation>

Récupérer le niveau d’abonnement actuel et le solde de crédits

POST /api/<billing-portal-operation>

Générer un lien d’accès au portail de facturation

## Authentification unique (SSO)

Lancement de la connexion SSO basée sur OpenID Connect (OIDC) et traitement du retour.

GET /api/<sso-login-operation>

Lancer la connexion OIDC — redirige vers le fournisseur d’identité configuré

GET /api/<sso-callback-operation>

Rappel OIDC — traite la réponse du fournisseur d’identité et crée la session

## Compliance & Consent

Gestion des consentements des utilisateurs et accès aux données d’audit de conformité.

POST /api/consent/<record-operation>

Enregistrer le consentement d’un utilisateur pour une version donnée de la politique

GET /api/<audit-export-operation>

Récupérer les journaux d’audit de conformité et les enregistrements d’accès aux données (administrateurs uniquement)

## License

Vérifiez l’état de la licence de la plateforme et les fonctionnalités actives.

GET /api/license/<status-operation>

Renvoyer l’état de la licence et les fonctionnalités activées pour ce déploiement

#### Réponse :

```
{
  "note": "Representative structure only",
  "details": "Field-level contracts are shared with approved integrators"
}
```

## Codes d'Erreur

|  Code |  Message |  Description |
| --- | --- | --- |
|  400 |  Mauvaise Requête |  Paramètres de requête invalides |
|  401 |  Non Autorisé |  Authentification requise |
|  403 |  Interdit |  Permissions insuffisantes |
|  404 |  Non Trouvé |  Ressource non trouvée |
|  429 |  Trop de Requêtes |  Limite de taux dépassée |
|  500 |  Erreur Serveur Interne |  Erreur serveur survenue |
