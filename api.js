import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express()
const PORT = 3000;

const connetDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("conectado ao mongoDB")
    } catch (error) {
        console.log("NÃO conectado ao mongoDB")
        }
}

connetDB();

app.get("/",(req,res) => {
    res.send("Olá mundo")
})

app.listen(PORT, () =>{
    console.log(`O servidor está rodando na porta ${PORT}`)
})