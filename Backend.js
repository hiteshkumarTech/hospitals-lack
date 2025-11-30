// server.js
const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let tenants = [];
let patients = [];
let appointments = [];

// Signup (create hospital)
app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;
  const tenant = { id: tenants.length + 1, name, email, password };
  tenants.push(tenant);
  res.json({ message: "Hospital created", tenant });
});

// Add patient
app.post("/patients", (req, res) => {
  const { tenant_id, name, age, phone } = req.body;
  const patient = { id: patients.length + 1, tenant_id, name, age, phone };
  patients.push(patient);
  res.json({ message: "Patient added", patient });
});

// Book appointment
app.post("/appointments", (req, res) => {
  const { tenant_id, patient_id, date, doctor } = req.body;
  const appt = { id: appointments.length + 1, tenant_id, patient_id, date, doctor };
  appointments.push(appt);
  res.json({ message: "Appointment booked", appt });
});

// List Patients
app.get("/patients/:tenant_id", (req, res) => {
  const tenant_id = Number(req.params.tenant_id);
  res.json(patients.filter(p => p.tenant_id === tenant_id));
});

// List Appointments
app.get("/appointments/:tenant_id", (req, res) => {
  const tenant_id = Number(req.params.tenant_id);
  res.json(appointments.filter(a => a.tenant_id === tenant_id));
});

app.listen(5000, () => console.log("Server running"));
