import app from "./app.js";
import dotenv from "dotenv";
import { sequelize } from "./database.js";

dotenv.config();

const { PORT } = process.env;

app.listen(PORT, async () => {
  console.log(`Listening at PORT ${PORT} `);
await sequelize.sync({ force: false })
});
