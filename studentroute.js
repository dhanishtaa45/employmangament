const express = require('express');
const router = express.Router();

// In-memory student data
let students = [
  { id: 1, name: "Arun", dept: "CSE", age: 23 },
  { id: 2, name: "Bala", dept: "CSE", age: 23 }
];

// READ – Get all students
router.get('/', (req, res) => {
  res.json(students);
});

// EXPORT ROUTER (THIS LINE IS CRITICAL)
module.exports = router;
