import { useState } from "react";

export default function App() {
  const backend = "https://your-backend.onrender.com";

  const [tenant, setTenant] = useState(null);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const signup = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    let res = await fetch(backend + "/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: f.get("name"),
        email: f.get("email"),
        password: f.get("password")
      }),
    });
    res = await res.json();
    setTenant(res.tenant);
  };

  const addPatient = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    await fetch(backend + "/patients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant_id: tenant.id,
        name: f.get("name"),
        age: f.get("age"),
        phone: f.get("phone")
      }),
    });
    loadPatients();
  };

  const loadPatients = async () => {
    let res = await fetch(backend + "/patients/" + tenant.id);
    res = await res.json();
    setPatients(res);
  };

  const bookAppt = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    await fetch(backend + "/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tenant_id: tenant.id,
        patient_id: f.get("patient"),
        date: f.get("date"),
        doctor: f.get("doctor")
      }),
    });
    loadAppointments();
  };

  const loadAppointments = async () => {
    let res = await fetch(backend + "/appointments/" + tenant.id);
    res = await res.json();
    setAppointments(res);
  };

  return (
    <div style={{ padding: 20 }}>
      {!tenant && (
        <form onSubmit={signup}>
          <h2>Hospital Signup</h2>
          <input name="name" placeholder="Hospital Name" required /> <br />
          <input name="email" placeholder="Email" required /> <br />
          <input name="password" placeholder="Password" required /> <br />
          <button>Signup</button>
        </form>
      )}

      {tenant && (
        <>
          <h2>Welcome, {tenant.name}</h2>

          <h3>Add Patient</h3>
          <form onSubmit={addPatient}>
            <input name="name" placeholder="Patient Name" /> <br />
            <input name="age" placeholder="Age" /> <br />
            <input name="phone" placeholder="Phone" /> <br />
            <button>Add</button>
          </form>

          <h3>Patients</h3>
          <button onClick={loadPatients}>Load Patients</button>
          {patients.map((p) => (
            <p key={p.id}>{p.name} — {p.phone}</p>
          ))}

          <h3>Book Appointment</h3>
          <form onSubmit={bookAppt}>
            <select name="patient">
              {patients.map((p) => (
                <option value={p.id}>{p.name}</option>
              ))}
            </select>
            <br />
            <input name="doctor" placeholder="Doctor Name" /> <br />
            <input name="date" type="date" /> <br />
            <button>Book</button>
          </form>

          <h3>Appointments</h3>
          <button onClick={loadAppointments}>Load Appointments</button>
          {appointments.map((a) => (
            <p key={a.id}>{a.date} — {a.doctor}</p>
          ))}
        </>
      )}
    </div>
  );
}
