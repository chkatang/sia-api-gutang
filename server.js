// Christhan Jophet K. Gutang       BSIT2 - B1
// importing necessary modules
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const itemRoute = require("./src/routes/itemRoute");
// creating const for PORT so we can use from the .env file or default to 3000
const PORT = process.env.PORT || 3000;
// middleware to allow cross-origin requests and parse JSON request bodies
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
// we use the itemRoute for all requests to /api/items
app.use("/api/items", itemRoute);

app.listen(PORT, () => 
  console.log(`Gutang's Server running on port ${PORT}`),
);
