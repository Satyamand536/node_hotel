//db.js--responsible for database connection.
const mongoose=require("mongoose");
//define the mongodb url
const mongoURL='mongodb://localhost:27017/hotels'//replace 'mydatabase' with your database name.

//setup mongodb connection

mongoose.connect(mongoURL,{
    useNewUrlParser:true,
    useUnifiedTopology:true
})

//get the default connection
const db=mongoose.connection;

//define event listenrs for database connection
db.on('connected',()=>{
    console.log('connected to mongodb server');
});

db.on('error', (err) => {
    console.error('Error connecting to mongodb server:', err);
});

db.on('disconnected',()=>{
    console.log('disconnected from mongodb server');
});
//export the db connection

module.exports=db;

//in sab ke baad mongodb se connect krne ke liye :
// to start-net start MongoDB
//TO STOP- net stop MongoDB