import express from "express";
import cors from "cors";
import dbConnection from "./config.js";
import estudiantesRoutes from "./routes/estudiantesRoutes.js";
const app = express();
dbConnection();
app.use(cors());
app.use(express.json());
app.use("/estudiantes", estudiantesRoutes);
app.listen(3000, () => {
   console.log("Servidor corriendo");
});