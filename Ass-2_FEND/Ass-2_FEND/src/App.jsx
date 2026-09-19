import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const students = [
    {
      name: "Dibyendu Biswas",
      roll: "101",
      department: "BCA",
      semester: 6,
      cgpa: 8.5,
      photo: "https://via.placeholder.com/150"
    },
    {
      name: "Rahul Sharma",
      roll: "102",
      department: "BCA",
      semester: 6,
      cgpa: 9.1,
      photo: "https://via.placeholder.com/150"
    },
    {
      name: "Sathi Roy",
      roll: "103",
      department: "BCA",
      semester: 6,
      cgpa: 8.8,
      photo: "https://via.placeholder.com/150"
    },
    {
      name: "Priya Das",
      roll: "104",
      department: "BCA",
      semester: 6,
      cgpa: 7.9,
      photo: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div>
      <Header />

      <main>
        <StudentList students={students} />
      </main>

      <Footer />
    </div>
  );
}

export default App;