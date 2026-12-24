require("dotenv").config();
const chalk = require("chalk");
const mongoose = require("mongoose");
const express = require("express");
const app = express();

const port = process.env.PORT;
const mongoUrl = process.env.MONGODB;


app.use(express.json());

///Free Routes
const guestLogin=require('./router/guestLogin');
app.use('/api/v1',guestLogin);

const authentication=require('./middleware/authentication');
app.use(authentication);
///Authenticated Routes
const feedback=require('./router/feedback');
app.use('/api/v1',feedback);



mongoose
  .connect(mongoUrl)
  .then(() => {
    app.listen(port, () => console.log(chalk.green(`Running on port:${port}`)));
    return console.log(chalk.blue("MongoDB connected"));
  })
  .catch((e) => console.log(`Mongo Error:${e}`));
