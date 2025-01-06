const express = require("express");
const connectDB = require("./config/db");

const utilisateurRoutes = require("./routes/utilisateurs");

const app = express();
connectDB();
// test
