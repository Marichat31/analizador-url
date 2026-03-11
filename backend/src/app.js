import express from "express";
import analizarRutas from "./routes/analizarRutas.js";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
//middleware para leer json
app.use(express.json());

//ruta base
app.get("/", (req, res) => {
    res.json({ message: "API corriendo correctamente" });
})


app.use("/analizar", analizarRutas);

//Puerto
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
