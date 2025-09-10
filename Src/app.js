const express =  require('express');

const app = express();

app.use('/',(req,res)=>{
    res.send("Hello From Home")
})

app.listen(3000,()=>{
    console.log("server started sucessfully");
});