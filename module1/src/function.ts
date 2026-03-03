//!Functions

//?normal JavaScript function without type annotations
// function add(a, b) {
//   return a + b;
// }
// add(5, "10"); // Output: "510" ❌ (string concatenation)

//?typeScript function with type annotations
function addTwo(a: number, b: number): number {
  return a + b;
}
addTwo(5, 10); // Output: 15 ✅ (number addition)

//? Method in TypeScript
// Method মানে object এর ভিতরের function।👉 সহজভাবে:Object এর ভিতরে থাকলে সেটা method।
// ✅ Basic Method Example
let user = {
  name: "Ripon",
  greet() {
    return "Hello " + this.name;
  }
};

console.log(user.greet()); //এখানে greet() হলো method।

//? Object + Function + Method (Real Example)
// এখানে:
// User → type
// userTwo → object
// greet() → method
// (): string → return type
type User = {
  name: string;
  age: number;
  greet(): string;
};
const userTwo: User = {
  name: "Ripon",
  age: 24,
  greet() {
    return `Hi, I'm ${this.name}`;
  }
};

console.log(userTwo.greet());