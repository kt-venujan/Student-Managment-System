const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Dummy JSON Data
let students = [
  {
    SID: 1001,
    FirstName: "Harry",
    LastName: "Styles",
    Email: "harry@gmail.com",
    NearCity: "Kandy",
    Course: ["Foundation", "HND", "Degree"],
    Guardian: "James Cameron",
    Subjects: ["ETF", "ORDBMS", "OOP", "SE", "HCI", "IP"],
  },
  // Add more students if needed
];

// API endpoint to fetch all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// Helper function for validation
function validateStudentData(student) {
  const { FirstName, LastName, Email, NearCity, Course, Guardian, Subjects } = student;
  if (!FirstName || !LastName || !Email || !NearCity || !Course || !Guardian || !Subjects) {
    return 'All fields are required.';
  }
  if (!Array.isArray(Course) || !Array.isArray(Subjects)) {
    return 'Course and Subjects must be arrays.';
  }
  return null;
}

// API endpoint to add a new student
app.post('/api/add-student', (req, res) => {
  const newStudent = req.body;
  const error = validateStudentData(newStudent);

  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  students.push(newStudent);
  res.json({ success: true, message: 'Student added successfully!' });
});

// API endpoint to update student by SID
app.put('/api/update-student-by-sid/:sid', (req, res) => {
  const sid = parseInt(req.params.sid);
  const updatedData = req.body;

  const index = students.findIndex(student => student.SID === sid);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  // Merge existing data with updated data
  const updatedStudent = { ...students[index], ...updatedData };

  // Validate the merged student data
  const error = validateStudentData(updatedStudent);
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  // Update the student in the array
  students[index] = updatedStudent;
  res.json({ success: true, message: 'Student updated successfully', data: updatedStudent });
});

// API endpoint to update student by First Name
app.put('/api/update-student-by-name/:firstName', (req, res) => {
  const firstName = req.params.firstName;
  const updatedData = req.body;

  const index = students.findIndex(student => student.FirstName.toLowerCase() === firstName.toLowerCase());
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  // Merge existing data with updated data
  const updatedStudent = { ...students[index], ...updatedData };

  // Validate the merged student data
  const error = validateStudentData(updatedStudent);
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  // Update the student in the array
  students[index] = updatedStudent;
  res.json({ success: true, message: 'Student updated successfully', data: updatedStudent });
});

// API endpoint to delete student by SID
app.delete('/api/delete-student-by-sid/:sid', (req, res) => {
  const sid = parseInt(req.params.sid);

  const index = students.findIndex(student => student.SID === sid);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Student not found' });
  }

  // Remove the student from the array
  students.splice(index, 1);
  res.json({ success: true, message: 'Student deleted successfully' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
