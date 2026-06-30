const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require("express");
const cors = require('cors');
const app = express();
const db = require("./database")
const bodyParser = require("body-parser");


app.use(cors());
app.use(bodyParser.json());


app.listen(3000, ()=> {
    console.log('Server is running on port http://localhost:3000');
})