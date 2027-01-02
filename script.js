
// Doctor Information
const doctors = [
    {
        id: 1,
        name: "Dr. Rahul Sharma",
        specialization: "Cardiologist",
        fee: 500,
        icon: "👨‍⚕️"
    },
    {
        id: 2,
        name: "Dr. Priya Verma",
        specialization: "Dermatologist",
        fee: 400,
        icon: "👩‍⚕️"
    },
    {
        id: 3,
        name: "Dr. Amit Patel",
        specialization: "Neurologist",
        fee: 700,
        icon: "👨‍⚕️"
    },
    {
        id: 4,
        name: "Dr. Sneha Gupta",
        specialization: "Dentist",
        fee: 500,
        icon: "👩‍⚕️"
    },
    {
        id: 5,
        name: "Dr. Prasanna Deshmukh",
        specialization: "Dentist",
        fee: 500,
        icon: "👨‍⚕️"
    }
];

// Get saved appointments
let appointments =
    JSON.parse(localStorage.getItem("appointments")) || [];

// Display Doctors
function displayDoctors() {
    const doctorList = document.getElementById("doctorList");
    const doctorSelect = document.getElementById("doctor");

    doctorList.innerHTML = "";
    doctorSelect.innerHTML = '<option value="">Select Doctor</option>';

    doctors.forEach(doctor => {
        doctorList.innerHTML += `
            <div class="doctor-card">
                <div class="doctor-icon">${doctor.icon}</div>
                <h3>${doctor.name}</h3>
                <p>${doctor.specialization}</p>
                <p>Consultation Fee: ₹${doctor.fee}</p>
                <button onclick="selectDoctor(${doctor.id})">
                    Book Now
                </button>
            </div>
        `;

        doctorSelect.innerHTML += `
            <option value="${doctor.id}">
                ${doctor.name} - ${doctor.specialization}
            </option>
        `;
    });
}

// Select Doctor
function selectDoctor(id) {
    document.getElementById("doctor").value = id;
    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Set minimum booking date
document.getElementById("date").min =
    new Date().toISOString().split("T")[0];

// Save Appointments
document.getElementById("bookingForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const email = document.getElementById("patientEmail").value.trim();
    const doctorId = Number(document.getElementById("doctor").value);
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const reason = document.getElementById("reason").value.trim();

    const doctor = doctors.find(d => d.id === doctorId);

    if (!doctor || !name || !email || !reason) {
        alert("Please fill all required fields.");
        return;
    }

    if (date < new Date().toLocaleDateString("en-CA")) {
        alert("Please select a future date.");
        return;
    }

    // Check duplicate appointment slot
    const slotBooked = appointments.some(a =>
        a.doctorId === doctorId &&
        a.date === date &&
        a.time === time &&
        a.status !== "Cancelled"
    );

    if (slotBooked) {
        alert("This appointment slot is already booked!");
        return;
    }

    const appointment = {
        id: Date.now(),
        name,
        email,
        doctorId,
        doctor: doctor.name,
        date,
        time,
        reason,
        status: "Confirmed"
    };

    appointments.push(appointment);

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    document.getElementById("message").textContent =
        "Appointment booked successfully!";

    this.reset();

    displayAppointments();
    updateAdminDashboard();
});

// Display Appointments
function displayAppointments() {

    const list = document.getElementById("appointmentList");

    list.innerHTML = "";

    appointments.forEach(appointment => {

        list.innerHTML += `
            <tr>
                <td>${escapeHTML(appointment.name)}</td>
                <td>${escapeHTML(appointment.doctor)}</td>
                <td>${escapeHTML(appointment.date)}</td>
                <td>${escapeHTML(appointment.time)}</td>
                <td>${escapeHTML(appointment.status)}</td>
                <td>
                    ${
                        appointment.status !== "Cancelled"
                        ? `<button class="cancel-btn"
                            onclick="cancelAppointment(${appointment.id})">
                            Cancel
                           </button>`
                        : "Cancelled"
                    }
                </td>
            </tr>
        `;
    });
}

// Escape user input before displaying it
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Cancel Appointment
function cancelAppointment(id) {

    if (!confirm("Are you sure you want to cancel?")) {
        return;
    }

    appointments = appointments.map(a =>
        a.id === id
            ? {...a, status: "Cancelled"}
            : a
    );

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    displayAppointments();
    updateAdminDashboard();
}

// Admin Dashboard
function updateAdminDashboard() {

    document.getElementById("totalAppointments").textContent =
        appointments.length;

    document.getElementById("confirmedAppointments").textContent =
        appointments.filter(a => a.status === "Confirmed").length;

    document.getElementById("cancelledAppointments").textContent =
        appointments.filter(a => a.status === "Cancelled").length;
}

// Demo Admin Login
function adminLogin() {

    const password = prompt("Enter Admin Password:");

    if (password === "admin123") {
        alert(
            "Admin Login Successful!\n" +
            "Total Appointments: " + appointments.length
        );

        displayAppointments();
        updateAdminDashboard();
    } else if (password !== null) {
        alert("Incorrect Admin Password!");
    }
}

// Demo Patient Login
function showLogin() {

    const email = prompt("Enter your email:");

    if (email) {
        alert("Welcome! " + email);
    }
}

// Initialize Application
displayDoctors();
displayAppointments();
updateAdminDashboard();
