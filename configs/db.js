import { Pool } from "pg";
import fs from "fs";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "homework",
  password: "1234",
  port: 5432,
});

let connnectDb = async () => {
  await pool.connect();
  let createMigrations = pool.query(`
    CREATE TABLE IF NOT EXISTS migrations( id SERIAL PRIMARY KEY, 
    file_name varchar(25) not null, 
     created_at TIMESTAMPTZ DEFAULT NOW() 
    )`);
  //

  let migrations = await pool.query(
    "Select DISTINCT file_name from migrations",
  );
  migrations = migrations.rows.map((val) => val.file_name);
  console.log(migrations, "migration");

  let files = fs
    .readdirSync("./configs/migrations", { withFileTypes: true })
    .filter(
      (item) =>
        !item.isDirectory() &&
        item.name.endsWith(".up.sql") &&
        !migrations.includes(item.name),
    )
    .map((item) => item.name);
  console.log(files);
  for (let file of files) {
    let data = fs.readFileSync(`./configs/migrations/${file}`, "utf-8");
    if (data) {
      await pool.query(data);
      await pool.query(`insert into migrations(file_name) values($1)`, [file]);
    }
  }
};
// insert into migrations(file_name) values(),()
export default pool;

export { connnectDb };
