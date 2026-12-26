# Utiliser l’application

De votre premier import à un widget de chat sur votre site web

Ce guide utilise l’application hébergée à l’adresse [app.raghim.com](https://app.raghim.com). Une installation auto-hébergée propose les mêmes écrans à votre propre adresse. Les libellés des écrans peuvent varier légèrement d’une version à l’autre.

## 1. Importez vos documents

Connectez-vous, ouvrez Documents dans la barre supérieure et cliquez sur Add documents. Ajoutez vos fichiers et, si vous le souhaitez, saisissez un nom de collection pour les regrouper. Sans nom, Raghim crée une collection pour vous. Le traitement s’effectue en arrière-plan : un fichier volumineux peut donc nécessiter quelques minutes avant de pouvoir être interrogé. Les documents numérisés sont lus par OCR.

## 2. Gérez vos collections

La page Documents répertorie tout ce que vous avez importé. Vous pouvez y rechercher des collections, en partager une avec votre équipe ou votre organisation, ou en supprimer une. La suppression d’une collection efface définitivement ses documents.

Si vous importez un fichier directement dans le chat, il devient une collection temporaire sous Chat uploads. Utilisez Keep as collection pour la rendre permanente, faute de quoi elle expirera.

## 3. Interrogez vos documents

Ouvrez Discussions, puis Ask your documents. Saisissez votre question et appuyez sur Entrée (Maj+Entrée pour aller à la ligne). Posez vos questions en anglais ou en français. Pour limiter la réponse à certains documents, ouvrez les Settings du chat et sélectionnez-les sous Collection filter ; si rien n’est sélectionné, toutes vos collections sont consultées.

- Les sources sont affichées avec chaque réponse, afin que vous puissiez les vérifier.
- Les discussions récentes sont listées pour que vous puissiez les rouvrir. Les sources ne sont pas réaffichées dans une discussion rouverte.
- Vous pouvez dicter votre question à l’aide du bouton vocal.
- Pour exécuter un [flux](https://doc.raghim.com/fr/first-flow.html) depuis le chat, choisissez-le sous Active flow dans les paramètres du chat. Il doit d’abord être activé.

## 4. Placez un widget de chat sur votre site web

Ouvrez Connections, puis Website chat, et cliquez sur Create Widget en choisissant les collections à partir desquelles il doit répondre. Cliquez ensuite sur Get Code et collez l’extrait de code dans votre site.

Un widget ne se charge que sur les domaines approuvés. Sur l’application hébergée, utilisez Get Code puis Request Domain Whitelisting. Sur une installation auto-hébergée, votre administrateur ajoute les domaines au paramètre `WIDGET_DOMAINS`.

## Conseils

- Limitez chaque collection à un seul sujet. Des collections ciblées donnent des réponses plus précises.
- Nommez clairement vos fichiers. Les sources sont affichées par nom de fichier.
- Si une réponse semble erronée, vérifiez d’abord les sources citées. La cause la plus fréquente est un document manquant ou obsolète.
