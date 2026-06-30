let employees1 = [
    {id:3127, name:"Novitha.L", salary:30000},
    {id:3122, name:"parthiban.R", salary:60000},
    {id:3103, name:"hari", salary:55000},
];
//Add Employee
function addEmployee(id, name, salary) {
    const newEmployee = {
        id: 3128,
        name: "priya",
        salary: 40000,
};
console.log(newEmployee);
}
addEmployee();

//view Employees
function viewEmployees1(){
    const newEmployee1 = {
        id: 3129,
        name: "saranya",
        salary: 40000,
};
    console.log(newEmployee1);
}
viewEmployees1()
//search Employee by ID
function searchEmployee1(id){
    let emp1 = employees1.find(e => e.id === id);
    console.log("Search Result:", emp1);
}
searchEmployee1(3127);

//Calulate Salary+Bonus
function calculateTotalSalary (baseSalary, flatBonus) {
    const totalEarnings = baseSalary + flatBonus;
    return totalEarnings;
}
const grossPay = calculateTotalSalary(5000, 1200); 
console.log(grossPay);


//Remove Employee
const employee = {id:3127, name:"Novitha.L", salary:30000};
delete employee.name; 
console.log(employee);

// sort employees by salary
let salaries = [25000, 45000, 28000, 70000];
salaries.sort()
console.log(salaries);

//find employee by Name
console.log("7. Find Employee by Name")

function searchName(name) {

    let found = false;

    for (let i = 0; i < employees1.length; i++) {

        if (employees1[i].name == name) {

            console.log(employees1[i]);
            found = true;

        }

    }

    if (found == false) {
        console.log("Employee Not Found");
    }

}

searchName("parthiban.R")

console.log("8. Display Employee using Destructuring")

function displayEmployee(id) {

    let found = false;

    for (let i = 0; i < employees1.length; i++) {

        if (employees1[i].id == id) {

            let { id, name, department, salary } = employees1[i];

            console.log("ID :", id);
            console.log("Name :", name);
            console.log("Salary :", salary);

            found = true;

        }

    }

    if (found == false) {
        console.log("Employee Not Found");
    }

}
displayEmployee(3127)