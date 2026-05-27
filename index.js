
const express=require('express');

const app=express();

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

//http://localhost:3002/sum/1/2
app.get("/sum/:a/:b",(req,res)=>{
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);

    const sum=a+b;

    res.json({
        ans: sum
    })
})

app.get("/sub/:a/:b",(req,res)=>{
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);  

    const sub=a-b;

    res.json({
        ans: sub
    })
})

app.get("/mul/:a/:b",(req,res)=>{
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);  

    const mul=a*b;

    res.json({
        ans: mul
    })
})

app.get("/div/:a/:b",(req,res)=>{
    const a=parseInt(req.params.a);
    const b=parseInt(req.params.b);  

    if(b===0){
        return res.json({
            ans:"Cannot divide by zero"
        })
    }

    const div=a/b;

    res.json({
        ans: div
    })
})

app.listen(3002);