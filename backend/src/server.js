import "dotenv/config";
import { initializeDatabase } from "./config/db.js";
import app from "./app.js";

const port = Number(process.env.PORT) || 5000;

try {
  await initializeDatabase();
  app.listen(port, () => {
    console.log(`Todo API listening at http://localhost:${port}`);
    console.log("PostgreSQL connection ready");
  });
} catch (error) {
  console.error("Could not start the API. Check PostgreSQL and backend/.env.");
  console.error(error.message);
  process.exitCode = 1;
}