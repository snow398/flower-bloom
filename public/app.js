function pad(value) {
  return String(value).padStart(2, "0");
}

function formatDateTime(date) {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

function toDateTimeLocalValue(date) {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function toDateValue(date) {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
}

function formatDuration(totalMinutes) {
  const safeMinutes = Math.max(0, totalMinutes);
  const hours = Math.floor(safeMinutes / 60);
  const minutes = safeMinutes % 60;
  return `${hours} 小时 ${minutes} 分钟`;
}

function updateCurrentTime() {
  const nowText = document.getElementById("currentDateTime");
  nowText.textContent = formatDateTime(new Date());
}

function calculateBloomTime() {
  const bloomHours = Number(document.getElementById("bloomHours").value || 0);
  const bloomMinutes = Number(document.getElementById("bloomMinutes").value || 0);
  const result = document.getElementById("bloomResult");

  if (bloomHours < 0 || bloomMinutes < 0 || bloomMinutes > 59) {
    result.textContent = "请输入有效的开花时长（分钟范围 0-59）。";
    return;
  }

  const now = new Date();
  const totalMinutes = bloomHours * 60 + bloomMinutes;

  if (totalMinutes <= 0) {
    result.textContent = "请至少输入 1 分钟。";
    return;
  }

  const bloomDate = new Date(now.getTime() + totalMinutes * 60 * 1000);
  result.textContent = `现在是 ${formatDateTime(now)}，预计开花时间是 ${formatDateTime(bloomDate)}。`;
}

function calculateRainbowDayRequirement() {
  const rainbowInput = document.getElementById("rainbowDate").value;
  const result = document.getElementById("rainbowResult");

  if (!rainbowInput) {
    result.textContent = "请先输入彩虹日日期。";
    return;
  }

  const rainbowDate = new Date(`${rainbowInput}T00:00:00`);
  const rainbowStart = new Date(rainbowDate);
  const rainbowEnd = new Date(rainbowDate);
  rainbowEnd.setHours(23, 59, 59, 999);

  const now = new Date();
  if (rainbowEnd.getTime() < now.getTime()) {
    result.textContent = "彩虹日已结束，请选择今天或未来日期。";
    return;
  }

  const minDiffMs = Math.max(0, rainbowStart.getTime() - now.getTime());
  const maxDiffMs = rainbowEnd.getTime() - now.getTime();

  const minMinutes = Math.ceil(minDiffMs / (60 * 1000));
  const maxMinutes = Math.floor(maxDiffMs / (60 * 1000));

  result.textContent = `当前时间 ${formatDateTime(now)}。彩虹日（${toDateValue(rainbowDate)}）是整天，建议选择开花时长在 ${formatDuration(minMinutes)} 到 ${formatDuration(maxMinutes)} 之间的植物。`;
}

function init() {
  const rainbowDateInput = document.getElementById("rainbowDate");
  rainbowDateInput.value = toDateValue(new Date(Date.now() + 24 * 60 * 60 * 1000));

  updateCurrentTime();
  setInterval(updateCurrentTime, 1000);

  document.getElementById("calculateBloom").addEventListener("click", calculateBloomTime);
  document.getElementById("calculateRainbow").addEventListener("click", calculateRainbowDayRequirement);
}

document.addEventListener("DOMContentLoaded", init);
