import { Sequelize } from 'sequelize';
import env from 'dotenv'
env.config()

const dbPassword = process.env.DB_PASSWORD
const dbHost = process.env.DB_HOST
const dbUser = process.env.DB_USER
const dbName = process.env.DB_NAME


const sequelize = new Sequelize(dbName, dbUser, dbPassword, {
  host: dbHost,
  dialect: 'postgres',
  schema: 'public',
});


export default sequelize;