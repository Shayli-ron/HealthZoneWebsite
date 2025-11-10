import { useEffect, useState, useMemo } from "react";
import lessonsbgtable from '../assets/lessonsbgtable.png';
import ToBackPrevPage from "../components/ToBackPrevPage";

interface Lesson {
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
  tags: string[];
}

export default function Lessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);

  
  // GET LESSONS TABLE
  useEffect(() => {
    fetch("http://localhost:5000/api/lessons")
      .then((res) => res.json())
      .then((data) => setLessons(data))
      .catch((err) => console.error("Error loading lessons:", err));
  }, []);

  // Calculate CURRENT WEEK NUMBER
  const currentWeek = getCurrentWeekNumber();

  // Filter current week lessons
  const filteredLessons = lessons.filter((l) => l.weekNumber === currentWeek);

  // Days names
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Group lessons by day
  const lessonsByDay = useMemo(() => {
    const grouped: Record<string, Lesson[]> = {};
    days.forEach((day) => (grouped[day] = []));
    filteredLessons.forEach((lesson) => {
      const dayName = days[new Date(lesson.date).getDay()];
      grouped[dayName].push(lesson);
    });
    Object.values(grouped).forEach((list) =>
      list.sort((a, b) => a.time.localeCompare(b.time))
    );
    return grouped;
  }, [days, filteredLessons]);



  return (
    <div
      className="w-screen min-h-screen bg-cover bg-center flex flex-col items-center overflow-auto"
      style={{ backgroundImage: `url(${lessonsbgtable})` }}
    >
  <div className="w-full h-20 bg-black opacity-95 flex items-center justify-between px-4 sticky top-0 z-10">
  <span className="text-amber-50 text-4xl font-bold mx-auto">
    🌿 Lessons This Week 🌿
  </span>
  
  <ToBackPrevPage toNavigation="/mainPage" />
</div>



      <div className="w-[90%] mt-6 p-6 mx-auto bg-white/70 rounded flex flex-col items-center">

        <table className="w-full border border-amber-100 text-sm text-center mt-4">
          <thead>
            <tr className="bg-amber-100">
              {days.map((day) => (
                <th
                  key={day}
                  className="border px-3 py-2 text-green-800 text-3xl w-1/7"
                >
                  {day}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              {days.map((day) => (
                <td
                  key={day}
                  className="border align-top p-2 bg-[rgba(255,251,235,0.7)] w-1/7"
                >
                  {lessonsByDay[day].length === 0 ? (
                    <div className="text-amber-950 italic">No lessons</div>
                  ) : (
                    lessonsByDay[day].map((lesson) => (
                      <div
                        key={lesson.id}
                        className="mb-2 p-2 rounded bg-amber-200 border border-green-200 shadow-sm
                                   hover:opacity-70 hover:scale-110 transition-transform duration-1000 ease-in-out"
                      >
                        <div className="font-bold text-amber-500 text-2xl">{lesson.time}</div>
                        <div className="font-bold text-neutral-600">{lesson.name}</div>
                        <div className="text-xs text-gray-500">{lesson.instructor}</div>
                        <div className="text-xs text-gray-600">
                          {lesson.registeredCount}/{lesson.capacity}
                        </div>
                        <div className="text-xs text-gray-600">{lesson.location}</div>
                      
                      <button>sign lesson</button>
                      </div>
                    ))
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// פונקציה לחישוב מספר השבוע הנוכחי
function getCurrentWeekNumber() {
  const today = new Date();
  const oneJan = new Date(today.getFullYear(), 0, 1);
  const numberOfDays = Math.floor(
    (today.getTime() - oneJan.getTime()) / (24 * 60 * 60 * 1000)
  );
  return Math.ceil((today.getDay() + 1 + numberOfDays) / 7);
}
