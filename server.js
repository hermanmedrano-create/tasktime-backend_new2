const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/save-time', (req,res)=>{
    console.log(req.body);
    res.json({ ok:true, received:req.body });
});

app.get('/',(req,res)=>res.send("Backend online"));

app.listen(3000, ()=>console.log("Running"));