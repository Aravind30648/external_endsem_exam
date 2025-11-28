import { useReducer } from "react";

const studentsList = [
  { id: 1, name: "Aravind" },
  { id: 2, name: "Rohit" },
  { id: 3, name: "Priya" },
];

const initialState = studentsList.map((s) => ({
  ...s,
  status: "Not Marked",
}));

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.id ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Attendance Tracker (useReducer)</h2>

      {/* Student List */}
      {state.map((student) => (
        <div key={student.id} style={{ marginBottom: "10px" }}>
          <strong>{student.name}</strong>

          <button
            onClick={() =>
              dispatch({ type: "MARK_PRESENT", id: student.id })
            }
            style={{ marginLeft: "10px" }}
          >
            Present
          </button>

          <button
            onClick={() =>
              dispatch({ type: "MARK_ABSENT", id: student.id })
            }
            style={{ marginLeft: "10px" }}
          >
            Absent
          </button>
        </div>
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{ marginTop: "15px", background: "red", color: "white" }}
      >
        Reset Attendance
      </button>

      {/* Attendance Table */}
      <h3 style={{ marginTop: "25px" }}>Final Attendance</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {state.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
