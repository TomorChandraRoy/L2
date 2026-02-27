let ripon =
  "Ripon is a city in North Yorkshire, England. It is located on the River Ure and is known for its historic cathedral, which dates back to the 7th century. Ripon has a rich history and is a popular tourist destination, offering a mix of cultural attractions, shopping, and dining options.";
console.log(ripon);
// basic typescript
let myName: string = "Ripon;";
let age: number = 30;
let isStudent: boolean = true;

// array
let hobbies: string[] = ["Reading", "Traveling", "Cooking"];

//!object
let person: { name: string; age: number } = {
  name: "Ripon",
  age: 30,
};
// inline object type annotation
let personTwo: { name: string; age: number; isAdmin?: boolean } = {
  name: "Ripon",
  age: 30,
};
// person must have:
// - name → string
// - age → number
// - isAdmin → boolean (optional)
// isAdmin?: boolean ? এর মানে কী = মানে optional property isAdmin হতে পারে boolean type এর অথবা থাকতে নাও পারে।

let y: undefined = undefined;
let z: null = null;
// javaScript

function add(a, b) {
  return a + b;
}

add(5, "10");
// Output: "510" ❌ (string concatenation)

function addTwo(a: number, b: number): number {
  return a + b;
}
add(5, 10);
// Output: 15 ✅ (number addition)

//! Tuple হলো এমন একটি fixed-length array, যেখানে:
let myTuple: [string, number] = ["Ripon", 30];
// .element এর সংখ্যা fixed
// .element এর order fixed
// .প্রতিটি position এর type fixed

// A tuple where the first element is a string and the second is a number
let user: [string, number];
user = ["Alice", 30];
// Initialization must match the structure user = ["Alice", 30]; // OK
// ✔️ index 0 → string
// ✔️ index 1 → number
// ✔️ total element = 2
// সব ঠিক আছে।

// The following would be an error because the order/types are wrong:
user = [30, "Alice"];
user = ["Alice", 30, true];
// Error: Source has 3 elements but target allows only 2
// Error কারণ:
// index 0 এ number দেওয়া হয়েছে
// কিন্তু TypeScript আশা করছে string
// Tuple declare করা হয়েছে 2 element এর জন্য
// তুমি 3টা দিচ্ছো
// Tuple strict length maintain করে।

//!Literal Types
// Literal Types মানে একটি variable এর value একটি নির্দিষ্ট literal value হতে হবে।
// এটি শুধুমাত্র সেই specific value গুলো accept করে, অন্য কোনো value নয়।

// ✅ STRING LITERAL TYPE
let direction: "north" | "south" | "east" | "west" = "north";
direction = "south"; // ✅ OK
direction = "northeast"; // ❌ Error: Type '"northeast"' is not assignable to type '"north" | "south" | "east" | "west"'

// ✅ NUMBER LITERAL TYPE
let statusCode: 200 | 404 | 500 = 200;
statusCode = 404; // ✅ OK
statusCode = 201; // ❌ Error: Type '201' is not assignable to type '200 | 404 | 500'

// ✅ BOOLEAN LITERAL TYPE (rarely used since there are only true/false)
let isEnabled: true = true;
isEnabled = false; // ❌ Error: Type 'false' is not assignable to type 'true'

// ✅ PRACTICAL EXAMPLE - Function with Literal Type
function setUserRole(role: "admin" | "user" | "guest"): void {
  console.log(`User role set to: ${role}`);
}

setUserRole("admin"); // ✅ OK
setUserRole("user"); // ✅ OK
setUserRole("moderator"); // ❌ Error: Argument of type '"moderator"' is not assignable

// ✅ TYPE ALIAS with Literal Types (cleaner & reusable)
type HTTPMethod = "GET" | "POST" | "PUT" | "DELETE";
type LogLevel = "error" | "warn" | "info" | "debug";

let apiMethod: HTTPMethod = "GET"; // ✅ OK
let logType: LogLevel = "error"; // ✅ OK

// ✅ WITH OBJECTS
type User = {
  name: string;
  role: "admin" | "user";
  status: "active" | "inactive" | "suspended";
};

let myUser: User = {
  name: "Ripon",
  role: "admin", // must be "admin" or "user"
  status: "active", // must be "active", "inactive", or "suspended"
};

// ✅ MIXED LITERAL TYPES (numbers, strings, booleans together)
type Response = {
  status: 200 | 404 | 500;
  success: true | false;
  message: "OK" | "Not Found" | "Error";
};

// 📌 WHEN TO USE LITERAL TYPES:
// - Fixed set of allowed values (status, roles, permissions)
// - Prevent typos and invalid values
// - Enhance code readability and maintainability




