// Spread Operator
// Rest Operator
// and Destructuring Assignment

//! Spread Operator (...)
// TypeScript/JavaScript-এ Spread মানে হচ্ছে একটা array বা object-এর সব value বা property আলাদা আলাদা করে “ফেলানো”। সহজভাবে বললে, এটা একটা collection-এর সব element বা property কে আলাদা করে অন্য জায়গায় বসানোর পদ্ধতি।

//todo BASIC EXAMPLE

// 1️⃣ Array-এ Spread
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];  // arr1 এর সব value আলাদা করে বসানো হয়েছে
console.log(arr2); // Output: [1, 2, 3, 4, 5]
// এখানে ...arr1 মানে হলো 1, 2, 3 আলাদা করে arr2-তে বসানো। এটা copy করার সময় বা combine করার সময় খুব useful।


const arr3 = [1, 2, 3];
const arr4 = [4, 5];
// arr4.push(arr3);
console.log(arr4);//[4, 5, [1, 2, 3]]
// push method পুরো array-কে single element হিসেবে arr2-এর শেষে বসায়। তাই arr2 তে [1, 2, 3] পুরোটা একটা nested array হিসেবে চলে আসে।

// Spread ব্যবহার করলে আলাদা elements হিসেবে বসানো যায়:
const arr5 = [1, 2, 3];
const arr6 = [4, 5];
arr6.push(...arr5); // Spread operator ব্যবহার
console.log(arr6);//[4, 5, 1, 2, 3]
// এখানে ...arr1 মানে [1, 2, 3] কে আলাদা করে 3টা element হিসেবে arr2 তে push করা।


// 2️⃣ Object-এ Spread
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 }; // obj1 এর সব property আলাদা করে বসানো
console.log(obj2); // Output: { a: 1, b: 2, c: 3 }
// ...obj1 মানে হলো a:1, b:2 আলাদা করে নতুন object-এ বসানো। আগের value overwrite করতে চাইলে নতুন value বসাতে পারো:

