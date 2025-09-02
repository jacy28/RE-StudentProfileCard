import React from "react";
import StudentCard from "./StudentCard";

const StudentList = () => {
  const students = [
    {
      name: "Alice Johnson",
      age: 22,
      course: "Computer Science",
      isGraduated: true,
      skills: ["React", "Node.js", "CSS"],
      photo: "/images/alice.png",
    },
    {
      name: "Michael Smith",
      age: 20,
      course: "Mechanical Engineering",
      isGraduated: false,
      skills: ["AutoCAD", "Matlab", "Python"],
      photo: "/images/michael.png",
    },
    {
      name: "Sophia Brown",
      age: 21,
      course: "Business Administration",
      isGraduated: false,
      skills: ["Excel", "Public Speaking", "Marketing"],
      photo: "/images/sophia.png",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        🎓 Student Profiles
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student, index) => (
          <StudentCard key={index} {...student} />
        ))}
      </div>
    </div>
  );
};

export default StudentList;
