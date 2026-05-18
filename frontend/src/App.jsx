import { useState } from "react";
import AddCandidate from "./pages/AddCandidate";
import Candidates from "./pages/Candidates";
import Match from "./pages/Match";

export default function App() {
  const [page, setPage] = useState("add");

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>AI Candidate Shortlisting System</h2>

      <button onClick={() => setPage("add")}>Add</button>
      <button onClick={() => setPage("list")}>Candidates</button>
      <button onClick={() => setPage("match")}>Match</button>

      <hr />

      {page === "add" && <AddCandidate />}
      {page === "list" && <Candidates />}
      {page === "match" && <Match />}
    </div>
  );
}