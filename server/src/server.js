import "dotenv/config";
import mongoose from "mongoose";
import { env } from "./config/env.js";
import app from "./app.js";

mongoose
  .connect(env.MONGO_URI)
  .then(() => app.listen(env.PORT, () => console.log(`API on :${env.PORT}`)))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
