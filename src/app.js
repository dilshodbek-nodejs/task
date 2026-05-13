import express from "express";
import router from "./routes/routes.js";
import sequelize from "./config/db.js";
import env from 'dotenv'
env.config()

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

try {
  async function connectToDatabase() {
    await sequelize.authenticate();
    await sequelize.sync({force:false, logging:false});
  }
  connectToDatabase();
} catch (error) {
    console.error('DB failed to connect', error);
}


app.use(router);


const PORT = process.env.PORT;

app.listen(PORT);
