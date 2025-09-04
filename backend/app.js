import bodyParser from "body-parser";
import express from "express";
import cors from "cors";
import mongoose from "./db.js";
import Reservation from "./model.js";
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static("../public"));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

app.post("/reservation", async (req, res) => {
    const { name, email, phone, additionalMsg } = req.body;
    
    const newReservation = await Reservation.create({
        name,
        email,
        phone,
        additionalMsg
    });

    res.status(201).send("Reservation created successfully");
});

app.listen(3000, () => {
  mongoose.connection.once("open", () => {
    console.log("Connected to the database");
  });
  console.log("Server is running on port 3000");
});