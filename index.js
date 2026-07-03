const express=require("express")
const app=express()
app.use(express.json())
const PORT=3000

const names= []

//insert
app.post("/names",(req,res)=>{
    const {name}=req.body;
    if(!name)
    {
        return res.json({
            error:"please add the name"
        })
    }

    names.push(name);
    return res.status(201).json({
        "message":"success",
        data:names
    });
})

//read all
app.get("/names",(req,res)=>{
    res.status(200).json({
        "message":"success",
        data:names
    });
});

//read one
app.get("/names/:index",(req,res)=>{
    const index=Number(req.params.index);
    if (index<0||index>=names.length){
        return res.status(404).json({
            error:"not found"
        });
    }

    res.status(200).json({
        name:names[index],
    });

})

//update
app.put("/names/:index",(req,res)=>{
    const index=Number(req.params.index);
    const {name}=req.body;
    if (index<0||index>=names.length){
        return res.status(404).json({
            error:"not found"
        });
    }
    names[index]=name;
    res.status(200).json({
        message:"sucessfully updated",
        data:names
    });
})

//delete
app.delete("/names/:index",(req,res)=>{
    const index=Number(req.params.index);
    if (index<0||index>=names.length){
        return res.status(404).json({
            error:"not found"
        });
    }
    names.splice(index,1);
    res.status(200).json({
        message:"deleted successfully",
        data:names,
    });

});

app.listen(PORT);