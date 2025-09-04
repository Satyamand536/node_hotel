const express=require('express');   
const router=express.Router();
const Person=require('./../models/person');
 router.get('/',async(req,res)=>{
     try {
         const data=await Person.find();
         console.log('person data fetched');
         res.status(200).json(data);
 
     } catch (error) {
         console.log('error creating person',err);
         res.status(500).json({error:'internal server error'});
     }
 })

   router.post('/',async(req,res)=>{
    try{
        const data=req.body;//get the data from request body.
        const newPerson=new Person(data);//create a new person instance using the data.

        const savedPerson=await newPerson.save();//save the person to the database.
        console.log('data saved');
        res.status(201).json(savedPerson);
    }
    catch(err){
        console.log('error creating person',err);
        res.status(500).json({error:'internal server error'});
    }


});

router.get('/:workType',async(req,res)=>{
    try {
         const workType=req.params.workType;//extract the parameter from url workType
    if(workType=='chef'|| workType=='manager'|| workType=='waiter'){
        //fetch the person data from database
       const response=await Person.find({ work: workType });
         console.log('person chef data fetched');
       res.status(200).json(response);
    }
    else{
        res.status(404).json({error:'work type not found'});
    }
    } catch (error) {
        console.log('error fetching person data', error);
        res.status(500).json({error:'internal server error'});
    }
});




router.put('/:id',async(req,res)=>{
    try {
        const personid=req.params.id;//extract the id from url
        const updatedPersonData=req.body;//get the data from request body.

        const response=await Person.findByIdAndUpdate(personid,updatedPersonData,{
            new:true,//return the updated document
            runValidators:true,//run mongoose validation

            });
            if(!response){
                return res.status(404).json({error:'person not found'});
            }

        console.log('person data updated');
        res.status(200).json(response);

    } catch (error) {
        console.log('error updating person data', error);
        res.status(500).json({error:'internal server error'});
    }
})

router.delete('/:id',async(req,res)=>{
    try {
        const personid=req.params.id;//extract the id from url
        const response=await Person.findByIdAndRemove(personid);
        if(!response){
            return res.status(404).json({error:'person not found'});
        }
        console.log('person data deleted');
        res.status(200).json({message:'person deleted successfully'});
    } catch (error) {
        console.log('error deleting person data', error);
        res.status(500).json({error:'internal server error'});
    }
})

module.exports=router;
//ab jo isko humne export kiya server.js me import krna padega tabhi to chalega.
//yahan se person hta ke server ke app.use me person lga denge sahi rhega