//! Readonly Property
// readonly মানে: একবার value set করলে পরে change করা যাবে না

// Usage
// The readonly modifier can be used in classes, interfaces, and type aliases.
// ***?Classes***: A readonly property can be assigned a value only in its declaration or from within the class constructor.
class Car {
  readonly make: string;
  readonly model: string;

  constructor(make: string, model: string) {
    this.make = make; // Assignment allowed in constructor
    this.model = model;
  }
}

const myCar = new Car('Toyota', 'Corolla');
// myCar.make = 'Honda'; // Error: Cannot assign to 'make' because it is a read-only property.

// ***?Interfaces and Type Aliases***: Interface = object বা class-এর structure define করার জন্য ব্যবহার হয়। Type Alias = type create করার জন্য ব্যবহার হয়, যা primitive types, union types, tuples, এবং অন্যান্য type aliases কে represent করতে পারে।

interface Person {
    name: string;
    age: number;
    isStudent?: boolean; // optional property
}

// ব্যবহার
const tomor: Person = {
    name: "Tomor",
    age: 24
};
// এখানে Person interface বলছে যে কোনো object‑এর name (string) এবং age (number) থাকতে হবে। isStudent optional, মানে থাকতে বা না থাকলেও হবে।


//***?TypeScript Readonly<T> Utility Type Example***

// Step 1: একটি সাধারণ Interface define করা হলো
interface Person {
    name: string;          // 'name' property হলো string type
    age: number;           // 'age' property হলো number type
    address: {             // nested object 'address' property
        city: string;      // nested property 'city' হলো string
    };
}

// Step 2: সাধারণ object তৈরি করা (mutable)
let tomor: Person = {
    name: "Tomor",         // name set
    age: 24,               // age set
    address: {
        city: "Dinajpur"   // nested city set
    }
};

// Mutable object test
tomor.age = 25;           // ✅ Allowed, 'tomor' properties change করা যায়
tomor.address.city = "Dhaka"; // ✅ Allowed, nested object mutable

// Step 3: Readonly<T> ব্যবহার করে immutable object তৈরি
const readonlyPerson: Readonly<Person> = {
    name: "Tomor",
    age: 24,
    address: {
        city: "Dinajpur"
    }
};

// Immutable test
// readonlyPerson.age = 25;           // ❌ Error: Cannot assign to 'age' because it is a read-only property
// readonlyPerson.name = "Rony";      // ❌ Error: Cannot assign to 'name' because it is a read-only property

// কিন্তু nested object এখনো mutable (shallow readonly)
readonlyPerson.address.city = "Dhaka"; // ✅ Allowed, nested object properties পরিবর্তন করা যায়

// Step 4: সংক্ষেপে
// Readonly<T> একটি Utility Type যা মূল object type-এর সব top-level properties কে readonly করে
// এটি immutable state maintain করতে সাহায্য করে



//***?TypeScript Readonly Arrays Example***

// Step 1: সাধারণ mutable array
let numbers: number[] = [1, 2, 3];

numbers.push(4);  // ✅ Allowed, mutable array
console.log(numbers); // [1, 2, 3, 4]

// Step 2: Readonly Array তৈরি করা (방법 1: readonly modifier)
const readonlyNumbers1: readonly number[] = [1, 2, 3];

// readonlyNumbers1.push(4);  // ❌ Error: Property 'push' does not exist on type 'readonly number[]'
// readonlyNumbers1[0] = 10;  // ❌ Error: Index signature in type 'readonly number[]' only permits reading

console.log(readonlyNumbers1); // [1, 2, 3]

// Step 3: Readonly Array তৈরি করা (방법 2: ReadonlyArray<T> generic type)
const readonlyNumbers2: ReadonlyArray<number> = [10, 20, 30];

// readonlyNumbers2.pop();    // ❌ Error: 'pop' does not exist on type 'readonly number[]'
// readonlyNumbers2[1] = 50;  // ❌ Error: Cannot assign to '1' because it is a read-only property

console.log(readonlyNumbers2); // [10, 20, 30]

// Step 4: Readonly Array ব্যবহার করার সুবিধা
// - Immutable behavior enforce করে
// - Array modification methods (push, pop, shift, unshift, splice) ব্যবহার করলে error দেয়
// - Array কে pass করলে কোন function তার original value change করতে পারবে না

// Step 5: Immutable update example
const newArray = [...readonlyNumbers2, 40]; // ✅ নতুন array তৈরি
console.log(newArray); // [10, 20, 30, 40]
console.log(readonlyNumbers2); // মূল array অপরিবর্তিত: [10, 20, 30]