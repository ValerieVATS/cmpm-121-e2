export {};

const canvas = document.querySelector<HTMLCanvasElement>("#rover-canvas")!;
const ctx = canvas.getContext("2d")!;
const readout = document.querySelector<HTMLParagraphElement>("#rover-readout")!;
const pendingList = document.querySelector<HTMLOListElement>("#rover-pending")!;
const queueStatus = document.querySelector<HTMLParagraphElement>(
  "#rover-queue-status",
)!;
type Direction = {
  name: string;
  dx: number;
  dy: number;
};

const directions: Direction[] = [
  { name: "North", dx: 0, dy: -1 },
  { name: "East", dx: 1, dy: 0 },
  { name: "South", dx: 0, dy: 1 },
  { name: "West", dx: -1, dy: 0 },
];
const gridSize = 5;
let x = 2;
let y = 2;
let directionIndex = 0;

type Command = {
  label: string;
  execute(): void;
};

const pendingCommands: Command[] = [];

function clampToGrid(coordinate: number): number {
  return Math.max(0, Math.min(gridSize - 1, coordinate));
}

function renderQueue() {
  pendingList.replaceChildren(
    ...pendingCommands.map((command) => {
      const item = document.createElement("li");
      item.textContent = command.label;
      return item;
    }),
  );
  queueStatus.textContent = pendingCommands.length === 0
    ? "Empty · no pending commands"
    : `${pendingCommands.length} pending command${
      pendingCommands.length === 1 ? "" : "s"
    }`;
}

function drawRover() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = "#718881";
  for (let row = 0; row < gridSize; row++) {
    for (let column = 0; column < gridSize; column++) {
      ctx.strokeRect(10 + column * 56, 10 + row * 56, 56, 56);
    }
  }
  ctx.save();
  ctx.translate(38 + x * 56, 38 + y * 56);
  ctx.rotate(directionIndex * Math.PI / 2);
  ctx.fillStyle = "#27766b";
  ctx.beginPath();
  ctx.moveTo(0, -20);
  ctx.lineTo(17, 16);
  ctx.lineTo(-17, 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  readout.textContent = `Position: (${x}, ${y}) · Facing: ${
    directions[directionIndex].name
  }`;
}

const forwardCommand: Command = {
  label: "Forward",
  execute() {
    const facing = directions[directionIndex];
    x = clampToGrid(x + facing.dx);
    y = clampToGrid(y + facing.dy);
  },
};

const rightCommand: Command = {
  label: "Right",
  execute() {
    directionIndex = (directionIndex + 1) % directions.length;
  },
};

function runCommand(command: Command) {
  command.execute();
  drawRover();
}

function enqueueCommand(command: Command) {
  pendingCommands.push(command);
  renderQueue();
}

document.querySelector<HTMLButtonElement>("#rover-forward")!.onclick = () => {
  enqueueCommand(forwardCommand);
};
document.querySelector<HTMLButtonElement>("#rover-right")!.onclick = () => {
  enqueueCommand(rightCommand);
};
document.querySelector<HTMLButtonElement>("#rover-run")!.onclick = () => {
  while (pendingCommands.length > 0) {
    runCommand(pendingCommands.shift()!);
  }
  renderQueue();
};
document.querySelector<HTMLButtonElement>("#rover-clear")!.onclick = () => {
  pendingCommands.length = 0;
  renderQueue();
};
document.querySelector<HTMLButtonElement>("#rover-reset")!.onclick = () => {
  x = 2;
  y = 2;
  directionIndex = 0;
  pendingCommands.length = 0;
  drawRover();
  renderQueue();
};
drawRover();
renderQueue();
