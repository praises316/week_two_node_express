const express = require("express");
const path = require("path");
require("dotenv").config();



const app = express();
const PORT = process.env.PORT;


app.use(express.json());

app.use((request,response,next) => {
    // console.log(`${request.method} ${request.url}`);
    console.log(`${request.method} ${request.url}  - ${new Date()}`); 
    next();
})

app.use(express.static("public"));


app.get("/", (request,response) => {
    response.send("My week 2 API");
});

app.post ("/user", (request,response) => {
    const {name, email}    = request.body;
    if(!name || !email) {
        return response.status(400).json({
            error:"Name and email are required"
        });
    } 
    response.json({
        message: `Hello,${name}!`
    });
});


app.get("/user/:id",(request,response) =>{
    const id = request.params.id;
    response.json({
        message:`User ${id} profile`
    });
});

app.listen(PORT,() => {
    console.log(`Server running on http://localhost:${PORT}`);
});