const STORAGE_KEY = "attendance_records";

const list = document.getElementById("attendance-list");
const loading = document.getElementById("loading");

const form = document.getElementById("attendance-form");
const submitBtn = form.querySelector("button");

function getStoredRecords() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveRecords(records) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function formatDate(dateValue) {
  const date = new Date(dateValue);
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function showRecords(records) {
  list.innerHTML = "";

  if (!records || records.length === 0) {
    list.innerHTML = `
      <tr>
        <td colspan="3">No attendance records found</td>
      </tr>
    `;
    return;
  }

  records.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${formatDate(item.date)}</td>
      <td>${item.status}</td>
      <td>${item.grade || "-"}</td>
    `;
    list.appendChild(row);
  });
}

function loadAttendance() {
  loading.style.display = "block";
  const records = getStoredRecords();
  showRecords(records);
  loading.style.display = "none";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;
  const status = document.getElementById("status").value;
  const grade = document.getElementById("grade").value;

  if (!name || !date || !status || !grade) {
    alert("Please fill in all fields before adding attendance.");
    return;
  }

  const newRecord = {
    id: Date.now(),
    name,
    date,
    status,
    grade
  };


  submitBtn.disabled = true;
  submitBtn.innerText = "Saving...";

  const records = getStoredRecords();
  records.unshift(newRecord);
  saveRecords(records);

  alert(`${name} has been marked as ${status} for ${formatDate(date)}.`);
  form.reset();
  loadAttendance();

  submitBtn.disabled = false;
  submitBtn.innerText = "Add Attendance";
});

loadAttendance();