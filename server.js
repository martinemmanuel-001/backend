import express from "express";
import connectDB from "./config/database.js";

import memberRoute from "./memberoute/memberRoute.js"
import cors from "cors"

const app = express();
connectDB();
app.use(cors({
    origin: "http://127.0.0.1:5500", credentials : true
}))
app.use(express.json());
const PORT = 3000;

app.get("/",(req, res) =>{
    res.send("welcome home")
});
app.use("/api", memberRoute)
app.listen(PORT, () =>{
    console.log(`server is running on port http://localhost:${PORT}`);
});