const express=require('express')
const path=require('path')
const app=express()
const {v4:uuid}=require('uuid');//to create unique id
const PORT=4444;

app.use(express.json())
app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({ extended:true }))// to read req.body

let todos= [];

app.get('/todos',(req,res)=>{
    res.send(todos);
})

app.post('/todos',(req,res)=>{
    const { task }= req.body;
    todos.push({
        task,
        status:false,
        id:uuid() 
    })
    res.send({
        task,
        msg:"task added succesfully"
    })
})

app.put('/todos',(req,res)=>{
    const { id }=req.body;

    todos=todos.map((item)=>{
        if(id == item.id){
            return{
                ...item,
                status:!item.status
            }
        }
        else return item;
    })
    res.send({
        msg:"status changed successfully"
    })

})

app.delete('/todos',(req,res)=>{
    const{id}=req.body;

    todos=todos.filter((item)=>{
        return id!=item.id;
    })
    res.send({
        msg:"item deleted succesfully"
    })
})
app.put('/clear-completed',(req,res)=>{
    todos=todos.filter((item)=>{
        return !item.status;
    })
    res.send({
        msg:"completed cleared"
    })
})


app.listen(PORT)