// config.js
module.exports = {
  token: process.env.DISCORD_TOKEN,
  prefix: "!",
  enablePrefix: true,
  defaultVolume: Number(process.env.DEFAULT_VOLUME || 35),

  audioStability: {
    resolveTimeoutMs: Number(process.env.RESOLVE_TIMEOUT_MS || 12000),
    maxQueueDisplay: Number(process.env.MAX_QUEUE_DISPLAY || 10),
    playerRetryAfterMs: Number(process.env.PLAYER_RETRY_AFTER_MS || 750),
    safeVolumeMin: 1,
    safeVolumeMax: 100
  },

  antiLatency: {
    resolveCacheTTL: 5 * 60 * 1000,
    resolveCacheMaxSize: 80,
    retryPlayAfterMs: 750
  },
  supportServer: "https://discord.gg/kcYh2PFs",

  activity: {
    name: "KSM BOT V1",
    type: "LISTENING" // PLAYING, LISTENING, WATCHING, STREAMING, COMPETING
  },

  express: {
    enabled: true,
    port: Number(process.env.PORT || 5000)
  },

  emojis: {
    play: "▶️",
    pause: "⏸️",
    stop: "⏹️",
    skip: "⏭️",
    queue: "📜",
    music: "🎵",
    loop: "🔁",
    shuffle: "🔀",
    volume: "🔊",
    success: "✅",
    error: "❌",
    info: "ℹ️"
  },

  aliases: {
    play: ['p'],
    pause: ['pa'],
    resume: ['r', 'res'],
    skip: ['s', 'next'],
    stop: ['st', 'leave', 'disconnect'],
    volume: ['v', 'vol'],
    queue: ['q'],
    nowplaying: ['np', 'current'],
    shuffle: ['sh', 'mix'],
    loop: ['l', 'repeat'],
    remove: ['rm', 'delete'],
    move: ['mv'],
    clearqueue: ['cq', 'clear'],
    '247': ['24/7', 'stay'],
    stats: ['status', 'info'],
    ping: ['latency'],
    invite: ['inv'],
    support: ['server'],
    help: ['h', 'commands', 'cmd']
  },

  // anti-latency note:
  // The biggest latency factor is the Lavalink node.
  // Keep this node only if it is stable; for best results use a private/premium LavaSrc node.
  lavalink: {
    nodes: [
      {
        name: "Main Node",
        host: process.env.LAVALINK_HOST || "lavalinkv4.serenetia.com",
        port: Number(process.env.LAVALINK_PORT || 80),
        password: process.env.LAVALINK_PASSWORD || "https://seretia.link/discord",
        secure: process.env.LAVALINK_SECURE === "true" ? true : false
      }
    ]
  }
};
