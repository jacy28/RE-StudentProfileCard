import React from "react";

const StudentCard = ({ name, age, course, isGraduated, skills, photo }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 w-80 border border-gray-200">
      {/* Student Photo */}
      <img
        src={photo}
        alt={`${name}'s profile`}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />

      {/* Student Info */}
      <h2 className="text-xl font-bold text-center text-gray-800">{name}</h2>
      <p className="text-center text-gray-600">Age: {age}</p>
      <p className="text-center text-gray-600">Course: {course}</p>

      {/* Graduation Status (Conditional Rendering) */}
      <p
        className={`text-center font-semibold mt-2 ${
          isGraduated ? "text-green-600" : "text-red-500"
        }`}
      >
        {isGraduated ? "🎓 Graduated" : "❌ Still Studying"}
      </p>

      {/* Skills */}
      <div className="mt-4">
        <h3 className="text-md font-semibold text-gray-700">Skills:</h3>
        <ul className="list-disc list-inside text-gray-600">
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default StudentCard;
