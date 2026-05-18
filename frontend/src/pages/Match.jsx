import { useState } from "react";
import { API } from "../api";

export default function Match() {
  const [skills, setSkills] = useState("");
  const [result, setResult] = useState([]);
  const [ai, setAi] = useState("");

  const basicMatch = async () => {
    const res = await API.post("/match/match", {
      requiredSkills: skills.split(",").map(s => s.trim()),
      minExperience: 1
    });

    setResult(res.data);
  };

  const aiMatch = async () => {
    const res = await API.post("/match/ai/shortlist");
    setAi(res.data.choices?.[0]?.message?.content || "No AI response");
  };

  return (
    <div>
      <h3>Match Candidates</h3>

      <input
        placeholder="Skills (React, Node)"
        onChange={e => setSkills(e.target.value)}
      />

      <button onClick={basicMatch}>Basic Match</button>
      <button onClick={aiMatch}>AI Match</button>

      <hr />

      {result.map((c, i) => (
        <div key={i}>
          <b>{c.name}</b> — {(c.matchScore * 100).toFixed(2)}%
        </div>
      ))}

      <hr />

      {ai && <pre style={{ whiteSpace: "pre-wrap" }}>{ai}</pre>}
    </div>
  );
}