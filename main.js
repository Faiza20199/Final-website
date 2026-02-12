// Read More Toggle
function toggleAbout() {
  const moreText = document.getElementById("moreText");
  const btn = document.getElementById("aboutBtn");

  if (moreText.classList.contains("d-none")) {
    moreText.classList.remove("d-none");
    btn.innerText = "Read Less";
  } else {
    moreText.classList.add("d-none");
    btn.innerText = "Read More";
  }
}

// Scroll Animation
window.addEventListener("scroll", function() {
  const section = document.getElementById("aboutSection");
  const position = section.getBoundingClientRect().top;
  const screenHeight = window.innerHeight;

  if (position < screenHeight - 100) {
    section.classList.add("fade-in", "show");
  }
});


// Symptom Checker
function checkSymptoms() {
  const selected = document.querySelectorAll(".symptom:checked");
  const resultBox = document.getElementById("resultBox");

  if (selected.length === 0) {
    alert("Please select at least one symptom.");
    return;
  }

  let result = "Mild Condition";

  selected.forEach(function(item) {
    if (item.value === "chest") result = "Possible Heart Issue. Consult Cardiologist.";
    if (item.value === "fever" && document.getElementById("cough").checked) result = "Possible Viral Infection.";
    if (item.value === "headache") result = "Stress or Migraine Symptoms.";
  });

  resultBox.className = "alert alert-info mt-3";
  resultBox.innerHTML = "<strong>Result:</strong> " + result;
  resultBox.classList.remove("d-none");
}

// Doctor Search
function searchDoctor(event) {
  event.preventDefault();
  const input = document.getElementById("searchInput").value.toLowerCase();
  const doctors = document.querySelectorAll(".doctor-card");

  doctors.forEach(function(card) {
    card.style.display = card.innerText.toLowerCase().includes(input) ? "block" : "none";
  });

  document.getElementById("doctors").scrollIntoView({ behavior: "smooth" });
}
function bookAppointment(doctorName) {
  alert("Appointment request sent to " + doctorName + "!\n\nWe will contact you shortly.");
}
s
// Appointment Form
document.getElementById("appointmentForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("patientName").value;
  const doctor = document.getElementById("doctorSelect").value;
  const msgBox = document.getElementById("appointmentMsg");

  msgBox.className = "alert alert-success mt-3 text-center";
  msgBox.innerHTML = "Appointment booked with " + doctor + "<br>Patient: " + name;
  msgBox.classList.remove("d-none");

  this.reset();
});

function submitContact(event) {
  event.preventDefault();

  const name = document.getElementById("contactName").value;
  const email = document.getElementById("contactEmail").value;
  const message = document.getElementById("contactMessage").value;

  alert("Thank you " + name + "! We will contact you soon.");

  document.getElementById("contactName").value = "";
  document.getElementById("contactEmail").value = "";
  document.getElementById("contactMessage").value = "";
}s
