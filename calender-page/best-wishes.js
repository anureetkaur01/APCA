const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");
const selectedDateEl = document.getElementById("selectedDate");
const eventList = document.getElementById("eventList");

let current = new Date();
let activeDateKey = null;

/* SAMPLE EVENTS */
let events = {
  "2025-01-15": ["🎂 Rajesh Agarwal Birthday"],
  "2025-01-26": ["🇮🇳 Republic Day Celebration"],
  "2025-02-02": ["🎉 Priya Sharma Anniversary"]
};

function renderCalendar() {
  calendar.innerHTML = "";
  const y = current.getFullYear();
  const m = current.getMonth();

  monthYear.innerText = current.toLocaleString("default", {
    month: "long",
    year: "numeric"
  });

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    calendar.appendChild(document.createElement("div"));
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("div");
    cell.innerText = d;
    cell.onclick = () => selectDate(y, m, d);
    calendar.appendChild(cell);
  }
}

function selectDate(y, m, d) {
  activeDateKey = `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  selectedDateEl.innerText = activeDateKey;
  renderEvents();
}

function renderEvents() {
  eventList.innerHTML = "";

  if (!events[activeDateKey] || events[activeDateKey].length === 0) {
    eventList.innerHTML = "<li>No events for this date</li>";
    return;
  }

  events[activeDateKey].forEach((event, index) => {
    const li = document.createElement("li");
    li.className = "event-item";
    li.innerHTML = `
      <span>${event}</span>
      <button onclick="deleteEvent(${index})">🗑</button>
    `;
    eventList.appendChild(li);
  });
}

function deleteEvent(index) {
  events[activeDateKey].splice(index, 1);

  if (events[activeDateKey].length === 0) {
    delete events[activeDateKey];
  }

  renderEvents();
}

/* MODAL CONTROLS */
function openAddModal() {
  document.getElementById("eventDate").value = activeDateKey || "";
  document.getElementById("eventText").value = "";
  document.getElementById("addModal").style.display = "flex";
}

function closeAddModal() {
  document.getElementById("addModal").style.display = "none";
}

function addEvent() {
  const date = document.getElementById("eventDate").value;
  const text = document.getElementById("eventText").value.trim();

  if (!date || !text) {
    alert("Please fill all fields");
    return;
  }

  events[date] = events[date] || [];
  events[date].push(text);

  activeDateKey = date;
  selectedDateEl.innerText = date;

  closeAddModal();
  renderEvents();
}

function prevMonth() {
  current.setMonth(current.getMonth() - 1);
  renderCalendar();
}

function nextMonth() {
  current.setMonth(current.getMonth() + 1);
  renderCalendar();
}

function toggleMenu() {
  document.querySelector(".nav-links").classList.toggle("show");
}

renderCalendar();
