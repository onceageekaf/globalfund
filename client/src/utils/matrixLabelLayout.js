const CHAR_W = 5.4;
const LABEL_H = 12;
const LABEL_PAD = 4;
const BUBBLE_PAD = 6;

const SLOTS = [
  { dx: 0, dy: -1, anchor: 'middle', baseline: 'auto' },
  { dx: 0.85, dy: -0.55, anchor: 'start', baseline: 'auto' },
  { dx: -0.85, dy: -0.55, anchor: 'end', baseline: 'auto' },
  { dx: 1, dy: 0, anchor: 'start', baseline: 'middle' },
  { dx: -1, dy: 0, anchor: 'end', baseline: 'middle' },
  { dx: 0.7, dy: 0.7, anchor: 'start', baseline: 'hanging' },
  { dx: -0.7, dy: 0.7, anchor: 'end', baseline: 'hanging' },
  { dx: 0, dy: 1, anchor: 'middle', baseline: 'hanging' },
];

function shortLabel(name) {
  return name.length > 16 ? name.split(' ')[0] : name;
}

function labelWidth(text) {
  return text.length * CHAR_W + LABEL_PAD * 2;
}

function labelBox(x, y, text, anchor, baseline) {
  const w = labelWidth(text);
  const h = LABEL_H + LABEL_PAD;
  let left = x - w / 2;
  if (anchor === 'start') left = x - LABEL_PAD;
  if (anchor === 'end') left = x - w + LABEL_PAD;

  let top = y - h;
  if (baseline === 'middle') top = y - h / 2;
  if (baseline === 'hanging') top = y - LABEL_PAD;

  return { left, top, right: left + w, bottom: top + h };
}

function boxesOverlap(a, b) {
  return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
}

function circleBoxOverlap(cx, cy, r, box, pad = 0) {
  const closestX = Math.max(box.left, Math.min(cx, box.right));
  const closestY = Math.max(box.top, Math.min(cy, box.bottom));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy < (r + pad) * (r + pad);
}

function circlesOverlap(a, b, pad = BUBBLE_PAD) {
  const dx = a.cx - b.cx;
  const dy = a.cy - b.cy;
  return dx * dx + dy * dy < (a.r + b.r + pad) * (a.r + b.r + pad);
}

function slotPosition(node, slot, distance) {
  const nx = slot.dx;
  const ny = slot.dy;
  const len = Math.hypot(nx, ny) || 1;
  const ux = nx / len;
  const uy = ny / len;
  const x = node.cx + ux * (node.r + distance);
  const y = node.cy + uy * (node.r + distance);
  return { x, y, anchor: slot.anchor, baseline: slot.baseline };
}

function pointOnCircle(cx, cy, r, fromX, fromY) {
  const dx = fromX - cx;
  const dy = fromY - cy;
  const len = Math.hypot(dx, dy) || 1;
  return { x: cx + (dx / len) * r, y: cy + (dy / len) * r };
}

function defaultAbove(node) {
  return {
    x: node.cx,
    y: node.cy - node.r - 8,
    anchor: 'middle',
    baseline: 'auto',
  };
}

function collides(node, pos, text, others, allNodes) {
  const box = labelBox(pos.x, pos.y, text, pos.anchor, pos.baseline);

  for (const other of others) {
    if (boxesOverlap(box, other.box)) return true;
  }

  for (const n of allNodes) {
    if (n.id === node.id) continue;
    if (circleBoxOverlap(n.cx, n.cy, n.r, box, 2)) return true;
  }

  return false;
}

function neighborCount(node, allNodes) {
  return allNodes.filter((n) => n.id !== node.id && circlesOverlap(node, n, 10)).length;
}

export function layoutMatrixLabels(technologies, px, py) {
  const nodes = technologies.map((t) => ({
    id: t.id,
    cx: px(t.readiness),
    cy: py(t._sv),
    r: 8 + t._span * 4.2,
    short: shortLabel(t.name),
  }));

  const sorted = [...nodes].sort((a, b) => neighborCount(b, nodes) - neighborCount(a, nodes));
  const placed = [];

  for (let i = 0; i < sorted.length; i++) {
    const node = sorted[i];
    const text = node.short;
    const others = placed.map((p) => ({ box: p.box }));
    const defaultPos = defaultAbove(node);

    let chosen = null;
    let useLeader = false;

    if (!collides(node, defaultPos, text, others, nodes)) {
      chosen = { ...defaultPos, leader: false };
    } else {
      useLeader = true;
      const distances = [16, 24, 32, 44, 56];
      outer: for (const dist of distances) {
        for (const slot of SLOTS) {
          const pos = slotPosition(node, slot, dist);
          if (!collides(node, pos, text, others, nodes)) {
            chosen = { ...pos, leader: true };
            break outer;
          }
        }
      }

      if (!chosen) {
        const slot = SLOTS[i % SLOTS.length];
        const pos = slotPosition(node, slot, 36 + i * 5);
        chosen = { ...pos, leader: true };
      }
    }

    const box = labelBox(chosen.x, chosen.y, text, chosen.anchor, chosen.baseline);
    const lineEnd = pointOnCircle(node.cx, node.cy, node.r, chosen.x, chosen.y);

    placed.push({
      id: node.id,
      cx: node.cx,
      cy: node.cy,
      r: node.r,
      short: text,
      labelX: chosen.x,
      labelY: chosen.y,
      anchor: chosen.anchor,
      baseline: chosen.baseline,
      leader: useLeader,
      lineEndX: lineEnd.x,
      lineEndY: lineEnd.y,
      box,
    });
  }

  return placed;
}
