const time = document.querySelector(".stopwatch");
const hourselement = document.querySelector(".hours");
const minuteselement = document.querySelector(".minutes");
const secondselement = document.querySelector(".seconds");
const millisecondselement = document.querySelector(".milliseconds");
const mainButton = document.querySelector("#main-button");
const resetButton = document.querySelector("#reset-button");
const stopwatch = { elapsedTime: 0 };
let lapButton = document.querySelector("#lap-button");
lapButton.disabled = mainButton.innerHTML !== "Stop";

mainButton.addEventListener("click", () => {
  if (mainButton.innerHTML === "Start") {
    startStopwatch();
    mainButton.innerHTML = "Stop";
    lapButton.disabled = false;
  } else {
    stopwatch.elapsedTime += Date.now() - stopwatch.startTime;
    clearInterval(stopwatch.intervalId);
    mainButton.innerHTML = "Start";
    lapButton.disabled = true;
  }
});

resetButton.addEventListener("click", () => {
  stopwatch.elapsedTime = 0;
  stopwatch.startTime = Date.now();
  displayTime(0, 0, 0, 0);
  document.querySelector(".lap-times").innerHTML = "";
  clearInterval(stopwatch.intervalId);
  mainButton.innerHTML = "Start";
  lapButton.disabled = true;
});

lapButton.addEventListener("click", () => {
  if (mainButton.innerHTML === "Start") return;
  const laptime = stopwatch.elapsedTime + (Date.now() - stopwatch.startTime);
  const hours = parseInt((laptime / (1000 * 60 * 60)) % 24);
  const minutes = parseInt((laptime / (1000 * 60)) % 60);
  const seconds = parseInt((laptime / 1000) % 60);
  const milliseconds = parseInt((laptime % 1000) / 10);
  const lapTimeElement = document.createElement("div");
  lapTimeElement.classList.add("lap-time");
  lapTimeElement.innerHTML = `${hours < 10 ? "0" + hours : hours}:${
    minutes < 10 ? "0" + minutes : minutes
  }:${seconds < 10 ? "0" + seconds : seconds}:${
    milliseconds < 10 ? "0" + milliseconds : milliseconds
  }`;
  document.querySelector(".lap-times").appendChild(lapTimeElement);
});

function startStopwatch() {
  stopwatch.startTime = Date.now();
  stopwatch.intervalId = setInterval(() => {
    const elapsedTime =
      Date.now() - stopwatch.startTime + stopwatch.elapsedTime;
    const hours = parseInt((elapsedTime / (1000 * 60 * 60)) % 24);
    const minutes = parseInt((elapsedTime / (1000 * 60)) % 60);
    const seconds = parseInt((elapsedTime / 1000) % 60);
    const milliseconds = parseInt((elapsedTime % 1000) / 10);
    displayTime(hours, minutes, seconds, milliseconds);
  }, 100);
}

function displayTime(hours, minutes, seconds, milliseconds) {
  const leadZeroTime = [hours, minutes, seconds, milliseconds].map((time) =>
    time < 10 ? `0${time}` : `${time}`,
  );

  updateCard(hourselement, leadZeroTime[0]);
  updateCard(minuteselement, leadZeroTime[1]);
  updateCard(secondselement, leadZeroTime[2]);
  millisecondselement.textContent = leadZeroTime[3];
}
function updateCard(Ele, newValue) {
  if (Ele.textContent !== newValue) {
    Ele.textContent = newValue;
    Ele.classList.remove("flip");
    void Ele.offsetWidth;
    Ele.classList.add("flip");
  }
}
