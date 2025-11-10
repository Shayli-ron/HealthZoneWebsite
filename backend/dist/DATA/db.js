import Database from "better-sqlite3";
const db = new Database("mydatabase.db");
db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    address TEXT NOT NULL,
    addressNumber INTEGER,
    birthDay TEXT NOT NULL,
    gender TEXT,
    password TEXT NOT NULL
  )
`).run();
export function getUsers() {
    return db.prepare("SELECT * FROM users").all();
}
//# sourceMappingURL=db.js.map