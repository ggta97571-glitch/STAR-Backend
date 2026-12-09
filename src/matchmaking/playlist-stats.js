// Playlist statistics tracking (v1.2 feature). Tracks player counts and active matches
// per playlist/mode to enable smarter matchmaking and launcher statistics.

// Playlist name mappings for Season 3 and other supported builds
export const playlistNames = {
  2: "Solo",
  9: "Squad",
  10: "Duo",
  11: "50v50",
  50: "50v50 v2",
  0: "Default",
  1: "Default 2",
  99: "Test",
  // Season 3 LTMs
  16: "Take To The Skies",
  22: "Teams of 20",
  23: "High Explosives",
  24: "High Explosives Squads",
  25: "Use It & Lose It",
  26: "Steady Storm",
  27: "Solid Gold",
  30: "Sky Supply",
  31: "Shotguns",
  36: "Blitz Solo",
  37: "Blitz Duo",
  39: "Sniper Shootout v2 Solo",
  40: "Sniper Shootout v2 Duo",
  41: "Sniper Shootout v2 Squad",
  42: "Sky Supply Duos",
  43: "Sky Supply Squads",
  44: "Impact Solo",
  45: "Impact Duo",
  46: "Impact Squad",
  // Save the World (uses different mode)
  stw: "Save the World"
};

// Mode type mappings
export const modeTypes = {
  2: "Battle Royale",
  9: "Battle Royale",
  10: "Battle Royale",
  11: "Battle Royale",
  50: "Battle Royale",
  16: "Battle Royale",
  22: "Battle Royale",
  23: "Battle Royale",
  24: "Battle Royale",
  25: "Battle Royale",
  26: "Battle Royale",
  27: "Battle Royale",
  30: "Battle Royale",
  31: "Battle Royale",
  36: "Battle Royale",
  37: "Battle Royale",
  39: "Battle Royale",
  40: "Battle Royale",
  41: "Battle Royale",
  42: "Battle Royale",
  43: "Battle Royale",
  44: "Battle Royale",
  45: "Battle Royale",
  46: "Battle Royale",
  stw: "Save the World"
};

// Rolling average tracking for playlist demand (Phase 1 from roadmap)
// Format: region -> playlistId -> { sum, hits, lastUpdated }
const playlistStats = new Map();

// Update playlist statistics with current player count
export function updatePlaylistStats(region, playlistId, playerCount) {
  const regionKey = region || "default";
  if (!playlistStats.has(regionKey)) {
    playlistStats.set(regionKey, new Map());
  }
  
  const regionStats = playlistStats.get(regionKey);
  const key = String(playlistId);
  
  if (!regionStats.has(key)) {
    regionStats.set(key, { sum: 0, hits: 0, lastUpdated: Date.now() });
  }
  
  const stats = regionStats.get(key);
  stats.sum += playerCount;
  stats.hits++;
  stats.lastUpdated = Date.now();
}

// Get average player count for a playlist (used for smarter server spawning)
export function getAveragePlayers(region, playlistId) {
  const regionKey = region || "default";
  const regionStats = playlistStats.get(regionKey);
  if (!regionStats) return 2; // fallback minimum
  
  const stats = regionStats.get(String(playlistId));
  if (!stats || stats.hits === 0) return 2; // fallback minimum
  
  return Math.max(2, Math.floor(stats.sum / stats.hits));
}

// Get all playlist statistics for the launcher
export function getPlaylistStatistics(sessions) {
  const stats = {
    battleRoyale: {
      totalPlayers: 0,
      activeMatches: 0,
      playlists: {}
    },
    saveTheWorld: {
      totalPlayers: 0,
      activeMatches: 0,
      playlists: {}
    }
  };
  
  // Aggregate by session
  for (const session of sessions) {
    const gameMode = session.attributes?.GAMEMODE_s ?? "";
    const currentPlayers = session.currentPlayers ?? 0;
    const isReady = session.started && !session.ended;
    
    // Determine mode type
    let modeType = "Battle Royale";
    if (gameMode.toLowerCase().includes("savetheworld") || 
        gameMode.toLowerCase().includes("stw") ||
        gameMode.toLowerCase().includes("save the world")) {
      modeType = "Save the World";
    }
    
    // Extract playlist ID from gameMode if possible
    // GameMode format varies by build, but often includes playlist info
    let playlistId = "default";
    let playlistName = gameMode || "Unknown";
    
    // Try to extract playlist ID from common patterns
    const playlistMatch = gameMode.match(/playlist_(\w+)/i);
    if (playlistMatch) {
      playlistId = playlistMatch[1].toLowerCase();
      playlistName = playlistNames[playlistId] || gameMode;
    }
    
    // Update aggregate stats
    if (modeType === "Battle Royale") {
      stats.battleRoyale.totalPlayers += currentPlayers;
      if (isReady) stats.battleRoyale.activeMatches++;
      
      if (!stats.battleRoyale.playlists[playlistName]) {
        stats.battleRoyale.playlists[playlistName] = {
          modeName: playlistName,
          modeType: "Battle Royale",
          queueCount: 0,
          activeMatches: 0,
          totalPlayers: 0,
          statusText: "Waiting",
          statusBrush: "#FFA500",
          statusDotColor: "#FFA500"
        };
      }
      
      stats.battleRoyale.playlists[playlistName].totalPlayers += currentPlayers;
      if (isReady) stats.battleRoyale.playlists[playlistName].activeMatches++;
      
      // Update status based on activity
      if (currentPlayers > 0) {
        stats.battleRoyale.playlists[playlistName].statusText = "Active";
        stats.battleRoyale.playlists[playlistName].statusBrush = "#4CAF50";
        stats.battleRoyale.playlists[playlistName].statusDotColor = "#4CAF50";
      }
    } else {
      stats.saveTheWorld.totalPlayers += currentPlayers;
      if (isReady) stats.saveTheWorld.activeMatches++;
      
      if (!stats.saveTheWorld.playlists[playlistName]) {
        stats.saveTheWorld.playlists[playlistName] = {
          modeName: playlistName,
          modeType: "Save the World",
          queueCount: 0,
          activeMatches: 0,
          totalPlayers: 0,
          statusText: "Waiting",
          statusBrush: "#FFA500",
          statusDotColor: "#FFA500"
        };
      }
      
      stats.saveTheWorld.playlists[playlistName].totalPlayers += currentPlayers;
      if (isReady) stats.saveTheWorld.playlists[playlistName].activeMatches++;
      
      // Update status based on activity
      if (currentPlayers > 0) {
        stats.saveTheWorld.playlists[playlistName].statusText = "Active";
        stats.saveTheWorld.playlists[playlistName].statusBrush = "#4CAF50";
        stats.saveTheWorld.playlists[playlistName].statusDotColor = "#4CAF50";
      }
    }
  }
  
  // Convert playlists object to array
  stats.battleRoyale.playlists = Object.values(stats.battleRoyale.playlists);
  stats.saveTheWorld.playlists = Object.values(stats.saveTheWorld.playlists);
  
  return stats;
}

// Reset statistics (for testing or manual reset)
export function resetPlaylistStats() {
  playlistStats.clear();
}
