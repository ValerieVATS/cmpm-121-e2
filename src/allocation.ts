export {};

const canvas = document.querySelector<HTMLCanvasElement>("#allocation-canvas")!;
const ctx = canvas.getContext("2d")!;
const readout = document.querySelector<HTMLParagraphElement>(
  "#allocation-readout",
)!;
const crewCount = 6;
const suppliesPerProducer = 3;
const suppliesNeeded = 6;
const initialProducerCount = 2;
let producerCount = initialProducerCount;

type ShiftResult = {
  producerCount: number;
  crewCount: number;
  produced: number;
  needed: number;
  balance: number;
};

function calculateShift(producerCount: number): ShiftResult {
  const produced = producerCount * suppliesPerProducer;
  return {
    producerCount,
    crewCount,
    produced,
    needed: suppliesNeeded,
    balance: produced - suppliesNeeded,
  };
}

function drawCrewAssignments(shift: ShiftResult) {
  for (let i = 0; i < shift.crewCount; i++) {
    ctx.fillStyle = i < shift.producerCount ? "#27766b" : "#c9d2c9";
    ctx.fillRect(18 + i * 45, 16, 36, 36);
    ctx.fillStyle = i < shift.producerCount ? "#ffffff" : "#233e43";
    ctx.font = "16px system-ui";
    ctx.fillText(String(i + 1), 31 + i * 45, 40);
  }
}

function drawShift(shift: ShiftResult) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCrewAssignments(shift);
  ctx.fillStyle = "#233e43";
  ctx.font = "14px system-ui";
  ctx.fillText(
    `Producers: ${shift.producerCount} / ${shift.crewCount}`,
    18,
    76,
  );
  ctx.fillText(`Production: ${shift.produced}`, 18, 102);
  ctx.fillStyle = "#27766b";
  ctx.fillRect(18, 110, shift.produced * 14, 20);
  ctx.fillStyle = "#233e43";
  ctx.fillText(`Consumption: ${shift.needed}`, 18, 154);
  ctx.fillStyle = "#a44d23";
  ctx.fillRect(18, 162, shift.needed * 14, 20);
}

function updateShiftReadout(shift: ShiftResult) {
  readout.textContent =
    `Assigned: ${shift.producerCount}/${shift.crewCount} · Production: ${shift.produced} · Consumption: ${shift.needed} · Balance: ${
      shift.balance > 0 ? "+" : ""
    }${shift.balance}`;
}

function renderAllocation() {
  const shift = calculateShift(producerCount);
  drawShift(shift);
  updateShiftReadout(shift);
}

document.querySelector<HTMLButtonElement>("#allocation-less")!.onclick = () => {
  producerCount = Math.max(0, producerCount - 1);
  renderAllocation();
};
document.querySelector<HTMLButtonElement>("#allocation-more")!.onclick = () => {
  producerCount = Math.min(crewCount, producerCount + 1);
  renderAllocation();
};
document.querySelector<HTMLButtonElement>("#allocation-reset")!.onclick =
  () => {
    producerCount = initialProducerCount;
    renderAllocation();
  };
renderAllocation();
