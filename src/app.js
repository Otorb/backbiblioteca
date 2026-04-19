import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import bookController from "./routes/book.routes.js";
import peopleController from "./routes/people.routes.js";
import loanController from "./routes/loan.routes.js";
import useController from "./routes/user.routes.js";

const app = express();

app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.json({ limit: "50mb" }));
app.use(cookieParser());
app.use(morgan("dev"));
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*"); // update to match the domain you will make the request from
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept",
  );
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, DELETE");
  next();
});

app.use("/", bookController);
app.use("/", peopleController);
app.use("/", loanController);
app.use("/", useController);

export default app;
