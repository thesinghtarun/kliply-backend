
const express = require('express');
const chalk = require('chalk');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

const baseUrl = process.env.BASEURL ;

// Middleware
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGODB)
    .then(() => {
        console.log(chalk.blue('Connected to MongoDB'));
    })
    .catch((err) => {
        console.log(chalk.red('Error connecting to MongoDB:'), err);
    });

// Routes
app.get(`${baseUrl}/`, (req, res) => {
    res.send('Hello World!');
});
app.post(`${baseUrl}/guest-login`,require('./apis/guestLogin'));
app.post(`${baseUrl}/feedback`, require('./apis/feedback'));

// Server
app.listen(process.env.PORT, () => {
    console.log(
        chalk.green(`Server is running on port ${process.env.PORT}`)
    );
});
