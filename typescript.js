// Primitive Types
let sname = "Hamza Ansari";
let sage = 25;
let student = true;
// Tuple (FIXED)
let array = [1, 2, "hamza", 4, false];
// Object using interface
let user = {
    id: 1,
    name: "Usman",
    age: 30,
    isActive: true
};
// Function
function greet(user) {
    return `Hello, ${user.name}. Age: ${user.age}`;
}
// Function
function addNumbers(a, b) {
    return a + b;
}
// Array of objects
let userlist = [
    { id: 1, name: "Ali", age: 25, isActive: true },
    { id: 2, name: "Sara", age: 28, isActive: false }
];
// Output
console.log(greet(user));
console.log("Sum:", addNumbers(10, 20));
userlist.forEach((u) => {
    console.log(`${u.name} is ${u.isActive ? "active" : "inactive"}`);
});
