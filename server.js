// Christhan Jophet K. Gutang       BSIT2 - B1
// importing necessary modules
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
// creating const for PORT so we can use from the .env file or default to 3000
const PORT = process.env.PORT || 3000;
// we use app to establish the project and use cors to allow cross-origin requests and express.json to parse incoming JSON requests
app.use(cors());
app.use(express.json());
//this is how we get a health check
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: "OK",
        message: "SIA Gutang Middleware Operational",
        timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => 
  console.log(`Gutang's Server running on port ${PORT}`),
);
