export {}; // VERY IMPORTANT (fix redeclare error)

// Primitive Types
let sname: string = "Hamza Ansari";
let sage: number = 25;
let student: boolean = true;

// Type Alias
type ID = number | string;

// Interface
interface User {
    id: ID;
    name: string;
    age: number;
    isActive: boolean;
}

// Tuple (FIXED)
let array: [number, number, string, number, boolean] = [1, 2, "hamza", 4, false];

// Object using interface
let user: User = {
    id: 1,
    name: "Usman",
    age: 30,
    isActive: true
};

// Function
function greet(user: User): string {
    return `Hello, ${user.name}. Age: ${user.age}`;
}

// Function
function addNumbers(a: number, b: number): number {
    return a + b;
}

// Array of objects
let userlist: User[] = [
    { id: 1, name: "Ali", age: 25, isActive: true },
    { id: 2, name: "Sara", age: 28, isActive: false }
];

// Output
console.log(greet(user));
console.log("Sum:", addNumbers(10, 20));

userlist.forEach((u) => {
    console.log(`${u.name} is ${u.isActive ? "active" : "inactive"}`);
});