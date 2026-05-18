import { useState } from "react";
import { API } from "../api";

export default function AddCandidate() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    experience: ""
  });

  const submit = async () => {
    await API.post("/candidates", {
      name: form.name,
      email: form.email,
      skills: form.skills.split(",").map(s => s.trim()),
      experience: Number(form.experience)
    });

    alert("Candidate Added!");
  };

  return (
    <div>
      <h3>Add Candidate</h3>

      <input placeholder="Name"
        onChange={e => setForm({ ...form, name: e.target.value })} />
      <br />

      <input placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })} />
      <br />

      <input placeholder="Skills (React, Node)"
        onChange={e => setForm({ ...form, skills: e.target.value })} />
      <br />

      <input placeholder="Experience"
        onChange={e => setForm({ ...form, experience: e.target.value })} />
      <br />

      <button onClick={submit}>Submit</button>
    </div>
  );
}