import dotenv from "dotenv";
dotenv.config();
import { connnectDb } from "./configs/db.js";

connnectDb();
import app from "./app.js";

let port = process.env.PORT || 3100;

app.listen(port, () => {
  console.log(`server is running at ${port}`);
});
