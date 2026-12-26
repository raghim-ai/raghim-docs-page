# Votre premier flux

Concevez un assistant sur un canevas, testez-le et mettez-le en service

Les flux en une ligne : un flux est une suite d’étapes enregistrée que votre agent exécute automatiquement, par exemple Start, recherche dans vos documents, rédaction de la réponse, End.

## 1. Choisissez un point de départ

Ouvrez Autopilots dans la barre supérieure. Le moyen le plus rapide de commencer est de décrire ce que vous souhaitez sous What should run on autopilot? et de cliquer sur Build it, ou d’utiliser l’un des autopilotes prêts à l’emploi. L’outil de création indique ce qu’il reste à configurer, vous permet de modifier les étapes par chat, de le tester, puis de cliquer sur Turn on.

Pour construire plutôt sur le canevas, ouvrez Diagrams et choisissez New from template dans le menu More (⋮). Pour commencer, voici de bons choix :

- Knowledge Assistant: Start, recherche documentaire, réponse, End. Idéal pour un wiki interne ou des questions RH.
- Data Analyst: Start, requête de base de données, réponse, End. Pour des tableaux et des synthèses sans documents.
- Blank Canvas: uniquement Start et End, pour construire à partir de zéro.

La page Runs répertorie ce que vos flux ont exécuté.

## 2. Ajustez les étapes

Utilisez + Tool pour ajouter des actions au flux (recherche documentaire, SQL, outils MCP) et + Logic pour les garde-fous et les décisions. Cliquez sur une étape pour la configurer. Pour une étape de recherche documentaire, vous devez sélectionner les collections qu’elle peut utiliser. Un flux nécessite exactement un nœud Start, et chaque étape doit être reliée.

## 3. Testez avant la mise en service

Enregistrez le flux, puis envoyez un message de test dans Preview. Vous verrez la réponse de l’agent et pourrez ouvrir la sortie de chaque étape pour voir ce qu’elle a fait. Corrigez toute anomalie avant le déploiement.

## 4. Déployez

Sur le canevas, cliquez sur Deploy (vous devez d’abord enregistrer). Une fois déployé, le flux devient celui utilisé par défaut pour votre chat. Pour qu’il puisse recevoir des messages depuis des canaux, démarrez-le également. Vous pouvez aussi activer les alertes d’échec, qui vous envoient un e-mail si le flux échoue à plusieurs reprises, et partager un flux avec votre organisation.

Sûr par conception : la modification et la création de brouillons ne mettent jamais un flux en service. Seule une personne qui clique sur Deploy ou Turn on peut le faire, y compris lorsque vous créez des flux depuis un assistant IA via [MCP](https://doc.raghim.com/fr/mcp-setup.html).

## Suite

Exécutez des flux depuis du code ou un assistant IA : [configuration MCP](https://doc.raghim.com/fr/mcp-setup.html) et [démarrage rapide de l’API](https://doc.raghim.com/fr/api-quickstart.html).
