import 'reflect-metadata'
import {DataSource} from "typeorm"

export const AppDataSource = new DataSource({
    type:"postgres",
    host:"localhost",
    port:5432,
    username:"postgres",
    password:"isma@123",
    database:"todo",
    synchronize:true,
    entities:["src/Entities/**/*.ts"],
    migrations:["src/Entities/migration/**/*.ts"],
    subscribers:["src/Entities/subscribers/**/*.ts"]

})

