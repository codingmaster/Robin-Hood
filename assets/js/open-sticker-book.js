function openStickerBook() {
  const stats = getStats();
  const unlocked = getUnlockedStickers();

  const overlay = document.createElement("div");
  overlay.style.cssText = `
    position: fixed; inset: 0; background: rgba(0,0,0,0.7);
    display: flex; align-items: center; justify-content: center; z-index: 9998;
  `;

  const cards = window.STICKER_BOOK.map(s => {
    const done = unlocked.includes(s.id);
    const current = Math.min(stats[s.stat] || 0, s.goal);
    return `
      <div style="
        background: ${done ? "#fff8dc" : "#e5e5e5"};
        border: 2px solid ${done ? "#d4af37" : "#aaa"};
        border-radius: 10px; padding: 12px; text-align: center;
        opacity: ${done ? "1" : "0.65"};
      ">
        <div style="font-size: 38px; filter: ${done ? "none" : "grayscale(100%)"};">${s.icon}</div>
        <div style="font-weight: bold; margin: 6px 0 4px;">${s.title}</div>
        <div style="font-size: 12px; color: #444;">${s.desc}</div>
        <div style="font-size: 12px; font-weight: bold; margin-top: 6px; color: ${done ? "#2e7d32" : "#666"};">
          ${done ? "✓ Gesammelt" : `${current} / ${s.goal}`}
        </div>
      </div>
    `;
  }).join("");

  overlay.innerHTML = `
    <div style="background: #f5ebd1; border: 4px solid #6b4423; border-radius: 16px; padding: 24px; max-width: 560px; width: 90%; font-family: sans-serif;">
      <h2 style="margin-top: 0; text-align: center; color: #3b2410;">📖 Mein Stickerbuch</h2>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">${cards}</div>
      <div style="text-align: center; margin-top: 18px;">
        <button id="closeStickers" style="padding: 8px 20px; border-radius: 8px; border: none; background: #2b4d2b; color: #fff; font-size: 16px; cursor: pointer;">Schließen</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);
  overlay.querySelector("#closeStickers").onclick = () => overlay.remove();
}