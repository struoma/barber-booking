import { useState } from "react";

export default function Booking() {
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("/api/webhook-test/barber-booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();
    setMessage(data.message || "Booking submitted!");
  };

  return (
    <div className="max-w-lg mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Book an Appointment</h1>

      {message && (
        <div className="mb-4 p-3 rounded bg-blue-100 text-blue-800">
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        >
          <option value="">Select Service</option>
          <option value="Classic Cut">Classic Cut</option>
          <option value="Skin Fade">Skin Fade</option>
          <option value="Beard Trim">Beard Trim</option>
          <option value="Kids Cut">Kids Cut</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded hover:bg-gray-800 transition"
        >
          Book Now
        </button>
      </form>
    </div>
  );
}
