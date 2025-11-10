import Database from "better-sqlite3";
import { lessonsData } from "../DATA/lessonsData.js";

const db = new Database("dbLessons.db");

//CREATE TABLE IF NOT EXIST
//db.prepare("DROP TABLE IF EXISTS lessons").run();

db.prepare(`
  CREATE TABLE IF NOT EXISTS lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    instructor TEXT NOT NULL,
    weekNumber INTEGER NOT NULL,
    year INTEGER NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    durationMinutes INTEGER NOT NULL,
    capacity INTEGER NOT NULL,
    registeredCount INTEGER NOT NULL,
    registeredUserIds TEXT,
    location TEXT NOT NULL,
    price REAL NOT NULL,
    createdAt TEXT NOT NULL,
    tags TEXT
  )
`).run();

console.log("lessons db created");

//CREATE OBJEXT FOR ROW 
export interface LessonObj {
  id: number;
  name: string;
  weekNumber: number;
  year: number;
  date: string;
  time: string;
  durationMinutes: number;
  capacity: number;
  registeredCount: number;
  registeredUserIds: number[];
  instructor: string;
  location: string;
  price: number;
  createdAt: string;
  tags: string[];
}

//INSERTING lesson (NEW ROW OBJECT) INTO EXISTING TABLE
export function insertLessonsData(lesson: LessonObj) {
  const stmt = db.prepare(`
    INSERT INTO lessons
    (name, instructor, weekNumber, year, date, time, durationMinutes, capacity, registeredCount, registeredUserIds, location, price, createdAt, tags)
    VALUES (@name, @instructor, @weekNumber, @year, @date, @time, @durationMinutes, @capacity, @registeredCount, @registeredUserIds, @location, @price, @createdAt, @tags)
  `);

  const dataToInsert = {
    //copy all values from 'lesson' into new object dataToInsert
    ...lesson,
    //registeredUserIds is an (array of numbers) but sql cant save arrays strightly, just string, numbers etc.. registeredUserIds: [101, 102, 103]
    //so JSON.stringify is converting the array to string "[101,102,103]"
    registeredUserIds: JSON.stringify(lesson.registeredUserIds),
    //["yoga", "beginner", "morning"]--->'["yoga","beginner","morning"]'
    tags: JSON.stringify(lesson.tags)
  };

  return stmt.run(dataToInsert);
}


//INSERTING ALL LESSONS///////////////////////////////////
export function insertAllLessons() {
  //count rows in table
  const countStmt = db.prepare("SELECT COUNT(*) as count FROM lessons");
  //run the query and return the first row of the result
  //.get() - returnning obj in unknown so we tell him to get it as {count : number}
  const row = countStmt.get() as { count: number };
  
  //row.count is a number type
  //if there are no rows at all , add all lessons from the array lessonsData to table
  if (row.count === 0) {
    lessonsData.forEach(lesson => insertLessonsData(lesson));
    console.log(`${lessonsData.length} lessons inserted successfully`);
  } else {
    //if there is data - do not do anything
    console.log("Lessons already exist in the database");
  }
}

insertAllLessons();


//GET ALL LESSONS//////////////////////////////////////
export function getLessonss(): LessonObj[] {
  //preapre query to get all rows from table
  const stmt = db.prepare("SELECT * FROM lessons");
  //running the query and return all rows
  //better-sqlite3 is returnning an obj in unknown[], so we need as to explain TS what exacly the values in every row
  const rows = stmt.all() as {
    id: number;
    name: string;
    instructor: string;
    weekNumber: number;
    year: number;
    date: string;
    time: string;
    durationMinutes: number;
    capacity: number;
    registeredCount: number;
    registeredUserIds: string; // stored as JSON string
    location: string;
    price: number;
    createdAt: string;
    tags: string; // stored as JSON string
  }[];

  //converting every row --> to LessonObj type
  return rows.map(row => ({
    id: row.id,
    name: row.name,
    instructor: row.instructor,
    weekNumber: row.weekNumber,
    year: row.year,
    date: row.date,
    time: row.time,
    durationMinutes: row.durationMinutes,
    capacity: row.capacity,
    registeredCount: row.registeredCount,
    //save as a string in DB '["u1", "u2", "u3"]' -->real arrays
    registeredUserIds: JSON.parse(row.registeredUserIds),
    location: row.location,
    price: row.price,
    createdAt: row.createdAt,
    tags: JSON.parse(row.tags)
  }));
}


//GET LESSON BY ID////////////////////////////////
export function getLessonById(id: number): LessonObj | undefined {
  const stmt = db.prepare("SELECT * FROM lessons WHERE id = ?");
  const row = stmt.get(id) as {
    id: number;
    name: string;
    instructor: string;
    weekNumber: number;
    year: number;
    date: string;
    time: string;
    durationMinutes: number;
    capacity: number;
    registeredCount: number;
    registeredUserIds: string;
    location: string;
    price: number;
    createdAt: string;
    tags: string;
  } | undefined;

  if (!row) return undefined;

  return {
    id: row.id,
    name: row.name,
    instructor: row.instructor,
    weekNumber: row.weekNumber,
    year: row.year,
    date: row.date,
    time: row.time,
    durationMinutes: row.durationMinutes,
    capacity: row.capacity,
    registeredCount: row.registeredCount,
    registeredUserIds: JSON.parse(row.registeredUserIds||"[]"),
    location: row.location,
    price: row.price,
    createdAt: row.createdAt,
    tags: JSON.parse(row.tags||"[]")
  };
}

export function deleteLesson(id: number) {
  const stmt = db.prepare("DELETE FROM lessons WHERE id = ?");
  stmt.run(id);
  console.log(`Lesson ${id} deleted successfully`);
}
