import express from "express";
import cors from "cors";

import productRoutes from "./routes/products.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Running");
});

app.use("/products", productRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});