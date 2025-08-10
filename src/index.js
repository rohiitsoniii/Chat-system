import express from "express";
import massageRoutes from "./routes/massage.routes.js";
import userRoutes from "./routes/user.routes.js";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/dbConnect.js";


const app = express();
dotenv.config({
    path: ".env"
})
app.use(cors(
  {
      origin: "*"
  }
));
const port = process.env.PORT || 5000;
app.get("/", (req, res) => {
    res.send("Server is running");
})
app.use(express.json());
app.use("/api/massage", massageRoutes);
app.use("/api/user", userRoutes);

connectDB()
  .then(() => {
    
    app.listen(port, () => {
        console.log(process.env.MONGO_URL);
      console.log(`Server is running on http://localhost:${port}`);
    });
  })
  .catch(error => {
    console.log("Database connection failed:", error);
    process.exit(1); // Exit if database connection fails
  });



export default app;