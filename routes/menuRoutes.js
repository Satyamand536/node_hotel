const express=require('express');   
const router=express.Router();
const MenuItem=require('./../models/menu');


router.post('/',async(req,res)=>{
    try{
        const data=req.body;//get the data from request body.
        const newMenu=new MenuItem(data);//create a new menu instance using the data.

        const response=await newMenu.save();//save the menu item to the database.
        console.log('data saved');
        res.status(200).json(response);
    }
    catch(err){
        console.log('error creating menu item',err);
        res.status(500).json({error:'internal server error'});
    }


});

//yahi wala neeche se taste routing pe parameterized calling krni hai postman pe.homework

router.get('/:taste',async(req,res)=>{
    try {
        const data=await MenuItem.find();
        console.log('menu data fetched');
        res.status(200).json(data);
    } catch (error) {
        console.log('error fetching menu items',error);
        res.status(500).json({error:'internal server error'});
    }
})






module.exports=router;
//ab jo isko humne export kiya server.js me import krna padega tabhi to chalega.
//yahan se person hta ke server ke app.use me person lga denge sahi rhega
