const express = require('express');
const mongoose = require('mongoose');
const app = express();
require('dotenv').config();
mongoose.connect(process.env.MONGO_URI).then(() => console.log("DB Connected")).catch(err => console.log(err));
app.get('/', (req, res) => {
    res.send("API running");
});
app.listen(5000, () => {
    console.log("Server running on port 5000")
});