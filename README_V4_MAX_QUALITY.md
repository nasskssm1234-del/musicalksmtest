# KSM MusicBot V4 MAX QUALITY

Objectif : meilleure qualité possible sans casser le bot existant.

## Ce que la V4 ajoute

- Base V3.1 conservée pour éviter une casse complète.
- Configuration prête pour Lavalink V4 privé.
- Modèle Docker Compose avec bot + Lavalink.
- Modèle `application.yml` pour LavaSrc / YouTube plugin.
- Compatibilité YouTube, Spotify, Deezer, Apple Music, SoundCloud.
- Volume configurable.
- Anti-latence conservé.
- Anti-bug audio conservé.
- Variables d'environnement propres.
- Branding KSM.

## Important

Aucun bot musical Discord ne peut être garanti 100% sans bug.
Pour atteindre la meilleure stabilité possible, il faut :
- un Lavalink V4 privé,
- LavaSrc installé,
- YouTube plugin installé,
- un hébergeur qui ne se met pas en veille,
- Node.js 20+.

## Lancement local simple

```bash
npm install
npm start
```

## Lancement Docker recommandé

1. Renommer `.env.example` en `.env`
2. Mettre ton token Discord
3. Lancer :

```bash
docker compose up -d
```

## Render

Render ne lance généralement qu'un service Node facilement.
Pour Render, utilise un Lavalink externe/premium et mets :

```env
LAVALINK_HOST=ton-node-lavalink
LAVALINK_PORT=443
LAVALINK_PASSWORD=ton-password
LAVALINK_SECURE=true
```

Build Command :

```bash
npm install
```

Start Command :

```bash
npm start
```

## Spotify / Deezer / Apple Music

Ils dépendent de LavaSrc côté Lavalink.
Le bot accepte les liens, mais sans LavaSrc sur le node, ces plateformes peuvent échouer.
