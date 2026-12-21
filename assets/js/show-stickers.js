const DEFAULT_STATS = { mathe: 0, deutsch: 0, sachkunde: 0, levels: 0, boss: 0 };

function getStats() {
  return { ...DEFAULT_STATS, ...JSON.parse(localStorage.getItem("robin_stats") || "{}") };
}

function getUnlockedStickers() {
  return JSON.parse(localStorage.getItem("robin_stickers") || "[]");
}

function recordLearningStat(statKey) {
  const stats = getStats();
  stats[statKey] = (stats[statKey] || 0) + 1;
  localStorage.setItem("robin_stats", JSON.stringify(stats));

  const unlocked = getUnlockedStickers();
  const newlyUnlocked = [];

  for (const s of window.STICKER_BOOK) {
    if (!unlocked.includes(s.id) && stats[s.stat] >= s.goal) {
      unlocked.push(s.id);
      newlyUnlocked.push(s);
    }
  }

  if (newlyUnlocked.length > 0) {
    localStorage.setItem("robin_stickers", JSON.stringify(unlocked));
    // Kleines Popup / Toast im Spiel anzeigen:
    showStickerToast(newlyUnlocked[0]);
  }
}

function showStickerToast(sticker) {
  const toast = document.createElement("div");
  toast.style.cssText = `
    position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
    background: #2b4d2b; color: #ffe484; border: 3px solid #d4af37;
    border-radius: 12px; padding: 12px 20px; font-family: sans-serif;
    font-size: 18px; font-weight: bold; z-index: 9999; box-shadow: 0 6px 20px rgba(0,0,0,0.4);
  `;
  toast.textContent = `Neuer Sticker! ${sticker.icon} ${sticker.title}`;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}