import express from "express";
import connectDB from "./db/dbConnect.js";
import dotenv from "dotenv";
import cors from "cors";

import userRouter from "./routes/userRoutes.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  console.log("Root route hit!");
  res.send("Server root is running!");
});

app.use("/api/v1/user", userRouter);

connectDB()
  .then(() => {
    const PORT = process.env.PORT;
    app.listen(PORT, "127.0.0.1", () => {
      console.log(`server is running at http://127.0.0.1:${PORT} (with DB)`);
    });
  })
  .catch((error) => {
    console.log(`db error!!`, error);
    process.exit(1);
  });
