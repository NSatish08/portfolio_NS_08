const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../Front end")));

// Resume download endpoint
app.get("/download-resume", (req, res) => {
  const resumePath = path.join(__dirname, "resume.pdf");
  res.download(resumePath, "resume.pdf");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
