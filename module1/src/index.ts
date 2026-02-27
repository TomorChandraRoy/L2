let ripon="Ripon is a city in North Yorkshire, England. It is located on the River Ure and is known for its historic cathedral, which dates back to the 7th century. Ripon has a rich history and is a popular tourist destination, offering a mix of cultural attractions, shopping, and dining options."
console.log(ripon);
// basic typescript
let myName : string ="Ripon;";
let age : number = 30;
let isStudent : boolean = true;
let hobbies : string[]= ["Reading", "Traveling", "Cooking"];
let person : {name: string, age: number} = {
    name: "Ripon",
    age: 30
};
let myTuple : [string, number] = ["Ripon", 30];
let y:undefined = undefined;
let z:null = null;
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



// Tuple হলো এমন একটি fixed-length array, যেখানে:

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