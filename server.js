const express = require("express");
const path = require("path");
const morgan = require("morgan");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan("dev"));

const frontendPath = path.join(__dirname, "frontend");
app.use(express.static(frontendPath, { extensions: ['html'] }));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.use((req, res) => {
  res.status(404).send("404: File not found");
});

// Start the server
app.listen(PORT, () => {
  console.log(`AI-Labs server running at http://localhost:${PORT}`);
  console.log(`Serving static files from: ${frontendPath}`);
});
