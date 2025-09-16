import express from "express";

const app = express()
const PORT = 3000;

app.get("/",(req,res) => {
    res.send("Olá mundo")
})

app.listen(PORT, () =>{
    console.log(`O servidor está rodando na porta ${PORT}`)
})