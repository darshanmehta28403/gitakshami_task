const express = require("express");
const cors = require("cors");
const connectDb = require("./config/connectDb");
const userRoutes = require("./src/routes/userRoutes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/users',userRoutes);

const connectServer = () => {
  const port = process.env.PORT || 3000;
  try {
    connectDb();
    app.listen(port, () => {
      console.log("Listening on: ",port);
    });
  } catch (error) {
    console.log(error);
  }
};

connectServer();
