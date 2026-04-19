const hrs = document.getElementById("hrs");
const mins = document.getElementById("mins");
const secs = document.getElementById("secs");

function formatTime(time) {
  return time < 10 ? "0" + time : time;
}

function updateClock() {
  const currentTime = new Date();

  hrs.innerHTML = formatTime(currentTime.getHours());
  mins.innerHTML = formatTime(currentTime.getMinutes());
  secs.innerHTML = formatTime(currentTime.getSeconds());
}

updateClock();

setInterval(updateClock, 1000);
