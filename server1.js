const express = require('express');

const app = express();

app.get("/",(req, res) => {
    res.send("Fire server 1 returning and ready")
})

app.listen(3001, () => {
    console.log("Fire server 1 is running on port 3001")
})