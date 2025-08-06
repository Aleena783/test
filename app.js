const express=require('express');
const app=express();
const port=3000;


app.use(express.json());
app.use(express.urlencoded({extended:true}));

const  basicRoutes=require('./routes/basicRoutes');
app.use('/basic',basicRoutes)






app.listen(port,()=>{
    console.log(`the app is listening at ${3000}`)
})