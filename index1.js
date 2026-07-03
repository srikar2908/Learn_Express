//import express
const express=require("express");
//create instance
const app= express();

//use express json for data reading
app.use(express.json());
//make a port
const PORT=3000;

const names_data= []
//demo function to use req and res
function hello(req,res)
{
    //for displaying on screen response
    //res.send("hello, i am srikar!!");
    //to send data in proper format we send in json format
    res.json({
        "message":"hello, i am srikar!!"
    })
}

//function for adding 2 numbers
//www.localhost:3000/add?a=5&b=6
function add(req,res)
{
    let a=Number(req.query.a);
    let b=Number(req.query.b);
    let ans=a+b;
    res.json({
        "result":ans
    })
}

//function for caluclating volume of sphere
//www.localhost:3000/spherevolume?r=5
function spherevolume(req,res)
{
    let r=Number(req.query.r);
    let volume=4/3*Math.PI*(r**3);
    res.json({
        "volume of sphere":volume.toFixed(3)
    })
}

///www.localhost:3000/username--post method
function username(req,res)
{
    const {name}=req.body;
    if(!name)
    {
        return res.json({
            error:"please add the name"
        })
    }

    names_data.push(name);
    return res.json({
        "message":"success",
        data:names_data
    });
}



//route the function to application
app.get("/",hello);
//route for add function
app.get("/add",add);
//route for volume of sphere
app.get("/spherevolume",spherevolume);
//route for posting name
app.post("/username",username);
//run on port number
app.listen(PORT);
