export {};

const canvas = document.querySelector<HTMLCanvasElement>("#counter-canvas")!;
const ctx = canvas.getContext("2d")!;
const readout = document.querySelector<HTMLParagraphElement>(
  "#counter-readout",
)!;
const host = document.querySelector<HTMLDivElement>("#counter-panel-host")!;
const diagnostic = document.querySelector<HTMLParagraphElement>(
  "#counter-diagnostic",
)!;
const shieldCapacity = 10;
let count = 0;
let panel: HTMLParagraphElement | null = null;
let panelUpdates = 0;

type ShieldSnapshot = {
  charge: number;
  capacity: number;
  missing: number;
};

const shieldEvents = new EventTarget();
const shieldChanged = "shield-changed";

function calculateShieldSnapshot(charge: number): ShieldSnapshot {
  return {
    charge,
    capacity: shieldCapacity,
    missing: shieldCapacity - charge,
  };
}

function drawMeter(snapshot: ShieldSnapshot) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < snapshot.capacity; i++) {
    ctx.fillStyle = i < snapshot.charge ? "#27766b" : "#c9d2c9";
    ctx.fillRect(12 + i * 28, 24, 24, 48);
  }
  ctx.fillStyle = "#233e43";
  ctx.font = "16px system-ui";
  ctx.fillText(`${snapshot.charge} / ${snapshot.capacity} shield`, 12, 100);
  readout.textContent =
    `Shield charge: ${snapshot.charge} / ${snapshot.capacity}`;
}

function renderStats(snapshot: ShieldSnapshot) {
  if (!panel) return;
  panel.textContent =
    `Shield charge: ${snapshot.charge} · Missing charge: ${snapshot.missing}`;
}

function onInspectorChange(event: Event) {
  panelUpdates++;
  diagnostic.textContent = `Inspector deliveries: ${panelUpdates}`;
  renderStats((event as CustomEvent<ShieldSnapshot>).detail);
}

shieldEvents.addEventListener(shieldChanged, (event) => {
  drawMeter((event as CustomEvent<ShieldSnapshot>).detail);
});

function setCount(next: number) {
  const bounded = Math.max(0, Math.min(shieldCapacity, next));
  if (bounded === count) return;
  count = bounded;
  const snapshot = calculateShieldSnapshot(count);
  shieldEvents.dispatchEvent(
    new CustomEvent<ShieldSnapshot>(shieldChanged, { detail: snapshot }),
  );
}

document.querySelector<HTMLButtonElement>("#counter-less")!.onclick = () => {
  setCount(count - 1);
};
document.querySelector<HTMLButtonElement>("#counter-more")!.onclick = () => {
  setCount(count + 1);
};
document.querySelector<HTMLButtonElement>("#counter-reset")!.onclick = () => {
  setCount(0);
};
document.querySelector<HTMLButtonElement>("#counter-open")!.onclick = () => {
  if (panel) return;
  panel = document.createElement("p");
  host.append(panel);
  renderStats(calculateShieldSnapshot(count));
  shieldEvents.addEventListener(shieldChanged, onInspectorChange);
};
document.querySelector<HTMLButtonElement>("#counter-close")!.onclick = () => {
  if (!panel) return;
  shieldEvents.removeEventListener(shieldChanged, onInspectorChange);
  panel.remove();
  panel = null;
};
drawMeter(calculateShieldSnapshot(count));
