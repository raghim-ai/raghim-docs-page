# Configuration MCP

Utiliser Raghim depuis Claude, Cursor et d’autres clients MCP

Ce que cela fait : connecte Claude, ChatGPT, Claude Code, Cursor et d’autres clients MCP à vos bases de connaissances et flux d’agents Raghim. Votre administrateur doit avoir activé le serveur MCP (`MCP_SERVER_ENABLED=true` sur les installations auto-hébergées).

## 1. Créer un jeton d’accès

Vous utilisez Claude ou ChatGPT avec app.raghim.com ? Vous pouvez vous connecter directement, sans jeton : passez à l’étape 2.

Dans Raghim, ouvrez Security Settings → MCP access tokens, nommez le jeton, choisissez les portées et une date d’expiration, puis copiez-le. Il commence par `rgh_` et n’est affiché qu’une seule fois. Les jetons vous appartiennent, portent votre organisation et votre rôle, et peuvent être révoqués à tout moment.

### read

Lister vos collections et y effectuer des recherches, lister et consulter les flux.

### run

Exécuter les flux dont vous êtes propriétaire et qui sont marqués MCP-safe.

### build

Créer des brouillons, modifier, mettre en pause et reprendre vos flux. Les flux nouveaux ou modifiés ne sont jamais déployés depuis MCP.

## 2. Ajouter le serveur à votre client

Choisissez votre client. Demandez ensuite à votre assistant d’exécuter `whoami` pour confirmer la connexion.

### Claude / ChatGPT

Sur app.raghim.com, aucun jeton n’est nécessaire. Ajoutez cette URL comme connecteur personnalisé dans Claude (web ou bureau) ou ChatGPT, puis connectez-vous avec Raghim et approuvez l’accès :

```
https://app.raghim.com/mcp
```

Vous pouvez déconnecter une application à tout moment sous Security Settings → MCP access tokens → Connected apps.

### Claude Code

Une seule commande :

```
claude mcp add --transport http raghim https://app.raghim.com/mcp \
  --header "Authorization: Bearer rgh_YOUR_TOKEN"
```

### Cursor

Ajoutez à `~/.cursor/mcp.json` (ou `.cursor/mcp.json` dans un projet) :

```
{
  "mcpServers": {
    "raghim": {
      "url": "https://app.raghim.com/mcp",
      "headers": { "Authorization": "Bearer rgh_YOUR_TOKEN" }
    }
  }
}
```

Activez ensuite le serveur sous Cursor Settings → MCP.

D’après les paramètres de serveur distant documentés par Cursor.

### Codex

Codex CLI et l’extension Codex pour IDE partagent `~/.codex/config.toml`. Exportez votre jeton, puis référencez-le par son nom de variable afin qu’il ne soit pas stocké dans le fichier :

```
export RAGHIM_TOKEN=rgh_YOUR_TOKEN

# ~/.codex/config.toml
[mcp_servers.raghim]
url = "https://app.raghim.com/mcp"
bearer_token_env_var = "RAGHIM_TOKEN"
```

Redémarrez Codex, puis exécutez `/mcp` pour vérifier que le serveur figure dans la liste. Les anciennes versions de Codex peuvent nécessiter l’activation préalable de la prise en charge des serveurs distants ; si le serveur ne se charge pas, mettez Codex à jour.

D’après les paramètres de serveur distant documentés par Codex.

### Claude Desktop

Pour utiliser un jeton d’accès au lieu de vous connecter (par exemple sur une installation auto-hébergée), utilisez la passerelle `mcp-remote` dans `claude_desktop_config.json` :

```
{
  "mcpServers": {
    "raghim": {
      "command": "npx",
      "args": ["mcp-remote", "https://app.raghim.com/mcp",
               "--header", "Authorization: Bearer rgh_YOUR_TOKEN"]
    }
  }
}
```

Nécessite Node.js.

### Autres clients

VS Code, Windsurf, Cline, Zed et tout autre client prenant en charge les serveurs MCP distants en streamable HTTP avec des en-têtes personnalisés fonctionnent de la même manière. Saisissez :

- URL : `https://app.raghim.com/mcp`
- En-tête : `Authorization: Bearer rgh_YOUR_TOKEN`

Les noms des fichiers de configuration et des champs (`url`, `serverUrl`, `headers`) varient selon le client : consultez sa documentation MCP. Les clients qui ne gèrent que stdio peuvent utiliser la passerelle `mcp-remote` présentée sous Claude Desktop.

Indications générales fondées sur la norme MCP.

## 3. Outils

- `whoami` : l’identité sous laquelle le jeton agit, et ses portées.
- `list_collections`, `search_collection` : parcourir vos bases de connaissances et y effectuer des recherches. Le modèle de votre client rédige la réponse à partir des passages renvoyés.
- `list_flows`, `get_flow` : consulter vos flux d’agents (`get_flow` inclut le graphe avec un jeton de portée build).
- `run_flow` : exécuter un flux côté serveur. Le flux doit vous appartenir, être actif (ni brouillon ni en pause), être marqué MCP-safe et ne comporter aucune étape d’envoi WhatsApp. Pour le marquer, activez MCP-safe dans l’éditeur de flux ; l’enregistrement du flux le désactive de nouveau. Ne marquez que les flux qui n’envoient rien en dehors de Raghim.
- `draft_flow`, `update_flow` : créer ou modifier un flux. Les brouillons sont enregistrés sans être déployés, les flux actifs ne peuvent pas être modifiés et une modification n’accorde jamais le statut MCP-safe.
- `pause_flow`, `resume_flow` : arrêter un flux actif, ou réactiver un flux en pause. La reprise ne fonctionne que si le flux n’a pas changé depuis sa mise en pause.
- `deploy_flow` : ne déploie jamais. Il vous renvoie vers l’éditeur de flux, où une personne appuie sur Deploy.

## 4. Crédits et votre propre clé OpenAI

Avec les offres à crédits, une recherche coûte 1 crédit, et les exécutions de flux et les brouillons consomment des crédits comme dans l’application. Les administrateurs de l’organisation peuvent fournir leur propre clé OpenAI sous Security Settings → Your own OpenAI key : les exécutions de flux et les brouillons utilisent alors cette clé pour la génération. Si la clé échoue, l’appel échoue avec une erreur explicite et ne bascule jamais sur la clé de la plateforme. Les embeddings restent toujours sur la plateforme et, avec votre propre clé, vos prompts sont envoyés à OpenAI sous votre compte.

## 5. Remarques pour l’auto-hébergement

Utilisez votre propre hôte dans l’URL et connectez-vous avec un jeton d’accès. Une installation isolée du réseau (air-gapped) ne peut être utilisée que depuis des clients locaux sur le même réseau.
