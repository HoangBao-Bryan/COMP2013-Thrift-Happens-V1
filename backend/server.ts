//Backend server for Thrift Happens online shop 
//Import
import express, {request, response, type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItems";

//Constants Variable 

const server: Express = express()
const port: Number = 3000
const { MONGO_URI } = process.env;

//Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//COnnect and Start the server

if(!MONGO_URI) {
    throw new Error("Mongo URI is not found in .env file");
}
mongoose.connect(MONGO_URI).then(() => server.listen(port, () => {
    console.log(`Connected to DB\nServer is listing on port ${port}`)
})).catch((error) => console.log(error));

//routes
//root route
server.get("/", (req, res) => {
    res.send("Server is Live");
});

//GET data api route
server.get("/data", async (request, response) => {
    try {
        const data = await ClothesItem.find()
        response.status(200).send(data);

    } catch (error) {
        console.log(error)
        response.status(500).send(error);
    }
});