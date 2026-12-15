// 1. 首页三图轮播控制
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function goSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");

  currentSlide = (index + slides.length) % slides.length;

  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function moveSlide(step) {
  goSlide(currentSlide + step);
}

setInterval(() => {
  moveSlide(1);
}, 5500);

// 2. 格斗家标签切换 (隆 / 春丽 / 卢克)
const tabBtns = document.querySelectorAll(".tab-btn");
const fighterPanels = document.querySelectorAll(".fighter-panel");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    fighterPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const targetId = btn.getAttribute("data-target");
    document.getElementById(targetId).classList.add("active");
  });
});

// 3. 经典操作 (Classic) vs 现代操作 (Modern) 指令一键切换器
function setControlMode(mode, btnEl) {
  document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
  btnEl.classList.add("active");

  document.querySelectorAll(".kbd-cmd").forEach((kbd) => {
    const newCommand = kbd.getAttribute(`data-${mode}`);
    if (newCommand) {
      kbd.innerText = newCommand;
    }
  });
}

// 4. 动态 6 格斗气槽 (Drive Gauge) 消耗、Burnout 枯竭警报与自动回气
let driveCellsCount = 6;
let isBurnout = false;
const driveCells = document.querySelectorAll("#driveBar .drive-cell");
const driveBar = document.getElementById("driveBar");
const driveStatus = document.getElementById("driveStatus");

function renderDriveGauge() {
  driveCells.forEach((cell, idx) => {
    if (idx < driveCellsCount) {
      cell.classList.remove("empty");
    } else {
      cell.classList.add("empty");
    }
  });

  if (isBurnout) {
    driveBar.classList.add("burnout-mode");
    driveStatus.classList.add("burnout");
    driveStatus.innerText = "BURNOUT · 斗气枯竭恢复中";
  } else {
    driveBar.classList.remove("burnout-mode");
    driveStatus.classList.remove("burnout");
    driveStatus.innerText = driveCellsCount === 6 ? "DRIVE GAUGE · MAX" : `DRIVE GAUGE · ${driveCellsCount}/6`;
  }
}

function consumeDrive(cost) {
  if (isBurnout) {
    alert("⚠️ 当前处于 BURNOUT（斗气枯竭）状态，请等待斗气槽自动回满后再使用 OD 强化技！");
    return;
  }

  driveCellsCount -= cost;
  if (driveCellsCount <= 0) {
    driveCellsCount = 0;
    isBurnout = true;
  }
  renderDriveGauge();
}

// 每 2 秒自动恢复 1 格斗气；若处于 Burnout 状态，回满 6 格后解除虚弱
setInterval(() => {
  if (driveCellsCount < 6) {
    driveCellsCount++;
    if (driveCellsCount === 6 && isBurnout) {
      isBurnout = false;
    }
    renderDriveGauge();
  }
}, 2000);

// 5. 手机端导航菜单折叠
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});
