function one(salary){
    return salary * 12;
    
}
console.log("1.Employee Salary");
console.log("----------------------");
console.log(one(45000));
console.log("==============================");

let mark = 72;
console.log("2. Student Pass or Fail");
console.log("---------------------------");
if(mark >= 35){
    console.log("Pass");
}
else if(mark <= 35){
    console.log("Fail");
}
console.log("==========================");

let Burger = 180;
let Quantity = 3;
function two(Burger){
    return Burger * Quantity;
}
console.log("3. Food Bill");
console.log("--------------------------");
console.log(two(Burger));
console.log("================================");

console.log("4.Welcome Employee");
console.log("----------------------------");
function three(employeeName,department){
    console.log("welcome "+ employeeName);
    console.log("Department :" + department);    
}
three("Novitha","Developer");
console.log("================================");

console.log("5. Shopping Discount");
console.log("------------------------");

function four(price,discount) {
    return price - discount;
}
console.log(four("5000","500"));
console.log("================================");


console.log("6. Company Login");
console.log("-----------------------------");
function login() {
    console.log("loginsuccessful");
}
function dashboard(){
    console.log("LoadingDashboard.....");
}
dashboard(login());
console.log("=================================");

 console.log("7. Food Deliver");
console.log("-------------------------------");
function function1(){
    console.log("Order Received");
    function2()
}
function function2(){
    console.log("Preparing Food");
    function3()  
}
function function3(){
    console.log("Out for Delivery");
    function4()
}
function function4(){
    console.log("Delivered");
}
function1();
console.log("=================================="); 

console.log("8.Lucky Draw");
console.log("----------------------------------");
function * gen(){
    yield "10% cashback"
    yield "20% cashback"
    yield "50% cashback"
    yield "Better Luck Next Time"
}
let genVal = gen()
console.log(genVal);

for (let a of genVal){
    console.log(a);    
}
console.log("================================="); 

console.log("9. Employee Bonus");
console.log("-----------------------------------");
function bonus(a,b){
    console.log(`Total Salary :${a+ b}`);   
}
bonus(50000,5000);
console.log("=============================="); 

console.log("10.Merge Employee Details");
console.log("--------------------------------------");
let employeePersonal={
    name:"Novitha",
    role:"trainee",
    salary:40000,
};
let employeeOffice={
    idNo : "stk-3126",
    mailId:"novithal@thestackly.com",
};
let merge={...employeePersonal,...employeeOffice};
console.log(merge);
console.log("======================================="); 

 console.log("11.Shopping Cart");
console.log("-------------------------------------");
let cart1=["apple","banana","orange"];
let cart2=["badham","casewenuts","walnut",]; 
let both=[...cart1,...cart2];
console.log(both);
console.log("=====================================");

 console.log("12.Student Marks");
console.log("--------------------------------------");
function Student(name,...marks){
    console.log(`Student Name :${name}`);
    let sum=0,count=0;
    for(let a of marks){
        sum+=a
        count++
    }
    console.log(`total marks: ${sum}`);
    console.log(`Average: ${sum/count}`);   
}
Student("Novitha",90,85,88,95);
console.log("======================================"); 

console.log("13. Product Details");
console.log("----------------------------------------");
let object={
    name:"Laptop",
    price:65000,
    brand:"Dell",
    stock:20
}
let h1=object.name
let h2=object.price
console.log(h1,h2);
let {}=object

console.log("=======================================");
 
 console.log("14. Array Destructuring")
console.log("----------------------------------------");

let employee = [101, "Naveen", "Chennai", 9876543210];

let [id, name, city, phone] = employee;

console.log("ID:", id);
console.log("Name:", name);
console.log("City:", city);
console.log("==============================="); 


console.log("15. Add Product using push()")
console.log("---------------------------");
let cart = ["Mobile", "Laptop"];
cart.push("Headphone");
console.log(cart);
console.log("=======================================");


 console.log("16. Remove Last Product using pop()");
 console.log("--------------------------------------");
 let cart5 = ["Mobile", "Laptop", "Headphone"];
cart.pop();
console.log(cart5);
console.log("===================================="); 

 console.log("17. Replace Employee using splice()")
console.log("---------------------------------")
let employees = ["Rahul", "Arun", "John", "David"];
employees.splice(2, 1, "Naveen");
console.log(employees); 
console.log("==================================="); 

console.log("18. Search Product using includes()")
console.log("------------------------------------");
let products = ["Mouse", "Keyboard", "Monitor", "Laptop"];
if (products.includes("Laptop")) {
    console.log("Laptop is available");
} else {
    console.log("Laptop is not available");
} 
console.log("====================================="); 

console.log(" 19. Employee Ranking (Sort Salaries)");
console.log("-------------------------------");
let salaries = [25000, 45000, 30000, 70000];
salaries.sort()
console.log(salaries);
console.log("=====================================");

console.log("20. Reverse Chat Messages");
console.log("-------------------------------------");
let messages = ["Hi", "Hello", "How are you?", "Good Morning"];
messages.reverse();
console.log(messages);
console.log("=============================");




















