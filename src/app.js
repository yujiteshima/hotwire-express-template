import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import commentsRouter from "./routes/comments.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.use("/", commentsRouter);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Hotwire Express template running on http://localhost:${port}`);
});
