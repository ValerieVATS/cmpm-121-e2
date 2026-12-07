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

type SupplyReport = {
  produced: number;
  needed: number;
  balance: number;
};

function calculateSupplyReport(producers: number): SupplyReport {
  const produced = producers * suppliesPerProducer;
  return {
    produced,
    needed: suppliesNeeded,
    balance: produced - suppliesNeeded,
  };
}

function drawCrewAssignments() {
  for (let i = 0; i < crewCount; i++) {
    ctx.fillStyle = i < producerCount ? "#27766b" : "#c9d2c9";
    ctx.fillRect(18 + i * 45, 16, 36, 36);
    ctx.fillStyle = i < producerCount ? "#ffffff" : "#233e43";
    ctx.font = "16px system-ui";
    ctx.fillText(String(i + 1), 31 + i * 45, 40);
  }
}

function renderAllocation() {
  const report = calculateSupplyReport(producerCount);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawCrewAssignments();
  ctx.fillStyle = "#233e43";
  ctx.font = "14px system-ui";
  ctx.fillText(`Producers: ${producerCount} / ${crewCount}`, 18, 76);
  ctx.fillText(`Production: ${report.produced}`, 18, 102);
  ctx.fillStyle = "#27766b";
  ctx.fillRect(18, 110, report.produced * 14, 20);
  ctx.fillStyle = "#233e43";
  ctx.fillText(`Consumption: ${report.needed}`, 18, 154);
  ctx.fillStyle = "#a44d23";
  ctx.fillRect(18, 162, report.needed * 14, 20);
  readout.textContent =
    `Assigned: ${producerCount}/${crewCount} · Production: ${report.produced} · Consumption: ${report.needed} · Balance: ${
      report.balance > 0 ? "+" : ""
    }${report.balance}`;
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
