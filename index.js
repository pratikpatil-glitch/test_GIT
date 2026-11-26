
const {
    getEmployees,
    addEmployee,
    findEmployee
} = require("./employee");

const { getDepartments } = require("./department");

// Display all employees
console.log("All Employees:");
console.log(getEmployees());

// Add new employee
addEmployee({
    id: 4,
    name: "Sneha",
    department: "IT",
    salary: 45000
});

// Search employee
console.log("Search Employee:");
console.log(findEmployee(2));

// Display departments
console.log("Departments:");
console.log(getDepartments());