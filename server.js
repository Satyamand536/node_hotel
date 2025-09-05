const express=require('express');
const app=express();//app ke pass express ka naksha hai ya blueprint jisse e server ban skta hai.
const db=require('./db');//import the database connection from db.js;
require('dotenv').config();//import and configure dotenv to use environment variables from .env file.
const bodyParser=require('body-parser');//import body-parser to parse the request body.
app.use(bodyParser.json());//use body-parser middleware to parse json data.

const PORT=process.env.PORT||3000;//get the port number from environment variable or use 3000 as default.
//import the person model from models/person.js
const MenuItem=require('./models/menu');//import the menu model from models/menu.js

//ye sab menu hain
app.get('/',(req,res)=>{
    res.send('how can i help u sir?');
})





const personRoutes=require('./routes/personRoutes');//import the person routes from routes/personRoutes.js
app.use('/person',personRoutes);//use the person routes for all routes starting with /api

const menuRoutes=require('./routes/menuRoutes');//import the person routes from routes/personRoutes.js
app.use('/menu',menuRoutes)


//adress ke baad slash enter krne par wo data milega.
app.listen(PORT,()=>{
    console.log('server is running on port 3000');
});