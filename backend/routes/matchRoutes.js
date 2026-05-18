const router = require("express").Router();
const Candidate = require("../models/Candidate");
const axios = require("axios");

// BASIC MATCHING
router.post("/match", async (req, res) => {
  const { requiredSkills, minExperience } = req.body;

  const candidates = await Candidate.find();

  const result = candidates.map(c => {
    const matched = c.skills.filter(s => requiredSkills.includes(s));
    const score = matched.length / requiredSkills.length;

    return {
      ...c._doc,
      matchScore: score
    };
  }).sort((a,b)=>b.matchScore-a.matchScore);

  res.json(result);
});


// AI SHORTLIST (OpenRouter)
router.post("/ai/shortlist", async (req, res) => {
  const candidates = await Candidate.find();

  const prompt = `
Job requires: React, Node.js (2+ years)

Candidates:
${candidates.map((c,i)=>`${i+1}. ${c.name} - ${c.skills.join(",")} - ${c.experience} years`).join("\n")}

Rank and explain best candidates.
`;

  const response = await axios.post("https://openrouter.ai/api/v1/chat/completions", {
    model: "openai/gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  }, {
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_KEY}`,
      "Content-Type": "application/json"
    }
  });

  res.json(response.data);
});

module.exports = router;