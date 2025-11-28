import React, { useReducer } from "react";

const initialStudents = [
  { id: 1, name: "Arun", status: "absent" },
  { id: 2, name: "Banu", status: "absent" },
  { id: 3, name: "Charan", status: "absent" },
];

function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.id ? { ...student, status: "present" } : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.id ? { ...student, status: "absent" } : student
      );

    case "RESET":
      return state.map((student) => ({ ...student, status: "absent" }));

    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialStudents);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Classroom Attendance</h1>

      <div className="space-y-4">
        {students.map((student) => (
          <div
            key={student.id}
            className="flex justify-between items-center bg-gray-200 p-3 rounded"
          >
            <span className="font-medium">{student.name}</span>
            <div className="space-x-2">
              <button
                onClick={() =>
                  dispatch({ type: "MARK_PRESENT", id: student.id })
                }
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Present
              </button>

              <button
                onClick={() =>
                  dispatch({ type: "MARK_ABSENT", id: student.id })
                }
                className="px-3 py-1 bg-red-600 text-white rounded"
              >
                Absent
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => dispatch({ type: "RESET" })}
        className="mt-5 px-4 py-2 bg-blue-700 text-white rounded"
      >
        Reset Attendance
      </button>

      <h2 className="text-xl font-semibold mt-8">Final Attendance</h2>

      <table className="w-full mt-3 border">
        <thead>
          <tr className="bg-gray-300">
            <th className="border p-2">Student</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td className="border p-2">{s.name}</td>
              <td
                className={`border p-2 font-semibold ${
                  s.status === "present" ? "text-green-700" : "text-red-700"
                }`}
              >
                {s.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
