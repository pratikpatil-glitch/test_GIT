// Employee data
const employees = [
  {
    id: 1,
    name: "Pratik Kumar",
    department: "IT",
    salary: 40000,
  },
  {
    id: 2,
    name: "Rahul",
    department: "HR",
    salary: 30000,
  },
  {
    id: 3,
    name: "Amit",
    department: "Finance",
    salary: 35000,
  },
  {
    id: 5,
    name: "Neha",
    department: "Marketing",
    salary: 38000,
  },
];

// Get all employees
function getEmployees() {
  return employees;
}

// Add employee
function addEmployee(employee) {
  employees.push(employee);
  console.log("Employee added successfully");
}

// Find employee
function findEmployee(id) {
  return employees.find((emp) => emp.id === id);
}

function deleteEmployee(id) {
  const index = employees.findIndex((emp) => emp.id === id);

  if (index !== -1) {
    employees.splice(index, 1);
    console.log("Employee deleted successfully");
  } else {
    console.log("Employee not found");
  }
}

module.exports = {
  employees,
  getEmployees,
  addEmployee,
  findEmployee,
  deleteEmployee,
};
