import { useEffect, useState } from "react";
import { API } from "../api";

export default function Candidates() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/candidates").then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h3>All Candidates</h3>

      {data.map((c, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h4>{c.name}</h4>
          <p>{c.email}</p>
          <p>Skills: {c.skills.join(", ")}</p>
          <p>Experience: {c.experience} yrs</p>
        </div>
      ))}
    </div>
  );
}