import sqlite3 from "sqlite3";
export function databaseConnection() {
  const db = new sqlite3.Database("./db.sqlite", (err) => {
    if (err) console.log(err);
    else console.log("Connected to SQLite");
  });
  return db;
}


