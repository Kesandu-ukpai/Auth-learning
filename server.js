const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require('cors');
const app = express();
const pool = require("./database")


app.use(cors());
app.use(bodyParser.json());


