const students = [];

const getStudents = (req, res) => {
  res.json(students);
};

const addStudent = (req, res) => {
  const student = req.body;
  students.push(student);
  res.send("Student added successfully");
};

module.exports = {
  getStudents,
  addStudent
};
