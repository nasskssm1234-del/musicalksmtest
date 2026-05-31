# KSM MusicBot V3 PRO

Version optimisée du bot musical Discord.

## Ce qui est amélioré

- Volume par défaut configurable via `DEFAULT_VOLUME`
- Volume à 35% par défaut
- `npm start` fonctionnel pour Render
- Support propre des liens YouTube, Spotify, Deezer, Apple Music et SoundCloud
- Cache de recherche pour réduire les temps d'attente
- Recherche YouTube plus directe avec `ytsearch`
- Relance automatique si la lecture ne démarre pas immédiatement
- Messages d'erreur plus clairs
- Configuration Lavalink modifiable via variables d'environnement
- Endpoint Express avec version du bot
- `Made by KSM` dans l'aide

## Commandes Render

Build Command :
```bash
npm install
```

Start Command :
```bash
npm start
```

## Commandes locales VS Code

```bash
npm install
npm start
```

ou :

```bash
node index.js
```

## Spotify / Deezer / Apple Music

Le bot accepte les liens, mais le serveur Lavalink doit supporter LavaSrc.

Si un lien Spotify/Deezer/Apple Music affiche `No results found`, le problème vient presque toujours du node Lavalink, pas du fichier `index.js`.

## Pour une stabilité maximale

Le meilleur setup reste :
- Node.js 20+
- Lavalink V4 privé
- Plugin LavaSrc
- Hébergeur qui ne se met pas en veille
