import express from 'express'
import dotenv from "dotenv";
import proxy from 'express-http-proxy';

dotenv.config();

const app=express()


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`Hello from  deployment server`);
});

app.get("/health", (req, res) => {
  res.send(`all is good`);
});



const PORT = process.env.port || 3000;

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})