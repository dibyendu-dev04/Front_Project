import { useState } from "react";
import StudentCard from "./StudentCard";

function StudentList({ students }) {
  const [sortOrder, setSortOrder] = useState("desc");

  const sortedStudents = [...students].sort((a, b) => {
    if (sortOrder === "desc") {
      return b.cgpa - a.cgpa;
    }

    return a.cgpa - b.cgpa;
  });

  return (
    <section className="student-section">
      <div className="sort-container">
        <button
          onClick={() =>
            setSortOrder(sortOrder === "desc" ? "asc" : "desc")
          }
        >
          Sort by CGPA:{" "}
          {sortOrder === "desc" ? "High to Low" : "Low to High"}
        </button>
      </div>

      <div className="student-list">
        {sortedStudents.map((student) => (
          <StudentCard
            key={student.roll}
            student={student}
          />
        ))}
      </div>
    </section>
  );
}

export default StudentList;