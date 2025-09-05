const mongoose = require("mongoose");
//db.js--responsible for database connection.
require("dotenv").config(); // add this line on top

// const mongoURL=process.env.MONGODB_URL_LOCAL;
const mongoURL = process.env.MONGODB_URL;


//define the mongodb url
//ye local databse se connect ho rha hai.
//const mongoURL='mongodb://localhost:27017/hotels'//replace 'mydatabase' with your database name.
//ye online databse se connect ho rha hai.:

//setup mongodb connection

mongoose.connect(mongoURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

//get the default connection
const db = mongoose.connection;

//define event listenrs for database connection
db.on("connected", () => {
  console.log("connected to mongodb server");
});

db.on("error", (err) => {
  console.error("Error connecting to mongodb server:", err);
});

db.on("disconnected", () => {
  console.log("disconnected from mongodb server");
});

//export the db connection

module.exports = db;

//in sab ke baad mongodb se connect krne ke liye :
// to start-net start MongoDB
//TO STOP- net stop MongoDB
