# KSM MusicBot V3.1 AUDIO STABLE

Cette version améliore surtout les bugs pendant la lecture.

## Nouveautés anti-bug audio

- Timeout de recherche musical : évite que `/play` reste bloqué trop longtemps.
- Gestion `trackError` : si une piste plante, le bot tente de passer à la suivante.
- Gestion `trackStuck` : si une piste reste bloquée, le bot tente de passer à la suivante.
- Gestion fermeture socket vocal : nettoie le player si Discord coupe la connexion.
- Volume sécurisé entre 1 et 100.
- Queue display configurable.
- Logs plus clairs en cas de node Lavalink déconnecté.
- Protection contre certaines erreurs non capturées.
- Endpoint Express enrichi avec nombre de players.
- Version affichée : KSM MusicBot V3.1 AUDIO STABLE.

## Important

Cette version réduit les bugs côté code, mais les coupures peuvent encore venir de :
- Lavalink public instable
- Render qui dort ou manque de ressources
- YouTube qui ralentit
- Discord vocal qui coupe

Pour le niveau maximum :
- Lavalink privé V4
- LavaSrc
- hébergeur sans mise en veille
