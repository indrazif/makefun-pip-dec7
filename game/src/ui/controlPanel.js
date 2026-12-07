// Bottom control panel: the four verb buttons, the satchel strip of items, and Journal/Hint/Menu buttons.
import { FONT_UI, PALETTE } from '../core/config.js';
import { VERB_BUTTONS, INVENTORY_SLOTS, SIDE_BUTTONS, PANEL_Y } from './layout.js';
import { fillRoundRect, verticalGradient } from '../paint/brush.js';
import { drawItemIcon } from '../paint/items.js';
import { itemName } from '../systems/inventory.js';

export function drawControlPanel(ctx, game) {
  verticalGradient(ctx, 0, PANEL_Y, 1280, 160, [[0, '#2a2134'], [1, '#15111d']]);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(0, PANEL_Y, 1280, 3);
  drawVerbButtons(ctx, game);
  drawSatchel(ctx, game);
  drawSideButtons(ctx, game);
}

function drawVerbButtons(ctx, game) {
  for (const b of VERB_BUTTONS) {
    const active = game.ui.verb === b.id;
    fillRoundRect(ctx, b.x, b.y, b.w, b.h, 12, active ? PALETTE.gold : '#3a3046', active ? '#fff3c4' : PALETTE.panelEdge, 3);
    ctx.fillStyle = active ? PALETTE.ink : PALETTE.text;
    ctx.font = `bold 26px ${FONT_UI}`;
    ctx.textAlign = 'center';
    ctx.fillText(b.label, b.x + b.w / 2 + 8, b.y + 43);
    ctx.font = `bold 14px ${FONT_UI}`;
    ctx.fillStyle = active ? '#5a4210' : PALETTE.muted;
    ctx.fillText(b.key, b.x + 18, b.y + 22);
    ctx.textAlign = 'left';
  }
}

function drawSatchel(ctx, game) {
  ctx.font = `bold 15px ${FONT_UI}`;
  ctx.fillStyle = PALETTE.gold;
  ctx.fillText('SATCHEL', 352, 598);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `13px ${FONT_UI}`;
  const held = game.ui.selectedItem;
  if (!game.ui.hoverItem) ctx.fillText(held ? `holding: ${itemName(held)}  (click a hotspot or another item)` : 'click an item to use it, Look to inspect', 446, 598);
  const inv = game.state.inv;
  for (const slot of INVENTORY_SLOTS) {
    const id = inv[slot.index];
    const selected = id && id === held;
    const hovered = id && game.ui.hoverItem === id;
    fillRoundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10, selected ? '#5a4a22' : '#1c1724', selected ? PALETTE.gold : hovered ? '#c9b48a' : '#4a3e56', selected ? 4 : 2);
    if (!id) continue;
    drawItemIcon(ctx, id, slot.x + slot.w / 2, slot.y + slot.h / 2, 66);
    if (id === 'cherry' && game.state.cherries > 1) {
      fillRoundRect(ctx, slot.x + slot.w - 26, slot.y + 4, 22, 20, 8, PALETTE.cherry);
      ctx.fillStyle = '#fff';
      ctx.font = `bold 13px ${FONT_UI}`;
      ctx.fillText(String(game.state.cherries), slot.x + slot.w - 19, slot.y + 19);
    }
  }
  const hoverId = game.ui.hoverItem;
  const slotIndex = hoverId ? inv.indexOf(hoverId) : -1;
  if (slotIndex >= 0) {
    const slot = INVENTORY_SLOTS[slotIndex];
    const name = itemName(hoverId);
    ctx.font = `bold 16px ${FONT_UI}`;
    const w = ctx.measureText(name).width + 20;
    const x = Math.min(1000 - w, Math.max(352, slot.x + slot.w / 2 - w / 2));
    fillRoundRect(ctx, x, slot.y - 36, w, 28, 8, 'rgba(14,11,22,0.95)', PALETTE.gold, 2);
    ctx.fillStyle = PALETTE.text;
    ctx.fillText(name, x + 10, slot.y - 16);
  }
}

function drawSideButtons(ctx, game) {
  for (const b of SIDE_BUTTONS) {
    const active = (b.id === 'journal' && game.ui.journalOpen) || (b.id === 'menu' && game.ui.menuOpen);
    fillRoundRect(ctx, b.x, b.y, b.w, b.h, 10, active ? PALETTE.gold : '#3a3046', active ? '#fff3c4' : PALETTE.panelEdge, 2);
    ctx.fillStyle = active ? PALETTE.ink : PALETTE.text;
    ctx.font = `bold 20px ${FONT_UI}`;
    ctx.fillText(b.label, b.x + 18, b.y + 29);
    ctx.font = `bold 14px ${FONT_UI}`;
    ctx.fillStyle = active ? '#5a4210' : PALETTE.muted;
    ctx.textAlign = 'right';
    ctx.fillText(`[${b.key}]`, b.x + b.w - 16, b.y + 28);
    ctx.textAlign = 'left';
  }
}
