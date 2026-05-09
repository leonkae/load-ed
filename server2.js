const express = require('express');

const app = express();

app.get("/",(req, res) => {
    res.send("Fire server 2 returning and ready")
})

app.listen(3002, () => {
    console.log("Fire server 2 is running on port 3002")
})