

const switches = document.querySelectorAll(".light-toggle");
const lightsOn = document.getElementById("lightsOn");
const homeStatus = document.getElementById("homeStatus");
const message = document.getElementById("message");

function updateDashboard(roomName = "Home") {
  let count = 0;

  switches.forEach((toggle) => {
    const card = toggle.closest(".room-card");
    const state = card.querySelector(".state");

    if (toggle.checked) {
      count++;
      state.textContent = "ON";
      card.classList.add("active");
    } else {
      state.textContent = "OFF";
      card.classList.remove("active");
    }
  });

  lightsOn.textContent = count;

  homeStatus.textContent =
    count === 0 ? "All off" :
    count === switches.length ? "All on" : "Partially on";

  message.textContent = `${roomName} light status updated.`;
}

switches.forEach((toggle) => {
  toggle.addEventListener("change", () => {
    const room = toggle.closest(".room-card").dataset.room;
    updateDashboard(room);
  });
});

document.getElementById("allOn").addEventListener("click", () => {
  switches.forEach(toggle => toggle.checked = true);
  updateDashboard("All rooms");
});

document.getElementById("allOff").addEventListener("click", () => {
  switches.forEach(toggle => toggle.checked = false);
  updateDashboard("All rooms");
});

updateDashboard();

